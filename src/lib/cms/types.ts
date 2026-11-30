export type CmsImage = {
  url: string
  alt: string
  width?: number | null
  height?: number | null
}

export type CmsBlock = {
  key: string
  eyebrow?: string
  title?: string
  description?: string
  ctaLabel?: string
  ctaHref?: string
  image?: CmsImage
  imageDesktop?: CmsImage
  imageMobile?: CmsImage
}

export type SiteContentSeed = {
  key: string
  eyebrow?: string
  title?: string
  description?: string
  ctaLabel?: string
  ctaHref?: string
  /** Path under public/images, e.g. home-hero-mobile.webp or about/hero-desktop.webp */
  image?: string
  imageDesktop?: string
  imageMobile?: string
  alt?: string
}
