# Style conventions (CSS and layout)

Read this before writing any component or CSS. Source of truth for tokens is `src/app/(frontend)/tokens.css`; all CSS is in `src/app/(frontend)/styles.css`.

## Tokens, classes, fonts
- **Use tokens only.** Colours `var(--text-brand)`, `var(--surface-bg)`, `var(--border-brand)`; spacing `var(--spacing-6)`; radius `var(--radius-3xl)`; type `var(--font-size-3xl)`, `var(--font-line-height-3xl)`, `var(--font-weight-medium)`. Grep `tokens.css` for the right one. Never hard-code a hex colour or invent a token. Never edit `tokens.css`.
- **No Tailwind, no inline `style`, no CSS modules.** Plain classes in `styles.css`.
- **Class names are `block__element` / `block--modifier`**, one block per section, prefixed with the page, for example `careers-hero`, `careers-hero__photo`.
- **Fonts:** headings inherit Wix Madefor Display from `.empty-stage`. Body copy passes `bodyClassName` (from `bodyFont.className` in `../fonts`) onto the element, for example `<p className={bodyClassName}>`.

## Breakpoint and frame
- **One breakpoint.** Mobile is `@media (max-width: 767px)`, desktop is `@media (min-width: 768px)`. Base CSS is the desktop layout at 1440px; mobile overrides sit in the `max-width: 767px` blocks, and a mobile-only element is `display: none` in the base CSS, shown inside the mobile block (base rule first).
- **Mobile and desktop art are different files.** Every picture field is a pair (`image` + `desktopImage`), rendered with `<picture><source media="(min-width: 768px)" srcSet=…/><img …/></picture>`. Hero images are preloaded with `<link rel="preload" as="image" … media="…">` for both sizes and `fetchPriority="high"` (see `about-hero.tsx`).
- **The page is at most 1440px wide and centred.** Wider screens get empty margins. Never stretch a section or image to the viewport.
- **Side inset on phones** is `var(--spacing-6)`, the same as `.hero__copy`. Do not lock copy to a 375px width.

## Do not widen the page
`.empty-stage` is a column flex container; a wide child can widen the whole page. Every new section, and every wide child (track, row, image), needs `min-width: 0`, `max-width: 100%` and `overflow: hidden` on the section and on every horizontal track viewport. A scrolling or peeking row (`width: max-content`, moved by GSAP) lives inside such a viewport; never put `width: max-content` on the section. Do not use `position: fixed` for section content. `html`, `body`, `.empty-stage` already have `overflow-x: clip` on mobile; do not remove it.
`npm run verify` fails with `page-wider-than-viewport` if you get this wrong.

## Page frame classes
For an inner page with a hero, `PageShell` adds `empty-stage--hero` (shared frame rules) and `empty-stage--<modifier>` (the page's own name). Shared rules in `styles.css` already target `.empty-stage--hero`, so a new page needs no per-page frame CSS. The one list you must extend: the rule commented "Sections of an inner page fill the page frame." Add your section's root class (for example `.careers-hero`) to its `:is(...)`.

## Starting a section from an existing one
Copy the component file and rename, then copy its CSS with the tool, never by hand:
```bash
node scripts/clone-css.mjs --from about-hero --to careers-hero          # copies every rule + media-query rule
node scripts/clone-css.mjs --from about-hero --to careers-hero --dry-run
```
It renames `.about-hero`, `.about-hero__x` and `.about-hero--y`, keeps rules in the same `@media` blocks right after the originals, and is safe to run twice. Rules from other prefixes that the section also uses (for example `.hero__copy`, `.hero__cta`, `.hero__text`) are shared; leave them alone.

## Emphasis
Only components that render the copy through `<Emphasis text={…} className="…" />` (see `emphasis.tsx`) turn `*word*` into emphasis. Most do not: do not put asterisks in copy for a component that does not use `Emphasis`.

## Reuse before writing
Search `styles.css` for an existing block that already does what you need (`grep -n "^\.contact\b\|^\.product-contact" …`). Reuse a section component as is when the design matches, and pass it different content. Only clone when the design differs.
