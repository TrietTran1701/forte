# New page checklist

Worked example: a **Careers** page (slug `careers`) with a hero and a contact call-to-action. Replace names as needed. Do the steps in order. Everything marked **automatic** follows from the steps and needs no edit.

Always branch first: `git switch -c page/careers`.

## 1. Content model: `src/globals/Careers.ts`
Copy the pattern of `src/globals/Contact.ts` / `Products.ts` and use the helpers from `src/fields.ts` (`text`, `paragraph`, `image`, `fixedRows`). Field names are camelCase, labels are plain English for editors. Every image is a pair (`heroImage`, `heroDesktopImage`).
```ts
export const Careers: GlobalConfig = {
  slug: 'careers',
  label: 'Careers',
  admin: { group: 'Pages' },
  access: { read: () => true },
  versions: { drafts: true },
  hooks: { afterChange: [revalidate(['/careers'])] },
  fields: [ text('heroEyebrow', 'Hero eyebrow'), /* … */ ],
}
```
`revalidate` must list the page's URL(s) or editors' changes will not show.

## 2. Register: `src/payload.config.ts`
Add `import { Careers } from './globals/Careers'` and append `Careers` to `globals: [...]`. This is the only edit allowed in that file.

## 3. Types and loader
- `src/lib/content/types.ts`: add `export type CareersContent = { … }` (images are `CmsImage`; a list of slides is `Array<Slide & { desktopImage: CmsImage }>`, copy the exact shape from `ApplicationsContent.idealSlides`).
- `src/lib/content/load.ts`: import the type, add `'careers'` to the `slugs` array, add `export async function getCareersContent()` copying the shape of `getContactContent()` (`text(doc.x)`, `image(doc.y)`, `rows(doc.z).map(...)`).

## 4. Page list: `src/app/(frontend)/site-nav.ts`
**Append at the END** of `sitePages`: `{ slug: 'careers', label: 'Careers', crumb: 'Careers' }`. `label` is the name in the menu and `crumb` the breadcrumb: use the client's own name for the page, in their language. The shared header, footer and form text stay in the site's current language; mention that in the release guide if the page's language differs. Never insert in the middle: the editable navigation labels in the Site admin screen are matched by position.
Automatic: static route, sitemap entry, mobile menu, "Navigation labels" row count and revalidate list in `src/globals/Site.ts`, seeded nav labels.

## 5. Header room at tablet width
The desktop top bar fits three links plus the Contact button at 768px. If the page would be the fourth desktop link, set `desktopNav: false` on its entry (it stays in the mobile menu and footer) and tell the client. Check: `npm run verify` reports `page-wider-than-viewport` at 768 if you get this wrong.

## 6. Section components and CSS
For each section from the catalog:
- **Hero:** `cp "src/app/(frontend)/about-hero.tsx" "src/app/(frontend)/careers-hero.tsx"`, then rename `AboutHero`→`CareersHero` and `about-hero`→`careers-hero` inside it. Then `node scripts/clone-css.mjs --from about-hero --to careers-hero`. Never copy CSS by hand.
- **Reuse** (`ProductContact`, `SoftwareSection`, …): import it in the page file; no new CSS.
- **Every** section root class (`.careers-hero`, and reused ones like `.product-contact` if not already listed) must be in the `:is(...)` list of the rule commented "Sections of an inner page fill the page frame." in `styles.css`. Add `.careers-hero,`.

## 7. Page file and registry
Create `src/app/(frontend)/pages/careers.tsx` modelled on `pages/products.tsx` (see `pages/contact.tsx` for the smallest). Export a `PageDefinition`:
```tsx
export const careersPage: PageDefinition = {
  slug: 'careers',
  hasHero: true,
  stageModifier: 'careers',      // page wrapper class empty-stage--careers
  entrances: { desktop: [...], mobile: [...] },   // optional, see conventions-motion.md
  async describe() { return (await getCareersContent()).heroBody },   // search-result description
  async Sections({ site }) { const careers = await getCareersContent(); return (<> …sections in order… </>) },
}
```
Hero first. For a reused section, copy its `entrances` entries from the page file that already uses it (`pages/applications.tsx` for the swipeable cards, `pages/products.tsx` for feature rows and product tiles) and its accessibility label props (see the catalog). Pass `bodyClassName={bodyFont.className}` (import `bodyFont` from `../fonts`). Then in `pages/registry.ts` import it and append it to `pageDefinitions`.
Automatic: header, footer, frame classes (`empty-stage--hero`), hero-fit, scroll-in player, metadata, `aria-current` in the nav.

## 8. Seed data and photos
- Put photos in `public/images/careers/` (`hero-mobile.webp`, `hero-desktop.webp`, …); this folder is what ships with the code. Convert the client's files from `incoming/careers/` (which stays on their computer, git-ignored; do not delete it): `node scripts/optimize-image.mjs incoming/careers/<file> public/images/careers/<name>.webp` (WebP, same pixel size, never enlarged; add `--width 1440` for a huge desktop picture). Use an existing image from `public/images/` as placeholder where they gave none, and list it in the release guide.
- `src/seed/data.ts`: add `export const careersSeed = { heroEyebrow: '…', heroImage: file('images/careers/hero-mobile.webp', 'Meaningful description of the picture'), … }` (every `image` field is `file(path, alt)`; **write a real alt text** in plain words, never an empty string or the file name. Older seeds use `''` for some pictures and fall back to the file name: do not copy that) and append `['careers', careersSeed]` to the `seeds` array.

## 9. Generate
```bash
npm run generate:types
npm run generate:importmap
npm run migration:create -- add-careers-page    # a new global changes the database: always needed here
```
Commit the new files in `src/migrations/` (a `.ts` and a `.json`; `index.ts` updates itself). A new page's migration only creates the new tables.

## 10. Load the content locally
`npm run seed -- --only careers` (local SQLite). **Never** run plain `npm run seed`. The page is then visible at `/careers` in `npm run dev`, and its text and photos can be edited at `http://localhost:3000/admin`.

## 11. Test and hand over
Stage with explicit paths, never `git add -A`: the new global, `payload.config.ts`, `src/lib/content/*`, `site-nav.ts`, the new components, `pages/<slug>.tsx`, `pages/registry.ts`, `styles.css`, `src/seed/data.ts`, `public/images/<slug>/`, `src/migrations/*`, `src/payload-types.ts`, `src/app/(payload)/admin/importMap.js` if it changed.
`npm run verify -- --paths /careers`, then `npm run verify`. Then the save step in `SKILL.md`.
Release guide for a new page: database changed **Yes** (backup required); command `npm run seed -- --only careers`; one extra line: "Admin → Site → Navigation labels: add a label row for the new page" (the Site screen now expects one label per page; the website itself shows a default label until then); list placeholder content.

## Optional: footer link
Footer links are editable content in the Site screen (`overviewLinks` / `companyLinks`, fixed at 2 rows each). To add one, raise the row count in `src/globals/Site.ts`, add the seed row in `src/seed/data.ts`, and note in the release guide: Admin → Site → add the link row. Do this only if the client asks.

## Promote the Technology placeholder
`technology` is already in `sitePages` (hidden from menus, shows "under construction"). Do steps 1–3 and 6–11 with slug `technology`; in step 4 do **not** append; edit the existing entry: remove `desktopNav: false` and `menu: false` as appropriate (apply step 5), and in `pages/registry.ts` the real page replaces the placeholder automatically. Also remove the `technology` exclusion in `src/app/sitemap.ts`.

## Things that go wrong
| Symptom | Cause |
| --- | --- |
| `/careers` 404 | not in `sitePages`, or the dev server needs a restart after a new global |
| `Missing "careers" content. Run npm run seed.` | step 10 not run |
| Labels in the menu are shifted | page was inserted in the middle of `sitePages` |
| Heading shows `*word*` | that component does not use `Emphasis`; remove the asterisks |
| Section is narrower than the page, with side gaps | root class missing from the `:is(...)` list (step 6) |
| Nothing animates on scroll | `entrances` selector typo (selectors that match nothing are skipped silently) |
| `payload-types.ts` errors | step 9 not run |
