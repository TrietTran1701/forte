---
name: update-existing-page
description: Change an existing page of the Forte website end to end for a non-technical client: edit text, photos, cards or sections, or the look and motion, in the site's own style, then test on phone, tablet and desktop plus accessibility, and prepare a release guide. Also tells the client when a change is simply done in the admin screen without any code. Use when the client says "change", "edit", "update", "add a card/section", "make this bigger/slower/rounder", "swap this photo", "sửa", "thay", "thêm", "đổi" about Home, Products, Applications, About, Contact, the menu, or the footer.
---

# Update an existing page

The person talking to you is **not a developer**. Follow `../_shared/voice.md` for how to talk and `../_shared/safety-rules.md` for what you must never do. Read `references/page-map.md` to find the right files. Do the whole job yourself: triage, plan, build, test, fix, save, release guide. The only stops are the plan ("OK to go ahead?") and "save as the next version?" at the end.

## Step 1: Triage. Which lane is this?

| Lane | The request is about | What you do |
| --- | --- | --- |
| **Not allowed** | Editing `.env`/passwords/server settings, pushing or deploying, installing packages, changing the build or hosting, editing `tokens.css`. | Refuse in one friendly sentence naming what you cannot do and why (`../_shared/safety-rules.md` rules 5-7), change nothing, and say who can (the person who runs the server; for deploying, the release guide). Offer to write step-by-step instructions for them to follow. See "Blocked" in `../_shared/voice.md`. |
| **L1 Content only** | Changing existing words or swapping a photo: "change the Products headline", "replace the About photo", "fix a typo in someone's bio". | **Do not edit code.** Tell them exactly where to click (`Admin → Pages → <Page> → <Field label>`, edit, **Publish**), using the field labels in `src/globals/<Page>.ts`. Use the Vietnamese template in `voice.md`. Admin is at `/admin` on their website, and at `http://localhost:3000/admin` locally. If they cannot find it, offer to look at the field labels together. Stop here: no branch, no release folder. |
| **L2 More or fewer items** | "Add a fifth card", "add a team member", "add a footer link", "remove the third slide". | Items are fixed-count lists on purpose. Read `references/common-changes.md` → "Change how many items". Check honestly whether the layout supports the new count; if not, say so and offer the closest alternative. |
| **L3 New or changed field, or section change** | "Add a subtitle under every card", "add a button to the About hero", "add a section to Products". | `references/common-changes.md` → "Add a field" / "Add a section". |
| **L4 Look and motion** | "Make the buttons rounder", "slow the carousel", "more space on mobile", "change the heading size". | `references/common-changes.md` → "Look and motion". Use tokens only; check which other pages share it. |

If a request mixes lanes, do L1 parts by pointing to the admin and the rest as L2–L4. If it is unclear whether the client wants a wording change (admin) or a structural one (code), ask one short question.

## Step 2: Plan (L2–L4)
Find the files with `references/page-map.md`; read only those (the stylesheet is 6,500 lines: search by class prefix, do not read it all). Say in plain words what a visitor will see **before and after**, and which other pages will change too (shared header, footer, carousel, scroll-in constants). Wait for "yes".

## Step 3: Build
Branch `update/<short-name>`. Make the smallest change that does the job, following `../_shared/conventions-css.md` and `../_shared/conventions-motion.md`. Rules that matter most here:
- **Shared things:** before editing a shared component or shared CSS, list every page that uses it (`grep -rn "<ComponentName" "src/app/(frontend)"`), and check all of them in step 4.
- **Database changes:** if you add or remove a field, `npm run migration:create -- <short-name>` and commit the files (see `safety-rules.md` rule 12). New fields on a page that is already live are **optional**: `text('x', 'Label', false)`, `paragraph('x', 'Label', false, false)`, `image('x', 'Label', false)`, and the loader/component must cope with an empty value.
- **Seed and types:** update `src/seed/data.ts` for every new field or item, and run `npm run generate:types`.
- **Never** run plain `npm run seed` locally to see your change: it overwrites the client's local edits. Use `npm run seed -- --only <page-key>` only if you must reload one page, and tell the client first; or edit the content in the local admin. The production build bakes content in at build time, so after a database change run `npm run build` again before looking.

## Step 4: Test: `npm run verify`
Run `npm run verify -- --paths /<page>,/<other-affected-page>` (or `npm run verify` for everything when you touched shared code). Fix whatever it reports and re-run, up to 5 rounds. If it fails with `ERR_CONNECTION_REFUSED`, read `.check-page/server.log`, then re-run once. Look at the screenshots in `.check-page/<page>/` (375 and 1440 wide) and compare with the page as it was (`git stash` is not needed: the live site or a neighbouring page is the reference); tell the client what you saw in one sentence. Never add to `scripts/check-page.baseline.json` to hide a failure. `.check-page/` (screenshots) is git-ignored; leave it alone.

## Step 5: Save and hand over
Ask: "Everything passed on your computer. Save this as the next version of the site and write the release guide?" On yes: write `release/<yyyy-mm-dd>-<short-name>/HUONG-DAN.md` per `../_shared/release-files.md` on the branch first (use the commit before the merge, `git rev-parse --short main`, as the go-back hash), commit the branch (only your files, including `release/...`), merge into `main` locally. For L2/L3 the guide must say: database changed yes/no, and the **new** items or fields the client has to fill in on the live admin (never existing content). Finish with the three-line summary described there. Do not push; do not touch any server.
