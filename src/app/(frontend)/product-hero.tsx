import React from 'react'

import type { CmsBlock } from '@/lib/cms/types'

import { imageMimeType } from './cms-content'

export function ProductHero({
  bodyClassName,
  content,
}: {
  bodyClassName: string
  content?: CmsBlock
}) {
  const desktopSrc = content?.imageDesktop?.url ?? '/images/product/hero-desktop.webp'
  const mobileSrc = content?.imageMobile?.url ?? '/images/product/hero-mobile.webp'
  const desktopType = imageMimeType(desktopSrc)
  const mobileType = imageMimeType(mobileSrc)

  return (
    <section className="hero product-hero">
      <link
        rel="preload"
        as="image"
        href={desktopSrc}
        type={desktopType}
        media="(min-width: 768px)"
        fetchPriority="high"
      />
      <link
        rel="preload"
        as="image"
        href={mobileSrc}
        type={mobileType}
        media="(max-width: 767px)"
        fetchPriority="high"
      />
      <div className="product-hero__media">
        <picture>
          <source
            media="(min-width: 768px)"
            srcSet={desktopSrc}
            type={desktopType}
          />
          <img
            alt=""
            className="product-hero__photo"
            fetchPriority="high"
            height={1844}
            src={mobileSrc}
            width={853}
          />
        </picture>
      </div>
      <div className="hero__copy">
        <div className="hero__text product-hero__text">
          <p className={`product-hero__eyebrow ${bodyClassName}`}>{content?.eyebrow ?? 'Products'}</p>
          <h1>{content?.title ?? 'One mission. A coordinated fleet.'}</h1>
          <p className={bodyClassName}>
            {content?.description ??
              'Intelligent mission control, autonomous drones, and wireless charging. Designed to work together.'}
          </p>
        </div>
        <a className={`hero__cta ${bodyClassName}`} href={content?.ctaHref ?? '/contact'}>
          {content?.ctaLabel ?? 'Get a Demo'}
        </a>
      </div>
    </section>
  )
}
