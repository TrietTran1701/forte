import React from 'react'

import type { CmsImage } from '@/lib/content/types'

export function ApplicationHero({
  bodyClassName,
  eyebrow,
  title,
  body,
  cta,
  image,
  desktopImage,
}: {
  bodyClassName: string
  eyebrow: string
  title: string
  body: string
  cta: string
  image: CmsImage
  desktopImage: CmsImage
}) {
  return (
    <section className="hero application-hero">
      <link
        rel="preload"
        as="image"
        href={desktopImage.src}
        type="image/webp"
        media="(min-width: 768px)"
        fetchPriority="high"
      />
      <link
        rel="preload"
        as="image"
        href={image.src}
        type="image/webp"
        media="(max-width: 767px)"
        fetchPriority="high"
      />
      <div className="application-hero__media">
        <picture>
          <source media="(min-width: 768px)" srcSet={desktopImage.src} type="image/webp" />
          <img
            alt={image.alt}
            className="application-hero__photo"
            fetchPriority="high"
            height={image.height}
            src={image.src}
            width={image.width}
          />
        </picture>
      </div>
      <div className="hero__copy">
        <div className="hero__text application-hero__text">
          <p className={`application-hero__eyebrow ${bodyClassName}`}>{eyebrow}</p>
          <h1>{title}</h1>
          <p className={bodyClassName}>{body}</p>
        </div>
        <a className={`hero__cta ${bodyClassName}`} href="/contact">
          {cta}
        </a>
      </div>
    </section>
  )
}
