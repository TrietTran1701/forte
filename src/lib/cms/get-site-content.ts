import { getPayload } from 'payload'
import { cache } from 'react'

import config from '@/payload.config'
import { publicImageUrl, siteContentSeed } from './seed-data'
import type { CmsBlock, CmsImage } from './types'

type MediaDoc = {
  url?: string | null
  alt?: string | null
  width?: number | null
  height?: number | null
  filename?: string | null
}

function asMedia(value: unknown): MediaDoc | null {
  if (!value || typeof value !== 'object') return null
  return value as MediaDoc
}

function mediaToImage(media: MediaDoc | null | undefined, fallbackAlt = ''): CmsImage | undefined {
  if (!media?.url) return undefined
  return {
    url: media.url,
    alt: media.alt || fallbackAlt,
    width: media.width,
    height: media.height,
  }
}

function blockFromSeed(entry: (typeof siteContentSeed)[number]): CmsBlock {
  const alt = entry.alt || entry.title || ''
  return {
    key: entry.key,
    eyebrow: entry.eyebrow,
    title: entry.title,
    description: entry.description,
    ctaLabel: entry.ctaLabel,
    ctaHref: entry.ctaHref,
    image: entry.image
      ? { url: publicImageUrl(entry.image), alt }
      : undefined,
    imageDesktop: entry.imageDesktop
      ? { url: publicImageUrl(entry.imageDesktop), alt }
      : undefined,
    imageMobile: entry.imageMobile
      ? { url: publicImageUrl(entry.imageMobile), alt }
      : undefined,
  }
}

const fallbackMap: Map<string, CmsBlock> = new Map(
  siteContentSeed.map((entry) => [entry.key, blockFromSeed(entry)]),
)

function docToBlock(doc: {
  key: string
  eyebrow?: string | null
  title?: string | null
  description?: string | null
  ctaLabel?: string | null
  ctaHref?: string | null
  image?: unknown
  imageDesktop?: unknown
  imageMobile?: unknown
}): CmsBlock {
  const fallback = fallbackMap.get(doc.key)
  const image = mediaToImage(asMedia(doc.image), fallback?.image?.alt || doc.title || '')
  const imageDesktop = mediaToImage(
    asMedia(doc.imageDesktop),
    fallback?.imageDesktop?.alt || doc.title || '',
  )
  const imageMobile = mediaToImage(
    asMedia(doc.imageMobile),
    fallback?.imageMobile?.alt || doc.title || '',
  )

  return {
    key: doc.key,
    eyebrow: doc.eyebrow || fallback?.eyebrow,
    title: doc.title || fallback?.title,
    description: doc.description || fallback?.description,
    ctaLabel: doc.ctaLabel || fallback?.ctaLabel,
    ctaHref: doc.ctaHref || fallback?.ctaHref,
    image: image || fallback?.image,
    imageDesktop: imageDesktop || fallback?.imageDesktop,
    imageMobile: imageMobile || fallback?.imageMobile,
  }
}

export const getSiteContentMap = cache(async (): Promise<Map<string, CmsBlock>> => {
  const map = new Map(fallbackMap)

  try {
    const payload = await getPayload({ config })
    const result = await payload.find({
      collection: 'site-content',
      depth: 1,
      limit: 500,
      pagination: false,
      overrideAccess: true,
    })

    for (const doc of result.docs) {
      if (!doc?.key || typeof doc.key !== 'string') continue
      map.set(doc.key, docToBlock(doc as Parameters<typeof docToBlock>[0]))
    }
  } catch (error) {
    console.error('[cms] Failed to load site-content from Payload, using defaults.', error)
  }

  return map
})

export async function getSiteBlock(key: string): Promise<CmsBlock | undefined> {
  const map = await getSiteContentMap()
  return map.get(key)
}

export async function getSiteBlocks(prefix: string): Promise<CmsBlock[]> {
  const map = await getSiteContentMap()
  return [...map.values()]
    .filter((block) => block.key === prefix || block.key.startsWith(`${prefix}.`))
    .sort((a, b) => a.key.localeCompare(b.key, undefined, { numeric: true }))
}

export { linesFromDescription } from './text'
