# Page map: where everything for each page lives

Paths are under `src/` unless noted. "Frontend" = `src/app/(frontend)/`. Editor-facing text and photos are Payload **globals** (one per page), edited at `/admin` → **Pages**. A page's look lives in components and `styles.css`.

| Page | URL | Admin screen · global file | Loader (`lib/content/load.ts`) | Where it is built | Sections (component · root class) | Seed key (`seed/data.ts`) |
| --- | --- | --- | --- | --- | --- | --- |
| Home | `/` | Pages → Home · `globals/Home.ts` | `getHomeContent` | `Frontend/page.tsx` (not in the page registry) | hero `.home-hero` · benefit cards `AboutDesktop`/`CardCarousel` `.about` · solution cards `ProductDesktop`/`ProductCarousel` `.product` · customers `CustomersDesktop`/`CustomersCarousel` `.customers` · contact `.contact` | `home` |
| Products | `/products` | Pages → Products · `globals/Products.ts` | `getProductsContent` | `Frontend/pages/products.tsx` | `ProductHero` `.product-hero` · `SoftwareSection` `.software` · `HardwareSection` `.hardware` · `ProductContact` `.product-contact` | `products` |
| Applications | `/applications` | Pages → Applications · `globals/Applications.ts` | `getApplicationsContent` | `Frontend/pages/applications.tsx` | `ApplicationHero` · `ApplicationCustomers` `.ideal` · `ApplicationResponse` `.response` · `ApplicationContact` `.app-contact` | `applications` |
| About us | `/about-us` | Pages → About · `globals/About.ts` | `getAboutContent` | `Frontend/pages/about-us.tsx` | `AboutHero` `.about-hero` · `AboutTeam` `.team` · `AboutPartners` `.partners` | `about` |
| Contact | `/contact` | Pages → Contact · `globals/Contact.ts` | `getContactContent` | `Frontend/pages/contact.tsx` | `ContactHero` `.contact-hero` | `contact` |
| Technology | `/technology` | none (placeholder) | none | `Frontend/pages/placeholder.tsx` | "under construction" block | none |
| Header, menu, footer, "request a demo" form, site title | every page | Pages → Site · `globals/Site.ts` | `getSiteContent` | `Frontend/site-header.tsx`, `site-footer.tsx`, `site-logo.tsx`, `demo-fields.tsx`, `page-shell.tsx` (inner pages) | `.empty-stage__*`, `.footer*`, `.contact__*` | `site` |

## Shared pieces (changing them affects several pages)
| Piece | File | Used by | CSS prefix |
| --- | --- | --- | --- |
| Header + mobile menu | `site-header.tsx` | all pages | `.empty-stage__bar*`, `__menu`, `__panel`, `__compact` |
| Footer | `site-footer.tsx` | all pages | `.footer*` |
| Page frame (inner pages) | `page-shell.tsx` | all inner pages | `.empty-stage`, `.empty-stage--hero` |
| Scroll-in animations | `home-scroll.tsx` (`HomeScroll` for Home, `PageScroll` + each page's `entrances`) | all | shared constants at the top: `SCROLL_SECONDS`, `*_HEADING_RISE`, `*_CARD_RISE` |
| Easings | `eases.ts` | all motion | — |
| Card carousel | `card-carousel.tsx` | Home | `.card-carousel*` |
| Demo (email) form | `demo-fields.tsx` | Home, contact CTAs, Contact page | `.contact__field*` |
| Hero base styles | `styles.css` `.hero`, `.hero__copy`, `.hero__text`, `.hero__cta` | every hero | `.hero*` |
| Colours, spacing, type | `tokens.css` (generated; never edit) | all | `--*` |

## Find the CSS for a section
Search by class prefix instead of reading the whole file:
```bash
grep -n "^\.software\|^  \.software" "src/app/(frontend)/styles.css"
```
Desktop rules come first (base), then `@media (max-width: 767px)` blocks further down for mobile. The same selector may appear in both.

## Content fields at a glance
Fixed-count lists (`fixedRows(name, label, N, …)`): Home `aboutSlides` 3, `productSlides` 3, `customerSlides` 4 · Products `softwareSlides` 3, `hardwareSlides` 2 · Applications `idealSlides` 3, `responseCases` 3 · About `members` 6, `investors` 4, `partners` 3 · Site `nav` (= number of pages), `overviewLinks` 2, `companyLinks` 2, `socialLinks` 2, `demoBenefits` 4. Changing a count is lane L2.
