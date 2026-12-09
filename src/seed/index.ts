import 'dotenv/config'

import fs from 'fs'
import path from 'path'
import { getPayload, type Payload } from 'payload'

import config from '../payload.config'
import { seeds } from './data'

type SeedFile = { file: string; alt: string }

// Cache the pending upload, not the finished id. Fields are seeded in parallel, and several reference
// the same file; caching only the id let two of them both upload it and trip the unique filename rule.
const cache = new Map<string, Promise<number | string>>()

function isSeedFile(value: unknown): value is SeedFile {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false
  const record = value as Record<string, unknown>
  return typeof record.file === 'string' && typeof record.alt === 'string' && Object.keys(record).length === 2
}

function mediaId(payload: Payload, item: SeedFile) {
  const cached = cache.get(item.file)
  if (cached) return cached

  const pending = loadMedia(payload, item)
  cache.set(item.file, pending)
  return pending
}

async function loadMedia(payload: Payload, item: SeedFile) {
  const absolute = path.resolve('public', item.file)
  if (!fs.existsSync(absolute)) {
    throw new Error(`Missing seed file: public/${item.file}`)
  }

  const filename = path.basename(absolute)
  const existing = await payload.find({
    collection: 'media',
    depth: 0,
    limit: 1,
    where: { filename: { equals: filename } },
  })

  const current = existing.docs[0]
  const alt = item.alt || current?.alt || filename
  if (current) {
    if (item.alt && current.alt !== item.alt) {
      await payload.update({
        collection: 'media',
        id: current.id,
        data: { alt: item.alt },
      })
    }
    return current.id
  }

  const created = await payload.create({
    collection: 'media',
    data: { alt },
    filePath: absolute,
  })
  return created.id
}

async function resolveValue(payload: Payload, value: unknown): Promise<unknown> {
  if (isSeedFile(value)) return mediaId(payload, value)
  if (Array.isArray(value)) return Promise.all(value.map((item) => resolveValue(payload, item)))
  if (value && typeof value === 'object') {
    const entries = await Promise.all(
      Object.entries(value).map(async ([key, nested]) => [key, await resolveValue(payload, nested)]),
    )
    return Object.fromEntries(entries)
  }
  return value
}

const args = process.argv.slice(2)
const usingPostgres = (process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL || '').startsWith('postgres')
const force = args.includes('--force')
const only = args.includes('--only') ? args[args.indexOf('--only') + 1] : ''

// On Postgres the tables come from migrations (`npx payload migrate`), never from a dev-mode push.
// A push here would also leave a `dev` marker row that stops later migrations from running.
if (usingPostgres) process.env.PAYLOAD_MIGRATING = 'true'

const selected = only ? seeds.filter(([slug]) => slug === only) : seeds
if (selected.length === 0) {
  console.error(`No seed called "${only}". Available: ${seeds.map(([slug]) => slug).join(', ')}`)
  process.exit(1)
}

const payload = await getPayload({ config })

// Seeding replaces every editable text and image with the original copy. On a server database
// that destroys what editors have published, so it needs an explicit --force once content exists.
// `--only <page>` seeds just that page, which is how a brand-new page gets its first content.
const bookkeeping = new Set(['id', 'createdAt', 'updatedAt', 'globalType', '_status'])
const hasContent = (doc: Record<string, unknown> | null) =>
  Boolean(
    doc &&
      Object.entries(doc).some(
        ([key, value]) =>
          !bookkeeping.has(key) && value != null && value !== '' && !(Array.isArray(value) && value.length === 0),
      ),
  )

if (usingPostgres && !force) {
  for (const [slug] of selected) {
    const existing = (await payload
      .findGlobal({ slug: slug as never, depth: 0, draft: false })
      .catch(() => null)) as Record<string, unknown> | null
    if (hasContent(existing)) {
      console.error(
        `Refusing to seed "${slug}": this Postgres database already has content for it, and seeding would ` +
          'overwrite everything editors changed.\nIf you are sure, run the same command with --force.',
      )
      process.exit(1)
    }
  }
}

for (const [slug, data] of selected) {
  const resolved = await resolveValue(payload, data)
  await payload.updateGlobal({
    slug: slug as never,
    data: resolved as never,
    draft: false,
    overrideAccess: true,
    context: { disableRevalidate: true },
  })
  console.log(`Seeded ${slug}`)
}

process.exit(0)
