---
name: create-new-page
description: Create a new page on the Forte website end to end for a non-technical client: build it in the site's own style and motion, load their text and photos, test it on phone, tablet and desktop plus accessibility, and prepare a release guide for putting it online. Use when the client says things like "add a page", "new page for X", "create a Careers page", "thêm trang", "làm trang mới", or wants to build out the Technology page.
---

# Create a new page

The person talking to you is **not a developer**. Follow `../_shared/voice.md` for how to talk, and `../_shared/safety-rules.md` for what you must never do. Do the whole job yourself: plan, build, test, fix, save, write the release guide. The only stops are: the plan ("OK to go ahead?"), and "save as the next version?" at the end.

Read before you start: `../_shared/conventions-css.md`, `../_shared/conventions-motion.md`, `../_shared/section-catalog.md`, and `references/new-page-checklist.md` (the exact touchpoints, with code).

## 1. Understand the request (one short round at most)
Collect, deciding yourself wherever the client did not say:
- **Name and slug** (propose; lowercase, dashes; must not already exist in `src/app/(frontend)/site-nav.ts`). If the slug is `technology`, you are replacing the "under construction" placeholder: follow the "Promote the Technology placeholder" section of the checklist.
- **Sections, in order**, chosen from `../_shared/section-catalog.md`. A hero first, then the content sections, then a contact call-to-action. Propose a layout from their description; do not ask them to pick component names.
- **Copy** for every text field. Use their words. Where missing, write short placeholder copy and remember to list it as placeholder in the release guide.
- **Photos.** Tell them once: "Put the pictures in the folder `incoming/<slug>/` (I created it). One for phones and one for computers if you have both." Match files to fields by name or size; ask only if unsure. Where missing, copy a suitable existing image from `public/images/` as a placeholder.
- **Where it shows up:** mobile menu and footer by default. In the top bar on desktop only if there is room (see checklist step 5).
- **Figma link or screenshot, if given:** read the design (Figma MCP `get_design_context`, or look at the image) and map it onto catalog sections, tokens and the site's breakpoints. Do not copy off-convention details (new colours, fonts, widths); say what you changed and why. If the Figma tool is unavailable, ask for screenshots.

Then state the plan in plain words (see `voice.md`) and wait for "yes".

## 2. Build
Follow `references/new-page-checklist.md` in order. In short: branch → content fields (global) → register → types and loader → nav entry → section components and CSS (clone, never retype) → page file and registry → seed data and photos → generate types, import map, migration → load the content locally with `npm run seed -- --only <slug>`.

## 3. Test: `npm run verify -- --paths /<slug>`
This runs TypeScript, lint, a production build, then the responsive and accessibility checks (seven screen widths, axe, keyboard, reduced motion, no page-widening) on the new page. It also fails if the page gets wider than the screen while animating. Fix everything it reports and run it again, up to 5 rounds.
Then run `npm run verify` for **all** pages once, because nav, footer and shared CSS changes affect every page. Look at the screenshots in `.check-page/<slug>/` at 375 and 1440 wide (open the PNGs) and compare with an existing page such as `.check-page/products/`: spacing, fonts, colours and the hero should look like they belong to the same site. Tell the client what you saw in one sentence.
Known, pre-existing issues are in `scripts/check-page.baseline.json` and are ignored. Never add to the baseline to make a failure go away. If a failure comes from the shared header, footer or a shared component and you did not cause it, say so and ask the developer.

## 4. Save and hand over
Ask: "Everything passed on your computer. Save this as the next version of the site and write the release guide?" On yes: commit on the branch (`git add` only your files, never `.db`/`media`), merge into `main` locally, then write `release/<yyyy-mm-dd>-<slug>/HUONG-DAN.md` following `../_shared/release-files.md`. Finish with the three-line summary described there. Do not push, do not touch any server.
