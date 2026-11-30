import React from 'react'

import type { CmsBlock } from '@/lib/cms/types'

import { imageMimeType } from './cms-content'

export function ApplicationHero({
  bodyClassName,
  content,
}: {
  bodyClassName: string
  content?: CmsBlock
}) {
  const desktopSrc = content?.imageDesktop?.url ?? '/images/application/hero-desktop.webp'
  const mobileSrc = content?.imageMobile?.url ?? '/images/application/hero-mobile.webp'
  const desktopType = imageMimeType(desktopSrc)
  const mobileType = imageMimeType(mobileSrc)

  return (
    <section className="hero application-hero">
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
      <div className="application-hero__media">
        <picture>
          <source
            media="(min-width: 768px)"
            srcSet={desktopSrc}
            type={desktopType}
          />
          <img
            alt=""
            className="application-hero__photo"
            fetchPriority="high"
            height={812}
            src={mobileSrc}
            width={375}
          />
        </picture>
      </div>
      <div className="hero__copy">
        <div className="hero__text application-hero__text">
          <p className={`application-hero__eyebrow ${bodyClassName}`}>{content?.eyebrow ?? 'Applications'}</p>
          <h1>{content?.title ?? 'Drone fleets for security and response.'}</h1>
          <p className={bodyClassName}>
            {content?.description ??
              'Forte combines collaborative drone autonomy with AI-assisted visual analysis to support teams on the ground.'}
          </p>
        </div>
        <a className={`hero__cta ${bodyClassName}`} href={content?.ctaHref ?? '/contact'}>
          {content?.ctaLabel ?? 'Get a Demo'}
        </a>
      </div>
    </section>
  )
}
