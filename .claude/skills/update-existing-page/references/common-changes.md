# How to make the common changes

Always: read `../../_shared/conventions-css.md` and `conventions-motion.md` first if you touch styling or motion. Find files with `page-map.md`.

## Change how many items (lane L2)
Lists such as cards, slides, team members are `fixedRows(name, label, N, [...])` in `src/globals/<Page>.ts`. N is enforced as both the minimum and maximum, and layouts and animations are built for N.

1. **Is the layout built for the new number?** Open the component and its CSS. Look for: arrays indexed by position in `home-scroll.tsx` (`ABOUT_CARD_RISE = [432, 528, 776]` has 3 entries; `CARD_RISE` has 4), `index === 1`-style special cases (for example `framed: index === 1` in `pages/products.tsx`), CSS grids with a fixed column count or fixed widths, `[0]`, `[1]`, `[2]` accesses, and **CSS `calc()` that bakes in the count** (for example the About card description width uses `2 * gap` and `612 / 1236` in `styles.css`). A missing entry in a rise array is read as `?? 0`, so a new item silently gets no rise. Desktop CSS starts at 768px, so **tablet widths (768, 1024) are the real limit** for a flexible row whose active card expands. Cards on desktop are usually laid out in one row of N; a phone carousel handles any count.
2. **If it fits** (for example a carousel on mobile with a flexible desktop grid): change N in the global; add/remove the seed items in `src/seed/data.ts`; extend any position-indexed arrays (copy the last value pattern: look at how existing entries step); run `generate:types`. No migration is needed for the count alone (it is validation, not a database column): `npm run migration:create` will say so.
   **Test with the new item present:** `npm run verify` only renders what is in the local database, so it will pass without ever drawing the new item. Back up `.db` first, run `npm run seed -- --only <page-key>` (tell the client), then `npm run build`, and look at 375, 768, 1024 and 1440 (screenshots in `.check-page/`). Restore `.db` afterwards if you abandon the change.
3. **If it does not fit** (anything clipped or cramped at 768 or 1024 counts): say so plainly ("the desktop row is designed for 3 cards; a 4th would need a different layout") and offer: replace one card instead, or build a 2-row layout as a new design (lane L4, larger task). Do not squeeze it in with visual glitches.
4. **Live site:** the live page has N items. After the update, saving that page in the live admin requires the new count. The release guide must list the exact new item (every field and its photos) to add in the admin. Put the photos in `release/<folder>/anh/`.

## Add a field (lane L3)
1. `src/globals/<Page>.ts`: add the field with the helper, as an **optional** field (`required = false`, see `SKILL.md`), in the same group as its neighbours.
2. `src/lib/content/types.ts` and `load.ts`: add the property and read it with `text(doc.x)` / `image(doc.y)` (these return `''` / empty image when missing).
3. The component: add a prop, render it only when it has a value (`{subtitle ? <p>…</p> : null}`), with the class following the section's `block__element` naming. Add CSS next to its siblings using tokens; mobile in the `max-width: 767px` block.
4. `pages/<slug>.tsx` (or `page.tsx` for Home): pass the new prop.
5. `src/seed/data.ts`: add the value (with real alt text for any image).
6. `npm run generate:types`, `npm run migration:create -- add-<what>` (this **does** change the database), commit the migration files.
7. Release guide: database changed **Yes**, plus the new field's text for the live admin. Empty is allowed (optional), so the site keeps working before they fill it in.

## Add a section to an existing page (lane L3)
Pick from `../../_shared/section-catalog.md`. Add its fields to the global (optional, grouped together), loader and types, add the component to the page's `Sections`, add its root class to the `:is(...)` list "Sections of an inner page fill the page frame." in `styles.css`, add `entrances` if it should animate in (`conventions-motion.md`), and add seed values. Photos go in `public/images/<page>/`. Migration yes. On Home (`page.tsx`) there is no registry: edit the page directly and mind `HomeScroll`'s constants.

## Remove a field or section
Rarely requested. Removing a database column loses live content. Prefer hiding it (stop rendering it) and tell the client; only remove the field if they insist, and warn that existing live content in it will be discarded by the migration.

## Look and motion (lane L4)
- **Colours, spacing, radius, type size:** change which token a rule uses (`var(--spacing-8)` instead of `var(--spacing-6)`), never a raw value. If no token fits, tell the client the closest ones and pick the nearer.
- **The client asks for a colour the brand does not use** (for example red headings): say what the site normally does, name the nearest existing token (`--text-brand` blue, `--text-brand-accent` orange, `--text-error` red is the only red), and ask which they want; use a status colour (error, success, warning) only if they confirm. Scope it to the one element they named, not to shared rules. Text on photos: automated contrast checks cannot read the picture, so also look at the 375 and 1440 screenshots and say whether the text is readable.
- **Change on one section only:** edit that section's prefix rules (mobile and desktop blocks). Search: `grep -n "^\.hardware\|^  \.hardware" "src/app/(frontend)/styles.css"`.
- **Change on a shared thing** (header, footer, hero base `.hero*`, `.contact__*`, `CardCarousel`): say which pages share it; either apply everywhere or, if they want only one page, scope it with that page's frame class `.empty-stage--<modifier> .selector`.
- **Slower or faster carousel:** there are several, and desktop and mobile have separate constants. Run `grep -rn "_SECONDS" "src/app/(frontend)"` and change every one that belongs to the carousel the client means. Pause (auto-advance) is `PROGRESS_SECONDS` in `card-carousel.tsx` (mobile benefit/solution/customer cards) and `about-desktop.tsx` (desktop benefit cards); slide time is `SLIDE_SECONDS` in `card-carousel`, `customers-carousel`, `product-carousel`, `software-carousel`, `product-desktop`, `application-customers` and `about-team`. If the client says only "carousels", change pause and slide on all of them and say which in the plan. These are shared across every use of that carousel. Keep reduced motion at 0.
- **Slower or faster scroll-in:** `SCROLL_SECONDS` (2.5) in `home-scroll.tsx`: affects every page. Distances: the `*_HEADING_RISE` / `*_CARD_RISE` arrays.
- **New easing:** not allowed. Choose among `EASE_IN_OUT`, `EASE_INDICATOR`, `EASE_SCROLL`.
- **Turn off an animation:** remove that section's `entrances` entry (inner pages), or its block in `home-scroll.tsx` (Home).
- **Anything that makes one page look different from the others** (a new colour, font, corner style): say so, and offer to apply it consistently or to keep the site's existing style. Let the client decide.

## Footer, menu labels, header text
These are editable content on **Site** (`Admin → Pages → Site`): L1. Their layout is code (`site-footer.tsx`, `site-header.tsx`) and affects every page: run `npm run verify` for all pages.
The number and order of pages in the menu is code (`site-nav.ts`, append only; see `create-new-page`).

## Image sizes and formats
Photos come as a mobile and a desktop file. Use WebP where possible. Existing sizes are the reference (check an existing photo's width and height in `public/images/`); never stretch an image with CSS to fit a different size; ask for the right file instead. Alt text: describe the picture in plain words.
