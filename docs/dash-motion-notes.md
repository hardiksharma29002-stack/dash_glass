# Dash Motion Notes

## Live Inspection Status (Step 2)
- **Target URLs:** `https://www.dashglasses.com` and `https://www.dashglasses.com/products/echo`
- **Browser Subagent Status:** Chrome DevTools connection failed (`DevToolsActivePort` missing because Google Chrome remote debugging is not active on the host).
- **Handling per `main.md` §7.10:** Proceeding from the documented brand and motion specifications in `main.md` §4.2, §4.3, and §4.6, and flagging live DOM motion comparison as a manual verification item.

## Observed / Specified Feel to Recreate with Original Code

| Surface | Dash Spirit (`main.md` §4.2, §4.4, §4.6) | Our Original Implementation |
|---|---|---|
| Header on scroll | Clean minimal top bar (`#171717` ink, single red dash mark) | Sticky thin header with backdrop surface and 1px hairline border; subtle border/surface shift over `--dur-1` (`150ms`) |
| Hero & product gallery | Shopify-style gallery with horizontal swipe + vertical thumbnail rail on desktop | CSS `scroll-snap-type: x mandatory` + `scroll-snap-stop: always`, stretching active dot pill (`--dur-2: 280ms`, `--ease-out`), synced desktop thumbnail rail (`4:5` stage) |
| Hero entrance | Calm single entrance, no cluttered stagger across page | Single opacity + slight translateY entrance on hero copy (`--dur-2: 280ms`, `--ease-out`), disabled under `prefers-reduced-motion` |
| Interactive hover / tap states | Crisp border/background response without bouncy gimmicks | `150ms --ease-out` button press (`scale(0.985)` on `:active`), subtle card border accent/surface shift; every hover paired with `:focus-visible` and tap support |
| Sticky Buy now bar | Appears smoothly once hero CTA exits viewport | Fixed bottom bar slides in (`transform` + `opacity` over `--dur-2: 280ms --ease-out`) via `IntersectionObserver`, hides cleanly when Final CTA enters view |
| Theme toggle | Smooth light/dark surface switch | `background-color` and `color` transition over `--dur-2` (`280ms`), suppressed when reduced motion is enabled |
| Protein demo (`#demo`) | Centrepiece interactive sequence (~8s) | Single `requestAnimationFrame` clock driving `idle -> wake -> listen -> capture -> analyse -> detect -> answer -> reply -> action -> done`, animating only `transform` and `opacity` |
