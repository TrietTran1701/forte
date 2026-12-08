# Safety rules (both skills)

These apply on every task. They exist because the person using this has no developer reviewing the work.

1. **Work on a new branch.** `git switch -c page/<slug>` for a new page, `git switch -c update/<short-name>` for a change. Never edit on `main`. If `git status` shows other uncommitted changes that are not yours, tell the client in plain words and ask before continuing.
2. **Plan first, in plain words, and wait for a "yes"** before editing any code. Content-only requests (lane L1 in `update-existing-page`) need no plan: just say where to click.
3. **Run the whole job.** Implement, then `npm run verify`, fix and re-run until it passes (at most 5 rounds; after that stop and explain what is blocking). Never say "done" while `npm run verify` is failing. If a step could not run (for example lint cannot start), say so plainly.
4. **One confirmation before saving to `main`.** After all checks pass, ask: "Everything passed on your computer. Save this as the next version of the site and write the release guide?" On yes, commit, merge to `main` locally, write the release folder. On no, leave the work on its branch.
5. **Never touch the server, never `git push`.** Publishing is the client's step, from `release/<date>-<slug>/HUONG-DAN.md`.
6. **Never edit:** `.env*`, `package.json` dependencies, `src/app/(frontend)/tokens.css` (generated from `public/tokens`), `src/collections/Users.ts`, `next.config.ts`, `payload.config.ts` except to register a global, `vercel.json`, `doc/trien-khai-nginx-linux.md`, anything under `node_modules/`. If the request needs one of these, stop and explain.
7. **No new dependencies, no Tailwind, no inline `style` attributes, no new fonts, no new easing curves** (`eases.ts` only), no `@keyframes`.
8. **Never commit** `.db`, `media/`, `.env`, `.check-page/`, `incoming/` (the last two are git-ignored already). Stage only the files this change touched (`git add <paths>`, never `git add -A`).
9. **Never run `npm run seed` without `--only <slug>`** on a database you did not create. Plain `npm run seed` overwrites every page's text and images. Locally, `npm run seed -- --only <slug>` is the only form to use.
10. **Do not invent content.** Use the client's words. Where they gave none, write short, plausible placeholder copy and list it in the release guide as "placeholder, replace in the admin".
11. **If a request conflicts with the site's conventions** (for example full-width on a 4K screen, a new font, a new colour), say what the site does and offer the closest on-brand option. Do not silently comply and do not silently refuse.
12. **Schema changes need a migration.** Any change under `src/globals/`, `src/collections/` or `src/fields.ts` that adds, removes or renames a field or a global changes the database. Run `npm run migration:create -- <short-name>` and commit the new files in `src/migrations/`. The command works without any database. If it prints "No database changes were found", nothing was needed (labels, descriptions, `minRows`/`maxRows`, and admin options do not touch the database). Record "database changed: yes/no" in the release guide.
