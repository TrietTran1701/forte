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

To load baseline images + copy into Payload (Media + Site Content), then have the frontend read from the CMS:

```bash
npm run seed
```

Edit content later in `/admin` → **Site Content** / **Media**.

Production deploy on Linux + Nginx: see [`doc/trien-khai-nginx-linux.md`](doc/trien-khai-nginx-linux.md).
