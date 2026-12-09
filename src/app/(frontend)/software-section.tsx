import React from 'react'

import { SoftwareCarousel } from './software-carousel'

const layout = [
  { contain: true, flip: false },
  { contain: false, flip: true },
  { contain: false, flip: false },
]

type SoftwareFeature = {
  src: string
  alt: string
  width: number
  height: number
  title: string
  description: string
}

export function SoftwareSection({
  bodyClassName,
  eyebrow,
  title,
  desktopTitle,
  body,
  mobileSlides,
  softwareFeatures,
}: {
  bodyClassName: string
  eyebrow: string
  title: string
  desktopTitle: string
  body: string
  mobileSlides: { src: string; alt: string; title: string; description: string }[]
  softwareFeatures: SoftwareFeature[]
}) {
  return (
    <section aria-labelledby="software-heading" className="product software">
      <div className="product__copy">
        <div className="product__intro">
          <p className={`product__eyebrow ${bodyClassName}`}>{eyebrow}</p>
          <h2 className="product__title" id="software-heading">
            {title}
          </h2>
        </div>
        <p className={`product__body ${bodyClassName}`}>{body}</p>
      </div>
      <SoftwareCarousel bodyClassName={bodyClassName} softwareSlides={mobileSlides} />
      <div className="software__desktop">
        <div className="software__heading">
          <p className={`software__pill ${bodyClassName}`}>{eyebrow}</p>
          <h2 className="software__title">{desktopTitle}</h2>
          <p className={`software__lead ${bodyClassName}`}>{body}</p>
        </div>
        <div className="software__rows">
          {softwareFeatures.map((feature, index) => (
            <article
              className={`software__row${layout[index]?.flip ? ' software__row--flip' : ''}`}
              key={feature.src}
            >
              <div className="software__shot">
                <img
                  alt={feature.alt}
                  className={
                    layout[index]?.contain
                      ? 'software__image software__image--contain'
                      : 'software__image'
                  }
                  height={feature.height}
                  src={feature.src}
                  width={feature.width}
                />
              </div>
              <div className={`software__aside ${bodyClassName}`}>
                <h3 className="software__name">{feature.title}</h3>
                <p className="software__detail">{feature.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
