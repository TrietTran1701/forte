import { getSitePage } from '../site-nav'
import { aboutPage } from './about-us'
import { applicationsPage } from './applications'
import { contactPage } from './contact'
import { placeholderPage } from './placeholder'
import { productsPage } from './products'
import type { PageDefinition } from './types'

/**
 * Every page that has its own file. A page is also listed in ../site-nav.ts (which feeds the
 * menu, the sitemap and the static routes). A slug in site-nav.ts with no entry here shows
 * the "under construction" page.
 */
export const pageDefinitions: PageDefinition[] = [
  productsPage,
  applicationsPage,
  aboutPage,
  contactPage,
]

export function getPageDefinition(slug: string): PageDefinition | undefined {
  const own = pageDefinitions.find((page) => page.slug === slug)
  if (own) return own
  return getSitePage(slug) ? { slug, ...placeholderPage } : undefined
}
