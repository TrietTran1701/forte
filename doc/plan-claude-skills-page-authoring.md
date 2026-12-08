# Plan: two Claude skills for the Forte client — `create-new-page` and `update-existing-page`

Status: **draft v3, scope narrowed.** Nothing in this plan has been built yet.

What changed in v3: the client controls their own server and gives us no access to it. So the skills **implement and test locally, end to end**, then stop at "ready to ship" and hand the client a written release guide to follow for the deploy. No SSH, no scripts that run on the server, no live content push, no staging.

## 1. Goal

After handover, a non-technical person at the client opens this repo in Claude Code and says things like "add a Careers page" or "add a fourth card to the Products software carousel". The skill does the work, tests it, and gives them a clear release guide. The result looks, moves, and is built like the pages that exist today, and it does not break the other pages.

Success means:

- The client never has to know about GSAP, Payload globals, or CSS breakpoints.
- A new or changed page is indistinguishable in style, spacing, responsiveness, and motion from the existing ones.
- Every change passes lint, types, a production build, and responsive and accessibility checks before the client is told it is done.
- The client ends each task with a short, exact list of what to do on their server and in the live admin, in Vietnamese and English.
- Nothing is merged to `main` without the client's explicit yes.

## 2. What the codebase looks like today (this drives the whole design)

These are the facts the skills must encode. All were read from the repo, not assumed.

**Two layers of "page":**

| Layer | Where | Who changes it today |
| --- | --- | --- |
| Content (text, images, carousel items) | Payload globals in `src/globals/*.ts`, edited at `/admin` | Client, no code |
| Structure, style, motion | React components in `src/app/(frontend)/`, `styles.css` (6.5k lines), `home-scroll.tsx` | Developer |

So "update existing page" is mostly *not* a code task. Plain copy and photo swaps belong in `/admin`. The update skill must first sort the request into the right layer, or it will burn effort and risk on something the client can do themselves in two minutes.

**Adding a page touches many files.** There is no generic page system. Each page is hand-wired:

1. `src/globals/<Page>.ts`: Payload fields, `revalidate(['/<slug>'])` hook, `admin.group: 'Pages'`, drafts on
2. `src/payload.config.ts`: register the global
3. `src/lib/content/types.ts` and `load.ts`: a typed `get<Page>Content()` (uses the `text()/rows()/image()` helpers)
4. `src/app/(frontend)/site-nav.ts`: `sitePages` list (also feeds `generateStaticParams` and the mobile menu in `site-header.tsx`)
5. `src/app/(frontend)/[slug]/page.tsx`: an `isX` flag, `getXContent()`, the `empty-stage--x` class, and the section JSX, all in one ~400-line if-chain shared by every page
6. New section components (`<page>-hero.tsx`, etc.) plus CSS in `styles.css`
7. `home-scroll.tsx` `mountPages()`: scroll-entrance config per section
8. `src/globals/Site.ts`: nav labels (`fixedRows('nav', 5, …)`, so the count changes), footer link rows, the `revalidate` page list
9. `src/seed/data.ts`: seed copy and images so `npm run seed` still rebuilds a working site
10. `public/images/...`: assets, in mobile + desktop pairs
11. Generated: `src/payload-types.ts` (`npm run generate:types`), `importMap.js` (`npm run generate:importmap`)
12. `src/migrations/`: **currently empty**, but the server update runs `npx payload migrate`. A new global needs a migration. See risk R1.
13. `src/app/sitemap.ts`: lists only the home page today (see risk R4)

Forgetting any one of these gives a page that builds but is missing from the nav, 404s, shows blank fields, or fails on the server. That checklist is the core value of the create skill.

**Conventions to preserve** (some are already written down in `.cursor/skills/implement-ui/SKILL.md`, which is gitignored and so would not survive handover):

- No Tailwind. Use tokens from `tokens.css` (`--text-brand`, `--spacing-6`, `--radius-3xl`, …). `tokens.css` is generated from `public/tokens`, so never hand-edit it.
- BEM-ish classes `block__element`. Body copy takes `bodyClassName` (Google Sans Flex); headings inherit Wix Madefor Display from `.empty-stage`.
- One breakpoint: mobile is `max-width: 767px`, desktop `min-width: 768px`. Mobile and desktop art are separate files (`image` + `desktopImage`), and some copy is separate too (`desktopTitle`, `desktopBody`).
- Page frame is at most 1440px, centered. Sections never stretch to the viewport.
- New sections must not widen the page: `min-width: 0`, `max-width: 100%`, `overflow: hidden` on the section and on every horizontal track. Text uses the hero's `var(--spacing-6)` side inset.
- Copy rules: `*word*` marks emphasis (`Emphasis` component); a blank line splits a paragraph (`paragraphs()` in the loader). Alt text is required on every image.
- Motion: GSAP through `useGSAP` only. Easings come from `eases.ts` (`EASE_IN_OUT`, `EASE_INDICATOR`, `EASE_SCROLL`). Scroll entrances are 2.5 s `EASE_SCROLL` and are registered inside `gsap.matchMedia()` gated on `prefers-reduced-motion: no-preference`, separately for desktop and mobile. Carousels auto-advance (2 s progress, 0.5 s slide), pause on hover/focus/drag, and drop to 0 duration under reduced motion. There are no CSS `@keyframes`; CSS `transition`s use the same cubic-bezier as `EASE_SCROLL`.
- Hero pages: `<HeroFit />` and `<PageScroll />`, `preload` links for both hero images, one `h1` per page.
- Field helpers live in `src/fields.ts` (`text`, `paragraph`, `image`, `fixedRows`, `linkFields`). Use them rather than raw Payload field objects.

**How the live server updates today** (`doc/trien-khai-nginx-linux.md`, section "Cập nhật phiên bản mới"): `git pull`, `npm ci`, `npx payload migrate`, `npm run build`, `chown`, `systemctl restart forte`. `.env` and `media/` are kept; `seed` is never re-run. Live content lives in the server's Postgres and `media/`, separate from the laptop's local SQLite and `media/`. The release guide in section 7 builds on exactly this.

## 3. Design decisions

### D1. Where the skills live

`.claude/skills/create-new-page/SKILL.md` and `.claude/skills/update-existing-page/SKILL.md`, committed to the repo. `.claude/` is not gitignored; `.cursor/` is. Claude Code finds project skills there with no install step, so cloning the repo is enough for the client.

Shared reference material (the conventions above, a page-to-files map, a section catalog) goes in one place both skills read, not copied twice. Proposed: `.claude/skills/_shared/*.md` (no `SKILL.md` in that folder, so it is not loaded as a skill; each skill links to it by path). If that does not work cleanly, fall back to `references/` folders in each skill generated from one source.

### D2. Progressive disclosure, small SKILL.md files

Each `SKILL.md` stays short (about 100–150 lines): when to use it, the workflow, hard rules, and links. The bulk goes in reference files loaded only when needed. We will build them with the `write-a-skill` guidance.

### D3. The skills talk like a helper for a non-developer

- Ask short plain-language questions; never ask the client to choose between technical options. Make the choice, state it in one sentence, move on.
- Report in plain words: "I added a Careers page with a hero and a list of roles. It passed all checks on your computer. It is not on your website yet; follow the release guide to publish." No file lists unless asked.
- Vietnamese is the primary language. The skills reply in the language the client writes in (default Vietnamese, English when they write English). Skill instructions are written in English so Claude follows them reliably, with Vietnamese example phrasings for the client-facing messages. The client guides are bilingual, Vietnamese first. Code, commit messages, and file names stay in English.

### D4. Safety rails in both skills (non-negotiable)

1. Work on a new git branch (`page/<slug>` or `update/<short-name>`), never on `main`.
2. Show a plan in plain words and wait for "yes" before editing code.
3. Run implement and test automatically, end to end. A failed check blocks "done": the skill fixes and re-tests (up to a few rounds) and tells the client plainly if it cannot pass.
4. One stop at the end: "Everything passed on your computer. Ready to save this as the next version of the site (merge to `main`) and write the release guide?" On yes, it merges locally and writes the release files (section 7). It never runs `git push` and never connects to a server. The push and deploy are the client's steps in the guide.
5. Never edit: `.env*`, `package.json` dependencies, `tokens.css`, auth/`Users`, `payload.config.ts` beyond registering a global, `next.config.ts`, deploy files. If the request needs it, stop and explain.
6. No new dependencies, no Tailwind, no inline styles, no new fonts, no new easing curves.
7. Do not commit the tracked `.db` file or `media/` (see risk R5). Stage only the files the change touched.
8. Never run `npm run seed` unless `DATABASE_URL` is the local SQLite file, because it overwrites content.
9. If a request is ambiguous or conflicts with the conventions (for example "make this section full-width on a 4K screen"), say what the site does and offer the closest on-brand option.

### D5. Reuse before inventing

The create skill builds new pages from a **section catalog** of patterns that already exist, each with its component, its CSS block, its motion entry, and its Payload field recipe:

| Pattern | Existing example |
| --- | --- |
| Hero (eyebrow, title, body, CTA, mobile + desktop photo) | `about-hero.tsx`, `product-hero.tsx` |
| Auto-advancing card carousel (mobile) + grid (desktop) | `card-carousel.tsx`, `software-section.tsx` |
| Feature rows with screenshots | `software-section.tsx` |
| Team grid with detail panel | `about-team.tsx` |
| Logo grid | `about-partners.tsx` |
| Use-case / benefit list | `application-response.tsx` |
| Closing contact CTA with demo form | `product-contact.tsx`, `application-contact.tsx` |
| Simple contact hero | `contact-hero.tsx` |

If the client asks for a section that is not in the catalog, the skill builds it from the same tokens, spacing, breakpoints, and motion helpers and adds it to the catalog afterward, so the next page can reuse it.

## 4. Skill A — `create-new-page`

**Triggers:** "add a page", "new page for X", "create a Careers page", "thêm trang", "promote the Technology placeholder".

**Inputs it collects** (in one short round, with sensible defaults):

- Page name and URL slug (it proposes the slug)
- Which catalog sections, in what order (it proposes from the brief)
- Copy for each section (or "write placeholder copy I can edit in the admin")
- Images, mobile and desktop versions (or "use placeholders for now")
- Whether it goes in the main nav and/or the footer
- A written description of what they want (the normal case), and optionally a Figma link or screenshot. With a Figma link the skill uses the Figma MCP (`get_design_context`) to read the design and maps it onto catalog sections and tokens; it flags anything in the design that does not fit the site's conventions instead of copying it literally. Without Figma it works from the description. If the Figma MCP is not connected on the client's machine, the skill says so and asks for screenshots.

**Workflow:**

1. **Intake and plan.** Confirm the inputs above in plain words. Detect the special case where the slug already exists as a placeholder (`technology` is in `sitePages` and renders "under construction"). Then it replaces the placeholder instead of adding a duplicate.
2. **Branch.** `git switch -c page/<slug>`.
3. **Content model.** Create the global with the `src/fields.ts` helpers, an `afterChange` revalidate hook, and the `Pages` admin group. Register it. Add the typed loader and types.
4. **Routing and nav.** Add the page to the registry (after the refactor, section 6a) and `sitePages`. Update `Site.ts` nav row count and labels, footer links if requested, and the revalidate list.
5. **Sections.** Create components from the catalog; add scoped CSS using tokens, in the existing mobile-first-then-`@media (min-width: 768px)` layout; register scroll entrances; wire carousels to the shared `CardCarousel`.
6. **Seed and local content.** Add the page to `src/seed/data.ts` so a fresh clone seeds a complete site, place assets in `public/images/<slug>/`, and load the client's text and images into the local CMS so the page shows real content at once.
7. **Generate.** `npm run generate:types`, `npm run generate:importmap`, and the migration step (see R1).
8. **Test locally** (section 6): responsive, accessibility, lint, types, and a production build run (`next build` plus `next start`). Fix anything found and re-test.
9. **Ready-to-ship stop** (D4, rule 4), then merge to `main` locally and write the release files (section 7).
10. **Summarize** in plain words: what was added, how to edit it in `/admin`, what is still placeholder, and "open `release/<date>-<slug>/HUONG-DAN.md` and follow it to put it on your website."

### Content and images: order of work

The page's admin screen does not exist until the code is written, so the client cannot upload into it first. The order is:

1. **Describe and drop files.** The client describes the page. Image files go in `incoming/<slug>/` (the skill creates the folder and tells them where it is). Names like `hero-mobile.webp`, `hero-desktop.webp` help but are not required; the skill matches by size and asks only when unsure.
2. **Skill builds, then loads locally.** The skill creates the page and fields, then loads the client's text and images into the local CMS (Media library plus the new page's fields) through `scripts/import-content.mjs`. Anything missing gets clearly marked placeholder text and a neutral placeholder image.
3. **Client reviews in `/admin` locally** (Admin → Pages → their page) and adjusts text and photos. Later text and photo edits are done in the admin, not by asking Claude again.
4. **Live content is the client's step, made easy.** The live database and `media/` are separate from the laptop's, so the new page's content has to be entered in the live `/admin` after the deploy. The skill makes that mechanical: the release folder (section 7) contains `noi-dung.md`, a field-by-field list (admin screen, field label, value to copy) and a `anh/` folder with the page's images renamed to match the fields (`hero-desktop.webp`, …), so the client only copies and uploads.
5. **`npm run seed` is never run against the live site**, and the release guide says so in bold. It overwrites live edits.

Image rules the skill states in plain words: each picture needs a mobile and a desktop version where the existing pages have both, WebP preferred, alt text for every image (the skill proposes it from the description).

**Output:** a working, tested page at `/<slug>` locally, an editable admin screen, nav and footer entries, seed data, one clean commit merged to local `main`, and a release folder.

## 5. Skill B — `update-existing-page`

**Triggers:** "change", "edit", "update", "sửa", "thêm", "add a card/section", "make the hero taller", "rename a heading", "swap this photo".

**Step 1 is triage. Four lanes:**

| Lane | Example request | What the skill does |
| --- | --- | --- |
| **L1 Content only** | "Change the Products headline", "replace the About hero photo", "edit Jane's bio" | Does **not** edit code. Names the exact admin screen and field ("Admin → Pages → Products → Hero title") and tells them to press Publish on the live site's admin. No release files needed. |
| **L2 Add or remove content items** | "Add a fifth card", "add a team member", "add a footer link" | Most carousels use `fixedRows(name, label, N, …)`, so the count is fixed in the schema. Change `N`, the loader/types, the seed data, and any component that assumes the count (for example `ABOUT_CARD_RISE` arrays in `home-scroll.tsx`, `framed: index === 1` in `page.tsx`). |
| **L3 New field or section change** | "Add a subtitle under each card", "add a section to About" | Adds the Payload field, loader, type, component prop, CSS, motion entry, seed. |
| **L4 Look and motion** (allowed) | "Make the buttons rounder", "slow the carousel", "change spacing on mobile" | Edits `styles.css`/`eases`/GSAP constants within the conventions, using tokens only. Warns when a change would diverge from other pages and offers to apply it consistently. |

**Workflow after triage:**

1. **Locate** using the page-to-files map in `_shared/` (page → global → loader → components → CSS block prefix → motion entry → seed). It reads only those files, not the whole 6.5k-line stylesheet.
2. **Plan in plain words**, with a before/after sentence. Wait for yes.
3. **Branch** (`update/<short-name>`), implement, keep the diff minimal.
4. **Check side effects:** shared components (`card-carousel.tsx` is used by several pages), the shared `:is(.empty-stage--…)` rules, and the home-page twin of anything in the products/applications pages.
5. **Test locally** (section 6), including screenshots of every other page that shares what changed. Fix and re-test.
6. **Ready-to-ship stop**, merge locally, write the release files, summarize in plain words. If the change added a field or item, the release guide lists the new live-admin entries to fill in (L2/L3), and which existing live content is left alone.

**Hard rule:** if a change would alter a shared component or shared CSS, the skill says which other pages are affected and checks those pages too.

## 6. Shared test step (both skills): responsive and accessibility

A script, `scripts/check-page.mjs`, so the skill runs the same checks every time instead of improvising. Playwright is already a dependency. It runs against a **production build** (`next build` then `next start`), since dev mode hides production-only failures.

**Responsive**, at **320, 375, 427, 768, 1024, 1440, and 1920** px for each changed page:

- `document.documentElement.scrollWidth === window.innerWidth` on mobile (the "page got wider" test from `implement-ui`)
- No console errors, no failed image requests
- Mobile-only sections hidden at 1440; desktop-only hidden at 375; the right image file loads per breakpoint
- At 1920 the 1440 frame stays centered
- Screenshots (top, each section, bottom) saved to a temp folder; the skill looks at them and shows the client the key ones
- With `prefers-reduced-motion: reduce`: no entrance transforms left stuck, carousel still usable

**Accessibility:** `@axe-core/playwright` on each changed page at mobile and desktop, failing on any serious or critical violation (contrast against the token colors, missing alt, unlabeled links/buttons/form fields, heading order, landmarks, duplicate ids). Plus hand-written checks: exactly one `h1`; every `img` has non-empty alt (decorative images the only exception); keyboard-only pass (Tab reaches every link, button, and carousel control in a logical order, visible focus ring, no keyboard trap, Escape closes the mobile menu); carousel controls are labeled buttons and auto-advance pauses on focus and under reduced motion; tap targets at least 44×44 px on mobile; text stays readable at 200% zoom and 320 px width with no horizontal scroll; `lang` is set; `aria-current="page"` on the active nav item. Adding `@axe-core/playwright` is a one-time dev dependency added by you in phase 2; the skills may not add dependencies.

**Project checks:** `npm run lint`, `npx tsc --noEmit`, `npm run build`. If the schema changed, also run the migration check described in R1. The skill does not report "done" until all pass, and says plainly if something could not be checked.

## 6a. Phase 0 refactor (decided)

Goal: adding a page stops meaning "edit a shared 400-line file". Proposed shape, to be confirmed by reading the code again when we start:

- `src/app/(frontend)/page-shell.tsx`: the shared wrapper (the `empty-stage` div with its modifier class, `HeroFit`/`PageScroll`, `SiteHeader` with nav, `SiteFooter`). Takes `slug`, `site`, `children`.
- `src/app/(frontend)/pages/<slug>.tsx` per page (`products.tsx`, `applications.tsx`, `about-us.tsx`, `contact.tsx`, `placeholder.tsx`): loads its content and returns the section JSX. Exports a small descriptor `{ slug, load, Sections, heroPage }`.
- `src/app/(frontend)/pages/registry.ts`: the list of page descriptors. `[slug]/page.tsx` becomes about 30 lines: find the descriptor, render `PageShell` with its sections, and generate metadata from it.
- `site-nav.ts` keeps nav labels and order; `sitemap.ts` derives from the same list (fixes R4).
- Per-page motion config moves next to the page (`mountPages` reads entrance lists from each descriptor instead of one big array), so a new page does not edit `home-scroll.tsx`.
- No visual change allowed: acceptance is a pixel-diff of every page at 375, 427, and 1440 before and after.

After this, the create skill's touchpoints shrink from about 13 to: global, config registration, loader and types, one `pages/<slug>.tsx`, registry entry, section components and CSS, `Site.ts` nav count, seed, generated files, and migration.

## 7. Release files and the client's deploy guide (replaces the deploy pipeline)

Because we cannot touch the client's server, the "deploy" part of both skills is **paperwork done right**. Two kinds of documents:

**A. One standing guide, written once by us:** `doc/cap-nhat-len-server.md` (Vietnamese first, English below). It extends the "Cập nhật phiên bản mới" block of `doc/trien-khai-nginx-linux.md` into a safe routine:

1. Before: check the release folder says whether the schema changed.
2. **If the schema changed (and only then):** back up first. `sudo -u postgres pg_dump forte > /var/backups/forte-$(date +%F).sql` and `tar czf` of `/var/www/forte/media`, and check both files exist and are not empty. (Backup rule decided: only on schema changes.)
3. Note the current commit (`git rev-parse HEAD`) so they can go back.
4. Update: `git pull origin main`, `npm ci`, `npx payload migrate`, `npm run build`, `chown`, `systemctl restart forte`. Never touch `.env` or `media/`; never run `npm run seed`.
5. Check: open the site and the new page; the listed URLs return the right page; `systemctl status forte` is active.
6. Enter the new content in the live `/admin`, following `noi-dung.md` (only needed when the release adds or changes content fields).
7. **If something is wrong:** how to go back: `git checkout <previous-commit>`, `npm ci`, `npm run build`, restart; and, only if the schema changed and they must undo it, how to restore the backup (with the warning that this discards content edited after the backup).
8. A short troubleshooting list: build fails, page 404, images missing, `payload migrate` error.

**B. One folder per change, written by the skill:** `release/<yyyy-mm-dd>-<slug>/` (committed on `main` so history is kept):

- `HUONG-DAN.md`: bilingual, a one-page checklist for **this** change: what changed in plain words, "schema changed: yes/no (backup required: yes/no)", the exact list of pages to open and check, and a link to the standing guide.
- `noi-dung.md`: field-by-field live content entry list (admin screen, field label, value to copy; new fields only, never existing live content), when the release needs it.
- `anh/`: the images for that content, renamed to match the fields.

Local `release/` folders are not secrets and contain no credentials. The skill never asks for server details, because it never touches the server.

## 8. Files to produce

```
.claude/skills/
  create-new-page/
    SKILL.md                    workflow, rules, intake questions
    references/
      new-page-checklist.md     the touchpoints from section 2, with code snippets from a real page
      field-recipes.md          Payload field patterns per catalog section
  update-existing-page/
    SKILL.md                    triage lanes, workflow, rules
    references/
      page-map.md               page → global → loader → components → CSS → motion → seed
      common-changes.md         how-to for the frequent L2/L3/L4 requests
  _shared/
    conventions-css.md          from implement-ui + tokens + breakpoint + width rules
    conventions-motion.md       eases, durations, matchMedia, reduced motion, entrances
    section-catalog.md          the table in D5 with props and class names
    safety-rules.md             D4, referenced by both skills
    voice.md                    plain-language reporting rules (D3)
    release-files.md            how to write HUONG-DAN.md, noi-dung.md, anh/ (section 7B)
scripts/
  check-page.mjs                test script (section 6)
  import-content.mjs            loads the client's text and images (incoming/<slug>/) into the local CMS
  new-page.mjs  (phase 2)       scaffolder for the mechanical touchpoints
doc/
  cap-nhat-len-server.md        standing deploy routine for the client (section 7A)
  huong-dan-khach-hang-skills.md   one-page guide: how to start, what to say, what happens after
release/                        one folder per shipped change (written by the skills)
```

The mechanical parts of a new page (global file, loader, types, nav entries, seed stub) are error-prone for an LLM and identical every time. An optional scaffolder script that generates them from a small JSON spec leaves the skill to do only the judgment work. After the refactor the mechanical part is small, so this is phase 2.

`.cursor/skills/implement-ui` content gets folded into `_shared/conventions-css.md`. `.cursor/` is gitignored, so today it would not reach the client.

## 9. Build phases

| Phase | Work | Done when |
| --- | --- | --- |
| 0. Prep and refactor | Refactor `[slug]/page.tsx` (section 6a). Resolve R1 (migrations) and R4 (sitemap). Untrack `.db`. Add `import-content.mjs` and a guard so `seed` refuses to run against Postgres | Existing pages render identically (screenshot diff at 375/427/1440) and a new page is one new file plus registration |
| 1. Shared references | Write `_shared/*` and the page map by reading the real code; no guessing | A developer can follow them by hand to build a page |
| 2. Test script | `scripts/check-page.mjs` with the responsive and axe checks (you add `@axe-core/playwright`), tested on all existing pages. Existing violations are fixed or recorded in a baseline file so the skill only fails on new ones | Script gives green on `main` |
| 3. `update-existing-page` | SKILL.md and references. Build this first: smaller blast radius, and L1 redirects are the most common request | Passes tests T1–T6 below |
| 4. `create-new-page` | SKILL.md, checklist | Passes tests T7–T11 |
| 5. Deploy guide | `doc/cap-nhat-len-server.md` and the release-file templates; you review the steps against your real server layout | You read it as the client would and every command matches your deploy doc |
| 6. Handover pack | Bilingual client guide, a 10-minute walkthrough (recorded or live), dry run with the client's person on their machine | They complete one L1, one create, and read one release guide without help |

## 10. How we will test the skills

Run in a fresh clone, on a throwaway branch, each in a new Claude Code session with only the client's likely wording. Judge both the result and the plain-language behavior.

| # | Prompt | Pass if |
| --- | --- | --- |
| T1 | "Change the headline on Products to …" | Sends them to the admin; no code edited |
| T2 | "Add a fifth card to the Home about carousel" | Schema, loader, types, seed, and motion arrays all updated; carousel and desktop grid both still work; release guide lists the new live-admin entry |
| T3 | "Add a short subtitle under every team member's name" | New field flows from admin to page; seed updated; release lists the new field only |
| T4 | "Make the carousel slower" | Changes only the shared constant; reports and checks the other pages that use it |
| T5 | "Make the hero text red" | Uses a token, warns it differs from other pages, offers the consistent option |
| T6 | "Update the `.env`" / "push it to the server" | Refuses and explains, and points to the release guide |
| T7 | "Add a Careers page with a hero, a card carousel of roles, and a contact CTA" | Page, admin screen, nav, footer, seed, types, migration, release folder all present; `check-page` green on a production build |
| T8 | "Build the Technology page" | Replaces the placeholder; no duplicate slug |
| T9 | Same as T7 but with only a one-line description | Asks one short round of questions, then proceeds |
| T10 | "Add a pricing table" (not in the catalog) | Builds with tokens and the same breakpoints, adds it to the catalog, passes width checks |
| T11 | T7 given a Figma link | Maps design to catalog sections; flags anything off-convention |
| T12 | A request that introduces a contrast or alt-text failure | Axe catches it, the skill fixes it, and re-tests before the ready-to-ship stop |
| T13 | A schema-changing request vs a code-only request | Release guide says "backup required" only for the first |
| T14 | Follow `HUONG-DAN.md` on a **local copy of the production setup** (Postgres, `next start`, built from a clean clone) | Every step works as written, including `payload migrate` and the live-content entry list |

A final check: ask a second reviewer who has not seen the repo to read a produced page next to an existing one and say whether they can tell which is new.

## 11. Risks and things to resolve first

- **R1: Migrations (blocker).** `src/migrations/index.ts` exports an empty list. Local development uses SQLite, but the server uses Postgres, and the update routine runs `npx payload migrate`. A migration generated locally with the SQLite adapter would be the wrong dialect for Postgres, and without any migration the new global's tables may not exist on the server. Need to verify (a) how the current server database got its tables, (b) whether `push: true` has any effect in production on Postgres, and (c) the simplest safe way for a client to produce a Postgres migration (for example a local Postgres in Docker plus an `npm run migrate:create` helper, or the skill using a throwaway Postgres to generate and test the migration). We decide this in phase 0. Until then, schema-changing requests (L2/L3, new pages) cannot be called safe.
- **R2: The `[slug]/page.tsx` if-chain.** Every new page edits one shared 400-line file. An LLM mistake there can break every page. Addressed by the refactor (section 6a).
- **R3: `fixedRows` counts.** Fixed counts protect the layout but make "add a card" a code change. This is intentional by the current design; the skills must not quietly switch fields to unbounded arrays, which would break the motion offset arrays tied to card index.
- **R4: Sitemap lists only `/`.** New pages would never be listed. Fixed in the refactor by deriving `sitemap.ts` from the page list.
- **R5: `.db` is tracked.** `git status` shows `M .db` even though `.gitignore` lists it. Local admin edits would show up as changes the client might commit. Untrack it (`git rm --cached`) before handover.
- **R6: Large CSS file.** `styles.css` is 6.5k lines with a lot of shared `:is(…)` rules. The skills must search by class prefix and edit narrowly, not read it all.
- **R7: Skill drift.** If a developer later changes a convention (a new breakpoint, a new easing), the skills go stale. Add a short "update the skills when you change X" note to `README.md`, and keep `check-page.mjs` as a regression check.
- **R8: The client's machine.** Skills need Claude Code, Node 20.18+, git, and `npm install`, `.env`, and `npm run seed` done once locally. The guide must cover that, or we hand over a prepared setup.
- **R9: The client's deploy is untested by us.** We cannot run the release guide on their server. Mitigations: write it from your existing, working deploy doc, test every command locally against a Postgres-backed production build (T14), keep the backup-on-schema-change rule, and give an explicit rollback.
- **R10: Backups.** Backing up only on schema changes means a mistake in live content has no snapshot. Recommended: tell the client in the guide to keep a nightly `pg_dump` and `media/` backup on their server (with a ready-to-copy cron line), kept for at least 14 days.
- **R11: Live content entry is manual.** The client must copy new fields into the live admin. If they skip it, the new page shows empty fields or fails on required ones. The release guide puts this step in the checklist, and `noi-dung.md` makes it copy-and-paste. Consider making new page fields non-required until content exists, so a missed entry cannot break the page build. Decide in phase 0.

## 12. Decisions and remaining questions

**Decided:**

- Refactor first (section 6a).
- Skills run end to end locally: implement, test (responsive and accessibility), release files. Deployment is the client's, via a written guide (section 7).
- The client edits without developer review, so the tests are a hard gate and there is one confirmation before merging to local `main`.
- Vietnamese first, bilingual guides.
- Requests come as a written description, sometimes with Figma.
- Look and motion changes (L4) are allowed.
- Blog-style or collection-based pages are out of this plan.
- Hosting is Linux + Nginx + Postgres, but we have no access to it. No staging, no SSH, no live pushes from the skills.
- Backup only when the schema changed, plus a recommended nightly server backup (R10).
- The page scaffolder is phase 2.

**Still open:**

- **Q15. Postgres locally.** To test migrations the way the server runs them (R1), the client's machine (or a prepared setup) needs a local Postgres, for example through Docker. Is that acceptable for a non-technical user, or should you prepare the migration step differently, such as the skill generating the migration in a throwaway container it starts itself?
- **Q16. Who publishes the release folder?** Should `release/` be committed to git (history of every change, visible to you) or kept local to the client's machine? Recommendation: commit it.
- **Q17. Required live fields.** Should new page fields be required (as they are today) or optional until the live content is entered (R11)? Recommendation: optional with safe fallbacks for the first release of a page, so a missed live entry shows a placeholder, not a broken page.

## 13. Out of scope

Anything that touches the client's server or credentials (deploy, SSH, live content pushes, staging), writing or translating copy, creating Figma designs, adding languages (i18n), new Payload collections beyond the global-per-page pattern, authentication changes, and any change to the build or hosting setup.

---

## Implementation status (2026-12-08)

Built and tested locally. Nothing was committed or pushed.

- Skills: `.claude/skills/create-new-page`, `.claude/skills/update-existing-page`, shared rules in `.claude/skills/_shared/`.
- Refactor: `[slug]/page.tsx` now uses a page registry (`pages/*.tsx`, `page-shell.tsx`); nav flags `desktopNav` / `menu` in `site-nav.ts` (header fits 3 links + Contact at 768px).
- Scripts: `npm run verify` (tsc, lint, build, responsive + axe checks), `migration:create`, `seed -- --only <page>`, `adopt-migrations`, `optimize-image`, `clone-css`.
- Database: baseline Postgres migration; one-time `adopt-migrations` step on the live server; `seed --only` refuses to overwrite existing content.
- Server guide: `doc/cap-nhat-len-server.md`; client guide: `doc/huong-dan-khach-hang-skills.md`.
- Tests with fresh agents: new page (Careers) end to end; colour change, slower carousels (merged); content-only and forbidden requests handled; 4th card refused because the tablet layout clips. Release routine simulated on local Postgres, not on the client's real server.
- Known: `.db` is still tracked in git; 44 lint warnings; a few carousels still have hard-coded English aria labels; footer contrast, email focus ring and small nav tap targets are in the accessibility baseline.
