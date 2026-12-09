import type { GlobalAfterChangeHook } from 'payload'

export const revalidate =
  (paths: string[]): GlobalAfterChangeHook =>
  async ({ context, doc }) => {
    if (context.disableRevalidate) return doc
    if (doc._status && doc._status !== 'published') return doc

    const { revalidatePath } = await import('next/cache')
    for (const path of paths) revalidatePath(path)
    return doc
  }
