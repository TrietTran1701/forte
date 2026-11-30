import type { CmsBlock } from '@/lib/cms/types'

export type ContentMap = Map<string, CmsBlock>

/** Numbered child blocks (`prefix.1`, `prefix.2`, …) in numeric order. */
export function blocksWithPrefix(content: ContentMap, prefix: string): CmsBlock[] {
  const start = `${prefix}.`

  return [...content.values()]
    .filter((block) => block.key.startsWith(start) && /^\d+$/.test(block.key.slice(start.length)))
    .sort((a, b) => a.key.localeCompare(b.key, undefined, { numeric: true }))
}

/**
 * Maps numbered child blocks into component props. Blocks the mapper rejects (returns
 * `null`) are skipped; when nothing usable is left this returns `undefined` so the
 * component falls back to its built-in defaults.
 */
export function mapBlocks<T>(
  content: ContentMap,
  prefix: string,
  mapper: (block: CmsBlock) => T | null,
): T[] | undefined {
  const items: T[] = []

  for (const block of blocksWithPrefix(content, prefix)) {
    const item = mapper(block)
    if (item) items.push(item)
  }

  return items.length > 0 ? items : undefined
}

/** Section copy (eyebrow/title/description) from a block, or `undefined` when absent. */
export function sectionFromBlock(block?: CmsBlock) {
  if (!block) return undefined

  return {
    eyebrow: block.eyebrow,
    title: block.title,
    description: block.description,
  }
}
