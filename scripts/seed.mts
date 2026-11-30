/**
 * Seed Payload Media + Site Content from the website baseline.
 *
 * Run after .env is configured. Safe to re-run (skips existing media filenames
 * and updates site-content rows by key).
 */
import { existsSync } from 'node:fs'
import { readdir, readFile, stat } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { config as loadEnv } from 'dotenv'

const __filename = fileURLToPath(import.meta.url)
const rootDir = path.resolve(path.dirname(__filename), '..')
const imagesRoot = path.join(rootDir, 'public', 'images')

loadEnv({ path: path.join(rootDir, '.env') })

const IMAGE_EXTENSIONS = new Set(['.webp', '.png', '.jpg', '.jpeg', '.gif', '.svg'])

function seededFilename(relativePath: string): string {
  return relativePath.split(path.sep).join('--')
}

function altFromRelativePath(relativePath: string): string {
  const withoutExt = relativePath.replace(/\.[^.]+$/, '')
  return (
    withoutExt
      .split(/[\\/]+/)
      .filter(Boolean)
      .join(' / ')
      .replace(/[_%]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim() || relativePath
  )
}

function mimeFromExt(ext: string): string {
  switch (ext.toLowerCase()) {
    case '.webp':
      return 'image/webp'
    case '.png':
      return 'image/png'
    case '.jpg':
    case '.jpeg':
      return 'image/jpeg'
    case '.gif':
      return 'image/gif'
    case '.svg':
      return 'image/svg+xml'
    default:
      return 'application/octet-stream'
  }
}

async function collectImageFiles(dir: string): Promise<string[]> {
  const entries = await readdir(dir, { withFileTypes: true })
  const files: string[] = []

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      files.push(...(await collectImageFiles(fullPath)))
      continue
    }
    if (!entry.isFile()) continue
    if (!IMAGE_EXTENSIONS.has(path.extname(entry.name).toLowerCase())) continue
    files.push(fullPath)
  }

  return files.sort((a, b) => a.localeCompare(b))
}

async function seed() {
  if (!process.env.PAYLOAD_SECRET) {
    throw new Error('Missing PAYLOAD_SECRET. Copy .env.example to .env before seeding.')
  }
  if (!existsSync(imagesRoot)) {
    throw new Error(`Images folder not found: ${imagesRoot}`)
  }

  const { getPayload } = await import('payload')
  const { default: config } = await import('../src/payload.config.ts')
  const { publicImageToSeedFilename, siteContentSeed } = await import('../src/lib/cms/seed-data.ts')

  const payload = await getPayload({ config })
  const files = await collectImageFiles(imagesRoot)
  const mediaByFilename = new Map<string, number | string>()

  let mediaCreated = 0
  let mediaSkipped = 0
  let mediaFailed = 0

  console.log(`Seeding Media from ${files.length} file(s)…`)

  for (const filePath of files) {
    const relativePath = path.relative(imagesRoot, filePath)
    const filename = seededFilename(relativePath)

    const existing = await payload.find({
      collection: 'media',
      where: { filename: { equals: filename } },
      limit: 1,
      depth: 0,
    })

    if (existing.totalDocs > 0) {
      mediaSkipped += 1
      mediaByFilename.set(filename, existing.docs[0]!.id)
      continue
    }

    try {
      const [data, fileStat] = await Promise.all([readFile(filePath), stat(filePath)])
      const doc = await payload.create({
        collection: 'media',
        data: { alt: altFromRelativePath(relativePath) },
        file: {
          data,
          mimetype: mimeFromExt(path.extname(filePath)),
          name: filename,
          size: fileStat.size,
        },
        overrideAccess: true,
      })
      mediaByFilename.set(filename, doc.id)
      mediaCreated += 1
      console.log(`media add   ${relativePath}`)
    } catch (error) {
      mediaFailed += 1
      const message = error instanceof Error ? error.message : String(error)
      console.error(`media fail  ${relativePath}: ${message}`)
    }
  }

  // Fill map for any filenames still missing lookups from earlier skip path without id
  if (mediaByFilename.size < files.length) {
    const allMedia = await payload.find({
      collection: 'media',
      limit: 1000,
      depth: 0,
      pagination: false,
    })
    for (const doc of allMedia.docs) {
      if (doc.filename) mediaByFilename.set(doc.filename, doc.id)
    }
  }

  const resolveMediaId = (relativePath?: string) => {
    if (!relativePath) return undefined
    return mediaByFilename.get(publicImageToSeedFilename(relativePath))
  }

  let contentCreated = 0
  let contentUpdated = 0
  let contentFailed = 0

  console.log(`\nSeeding ${siteContentSeed.length} Site Content block(s)…`)

  for (const entry of siteContentSeed) {
    try {
      const data = {
        key: entry.key,
        eyebrow: entry.eyebrow,
        title: entry.title,
        description: entry.description,
        ctaLabel: entry.ctaLabel,
        ctaHref: entry.ctaHref,
        image: resolveMediaId(entry.image),
        imageDesktop: resolveMediaId(entry.imageDesktop),
        imageMobile: resolveMediaId(entry.imageMobile),
      }

      // Prefer seeded alt on linked media when provided
      if (entry.alt && entry.image) {
        const id = resolveMediaId(entry.image)
        if (id) {
          await payload.update({
            collection: 'media',
            id,
            data: { alt: entry.alt },
            overrideAccess: true,
          })
        }
      }

      const existing = await payload.find({
        collection: 'site-content',
        where: { key: { equals: entry.key } },
        limit: 1,
        depth: 0,
      })

      if (existing.totalDocs > 0) {
        await payload.update({
          collection: 'site-content',
          id: existing.docs[0]!.id,
          data,
          overrideAccess: true,
        })
        contentUpdated += 1
        console.log(`content upd  ${entry.key}`)
      } else {
        await payload.create({
          collection: 'site-content',
          data,
          overrideAccess: true,
        })
        contentCreated += 1
        console.log(`content add  ${entry.key}`)
      }
    } catch (error) {
      contentFailed += 1
      const message = error instanceof Error ? error.message : String(error)
      console.error(`content fail ${entry.key}: ${message}`)
    }
  }

  console.log('\nSeed complete (full content + images).')
  console.log(`Media (images): created=${mediaCreated} skipped=${mediaSkipped} failed=${mediaFailed}`)
  console.log(
    `Website Content (copy + linked images): created=${contentCreated} updated=${contentUpdated} failed=${contentFailed}`,
  )
  console.log('Open /admin → Website Content to edit titles/descriptions/CTAs.')
  console.log('Open /admin → Media to review the image library.')
  console.log('After seed, the public site prefers this CMS data over code fallbacks.')

  if (mediaFailed > 0 || contentFailed > 0) process.exitCode = 1

  await payload.db.destroy?.()
}

seed().catch((error) => {
  console.error(error)
  process.exit(1)
})
