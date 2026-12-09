# Forte

Marketing site for Forte. The pages live in `src/app/(frontend)`. Editors change the copy and images in Payload at `/admin`.

## Development

```bash
npm install
cp .env.example .env
npm run seed
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The editor is at [http://localhost:3000/admin](http://localhost:3000/admin). The first visit asks you to create an account.

Local development uses SQLite (`DATABASE_URL=file:./.db`). `npm run seed` loads the current copy and images. Run it again only when you want to replace local edits with that original copy.

Set `NEXT_PUBLIC_SERVER_URL` when you need a canonical origin for metadata, `robots.txt`, and the sitemap. See `.env.example`.

The server deploy steps are in `doc/trien-khai-nginx-linux.md`.

## Adding and changing pages with Claude

Project skills in `.claude/skills/` let a non-developer add or change pages with Claude Code: `create-new-page` and `update-existing-page`. They build in the site's own style, run `npm run verify`, and leave a release guide in `release/`. Client guide: `doc/huong-dan-khach-hang-skills.md`. Server routine: `doc/cap-nhat-len-server.md`.

Useful commands:

```bash
npm run verify                          # types, lint, production build, responsive + accessibility checks
npm run verify -- --paths /products     # only some pages
npm run migration:create -- <name>      # database migration for a schema change (works without a database)
npm run seed -- --only <page>           # load one page's seed content; plain `npm run seed` overwrites everything
node scripts/clone-css.mjs --from about-hero --to careers-hero   # copy a section's CSS to a new prefix
```

Known pre-existing problems that `npm run verify` ignores are listed in `scripts/check-page.baseline.json`. Fix one and remove its line. **If you change a convention** (breakpoint, easing, class naming, how pages register, the header's room for links), update `.claude/skills/_shared/` too, or the skills will teach the old way.

Database: on Postgres the schema comes from `src/migrations/` (`npx payload migrate`), never from dev-mode push. After changing a global or collection, run `npm run migration:create -- <name>` and commit the result. An existing server first needs the one-time step in `doc/cap-nhat-len-server.md` section A.
