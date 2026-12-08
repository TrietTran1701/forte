# Motion conventions

All motion is GSAP, through `useGSAP` from `@gsap/react`. Do not add CSS `@keyframes`, another animation library, or a new easing curve.

## Easings and timings (single source: `src/app/(frontend)/eases.ts`)
| Name | Use |
| --- | --- |
| `EASE_IN_OUT` | carousel slide (0.5s), hover/drag settle (0.45s) |
| `EASE_INDICATOR` | carousel progress bar fill (2s) |
| `EASE_SCROLL` | scroll-in entrance (2.5s) |
CSS `transition`s on interactive elements use `cubic-bezier(0.48, 0.01, 0.28, 0.99)` (same as `EASE_SCROLL`) for slow fades and `cubic-bezier(0, 0, 0.58, 1)` for quick hover effects (see existing rules in `styles.css`; copy their values, do not invent).

## Reduced motion is mandatory
- Scroll-ins are registered inside `gsap.matchMedia()` under `(prefers-reduced-motion: no-preference)`. Under `reduce`, nothing moves and content simply shows.
- Carousels read `prefers-reduced-motion` and use `duration: 0`.
- Auto-advance pauses on hover, keyboard focus, drag, and when off-screen.
`npm run verify` runs every page once with reduced motion and once with full motion at 375 and 1440px and fails on page-widening or errors during animation.

## Scroll-in entrance for a new page (data only)
Pages do not write GSAP. They list entrances as data in their `pages/<slug>.tsx`, and `PageShell` hands the list to `PageScroll` (`home-scroll.tsx`), which plays them:
```ts
entrances: {
  desktop: [{ trigger: '.careers-roles', box: '.careers-roles__heading',
              lines: ['.careers-roles__pill', '.careers-roles__title', '.careers-roles__lead'],
              items: '.careers-roles__row' }],
  mobile:  [{ trigger: '.careers-roles', box: '.careers-roles__copy',
              lines: ['.careers-roles__eyebrow', '.careers-roles__title', '.careers-roles__body'],
              items: '.careers-roles__card' }],
}
```
- `trigger`: the section that starts it when it scrolls in. `box`: element holding the heading lines (clipped on mobile). `lines`: heading lines top to bottom; each starts lower than the one above, then they pull together. `items`: cards or rows that rise afterwards.
- Selectors that match nothing are skipped silently, so a typo means no animation, not an error. After adding, scroll the page in a real browser or check the `console-error-motion` result of `npm run verify`.
- Hero sections have no entrance (they are on screen at load). A section with no `entrances` entry simply appears.
- To change the rise distances or the 2.5s duration, edit the constants at the top of `home-scroll.tsx`. They are shared by every page: say which pages are affected.

## Carousels
Use the existing `CardCarousel` (`card-carousel.tsx`) or the page-specific carousels (`software-carousel.tsx`, `product-carousel.tsx`, `customers-carousel.tsx`) with new data; do not write a new one. They already provide the progress indicators, drag, pause rules, and reduced-motion handling. Fixed item counts (`fixedRows(..., N)`) are intentional: the entrance offset arrays in `home-scroll.tsx` (`ABOUT_CARD_RISE`, `CARD_RISE`, …) are indexed by card.
