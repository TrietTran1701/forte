/**
 * Seed Payload Media from the website's public/images assets.
 *
 * Run after the app is configured (.env) and after the first admin user
 * has been created at /admin (recommended).
 *
 * Safe to re-run: existing files (matched by seeded filename) are skipped.
 */
import { existsSync } from 'node:fs'
import { readdir, readFile, stat } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { config as loadEnv } from 'dotenv'

const __filename = fileURLToPath(import.meta.url)
const rootDir = path.resolve(path.dirname(__filename), '..')
const imagesRoot = path.join(rootDir, 'public', 'images')

// Load .env before importing payload.config (it reads env at module load).
loadEnv({ path: path.join(rootDir, '.env') })

const IMAGE_EXTENSIONS = new Set(['.webp', '.png', '.jpg', '.jpeg', '.gif', '.svg'])

/** Turn `about/hero-desktop.webp` into a Payload-safe unique filename. */
function seededFilename(relativePath: string): string {
  return relativePath.split(path.sep).join('--')
}

function altFromRelativePath(relativePath: string): string {
  const withoutExt = relativePath.replace(/\.[^.]+$/, '')
  const label = withoutExt
    .split(/[\\/]+/)
    .filter(Boolean)
    .join(' / ')
    .replace(/[_%]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()

  return label || relativePath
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

async function mediaExists(
  payload: { find: (args: Record<string, unknown>) => Promise<{ totalDocs: number }> },
  filename: string,
) {
  const result = await payload.find({
    collection: 'media',
    where: {
      filename: {
        equals: filename,
      },
    },
    limit: 1,
    depth: 0,
  })

  return result.totalDocs > 0
}

async function seedMedia() {
  if (!process.env.PAYLOAD_SECRET) {
    throw new Error('Missing PAYLOAD_SECRET. Copy .env.example to .env before seeding.')
  }

  if (!existsSync(imagesRoot)) {
    throw new Error(`Images folder not found: ${imagesRoot}`)
  }

  const { getPayload } = await import('payload')
  const { default: config } = await import('../src/payload.config.ts')

  const payload = await getPayload({ config })
  const files = await collectImageFiles(imagesRoot)

  let created = 0
  let skipped = 0
  let failed = 0

  console.log(`Found ${files.length} image(s) under public/images`)

  for (const filePath of files) {
    const relativePath = path.relative(imagesRoot, filePath)
    const filename = seededFilename(relativePath)

    if (await mediaExists(payload, filename)) {
      skipped += 1
      console.log(`skip  ${relativePath}`)
      continue
    }

    try {
      const [data, fileStat] = await Promise.all([readFile(filePath), stat(filePath)])

      await payload.create({
        collection: 'media',
        data: {
          alt: altFromRelativePath(relativePath),
        },
        file: {
          data,
          mimetype: mimeFromExt(path.extname(filePath)),
          name: filename,
          size: fileStat.size,
        },
        overrideAccess: true,
      })
      created += 1
      console.log(`add   ${relativePath}`)
    } catch (error) {
      failed += 1
      const message = error instanceof Error ? error.message : String(error)
      console.error(`fail  ${relativePath}: ${message}`)
    }
  }

  console.log('')
  console.log(`Seed complete. created=${created} skipped=${skipped} failed=${failed}`)
  console.log('Open /admin → Media to review the uploaded library.')
  console.log(
    'Website copy still lives in code; the public site does not require this seed to look complete.',
  )

  if (failed > 0) {
    process.exitCode = 1
  }

  await payload.db.destroy?.()
}

seedMedia().catch((error) => {
  console.error(error)
  process.exit(1)
})
