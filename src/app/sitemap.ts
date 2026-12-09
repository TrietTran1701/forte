import type { MetadataRoute } from 'next'

import { sitePages } from '@/app/(frontend)/site-nav'
import { getSiteUrl } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl()

  return [
    {
      url: siteUrl,
      changeFrequency: 'weekly',
      priority: 1,
    },
    // The "technology" placeholder is still under construction, so it stays out of search results.
    ...sitePages
      .filter((page) => page.slug !== 'technology')
      .map((page) => ({
        url: `${siteUrl}/${page.slug}`,
        changeFrequency: 'monthly' as const,
        priority: 0.8,
      })),
  ]
}
