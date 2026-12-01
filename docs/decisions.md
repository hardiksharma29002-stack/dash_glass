# Architecture & Product Decisions

This log records build decisions and trade-offs made while implementing `main.md` ("Own the output").

## 2026-12-01 — Step 0 & Phase 1 Decisions

1. **Dash Actions SDK (`main.md` §3.7, §5.9):**
   - Verified via live search on `https://www.dashglasses.com/pages/developers` that Dash Actions remains in early development (waitlist, no public npm package, auth mechanism, API reference, or sample code).
   - No owner-supplied SDK docs or keys are present.
   - Decision: Implement the strict `EchoAdapter` TypeScript contract (`src/echo/types.ts`), run the interactive demo via `MockEchoAdapter`, leave `DashActionsAdapter` as an explicit throwing stub, and author complete SDK-agnostic specs and JSON schemas in `echo-app/`. Zero SDK names or keys are invented.

2. **Browser Inspection Gap (`main.md` §0.2, §7.10):**
   - The browser subagent could not connect to Chrome (`DevToolsActivePort` not present; remote debugging not enabled on the user's browser).
   - Decision: Re-verified product pricing, battery, camera, weight conflict, and Dash Actions status via public web index, and built motion systems directly to `main.md` §4.2, §4.3, and §4.6 tokens (`--dur-1`, `--dur-2`, `--dur-3`, `--ease-out`, `--ease-spring`). Flagged live Dash DOM motion diff as an optional visual review check.

3. **Food Photograph Fallback (`main.md` §3.5):**
   - No owner-supplied plate photo was provided in the workspace.
   - Decision: Use real, verified free-licence food photographs from Wikimedia Commons (including `File:Beakfast-poha-boiled-egg.jpg` CC BY-SA 4.0 and a low-protein poha fallback plate for the second demo plate), inspect them visually before writing alt text and setting percentage bounding boxes in `src/data/nutrition.ts`, and log full attribution in `CREDITS.md`.

4. **Runner Research Quotes (`main.md` §3.6, §5.3):**
   - No verified runner quotes were supplied.
   - Decision: Initialize `src/data/research.json` as `[]`. Per §3.6 and §9, the quote block does not render when empty and uses zero placeholders.

5. **Product Truth Conflicts (`main.md` §3.1, §3.2):**
   - Dash's product page lists 44 g in specs vs 40 g in marketing copy, and 8 hr battery vs 10 hr meta description.
   - Decision: Use "up to 8 hours" for battery and omit numeric weight ("light frame" only if needed). Exclude unverified marketing claims ("India's #1", "25% lighter than Meta"), timers, or Dash testimonials.

6. **CSP & Theme Flash Prevention (`main.md` §4.8, §5.7, §7.9):**
   - Avoid `'unsafe-inline'` in strict CSP while eliminating any render-blocking script request on the landing page.
   - Decision: Use a compact SHA-256 hashed inline theme initializer in `index.html` (`'sha256-S5vMhp9gYn76vLRq8IUioGiJgR5jRKM9L7h3Yl30ddE='` in `netlify.toml` and `vercel.json`) so `data-theme` sets before first paint with zero extra RTT, and keep external `/theme-init.js` for `/404.html`.
