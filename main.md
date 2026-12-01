# main.md: Dash Echo for Runners

Build brief for Google Antigravity. This single file is the source of truth for the whole build. It contains the design spec (§4), architecture (§5), user flow (§6), edge cases (§7), the copy deck (§8) and the definition of done (§9). If you prefer separate files, split §4 to `design.md`, §5 to `architecture.md`, §6 to `userflow.md` and §7 to `edgecases.md`, keeping the content unchanged.

---

## 0. How to use this in Antigravity

1. Put this file in the project root as `main.md`. Add one line to `AGENTS.md` in the same folder: `Read main.md completely before any task.`
2. Open the folder in Agent Manager, start in planning mode, and paste the prompt below.
3. Keep four things ready, because the agent cannot invent them: a **real photo of your breakfast plate** (§3.5), **real runner research quotes** (§3.6), **the Dash SDK docs, package name and keys if you have them** (§5.9), and optionally **stills from your Instagram video**.

### Prompt to paste

```
You are building a mobile-first ecommerce product page for Dash Echo AI camera glasses, aimed at ONE niche customer: metro Indian runners and cyclists. Read main.md completely before doing anything. It is the single source of truth.

Work in this order:
1. Write an Implementation Plan artifact that maps every requirement in main.md §2 to a file or component. List anything you need from me (food photo, research quotes, Instagram stills).
2. Use the browser subagent to open https://www.dashglasses.com and https://www.dashglasses.com/products/echo. Record how the header, hero slider, product gallery with thumbnail strip, spec strip, testimonial block and hover states move and feel. Write timings, easings and triggers to docs/dash-motion-notes.md. Recreate the FEEL with original code. Do not copy their code, copy or testimonials.
3. Open https://www.dashglasses.com/pages/developers. Dash Actions is Dash's developer layer and is in early development with no public docs. Ask me for the SDK docs, package name and keys. If I have none, build to the adapter contract in §5.9 using the mock adapter, write the echo-app/ spec, and never invent SDK function names.
4. Download the real Dash Echo images listed in §3.4 into the project, optimise them, and record sources in CREDITS.md. If the network blocks you, stop and tell me which files to download manually.
5. Build milestones M1 to M8 from §5.6, in order, committing after each.
6. Verify in light AND dark mode at 360, 390, 768 and 1280 px. Capture screenshots and a browser recording of the protein demo.
7. Report against the checklist in §9.

Hard rules: use only the product facts in §3.1 and §3.7. Never invent SDK function names, packages or keys, and never put secrets in client code. Never invent quotes, ratings, testimonials, prices or statistics. No payments, no card fields, no personal data collection, no analytics. Real photographs only for food, never AI-generated or illustrated. Seven sections maximum, one accent colour, two typefaces. Light and dark mode both required.
```

---

## 1. What we are building

| Decision | Choice |
|---|---|
| Product sold | Dash Echo AI Camera Glasses (model V3 Pro on Dash's page) |
| Niche customer | Metro Indian runners and cyclists, roughly 25 to 40, who train regularly and carry a phone on runs. This is a working hypothesis to validate with research, not a proven fact. |
| One real problem | Runs get interrupted: you stop to check your phone, earbuds shut out traffic, and training and meal details are forgotten by evening. |
| AI solution (concept) | A running app for Echo: voice logging, a photo of your plate with a protein estimate, and recovery reminders pushed to your phone. |
| Page job | Convince a runner who just watched the Instagram reel to tap Buy now. |
| Tone | Plain, specific, a little dry. No hype words, no fake urgency. |
| Honesty line | The glasses and "Hey Echo" assistant are real Dash products. The running app is a proposal. The page says so. |
| SDK stance | Dash Actions (the developer layer) is in early development with a waitlist, and I found no public docs. The page is SDK-shaped but not SDK-dependent: an adapter layer runs a scripted mock now, and the real SDK plugs in only if the owner supplies docs (§5.9). |

The page is a **product display page**, not a spec sheet. Specs appear only as proof for a runner's concerns.

---

## 2. Assignment analysis, word by word

Every phrase in the brief, what it demands, and how this build meets it.

| Phrase in the brief | What it demands | How this build satisfies it | Verify |
|---|---|---|---|
| "one niche customer" | Exactly one audience | Runners and cyclists only. No second audience on the page. | Copy review |
| "one real problem" | One problem, not a feature list | "Every run has the same three interruptions" is framed as one problem: the run gets interrupted. | §8 copy |
| "AI application built for Dash Echo" | The idea must fit Echo's real I/O | Demo uses only voice in, a still photo in, audio out, and an action on the phone. | §7.4 |
| "first instagram video post" | Page must match the reel | Same palette, same runner, same first frame as slide 1, reel link carries `?utm_source=instagram`. | Visual diff |
| "mobile-first" | Designed at phone width first | Layouts authored at 360 px, enhanced upward with min-width queries. | Screenshots |
| "ecommerce product display page" | Price, buy button, trust, delivery | Price, discount, Buy now (hero, sticky bar, final CTA), delivery and warranty facts. | §9 |
| "Don't just list specs" | Story over spec grid | Specs are limited to six proof tiles tied to running. | §4.4 |
| "First screen structure is 5-7 image slides, heading, one line description and a buy now button" | Exact first screen | 7 slides, one H1, one sentence, one Buy now. Nothing else competes in the first viewport except price and trust row. | Screenshot at 390 px |
| "Below that you are free" | Creative freedom | Problem, protein demo, day story, proof tiles, compare, FAQ, final CTA. | §4.4 |
| "introducing the niche problem" | Problem section | Section 2. | |
| "mentioning the user" | Name the customer | "Built for runners and cyclists" appears in hero line and Section 2, plus a user line in the day story. | |
| "how you add value" | Outcome, not feature | Each beat ends with what the runner gets: no stopping, no forgetting. | |
| "key supporting details" | Proof | Verified Dash facts only (§3.1). | |
| "clear call to action" | One repeated action | "Buy now" everywhere. Same label, same price. | |
| "Do not take real payments" | No payments | Buy now opens a demo sheet with no card, phone or address fields. | §7.7 |
| "Live Link ... vercel, netlify" | Free static hosting | Static build, deploy steps in §5.7. | |
| "Anyone with the link can view" | Public | No login, no gating. | |
| Echo inputs: voice, camera images, "no live video streaming" | Demo must not show live video | The demo takes one still photo. | §7.4 |
| Echo outputs: open-ear speakers, phone actions | Show audio reply and phone action | Echo speaks the answer and a log entry appears on the phone. | |
| "Dash Glasses SDK & AI platform" and "out of scope" | Use the platform's model (text interface, voice AI, vision AI), but do not deploy a live app | An adapter layer (§5.9) shapes the demo like an SDK app: voice in, one still photo in, audio and a phone action out. Default adapter is a scripted mock. The real SDK plugs in only with docs from the owner. Labelled "Concept demo". | §5.9 |
| "Done is better than perfect" | Ship | Milestones are small, deployable at each step. | §5.6 |
| "Data-driven beats assumed" | Research visible | Research quotes block fed by `research.json`. Real quotes only. | §3.6 |
| "Own the output" | Judgment visible | `docs/decisions.md` logs each choice and why. | |

Extra requirements from the owner: real Dash images, real food photograph, a small protein animation ("Hey Echo, tell me the protein in this"), UI motion in the spirit of dashglasses.com with original content, an uncluttered page, light and dark mode.

---

## 3. Facts and assets

### 3.1 Product truth table

Verified from https://www.dashglasses.com/products/echo and the Dash homepage. Re-open both pages and re-check before launch, because prices and offers change.

| Fact | Value | Note |
|---|---|---|
| Sale price | Rs. 14,999 | Regular Rs. 24,999, shown as 40% off |
| Camera | 8MP Full HD (meta description) | Homepage also mentions a Sony camera. Use "8MP camera" only. |
| Assistant | "Hey Echo" built in | |
| Audio | Open-ear, dual speakers, dual mics | Dash FAQ: audio is mostly private |
| Range | Bluetooth 5.4, 20 ft | |
| Battery | Up to 8 hr | Meta description says up to 10 hr. Use 8 hr, which matches spec and FAQ. |
| Weight | Conflict: 44 g (spec) vs 40 g (copy) | Do not show a weight. If needed, say "light frame". |
| Water | "Safe in sweat & rain" | FAQ: splash and sweat resistant, do not submerge |
| Frame | Wayfarer. 138 mm width, 18 mm bridge, 140 mm temple, 38 mm lens height | "Fits medium to large faces best" |
| Lenses | Supports prescription lenses, fitted with warranty intact | Photochromic (transition) lens claim exists on Dash page |
| Charging | Magnetic fast charging cable in box | |
| Box | Glasses, magnetic cable, cleaning cloth, guidebook | |
| Delivery | Ships in 24 hrs, free shipping on all Dash glasses | |
| After sale | 7-day replacement, 6-month warranty | |
| Payment | COD available | |
| Referral | Refer a friend, 15% off each | |
| Social proof | 4.6 rating (120 reviews), 2,000+ customers | These are Dash's claims. Attribute as "per Dash" or leave out. |

### 3.2 Claims we will not make

"India's #1" and "25% lighter than Meta" (Dash's own marketing, unverified and Meta's market share is much larger per CMR). Any weight number. Any claim that the demo runs on the Dash SDK or on live AI. Pace, heart rate, Garmin or Strava sync for Echo (not confirmed in the brief). Medical or injury advice. Countdown timers or "only X left" (Dash shows timers, we do not copy fake urgency). Dash's customer testimonials (they are not ours).

### 3.3 Nutrition data model (for the protein demo)

Values must be verified against **IFCT 2017** or **USDA FoodData Central** and cited in the file. Defaults for the demo plate (poha with two boiled eggs):

```ts
export const plateA = {
  id: "poha-eggs",
  photo: "/images/food/plate-poha-eggs.webp",   // cropped to 4:5 at asset prep
  items: [
    { name: "Poha (cooked, with peanuts and vegetables)", grams: 180, proteinPer100g: 3.0,
      source: "VERIFY: IFCT 2017 or USDA FoodData Central", box: { x: 0.08, y: 0.32, w: 0.52, h: 0.52 } },
    { name: "Boiled egg x2", grams: 100, proteinPer100g: 12.6,
      source: "USDA FoodData Central, egg, whole, hard-boiled (VERIFY)", box: { x: 0.58, y: 0.30, w: 0.34, h: 0.40 } }
  ],
  rangePct: 15
};
// total = 5.4 + 12.6 = 18.0 g  ->  display "about 18 g", range 15 to 21 g, always labelled "estimate"
```

Boxes are placeholders. The agent must look at the real photo and set them, then confirm with the `?debug=1` overlay (§5.5). Never hard-code the displayed number. Compute it from this table.

### 3.4 Real Dash images to download

Download into `public/images/dash/`, convert to AVIF and WebP with responsive widths (480, 768, 1024), keep originals out of the repo, and write each source URL and the date to `CREDITS.md`. If the agent's network blocks the Dash CDN, stop and ask the owner to download them manually.

Echo gallery (7 images, these become the 7 first-screen slides):

```
https://www.dashglasses.com/cdn/shop/files/slot-01-3d-hero_a0bcb046-7764-4149-9ff3-c2922f5b4811.png?v=1778218045&width=1024
https://www.dashglasses.com/cdn/shop/files/slot-01.png?v=1778175411&width=1024
https://www.dashglasses.com/cdn/shop/files/slot-02_c6f47576-fb28-458c-9e2f-80834d17136a.png?v=1778175411&width=1024
https://www.dashglasses.com/cdn/shop/files/slot-03_c94d65a3-1134-445c-b594-b901290d9fe0.png?v=1778175411&width=1024
https://www.dashglasses.com/cdn/shop/files/slot-04_cef3f928-6f45-42de-81da-2854e041779c.png?v=1778175411&width=1024
https://www.dashglasses.com/cdn/shop/files/slot-05_c3736535-b009-433d-be8b-0df84ae8f15f.png?v=1778175411&width=1024
https://www.dashglasses.com/cdn/shop/files/slot-06_9bd1acc4-61b1-46a9-ae7c-bc0029f06017.png?v=1778175411&width=1024
```

Extra Echo imagery from the same page (inspect each before using):

```
https://www.dashglasses.com/cdn/shop/files/col1_e176877c-dac0-44ea-b865-8d734e83ebac.png?v=1778175439&width=1024
https://www.dashglasses.com/cdn/shop/files/col2_87637c49-b9f2-4056-ae41-cbf6fbd17ee6.png?v=1778175438&width=1024
https://www.dashglasses.com/cdn/shop/files/col3_67807e13-bc29-4200-b3b5-29d5c1aa86cd.png?v=1778175438&width=1024
https://www.dashglasses.com/cdn/shop/files/col4_090e4e88-8396-49d8-a50d-c9dc227d0c48.png?v=1778175439&width=1024
```

Logo (header and footer): `f1_crop.png?v=1742111964` and `f2_crop_no_bg.png?v=1746440842` under the same `/cdn/shop/files/` path.

Rules for these images:
- **Look at every image** before writing its alt text and slide caption. Captions may frame the image for runners but must never claim something the image does not show.
- If an image has a white or opaque background, give it a neutral "stage" panel in dark mode (§4.8). If it is transparent, check both themes.
- Optional: replace up to two slides with the owner's Instagram video stills, keeping 7 in total.
- The product photo from the assignment (Google Drive link) is for the owner's AI image work. It needs a manual download.

### 3.5 Food photo specification

The protein demo must use a **real photograph of real food**.

- **Preferred:** the owner's own phone photo of poha with two boiled eggs. Top-down, daylight, plain table, no people, no logos. Save as `public/images/food/plate-poha-eggs-source.jpg`.
- **Fallback:** a free-licence photograph (Unsplash, Pexels or Wikimedia Commons) of poha with boiled eggs. Record photographer, URL and licence in `CREDITS.md`.
- **Never:** AI-generated, illustrated or emoji food.
- **Prep:** crop to 4:5, 1600 px wide, export WebP at about 80 quality, keep a 480 px thumbnail. Write real alt text, for example "Plate of poha with two halved boiled eggs".
- **Optional second plate:** one with little protein, so the demo can show Echo giving a low number honestly.

### 3.6 Research and market facts allowed on the page

- `research.json` holds real runner quotes with source URL and date. **If it is empty, the quote block is not rendered.** Never write placeholder quotes into the shipped page.
- Allowed with citation text: about 2.5 million people race at least once a year in India, and the Tata Mumbai Marathon draws 65,000+ runners (ThePrint, Mint coverage). Re-verify before use.
- Allowed in the compare table: Oakley Meta Vanguard launched in India in February 2026 at Rs. 52,300, with Garmin and Strava integrations (launch coverage). Re-verify before use.

### 3.7 Dash Actions (SDK) facts

From https://www.dashglasses.com/pages/developers and the assignment brief. Re-open the page before launch.

| Fact | Value |
|---|---|
| Name | Dash Actions, the developer layer on top of Dash Glasses |
| Inputs | Camera (V3), microphone, physical buttons, motion sensors |
| Outputs | Open-ear speakers for conversational audio |
| Can connect to | Gmail, Slack, Notion or any API |
| Build styles | Claude Code or drag-and-drop interfaces |
| Status | Early development, developer waitlist, direct support for early developers |
| Brief says | SDK and AI platform gives text, voice and vision AI; text interface; deploying to live customers is out of scope |
| Not found | A public package name, API reference, auth method or sample code |

Our app touches three of these: the microphone (voice), the camera (one still photo, no live video) and the open-ear speakers (reply). It also triggers an action on the phone. It does not use buttons or motion sensors.

---

## 4. Part A: design.md

### 4.1 Principles

1. **Uncluttered.** Seven sections. One idea per screen. If a block does not help a runner decide, delete it.
2. **One memorable thing.** The protein demo. Everything else stays quiet.
3. **Product first.** Real Echo images do the selling. No stock lifestyle filler.
4. **Honest.** Concept labelled, estimates labelled, claims sourced.
5. **Calm motion.** Motion answers a tap or reveals one thing. No fade-up on every block.

### 4.2 Reading Dash's brand

Dash's pages use a near-black theme colour (`#171717`), a single red mark (the "dash" on the temple), product images on clean fields, and a Shopify-style product gallery with a thumbnail strip. We keep the red as our one accent and the dark/light neutral base, and we use our own type, layout and words, so the page feels like part of Dash without cloning it.

### 4.3 Tokens

Colour (light and dark, both required):

| Token | Light | Dark | Use |
|---|---|---|---|
| `--bg` | `#F7F5F2` | `#121212` | page |
| `--surface` | `#FFFFFF` | `#1C1C1C` | cards, sheets |
| `--stage` | `#EDEAE5` | `#232323` | product image panel |
| `--ink` | `#171717` | `#F4F2EE` | text |
| `--muted` | `#5F5C57` | `#A8A5A0` | secondary text |
| `--line` | `#E4E0DA` | `#2E2E2E` | borders |
| `--accent` | `#D9232A` | `#FF5A5F` | buttons, marks |
| `--on-accent` | `#FFFFFF` | `#121212` | text on accent |
| `--sun-a` / `--sun-b` | `#FFB347` / `#FF5E62` | same | hero scene and demo glow only |

Contrast checks: white on `#D9232A` is about 5:1. `#121212` on `#FF5A5F` is about 6:1. Do not put white on the dark-mode accent, and do not use the accent for small body text.

Type (self-host variable fonts via `@fontsource-variable`):
- Display and headings: **Bricolage Grotesque**, weights 700 to 800, tracking -0.03em.
- Body and UI: **Instrument Sans**, 400 to 600.
- Scale (mobile / desktop): display 36 / 64, h2 28 / 40, h3 20 / 24, body 16 / 17, small 14, caption 12. Line height 1.05 for display, 1.55 for body. Line length under 70 characters. Sentence case everywhere. No all-caps labels, no eyebrow above every heading, no single accented word in a headline.

Space, shape, depth:
- 4 px base. Section padding 56 px mobile, 96 px desktop. Content max-width 1120 px, text blocks 560 px.
- Radius: 24 px media stages, 16 px cards and sheets, 12 px buttons, 999 px chips.
- Depth by borders and surface colour. A shadow only on the bottom sheet and sticky bar.

Motion tokens:
- Durations: `--dur-1: 150ms`, `--dur-2: 280ms`, `--dur-3: 600ms`.
- Easing: `--ease-out: cubic-bezier(.2,.8,.2,1)`, `--ease-spring: cubic-bezier(.34,1.56,.64,1)`.
- Animate only `transform` and `opacity`.

### 4.4 Layout and sections

Seven sections, in order.

**1. Hero (first screen).** Mobile:

```
+----------------------------+
| dash.            [theme]   |  wordmark, theme toggle, no cart
| +------------------------+ |
| |   slide 1 of 7 (4:5)   | |  swipe, real Echo images
| +------------------------+ |
|  o o o o o o o             |  dots, active one stretches
|  Run without stopping.     |  H1
|  Just say "Hey Echo."      |
|  One-line description      |
|  Rs 14,999  Rs 24,999 40%  |
|  [        Buy now        ] |
|  Ships 24h . 7-day . 6-mo  |  trust row, one line
+----------------------------+
```

Desktop: two columns. Gallery left (large slide plus vertical thumbnail rail, echoing Dash's gallery). Copy, price and Buy now right, sticky while the gallery scrolls.

**2. Problem.** "Every run has the same three interruptions." Three plain statements with a left rule. Below, the research quote block (hidden when `research.json` is empty) and one sourced stat line.

**3. Protein demo (centrepiece).** Full-width stage on mobile, split on desktop: the real plate photo in a viewfinder frame on one side, the conversation and answer on the other. Spec in §4.6.

**4. Your day, hands-free.** Three beats on a thin vertical line: 5:30 log the run by voice, 8:00 check the plate (links up to the demo), 9:00 pm recovery reminder. Each beat is a small phone-notification mock built in CSS, no photos.

**5. Why Echo suits a run.** Six proof tiles, each tied to a runner's worry, each with a real Dash image crop or an outline icon: open-ear, 8MP camera, sweat and rain, up to 8 hr, prescription lenses, dual mics.

**6. Compare and FAQ.** A three-row table (Echo vs Oakley Meta Vanguard) with an honest "best for" row, then four FAQ items in native `<details>`.

**7. Final CTA.** Repeat price and Buy now, the refer-a-friend line, trust strip (free shipping, 7-day replacement, 6-month warranty, COD), footer with concept disclaimer and a link to the official Dash page.

Persistent: a sticky Buy now bar appears after the hero button leaves the viewport and hides again at the final CTA.

### 4.5 Components

Header, ThemeToggle, Slider (scroll-snap, dots, desktop thumbnail rail), PriceBlock, BuyButton, TrustRow, PainStatement, QuoteCard, ProteinDemo (Stage, Viewfinder, DetectionPin, WaveformBars, Counter, ReplyBubble, PhoneToast, Controls), DayBeat, FactTile, CompareTable, FaqItem, StickyBuyBar, DemoCheckoutSheet, Footer.

### 4.6 Motion and the protein demo

**Motion modelled on Dash.** In step 2 the agent opens the Dash homepage and Echo page in the browser subagent, records the behaviour, and logs timings and easings in `docs/dash-motion-notes.md`. Likely candidates to study: header behaviour on scroll, hero slide transitions, gallery slide and thumbnail sync, hover states on buttons and cards, and how product blocks reveal on scroll. Recreate the feel with original code. Keep our budget: one hero entrance, slider transitions, sticky bar slide-in, theme switch fade, the protein demo, and count-up. No other scroll reveals.

**Protein demo timeline** (total about 8 s, plays once when 60% visible, replayable):

| t (ms) | State | What happens |
|---|---|---|
| 0 | Idle | Real plate photo in a rounded viewfinder with corner brackets. Caption: "Tap the glasses and say it." |
| 0 to 600 | Wake | Mic ring pulses once. Brackets breathe. |
| 600 to 2200 | Listen | Waveform bars animate. The user line types out: "Hey Echo, tell me the protein in this." |
| 2200 to 2600 | Capture | Brackets tighten, 120 ms white flash, chip "Photo taken", thumbnail snaps to a corner. One still photo only. |
| 2600 to 3600 | Analyse | One scan line sweeps the plate. |
| 3600 to 4600 | Detect | Pins and boxes spring in over each item with name and grams, for example "Poha, about 180 g" and "Boiled egg x2, about 100 g". |
| 4600 to 5600 | Answer | The counter rises from 0 to the computed total (18 g). Tag "estimate, 15 to 21 g". A split bar shows eggs versus poha. |
| 5600 to 7200 | Reply | Echo bubble types: "About 18 grams of protein, mostly from the two eggs. That's an estimate." A small speaker waveform plays beside it. |
| 7200 to 8000 | Action | A phone toast slides in: "Logged to breakfast: about 18 g protein". |

Behaviour rules:
- Label always visible: "Concept demo. Scripted, not live AI."
- Audio is **off by default**. A speaker button reads the reply with the browser's speech synthesis only on tap. If unavailable, hide the button. Captions are always shown.
- Controls: Replay, Pause. Optional "Try another plate" shows the low-protein plate.
- Reduced motion: no flash, scan, typing or spring. Show the final state with the steps listed as static text and a Play button.
- Layout never shifts. Stage uses a fixed 4:5 aspect ratio and boxes are percentages of that stage.
- Screen readers: the conversation sits in an `aria-live="polite"` region and announces each step once.

### 4.7 Imagery rules

Real Dash images and the real food photo only. No stock people, no AI-generated product shots. Alt text describes what is visible. Hero image is preloaded with `fetchpriority="high"`. Everything below the first screen is lazy-loaded.

### 4.8 Light and dark mode

- Default to the system setting. A header toggle switches and persists the choice.
- An inline script in `<head>` sets `data-theme` before first paint to avoid a flash.
- All colours come from tokens. No hard-coded colours in components.
- Product images sit on `--stage` panels, so opaque and transparent images both work.
- The theme change fades background and text over `--dur-2`. It is skipped under reduced motion.
- Check every section, the demo, the sheet and the sticky bar in both themes at all four viewports.

### 4.9 Accessibility baseline

WCAG 2.2 AA. Visible focus ring (3 px accent outline, offset 3 px). Touch targets at least 44 px. Semantic landmarks. One H1. FAQ via `<details>`. The bottom sheet traps focus, closes on Escape and returns focus to its trigger. No information carried by colour alone.

---

## 5. Part B: architecture.md

### 5.1 Stack

| Layer | Choice | Why |
|---|---|---|
| Build | Vite + React 18 + TypeScript | Static output, instant deploys on free Netlify or Vercel, small bundle |
| Styling | Plain CSS with custom properties (`tokens.css`) and per-component CSS modules | No framework weight, full control of both themes |
| Fonts | `@fontsource-variable/bricolage-grotesque`, `@fontsource-variable/instrument-sans` | Self-hosted, no third-party requests |
| Images | `sharp` script to AVIF and WebP at 480, 768, 1024 | Small, responsive |
| Motion | CSS transitions and keyframes, plus a small timeline hook for the demo | No animation library needed |
| QA | Playwright (screenshots, both themes), axe-core, Lighthouse CI | Evidence for the walkthrough |
| Not used | UI kits, Tailwind, analytics, payment SDKs, cookies | Keeps page light and compliant with "no real payments" |

### 5.2 Folder structure

```
/
  AGENTS.md              one line: read main.md first
  main.md
  CREDITS.md             every image source, photographer, licence, date fetched
  docs/
    decisions.md         choices and reasons (supports "own the output")
    dash-motion-notes.md observations from dashglasses.com
  echo-app/              proposed Echo app spec: intents, prompts, JSON schemas (see 5.9)
  scripts/
    fetch-images.mjs     downloads Dash images, writes CREDITS.md
    optimise-images.mjs  sharp pipeline
  public/
    images/dash/         processed Dash images
    images/food/         plate photo (cropped 4:5) and thumb
  src/
    main.tsx  App.tsx
    styles/tokens.css  base.css
    data/facts.ts        verified product facts with source and date
    data/nutrition.ts    plates, items, boxes, sources
    data/research.json   real runner quotes (may be empty)
    data/copy.ts         every string from section 8
    echo/                adapter contract, mock adapter, SDK adapter stub (see 5.9)
    hooks/useTheme.ts  useInView.ts  useTimeline.ts  useReducedMotion.ts
    components/          Header, ThemeToggle, Slider, PriceBlock, BuyButton,
                         TrustRow, PainStatement, QuoteCard, ProteinDemo/*,
                         DayBeat, FactTile, CompareTable, FaqItem,
                         StickyBuyBar, DemoCheckoutSheet, Footer
  tests/                 playwright specs
  netlify.toml  vercel.json
```

### 5.3 Data layer

- `facts.ts` is the only place a price, battery figure or policy appears. Each entry has `value`, `sourceUrl`, `checkedOn`. Components read from it, never hard-code.
- `nutrition.ts` follows §3.3. The displayed protein number is computed.
- `research.json`: `[{ "quote": "", "who": "", "sourceUrl": "", "date": "" }]`. Empty array means the block is not rendered.
- `copy.ts` mirrors §8 so copy edits never touch components.

### 5.4 State

| State | Where | Notes |
|---|---|---|
| Theme | Context plus `data-theme` on `<html>` | Inline head script sets it before paint. Storage wrapped in try/catch. |
| Slide index | Local in Slider | Scroll-snap is source of truth, dots and thumbs follow |
| Demo | `useReducer` state machine | See §5.5 |
| Sheet open | Local in App | Pushes a history state so Back closes it |
| Sticky bar | IntersectionObserver on the hero Buy now and final CTA | |

### 5.5 Protein demo engine

States: `idle, wake, listen, capture, analyse, detect, answer, reply, action, done, paused`. Events: `PLAY, PAUSE, RESUME, REPLAY, SKIP_TO_END`.

Drive the sequence from one timeline array (`{ state, startMs, endMs }`) and a single elapsed-time clock via `requestAnimationFrame`, not chained timeouts. This makes pause, resume and replay reliable. Pause on `visibilitychange` hidden or when less than 30% of the stage is visible. Cancel the clock on unmount. The demo never hard-codes results. It calls `EchoAdapter.analysePlate()` and renders what comes back (§5.9).

Debug mode: `?debug=1` draws every detection box with its label and shows nudge controls for x, y, w, h. It logs the final JSON to the console so the owner can paste it into `nutrition.ts`. The flag is ignored in production builds unless the URL includes it, and adds nothing to the default bundle path.

### 5.6 Milestones and acceptance criteria

| # | Milestone | Done when |
|---|---|---|
| M1 | Scaffold: Vite app, tokens, fonts, no-flash theme, header and toggle | Light and dark switch with no flash. Lighthouse runs. |
| M2 | Assets: images downloaded and processed, food photo prepared, `CREDITS.md` written | All 7 gallery images load locally, each with real alt text |
| M3 | Hero: slider, price, Buy now, trust row, sticky bar, demo sheet | First screen at 390 px matches §4.4 and the brief's exact structure |
| M4 | Problem section and research hook | Block hides when `research.json` is empty |
| M5 | Echo adapter layer (§5.9) and `echo-app/` spec, then the protein demo on top of it with state machine, debug overlay, accessibility | Demo runs through `MockEchoAdapter`, its output validates against the `PlateAnalysis` schema, all states in the §4.6 table work, boxes align on the real photo, reduced-motion path works |
| M6 | Day, Why Echo, Compare, FAQ, Final CTA, Footer | Every string comes from `copy.ts`, every fact from `facts.ts` |
| M7 | Motion pass using `dash-motion-notes.md` | Only the motions listed in §4.6 exist |
| M8 | QA and ship: Playwright shots in both themes at 360, 390, 768, 1280, axe, Lighthouse, deploy | §9 fully checked |

Commit after every milestone, and make each one deployable.

### 5.7 Build, budgets and hosting

- Commands: `npm install`, `npm run build`, output `dist/`. Netlify: build `npm run build`, publish `dist`. Vercel: framework Vite, output `dist`.
- Budgets (mid-range Android on 4G): LCP under 2.5 s, CLS under 0.1, INP under 200 ms, first-screen JavaScript under 120 KB gzipped, hero image under 120 KB. Lighthouse mobile: performance 90+, accessibility 95+.
- Headers: hashed assets `Cache-Control: public, max-age=31536000, immutable`. HTML `no-cache`. Add `X-Content-Type-Options: nosniff`.
- CSP: self-only for scripts, styles, images and fonts, with `img-src 'self' data:`. The theme script must be a tiny external file or hashed so CSP stays strict.
- Head: title, description, `theme-color` for both schemes, Open Graph and Twitter image from slide 1, canonical optional.
- No cookies, no trackers, no third-party requests. Everything is hosted locally.
- Links must work without login. Share only the hosted URL.

### 5.8 Test plan

Playwright: screenshot every section in both themes at four widths. Interaction tests for slider, sticky bar, sheet focus trap, theme persistence, demo play, pause and replay. axe-core on each state. Lighthouse CI on the built page. Manual: the Instagram in-app browser on a real phone, iOS Safari and Android Chrome.

### 5.9 Dash Actions SDK integration

**Decision: SDK-shaped, not SDK-dependent.** The hosted page is static and cannot run on the glasses, so it never calls a real SDK. It runs the demo through an adapter whose contract mirrors the capabilities in §3.7. When the SDK docs arrive, one file changes.

**Step 0 for the agent:** open the Developers page, then ask the owner for SDK docs, package name, auth method and any sample code. If the owner has none, continue with the mock and say so in `docs/decisions.md`. Never guess SDK names.

**Adapter contract** (our own names, not Dash's):

```ts
// src/echo/types.ts
export type EchoEvent =
  | { type: "wake" }
  | { type: "utterance"; text: string }
  | { type: "photo"; imageRef: string };            // one still, never a video stream

export interface PlateItem {
  name: string; grams: number; proteinG: number;
  box: { x: number; y: number; w: number; h: number };
}
export interface PlateAnalysis {
  items: PlateItem[];
  totalProteinG: number;
  rangeG: [number, number];
  confidence: "low" | "medium" | "high";
  notes?: string;
}
export type PhoneAction =
  | { type: "log"; category: "run" | "meal"; payload: Record<string, unknown> }
  | { type: "reminder"; at: string; text: string };

export interface EchoAdapter {
  readonly kind: "mock" | "dash-actions";
  listen(): AsyncIterable<EchoEvent>;
  analysePlate(imageRef: string): Promise<PlateAnalysis>;
  speak(text: string): Promise<void>;                        // open-ear audio out
  perform(action: PhoneAction): Promise<{ ok: boolean }>;    // action on the phone
}
```

**Implementations**
- `MockEchoAdapter` (default, used on the hosted page): scripted. It computes `PlateAnalysis` from `nutrition.ts`, waits for the timeline durations, and returns `kind: "mock"`.
- `DashActionsAdapter` (stub): every method throws "SDK docs not provided". The file header lists what it needs: package name, auth, how a skill or action is registered, how a photo is returned, how replies are spoken, how phone actions are triggered. Fill it in only from real docs.
- Secrets never reach client code. A real integration would need a server or function owned by the owner, which the brief puts out of scope.
- Debug mode (`?debug=1`) shows a small "mock adapter" badge. The page footer and FAQ state that the demo is scripted.

**`echo-app/` (SDK-agnostic app definition, written by the agent)**
- `spec.md`: the coach's role and tone; three intents with trigger phrases (log a run, tell me the protein in this, set a recovery reminder); required inputs; reply style (short, number first, always "estimate"); safety rules (no medical advice, no photos of people, ask to retake when unsure); fallbacks.
- `schemas/`: `plate_analysis.json` (matches `PlateAnalysis`), `log_run.json`, `reminder.json`.
- `prompts/plate-vision.md`: vision prompt that identifies visible foods, estimates grams with uncertainty, returns JSON only, states low confidence when unsure, and ignores people.
- `examples.md`: five example dialogues, including two failures (blurry photo, non-food photo).

The developers page says Dash Actions apps can be built with Claude Code or drag-and-drop tools. If the owner joins the early-access list, `echo-app/` is ready to hand over.

---

## 6. Part C: userflow.md

### 6.1 The user (working hypothesis)

A metro runner or cyclist, around 25 to 40, who trains several days a week, wears earbuds or checks a phone on runs, and sees a reel in their feed. This is a hypothesis to test with the research quotes, not a proven profile.

### 6.2 Entry points

Instagram reel link with `?utm_source=instagram&utm_medium=reel`, a story link, or a shared link from a friend. Most arrive on a phone, inside Instagram's in-app browser, on a mobile connection.

### 6.3 Main flow

```mermaid
flowchart TD
  A[Instagram reel] --> B[Tap link in bio]
  B --> C[Hero: 7 slides, heading, Buy now]
  C -->|swipe| C
  C -->|Buy now| S[Demo checkout sheet]
  C -->|scroll| P[Problem]
  P --> D[Protein demo]
  D --> Y[Your day]
  Y --> W[Why Echo]
  W --> F[Compare and FAQ]
  F --> Z[Final CTA]
  Z -->|Buy now| S
  S -->|Close| C
  S --> N[Demo only confirmation text]
```

### 6.4 Demo flow

```mermaid
stateDiagram-v2
  [*] --> Idle
  Idle --> Wake: play or 60 percent visible
  Wake --> Listen
  Listen --> Capture
  Capture --> Analyse
  Analyse --> Detect
  Detect --> Answer
  Answer --> Reply
  Reply --> Action
  Action --> Done
  Done --> Idle: replay
  Wake --> Paused: pause or tab hidden
  Listen --> Paused: pause or tab hidden
  Paused --> Wake: resume
```

### 6.5 Screens and states

| Screen or state | Entry | Exit | Notes |
|---|---|---|---|
| Hero | Page load | Scroll, Buy now | Slide 1 is the largest image on screen. No autoplay slider. |
| Demo checkout sheet | Any Buy now | Close, Escape, backdrop, Back | No inputs. Shows item, price, free shipping, COD, demo note. |
| Sticky bar | Hero Buy now leaves view | Final CTA enters view | Same label and price |
| Demo, idle | Section enters view | Play, 60% visible | Shows plate photo and prompt |
| Demo, running | Play | Done, pause | Aria-live announces steps |
| Demo, done | End of timeline | Replay | Final state stays on screen |
| Reduced motion | OS setting | Play | Final state plus static steps |
| Quote block | `research.json` has items | Never | Not rendered when empty |

### 6.6 Micro-copy for states

Sheet title: "Demo checkout". Sheet note: "Demo only. No payment is taken and no order is placed." Close: "Close". Demo buttons: "Play demo", "Pause", "Replay", "Listen". Label: "Concept demo. Scripted, not live AI." Image error: show the stage colour and the alt text. Toast: "Logged to breakfast: about 18 g protein".

### 6.7 Deep links

`#demo` jumps to the protein demo. `#faq` jumps to the FAQ. Plain hashes only. Keep UTM parameters intact.

### 6.8 Success measures (for the walkthrough, not for tracking)

A first-time visitor can say what Echo does for runners within 5 seconds of landing. The Buy now button is visible at every scroll depth. The demo finishes in about 8 seconds and can be replayed. The page works with images blocked, with reduced motion, and in both themes.

### 6.9 Echo-side flow (what the proposed app does on the glasses)

```mermaid
sequenceDiagram
  participant R as Runner
  participant G as Echo glasses
  participant A as Echo app (concept)
  participant P as Phone
  R->>G: "Hey Echo, tell me the protein in this"
  G->>A: wake word and utterance
  A->>G: request one still photo
  G->>A: photo (no video stream)
  A->>A: vision AI returns PlateAnalysis JSON
  A->>G: spoken reply through open-ear speakers
  A->>P: log entry (action on the phone)
  P-->>R: toast "Logged to breakfast"
```

The web demo plays this same sequence through `MockEchoAdapter`.

---

## 7. Part D: edgecases.md

### 7.1 Assets and network

| Case | Risk | Handling | Test |
|---|---|---|---|
| Dash CDN blocks or throttles the agent | No product images | Stop and ask the owner to download manually into `public/images/dash/` | Build with local files only |
| Dash renames or removes an image | Hot-linked images break | We host copies and list sources in `CREDITS.md` | Disconnect network, reload |
| Image fails to load | Broken icon | Stage colour plus alt text, layout reserved by aspect ratio | Block images in devtools |
| Large PNG sources | Slow LCP | AVIF and WebP, three widths, hero preload | Lighthouse |
| Opaque white image in dark mode | Glaring white box | Neutral stage panel behind images | Dark screenshots |
| Missing or vague alt text | A11y failure | Alt written after viewing each image | axe |
| Web font fails | Layout jump | System fallback with matched metrics, `font-display: swap` | Block fonts |
| Slow 3G or offline | Blank page | Static HTML first, lazy below-fold, readable without JS images | Throttle |

### 7.2 Theme

| Case | Risk | Handling | Test |
|---|---|---|---|
| Flash of wrong theme | Jarring first paint | Inline script sets `data-theme` before paint | Hard reload in both themes |
| JavaScript disabled | No theme logic | CSS `prefers-color-scheme` defaults still apply | Disable JS |
| Storage blocked (in-app browsers, private mode) | Toggle throws | try/catch, keep choice in memory for the session | Block storage |
| Forced colours, high contrast | Lost borders and focus | `forced-colors` rules keep borders and focus visible | Windows high contrast |
| Toggle during the demo | Restart or flicker | Theme change must not reset demo state | Toggle mid-run |
| Print | Dark ink on dark bg | Print stylesheet forces light tokens | Print preview |

### 7.3 Motion

| Case | Risk | Handling | Test |
|---|---|---|---|
| Reduced motion | Nausea, ignored preference | All motion off, demo shows final state with static steps | OS setting on |
| Tab hidden | Wasted battery, desynced demo | Pause on `visibilitychange` | Switch tabs |
| Scroll away mid-demo | Runs unseen | Pause under 30% visible, resume when back | Scroll test |
| Rapid replay taps | Overlapping timers | Single clock, cancel on replay | Spam the button |
| Swipe interrupted | Slider stuck between slides | Scroll-snap with snap-stop | Touch drag |
| Low-end phone | Jank | Only transform and opacity, no layout animation | Throttled CPU |

### 7.4 Protein demo

| Case | Risk | Handling | Test |
|---|---|---|---|
| Boxes misaligned at other sizes | Pins float off the food | Fixed 4:5 stage, boxes as percentages, image cropped 4:5 at prep | Screenshots at 4 widths |
| Owner swaps the food photo | Old boxes wrong | `?debug=1` overlay to realign and print JSON | Swap image, realign |
| Photo fails to load | Empty stage | Show the steps as text with the answer, hide scan and pins | Block the image |
| Number looks falsely precise | Misleading | Always "about" and "estimate" with a range | Copy review |
| Hidden oil, ghee or portion size | Estimate off | Range of plus or minus 15%, disclaimer line | Copy review |
| Health or medical reading | Harm | "Not nutrition or medical advice", no targets or diet instructions | Copy review |
| Low-protein plate | Demo looks rigged | Optional second plate gives a small number honestly | Switch plate |
| Speech synthesis missing | Button does nothing | Hide the Listen button, captions remain | Test in in-app browser |
| Audio autoplay | Blocked and annoying | Audio off by default, only on tap | Test on iOS |
| Screen reader repeats | Noisy | Announce each step once in a polite live region | VoiceOver, TalkBack |
| Text wraps longer than expected | Layout shift | Reserve min-height for typed lines | 200% zoom |
| Shows live video by mistake | Contradicts Echo's limits | Demo takes one still only | Visual review |
| People in the frame | Privacy | Photo contains food only. Copy says Echo is for plates and gear. | Visual review |

### 7.5 Layout and devices

| Case | Risk | Handling | Test |
|---|---|---|---|
| 320 px width | Overflow | No horizontal scroll, wrap the trust row | 320 px shot |
| Landscape phone | Hero too tall | Hero uses `min-height` not fixed `100vh` | Rotate |
| iOS dynamic toolbar | Bad `100vh` | Use `svh` or `dvh`, safe-area insets on bars and sheet | Real iPhone |
| Instagram in-app browser | Odd sticky behaviour, storage and speech missing | Do not rely on storage, speech or hover. Test inside Instagram. | Real device |
| 200% text zoom | Overlap | Fluid type, no fixed heights | Zoom test |
| Tablet and ultra-wide | Stretched layout | Max width 1120 px, centred | 768 and 1920 shots |
| Hover-only affordances | Useless on touch | Every hover has a focus and tap equivalent | Touch test |

### 7.6 Content and claims

| Case | Risk | Handling | Test |
|---|---|---|---|
| Dash changes price or offer | Page lies | Single `facts.ts` with `checkedOn`, footer states the check date | Re-check before submit |
| Battery or weight conflict on Dash | Wrong claim | Use 8 hr, show no weight (§3.1) | Copy review |
| Dash's own claims (rating, #1, lighter than Meta) | Unverified | Do not use, or attribute | Copy review |
| No research quotes yet | Fake proof | Block hidden when empty, never placeholders | Empty file test |
| Quote source or consent | Privacy | Use public quotes with link, or anonymise with permission | Owner check |
| Stats or Vanguard price change | Outdated | Add date and source, re-verify | Re-check |
| Concept mistaken for shipped product | Misleading | "Concept demo" label, FAQ "What works today?" | Copy review |
| Images and logo belong to Dash | Rights | Used only for this assignment, credited in footer and `CREDITS.md` | Footer check |
| Instagram reel shows a different number | Mismatch | Reel overlay must say about 18 g to match the page | Owner check |

### 7.7 Commerce

| Case | Risk | Handling | Test |
|---|---|---|---|
| Any payment field | Breaks the brief | None. No card, phone, address or email inputs. | DOM audit |
| Buy now spam | Stacked sheets | One sheet instance, idempotent open | Spam click |
| Sheet and scroll | Page scrolls behind | Lock body scroll, restore on close | Touch test |
| Back button | Leaves page unexpectedly | Sheet pushes history state, Back closes it | Back test |
| Sticky bar over content | Hides last lines | Bottom padding on the page, bar hides at final CTA | Scroll to end |
| COD mention | Implies a real order | Sheet note says no order is placed | Copy review |
| Price format | Wrong separators | Format as en-IN with the rupee sign | Unit test |

### 7.8 Accessibility

| Case | Risk | Handling | Test |
|---|---|---|---|
| Keyboard use | Slider unusable | Arrow keys move slides, dots are labelled buttons | Keyboard pass |
| Focus lost on sheet close | Disorientation | Return focus to the trigger | Keyboard pass |
| Accent contrast | Low contrast | Follow §4.3 pairs, no accent body text | axe |
| Reading order | Confusing | DOM order matches visual order | Screen reader |
| Colour-only meaning | Missed info | Labels and icons accompany colour | Greyscale view |

### 7.9 Hosting

| Case | Risk | Handling | Test |
|---|---|---|---|
| Case-sensitive paths | Missing files on Netlify or Vercel | Lowercase file names, match imports exactly | Deploy preview |
| Stale cache | Old version shown | Hashed assets, HTML no-cache | Hard reload |
| Strict CSP blocks inline script | Theme flash returns | External or hashed theme script | Console check |
| 404 | Dead end | Simple 404 that links home | Visit a bad URL |
| Link not public | Reviewer can't open | Test in an incognito window | Incognito |

### 7.10 Agent environment

| Case | Risk | Handling |
|---|---|---|
| Network allowlist blocks Dash or fonts | Missing assets | Stop and ask the owner. Never substitute invented images. |
| Browser extension not installed | Cannot inspect Dash | Tell the owner to install it, or proceed from §4.6 and flag the gap |
| Cannot hear audio | Cannot verify speech | Verify captions and button logic, flag audio as manually tested |
| Conflicting information | Wrong facts | Follow §3.1, note the conflict in `docs/decisions.md` |
| Blocked on an owner-only item | Temptation to invent | List it in the plan and ask. No placeholders in the shipped page. |

### 7.11 SDK and Echo-side behaviour

| Case | Risk | Handling | Test |
|---|---|---|---|
| SDK docs unavailable | Agent invents API names | Use the mock, leave `DashActionsAdapter` throwing, log it in `docs/decisions.md` | Grep for unknown SDK imports |
| SDK is early-stage and changes | Rework | Everything sits behind `EchoAdapter`, so only one file changes | Swap adapters in a test |
| Page implies a live integration | Misleading | "Concept demo" label, FAQ explains, no claim of SDK use | Copy review |
| Keys or secrets | Leak | None in client code, none needed | Secret scan |
| Wake word false trigger or miss | Wrong or missing log | Spec: echo back what was understood and offer "undo" | Spec review |
| Speech misheard (accents, Hinglish) | Wrong log entry | Spec: confirm numbers and units once, ask to repeat. Language support is unconfirmed, so do not promise it. | Example dialogues |
| Low-confidence vision (dark, blurry, partial plate) | Wrong protein number | Return `confidence: low`, say so aloud, ask for a retake | Failure examples |
| Photo with no food, or with people | Privacy and nonsense output | Politely decline: Echo reads plates and gear only | Failure examples |
| Photo taken while running | Motion blur | Ask the runner to pause and retake | Spec review |
| Phone disconnected | Action lost | Assumption: queue and sync later. Mark as unconfirmed, say it in the spec only as a requirement for the real SDK to meet. | Spec review |
| Slow reply | Awkward silence | Target under 3 s, a short "Checking" audio cue | Spec review |
| Bystander privacy | Covert capture | Camera fires only on an explicit voice command, one still at a time, never continuous | Spec review |
| Outdoor noise | Misheard commands | Rely on the noise-cancelling mics in the brief, ask to repeat | Spec review |
| Long spoken replies in traffic | Distraction | Replies of two sentences or fewer | Example dialogues |

---

## 8. Copy deck

Use these strings in `copy.ts`. Typographic quotes and apostrophes throughout.

**Header:** "dash." wordmark, "Echo for runners" beside it from 480 px up.

**Hero**
- H1: Run without stopping. Just say “Hey Echo.”
- Line: Dash Echo logs your run, reads your plate and reminds you to recover, hands-free, with your ears open to the road.
- Price: ₹14,999, struck ₹24,999, "40% off"
- Button: Buy now
- Trust row (four separate items, no dot separators): Ships in 24 hrs / 7-day replacement / 6-month warranty / COD available
- Slide captions (adjust each to what the real image shows): 1 Dash Echo on your next run. 2 Open-ear, so traffic stays audible. 3 An 8MP camera for a quick plate photo. 4 Say “Hey Echo” and keep running. 5 Safe in sweat and rain. 6 Up to 8 hours between charges. 7 Wayfarer frame, prescription ready.

**Problem**
- H2: Every run has the same three interruptions.
- You stop to check your phone. Pace gone, rhythm gone, one thumb on an armband.
- Earbuds shut out the road. Bells, horns and scooters arrive before you hear them.
- By evening, the details vanish. Which knee was it? What did you eat? What’s tomorrow’s session?
- Research block title: What runners told me
- Stat line (only if verified): About 2.5 million Indians race at least once a year. [source]

**Protein demo**
- H2: Ask Echo what’s on your plate.
- Sub: A concept for runners. Say it, snap it, get the number.
- Label: Concept demo. Scripted, not live AI.
- User line: “Hey Echo, tell me the protein in this.”
- Echo reply: “About 18 grams of protein, mostly from the two eggs. That’s an estimate.”
- Tag: estimate, 15 to 21 g
- Disclaimer: Protein is an estimate from visible portions. It isn’t nutrition or medical advice.

**Your day**
- H2: Your day, hands-free.
- 5:30 am: “Hey Echo, log 8K easy. Left knee tight. Remind me to foam roll tonight.” Echo: “Logged. Reminder set for 9 pm.”
- 8:00 am: Snap your plate, hear the protein.
- 9:00 pm: “Time to foam roll that knee. Ten minutes.”

**Why Echo**
- H2: Built for the way you run.
- Open-ear speakers: Hear Echo and the traffic together.
- 8MP camera: Photograph a plate or a route board without stopping.
- Sweat and rain safe: Splash and sweat resistant. Don’t submerge.
- Up to 8 hours: Magnetic fast charging cable in the box.
- Prescription ready: Dash fits your lenses and keeps the warranty.
- Dual mics: Noise-cancelling mics for clear voice commands.

**Compare**
- H2: How Echo compares.
- Rows: Price in India: ₹14,999 sale price / ₹52,300 at launch, February 2026. Garmin and Strava sync: Not yet / Yes. Best for: Everyday runners who want voice help at a lower price / Serious athletes who want the full sport kit.
- Note: Check current prices before buying.

**FAQ**
- Does it film people? In this running concept, Echo only photographs your food, gear and route boards. Don’t point it at people.
- What works today? The glasses and the “Hey Echo” assistant are real Dash products. The running app on this page is a proposal built for the Dash partner program. The demo is scripted and shaped like a Dash Actions app, which Dash is still developing.
- Can I wear my power glasses? Yes. Dash fits prescription lenses and keeps your warranty.
- Will it fit me? The wayfarer frame is 138 mm wide and suits medium to large faces best.

**Final CTA**
- H2: Your next run starts hands-free.
- Price block and button as above.
- Line: Refer a friend and you both get 15% off.

**Footer:** Concept page made for the Dash Glasses partner assignment. No payments are taken. Product details are from the official Dash Echo page, checked on [date]. Images and logo belong to Dash Glasses. Food photo: [credit]. Link: See the official Dash Echo page.

**Demo checkout sheet:** Title "Demo checkout". Rows: Dash Echo AI Camera Glasses ₹14,999 / Shipping Free / Payment COD available. Note: Demo only. No payment is taken and no order is placed. Button: Close.

---

## 9. Definition of done

**Brief compliance**
- [ ] First screen has exactly 7 image slides, one heading, one sentence and one Buy now button
- [ ] One niche customer and one problem, visible in the first two screens
- [ ] Product display page, not a spec list
- [ ] No payment, card, phone or address fields anywhere
- [ ] Public link works in an incognito window

**Content and honesty**
- [ ] Every product fact traces to `facts.ts` and §3.1
- [ ] No invented quotes, ratings, testimonials or stats
- [ ] Research block hidden if empty, otherwise real and linked
- [ ] "Concept demo" label visible, FAQ explains what works today
- [ ] The page never claims a live Dash Actions or SDK integration
- [ ] Image, logo and food credits in the footer and `CREDITS.md`

**Design**
- [ ] Seven sections, one accent, two typefaces
- [ ] Light and dark verified at 360, 390, 768 and 1280 px
- [ ] Real Dash images on `--stage` panels, real food photograph, no AI food
- [ ] Motion limited to §4.6 and removed under reduced motion

**Protein demo**
- [ ] Every state in the timeline works and boxes align on the real photo
- [ ] Number is computed from `nutrition.ts` and labelled as an estimate with a range
- [ ] Audio off by default, captions always on, pause and replay work

**Quality**
- [ ] Lighthouse mobile: performance 90+, accessibility 95+
- [ ] axe reports no serious issues, keyboard pass done, focus visible
- [ ] Tested in Instagram's in-app browser, iOS Safari and Android Chrome
- [ ] `docs/decisions.md`, `docs/dash-motion-notes.md` and `CREDITS.md` complete
- [ ] `echo-app/` spec and schemas written, and the demo output validates against the `PlateAnalysis` schema
- [ ] No SDK function names, packages or keys were invented

**Owner to-do before submitting**
- [ ] Add your real plate photo (§3.5)
- [ ] Add real runner quotes to `research.json` (§3.6)
- [ ] Re-check price, battery and offers on the Dash page and update `facts.ts`
- [ ] Make the Instagram reel's protein overlay say about 18 g to match the page
- [ ] Give the agent the Dash SDK docs if you have them, otherwise keep the mock adapter
- [ ] Join the Dash Actions waitlist from the Developers page with your running-coach idea
- [ ] Deploy to Netlify or Vercel and paste the link into the Google Form
