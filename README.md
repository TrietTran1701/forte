# Forte

Marketing site for Forte. The landing page lives in `src/app/(frontend)`.

## Development

```bash
npm install
npm run dev
```

Copy `.env.example` to `.env` and set at least `DATABASE_URL`, `PAYLOAD_SECRET`, and `NEXT_PUBLIC_SERVER_URL`.

- Website: [http://localhost:3000](http://localhost:3000)
- Admin (Payload CMS): [http://localhost:3000/admin](http://localhost:3000/admin)

The landing page works **without** seeding — it falls back to built-in copy and `public/images`.

When you want to manage content in Admin, seed baseline Media + Site Content:

```bash
npm run seed
```

After seeding, the frontend prefers CMS data. Edit later in `/admin` → **Site Content** / **Media**.

Production deploy on Linux + Nginx: see [`doc/trien-khai-nginx-linux.md`](doc/trien-khai-nginx-linux.md).
