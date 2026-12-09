import type React from 'react'

import type { SiteContent } from '@/lib/content/types'

/**
 * One scroll-in animation for a section: the headline lines rise first, then the items.
 * Selectors are CSS selectors inside the page. See home-scroll.tsx for how they play.
 */
export type Entrance = {
  /** The section that starts the animation when it scrolls into view. */
  trigger: string
  /** The box holding the heading lines. */
  box: string
  /** Heading lines, top to bottom. Each starts lower than the one above it. */
  lines: string[]
  /** Cards or rows that rise after the heading. */
  items?: string
}

export type PageEntrances = {
  desktop: Entrance[]
  mobile: Entrance[]
}

export type SectionsProps = {
  site: SiteContent
  slug: string
  /** Label shown in navigation and breadcrumbs. */
  label: string
}

/**
 * Everything the shared page shell needs to know about one page.
 * To add a page: create pages/<slug>.tsx exporting one of these, then list it in registry.ts.
 */
export type PageDefinition = {
  slug: string
  /** True when the page opens with a full-screen hero photo. */
  hasHero: boolean
  /** Extra class on the page wrapper, for example `products` becomes `empty-stage--products`. */
  stageModifier?: string
  /** About swaps the footer's column order. */
  footerSwapped?: boolean
  /** Scroll-in animations for this page's sections. Leave out for none. */
  entrances?: PageEntrances
  /** Text for the search-result description. */
  describe: (site: SiteContent) => Promise<string>
  /** The page body, between the header and the footer. */
  Sections: (props: SectionsProps) => Promise<React.ReactNode> | React.ReactNode
}
