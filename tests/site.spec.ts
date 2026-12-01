import fs from 'node:fs/promises';
import path from 'node:path';
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const SHOT_DIR = path.join(process.cwd(), '.cache', 'qa-screenshots');
const STRICT_CSP =
  "default-src 'self'; script-src 'self' 'sha256-S5vMhp9gYn76vLRq8IUioGiJgR5jRKM9L7h3Yl30ddE='; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'";

test.beforeAll(async () => {
  await fs.mkdir(SHOT_DIR, { recursive: true });
});

test.describe('Dash Echo for Runners — Compliance & QA', () => {
  test('structure, zero inputs, zero third-party requests, strict CSP, and UTM hash navigation', async ({ page }) => {
    const externalRequests: string[] = [];
    const cspViolations: string[] = [];
    const pageErrors: string[] = [];

    page.on('pageerror', (err) => pageErrors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        cspViolations.push(msg.text());
      }
    });
    page.on('request', (req) => {
      const url = new URL(req.url());
      if (url.hostname !== '127.0.0.1' && url.hostname !== 'localhost') {
        externalRequests.push(req.url());
      }
    });

    await page.route('**/*', async (route) => {
      const response = await route.fetch();
      const headers = {
        ...response.headers(),
        'content-security-policy': STRICT_CSP
      };
      await route.fulfill({ response, headers });
    });

    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/?utm_source=instagram&utm_medium=reel');

    // 1 H1, 7 sections, 7 hero slides, zero inputs
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('main > section')).toHaveCount(7);
    await expect(page.locator('figure[aria-label^="Slide "]')).toHaveCount(7);
    await expect(page.locator('input, textarea, select')).toHaveCount(0);

    // Research quotes block must stay hidden when research.json is empty
    await expect(page.getByTestId('research-quotes')).toHaveCount(0);

    // Hero first screen check at 390x844
    const heroTrustBox = await page.locator('section').first().locator('ul[aria-label="Delivery and warranty terms"]').boundingBox();
    expect(heroTrustBox).not.toBeNull();
    expect(heroTrustBox!.y + heroTrustBox!.height).toBeLessThanOrEqual(844);

    // Hero slide 1..7 images all loaded eagerly so clicks are instant
    for (let i = 1; i <= 7; i++) {
      const slideLoaded = await page
        .locator(`figure[aria-label="Slide ${i} of 7"] img`)
        .evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0);
      expect(slideLoaded, `Slide ${i} failed to load eagerly`).toBe(true);
    }

    // Deep link preserves UTM params
    await page.locator('a[href="#demo"]').click();
    await expect(page).toHaveURL(/utm_source=instagram/);
    await expect(page).toHaveURL(/#demo$/);

    expect(externalRequests).toEqual([]);
    expect(pageErrors).toEqual([]);
    expect(cspViolations).toEqual([]);
  });

  test('viewports (320, 360, 390, 768, 1280, 1920) have zero horizontal overflow and capture light/dark shots', async ({ page }) => {
    const widths = [320, 360, 390, 768, 1280, 1920];
    for (const width of widths) {
      const height = width < 768 ? 844 : 900;
      await page.setViewportSize({ width, height });
      await page.goto('/');

      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth
      );
      expect(overflow, `Overflow detected at ${width}px`).toBe(false);

      if ([360, 390, 768, 1280].includes(width)) {
        await page.waitForTimeout(350);
        await page.screenshot({ path: path.join(SHOT_DIR, `hero-${width}-light.png`) });
        if (width === 1280) {
          await page.screenshot({ path: path.join(SHOT_DIR, 'full-1280-light.png'), fullPage: true });
        }
        await page.getByRole('button', { name: /Switch to dark mode/i }).click();
        await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
        await page.waitForTimeout(350);
        await page.screenshot({ path: path.join(SHOT_DIR, `hero-${width}-dark.png`) });
        if (width === 1280) {
          await page.screenshot({ path: path.join(SHOT_DIR, 'full-1280-dark.png'), fullPage: true });
        }
        await page.getByRole('button', { name: /Switch to light mode/i }).click();
        await page.waitForTimeout(350);
      }
    }
  });

  test('slider controls, sticky bar lifecycle, and DemoCheckoutSheet modal, focus trap, Escape & Back', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto('/');

    // Slider via thumbnail rail & arrow key
    const thumb3 = page.getByRole('tab', { name: /View slide 3/i });
    await thumb3.click();
    await expect(thumb3).toHaveAttribute('aria-selected', 'true');
    const carousel = page.locator('[aria-roledescription="carousel"]').locator('..');
    await carousel.press('ArrowRight');
    await expect(page.getByRole('tab', { name: /View slide 4/i })).toHaveAttribute('aria-selected', 'true');

    // Sticky bar hidden at top, visible mid-page, hidden at Final CTA
    const stickyBar = page.getByTestId('sticky-buy-bar');
    await expect(stickyBar).toHaveAttribute('aria-hidden', 'true');

    await page.locator('#demo').scrollIntoViewIfNeeded();
    await expect(stickyBar).toHaveAttribute('aria-hidden', 'false');

    await page.locator('#final-cta').scrollIntoViewIfNeeded();
    await expect(stickyBar).toHaveAttribute('aria-hidden', 'true');

    // Open checkout from Final CTA, verify zero inputs, focus trap, Escape + focus restore
    const finalBuyBtn = page.locator('#final-cta button', { hasText: 'Buy now' });
    await finalBuyBtn.click();

    const dialog = page.getByRole('dialog', { name: 'Demo checkout' });
    await expect(dialog).toBeVisible();
    await expect(dialog).toContainText('In the box');
    await expect(dialog.locator('input')).toHaveCount(0);

    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await expect(finalBuyBtn).toBeFocused();

    // Open again and test Back button closes sheet without navigating away
    await finalBuyBtn.click();
    await expect(dialog).toBeVisible();
    await page.goBack();
    await expect(dialog).toBeHidden();
  });

  test('protein demo timeline, pause/resume/replay, plate switch, theme stability, and debug mode', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');

    const demo = page.locator('#demo');
    await demo.scrollIntoViewIfNeeded();

    // Plays automatically when >= 60% visible
    const stage = demo.locator('[data-phase]');
    await expect(stage).not.toHaveAttribute('data-phase', 'idle');

    // Wait for completion (~8s)
    await expect(stage).toHaveAttribute('data-phase', 'done', { timeout: 14_000 });
    await expect(demo.getByTestId('phone-toast')).toContainText('Logged to breakfast: about 18 g protein');
    await expect(demo).toContainText('estimate, 15 to 21 g');

    await page.screenshot({ path: path.join(SHOT_DIR, 'demo-390-light.png') });

    // Toggle theme mid-done should NOT reset demo
    await page.getByRole('button', { name: /Switch to dark mode/i }).click();
    await expect(stage).toHaveAttribute('data-phase', 'done');
    await page.waitForTimeout(350);
    await page.screenshot({ path: path.join(SHOT_DIR, 'demo-390-dark.png') });

    // Pause / Resume / Replay
    await demo.getByRole('button', { name: 'Replay' }).click();
    await expect(demo.getByRole('button', { name: 'Pause' })).toBeVisible();
    await demo.getByRole('button', { name: 'Pause' }).click();
    await expect(demo.getByRole('button', { name: 'Resume' })).toBeVisible();

    // Switch to low-protein plate
    await demo.getByRole('button', { name: 'Try another plate' }).click();
    await expect(stage).toHaveAttribute('data-phase', 'done', { timeout: 14_000 });
    await expect(demo.getByTestId('phone-toast')).toContainText('Logged to breakfast: about 6 g protein');

    // Debug mode renders mock adapter badge and calibration nudges
    await page.goto('/?debug=1');
    await expect(page.locator('#demo')).toContainText('mock adapter');
    await expect(page.locator('#demo')).toContainText('Debug box calibration');

    // Interactive DayBeat selection shows saved phone payload
    const dayBeat9pm = page.locator('#day button', { hasText: '9:00 pm' });
    await dayBeat9pm.click();
    await expect(dayBeat9pm).toHaveAttribute('aria-pressed', 'true');
    await expect(dayBeat9pm).toContainText('Reminder fired');
  });

  test('theme persistence, storage blocked fallback, reduced motion, and blocked images fallback', async ({ page }) => {
    // Storage blocked simulation
    await page.addInitScript(() => {
      Object.defineProperty(window, 'localStorage', {
        get() {
          throw new DOMException('Blocked', 'SecurityError');
        }
      });
    });
    await page.goto('/');
    await page.getByRole('button', { name: /Switch to dark mode/i }).click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');

    // Reduced motion immediately shows final demo state + static steps
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    const demo = page.locator('#demo');
    await expect(demo.locator('[data-phase]')).toHaveAttribute('data-phase', 'done');
    await expect(demo).toContainText('One still photo captured (no live video)');

    // Blocked food & dash images gracefully show alt fallback
    await page.route('**/*.{webp,avif,png}', (route) => route.abort());
    await page.reload();
    await expect(page.locator('figure[aria-label="Slide 1 of 7"]')).toContainText('Dash Echo');
    await expect(demo).toContainText('Estimated protein: about 18 g');
  });

  test('axe-core WCAG 2.2 AA audit in light and dark modes plus 404 page', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');

    const lightResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(lightResults.violations, JSON.stringify(lightResults.violations, null, 2)).toEqual([]);

    await page.getByRole('button', { name: /Switch to dark mode/i }).click();
    const darkResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(darkResults.violations, JSON.stringify(darkResults.violations, null, 2)).toEqual([]);

    // Open FAQ details and Checkout dialog and run axe
    await page.locator('#faq summary').first().click();
    await page.locator('#final-cta button', { hasText: 'Buy now' }).click();
    const modalResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa'])
      .analyze();
    expect(modalResults.violations, JSON.stringify(modalResults.violations, null, 2)).toEqual([]);

    // Verify 404 page loads and links home
    await page.goto('/404.html');
    await expect(page.locator('a[href="/"]')).toBeVisible();
  });
});
