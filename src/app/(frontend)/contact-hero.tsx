import React from 'react'

import { linesFromDescription } from '@/lib/cms/text'
import type { CmsBlock } from '@/lib/cms/types'

import { imageMimeType } from './cms-content'

const defaultBenefits = [
  '24/7 autonomous monitoring',
  'Real-time alerts & visibility',
  'Scalable site protection',
  'Expert support',
]

export function ContactHero({
  bodyClassName,
  content,
}: {
  bodyClassName: string
  content?: CmsBlock
}) {
  const desktopSrc = content?.imageDesktop?.url ?? '/images/home/contact-desktop.png'
  const mobileSrc = content?.imageMobile?.url ?? '/images/contact.png'
  const desktopType = imageMimeType(desktopSrc)
  const benefitLines = linesFromDescription(content?.description)
  const benefits = benefitLines.length > 0 ? benefitLines : defaultBenefits

  return (
    <section aria-labelledby="contact-hero-heading" className="hero contact-hero">
      <link
        rel="preload"
        as="image"
        href={desktopSrc}
        media="(min-width: 768px)"
        fetchPriority="high"
      />
      <link
        rel="preload"
        as="image"
        href={mobileSrc}
        media="(max-width: 767px)"
        fetchPriority="high"
      />
      <div className="contact-hero__media">
        <picture>
          <source
            media="(min-width: 768px)"
            srcSet={desktopSrc}
            type={desktopType}
          />
          <img
            alt=""
            className="contact-hero__photo"
            fetchPriority="high"
            height={1672}
            src={mobileSrc}
            width={941}
          />
        </picture>
      </div>
      <div aria-hidden="true" className="contact-hero__shade" />
      <div className="hero__copy">
        <div className="contact__copy">
          <div className="contact__intro">
            <p className={`contact__eyebrow ${bodyClassName}`}>{content?.eyebrow ?? 'Request a demo'}</p>
            <h1 className="contact__title" id="contact-hero-heading">
              {content?.title ?? 'See Forte in action'}
            </h1>
          </div>
          <ul className={`contact__benefits ${bodyClassName}`}>
            {benefits.map((benefit) => (
              <li key={benefit}>{benefit}</li>
            ))}
          </ul>
        </div>
        <div className={`contact__form ${bodyClassName}`}>
          <label className="contact__field">
            <img alt="" className="contact__mail" height={20} src="/mail.svg" width={20} />
            <input aria-label="Work email address" placeholder="Work email address" type="email" />
          </label>
          <a className="contact__submit" href={content?.ctaHref ?? '/contact'}>
            {content?.ctaLabel ?? 'Get a Demo'}
          </a>
        </div>
      </div>
    </section>
  )
}
