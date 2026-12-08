# Section catalog

Build new pages from these existing sections. "Reuse" means import the component and pass new content. "Clone" means copy the component file and CSS with `scripts/clone-css.mjs` (see `conventions-css.md`) when the design must differ. Components are in `src/app/(frontend)/`. A page's sections are listed in its `pages/<slug>.tsx`; see `pages/products.tsx` for a full example.

Every section on an inner page must have its root class in the `:is(...)` list under "Sections of an inner page fill the page frame." in `styles.css`. Every section with pictures needs a mobile photo and a desktop photo (two fields).

| # | Section | Component · root class | Use when | Content it takes (Payload field helper → prop) | Scroll-in entrance | How to reuse |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | **Hero** | `ProductHero`, `ApplicationHero`, `AboutHero` · `.product-hero` / `.application-hero` / `.about-hero` (all also `.hero`) | Every inner page opens with one | `text` eyebrow, `text` title, `paragraph` body, `text` button label, `image` photo + `image` desktop photo. Button links to `/contact`. | none (on screen at load) | **Clone** `about-hero.tsx` + `--from about-hero --to <slug>-hero`. Plain text only: no `*emphasis*`. |
| 2 | **Contact call-to-action with email form** | `ProductContact` · `.product-contact` | Close a page with "request a demo" | `text` title line 1, `text` title line 2, `paragraph` body, `image` photo + desktop photo. Form comes from `site.demo` (shared). | none | **Reuse** as is. |
| 2b | Contact CTA, variant | `ApplicationContact` · `.app-contact` | Same, different look | `text` eyebrow, `text` title, `paragraph` body, `image` mark + desktop mark. | none | **Reuse** as is. |
| 3 | **Simple contact hero with form** | `ContactHero` · `.contact-hero` | The Contact page only | eyebrow, title, photos; benefits from `site.demo` | none | Do not reuse on other pages. |
| 4 | **Feature rows with screenshots (carousel on phone, stacked rows on desktop)** | `SoftwareSection` · `.software` | Describe 3 features with a screenshot each | `text` eyebrow, `text` title, `text` desktop title, `paragraph` body, `fixedRows(…, 3, [text title, paragraph description, image, image desktop])` | yes: `.software` / `.software__heading` / `.software__row` (desktop), `.software-carousel__card` (mobile) | **Reuse** with 3 items. Different count: see `update-existing-page` lane L2. |
| 5 | **Product tiles (cards on phone, tiles on desktop)** | `HardwareSection` · `.hardware` | Show 2 products with label + description | `text` eyebrow, `text` title, `paragraph` body, `fixedRows(…, 2, [text label, paragraph description, text desktopTitle, paragraph desktopDescription, image, image desktop])` | yes: `.hardware`, `.hardware__heading`, `.hardware__tile`, `.hardware__card` | **Reuse** with 2 items. |
| 6 | **Swipeable cards with photo** | `ApplicationCustomers` · `.ideal` (uses `.ideal-carousel`) | A row of 3 photo cards with title and text | `text` eyebrow, `text` title, `paragraph` body, `fixedRows(…, 3, [text title, paragraph description, image, image desktop])` | yes: `.ideal` / `.ideal__heading` / `.ideal__card` (desktop), `.ideal__copy` / `.ideal-carousel__card` (mobile) | **Reuse** with 3 items. Pass `carouselLabel`, `previousLabel`, `nextLabel` (screen-reader names) when the cards are not customers, for example "Open roles" / "Previous role" / "Next role". Copy the `entrances` from `pages/applications.tsx`. |
| 7 | **Use-case list beside a photo** | `ApplicationResponse` · `.response` | 3 short use cases with icons beside a large photo | eyebrow, title, body (+ desktop title/body), `image` photo + desktop photo, `fixedRows(…, 3, [text title, paragraph description, image icon, image desktop icon])` | yes: `.response`, `.response__heading`, `.response__benefit`, `.response__copy`, `.response__item` | **Reuse** with 3 items. |
| 8 | **Team grid with bio panel** | `AboutTeam` · `.team` | People: management and advisors | See `globals/About.ts` (`members` ×6 with group, name, role, summary, bio, initials, card photo, portrait; heading and label texts) | none | **Reuse** only for another people page, copying the About fields exactly. |
| 9 | **Logo grid** | `AboutPartners` · `.partners` | Investors / partners / customers logos | See `globals/About.ts` (`investors` ×4, `partners` ×3, each `image` logo + `image` desktop logo) | none | **Reuse**; counts are fixed. |

## Reusing a section: three things to check
1. **Screen-reader names.** Some components carry English accessibility labels that describe their original content (for example `aria-label="Software"` in `software-carousel.tsx`, "Previous product" in `product-carousel.tsx`). Where a component offers label props, pass wording that fits the new content. Where it does not, add optional props with the current text as the default (so existing pages do not change) and pass the new ones.
2. **Entrances.** Copy the `entrances` entries for that section's selectors from the page file that already uses it (`pages/products.tsx`, `pages/applications.tsx`). Do not invent selectors.
3. **Content types.** Slide-like content types in `src/lib/content/types.ts` are built by intersection: `Slide & { desktopImage: CmsImage }` (see `ApplicationsContent.idealSlides`). Copy the exact shape the reused component's page uses.

## Choosing for a client's description
- "A page about X with some text and pictures" → Hero + one of 4/5/6 + Contact CTA (2).
- "A list of roles / services / features" → 6 (cards) if photos, 4 (rows) if screenshots, 7 if icons.
- "Our people" → 8. "Our partners / clients" → 9.
- "Contact form" → the Contact page already exists; link to `/contact` instead of a new form.
- Something not in the table (pricing, timeline, FAQ, gallery) → build a **new section** from tokens following `conventions-css.md` and `conventions-motion.md`, and add a row to this table afterwards, so the next page can reuse it. Keep it to the same breakpoint, frame and reduced-motion rules.

## Fixed item counts
`fixedRows(name, label, N, …)` fixes the number of items on purpose (carousel offsets and layouts depend on it). A new page may choose N for its own fields; but a reused section component that was built for N items (for example 3 cards) looks right only with N. If the client wants a different number than the catalog section supports, clone the section and adjust, or pick another section.
