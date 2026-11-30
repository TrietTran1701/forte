import React from 'react'

/** Plain, serializable section copy that can cross the server/client boundary. */
export type SectionContent = {
  eyebrow?: string
  title?: string
  description?: string
}

/** Shallow merge that ignores `undefined`/empty values so CMS gaps fall back to defaults. */
export function withDefaults<T extends Record<string, string | undefined>>(
  defaults: Required<T>,
  overrides?: T,
): Required<T> {
  const merged = { ...defaults }
  if (!overrides) return merged
  for (const key of Object.keys(defaults) as Array<keyof T>) {
    const value = overrides[key]
    if (value) merged[key] = value as Required<T>[keyof T]
  }
  return merged
}

const MIME_BY_EXTENSION: Record<string, string> = {
  avif: 'image/avif',
  gif: 'image/gif',
  jpeg: 'image/jpeg',
  jpg: 'image/jpeg',
  png: 'image/png',
  svg: 'image/svg+xml',
  webp: 'image/webp',
}

/** Best-effort MIME type for a `<source type>` / preload hint, derived from the URL path. */
export function imageMimeType(url: string): string | undefined {
  const path = url.split(/[?#]/)[0] ?? ''
  const extension = path.split('.').pop()?.toLowerCase()
  return extension ? MIME_BY_EXTENSION[extension] : undefined
}

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

/**
 * Renders plain CMS text and wraps any of the given phrases in an emphasis span, so the
 * highlighted words keep their styling without needing rich text in the CMS.
 */
export function Emphasized({
  as: Tag = 'span',
  className,
  phrases,
  text,
}: {
  as?: 'span' | 'strong'
  className?: string
  phrases: string[]
  text: string
}) {
  if (phrases.length === 0) return <>{text}</>

  const pattern = new RegExp(`(${phrases.map(escapeRegExp).join('|')})`)
  const parts = text.split(pattern)

  return (
    <>
      {parts.map((part, index) =>
        index % 2 === 1 ? (
          <Tag className={className} key={index}>
            {part}
          </Tag>
        ) : (
          <React.Fragment key={index}>{part}</React.Fragment>
        ),
      )}
    </>
  )
}
