import React from 'react'

import type { CmsImage, DemoForm } from '@/lib/content/types'

import { DemoFields } from './demo-fields'

export function ContactHero({
  bodyClassName,
  eyebrow,
  title,
  benefits,
  demo,
  image,
  desktopImage,
}: {
  bodyClassName: string
  eyebrow: string
  title: string
  benefits: string[]
  demo: DemoForm
  image: CmsImage
  desktopImage: CmsImage
}) {
  return (
    <section aria-labelledby="contact-hero-heading" className="hero contact-hero">
      <link rel="preload" as="image" href={desktopImage.src} media="(min-width: 768px)" fetchPriority="high" />
      <link rel="preload" as="image" href={image.src} media="(max-width: 767px)" fetchPriority="high" />
      <div className="contact-hero__media">
        <picture>
          <source media="(min-width: 768px)" srcSet={desktopImage.src} />
          <img
            alt={image.alt}
            className="contact-hero__photo"
            fetchPriority="high"
            height={image.height}
            src={image.src}
            width={image.width}
          />
        </picture>
      </div>
      <div aria-hidden="true" className="contact-hero__shade" />
      <div className="hero__copy">
        <div className="contact__copy">
          <div className="contact__intro">
            <p className={`contact__eyebrow ${bodyClassName}`}>{eyebrow}</p>
            <h1 className="contact__title" id="contact-hero-heading">
              {title}
            </h1>
          </div>
          <ul className={`contact__benefits ${bodyClassName}`}>
            {benefits.map((benefit) => (
              <li key={benefit}>{benefit}</li>
            ))}
          </ul>
        </div>
        <DemoFields bodyClassName={bodyClassName} demo={demo} />
      </div>
    </section>
  )
}
