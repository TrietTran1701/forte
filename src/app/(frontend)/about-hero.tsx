import React from 'react'

import type { CmsBlock } from '@/lib/cms/types'

import { imageMimeType } from './cms-content'

export function AboutHero({
  bodyClassName,
  content,
}: {
  bodyClassName: string
  content?: CmsBlock
}) {
  const desktopSrc = content?.imageDesktop?.url ?? '/images/about/hero-desktop.webp'
  const mobileSrc = content?.imageMobile?.url ?? '/images/about/hero-mobile.webp'
  const desktopType = imageMimeType(desktopSrc)
  const mobileType = imageMimeType(mobileSrc)

  return (
    <section className="hero about-hero">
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
      <div className="about-hero__media">
        <picture>
          <source media="(min-width: 768px)" srcSet={desktopSrc} type={desktopType} />
          <img
            alt=""
            className="about-hero__photo"
            fetchPriority="high"
            height={812}
            src={mobileSrc}
            width={375}
          />
        </picture>
      </div>
      <div className="hero__copy">
        <div className="hero__text about-hero__text">
          <p className={`about-hero__eyebrow ${bodyClassName}`}>{content?.eyebrow ?? 'About Forte'}</p>
          <h1>{content?.title ?? 'Unlocking the potential of accessible robotics.'}</h1>
          <p className={bodyClassName}>
            {content?.description ??
              'To unlock the full potential of accessible robotics, bringing forth a future where fully autonomous, multi-agent systems collaborate seamlessly to serve human needs.'}
          </p>
        </div>
        <a className={`hero__cta ${bodyClassName}`} href={content?.ctaHref ?? '/contact'}>
          {content?.ctaLabel ?? 'Learn More'}
        </a>
      </div>
    </section>
  )
}
