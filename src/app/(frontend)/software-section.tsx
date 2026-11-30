import React from 'react'

import { withDefaults, type SectionContent } from './cms-content'
import { SoftwareCarousel, type SoftwareSlide } from './software-carousel'

export type SoftwareFeature = {
  src: string
  alt: string
  width?: number
  height?: number
  title: string
  description: string
  contain?: boolean
  flip?: boolean
}

const defaultContent: Required<SectionContent> = {
  eyebrow: 'Intelligent Mission Control',
  title: 'Bring your drones together around one mission.',
  description:
    'Coordinate multiple drones through software built for collaborative autonomy. Integrated AI and computer vision support visual data analysis.',
}

const defaultSoftwareFeatures: SoftwareFeature[] = [
  {
    src: '/images/product/software-desktop-1.png',
    alt: 'Forte fleet control dashboard coordinating drones across a site',
    width: 2184,
    height: 1230,
    title: 'Collaborative Fleet Control',
    description: 'Coordinate drones to work together on shared tasks across a mission.',
    contain: true,
  },
  {
    src: '/images/product/software-desktop-2.png',
    alt: 'Forte visual analysis of aerial imagery',
    width: 2184,
    height: 1230,
    title: 'AI-Assisted Visual Analysis',
    description:
      'Use AI and computer vision to support the processing and interpretation of aerial imagery.',
    flip: true,
  },
  {
    src: '/images/product/software-desktop-3.png',
    alt: 'Forte autonomy software extending lower-cost drones',
    width: 3640,
    height: 2050,
    title: 'Autonomy for Accessible Robotics',
    description:
      'Expand what lower-cost drones can achieve through intelligent software and coordinated operation.',
  },
]

export function SoftwareSection({
  bodyClassName,
  content,
  features: softwareFeatures = defaultSoftwareFeatures,
  slides,
}: {
  bodyClassName: string
  content?: SectionContent
  features?: SoftwareFeature[]
  slides?: SoftwareSlide[]
}) {
  const section = withDefaults(defaultContent, content)

  return (
    <section aria-labelledby="software-heading" className="product software">
      <div className="product__copy">
        <div className="product__intro">
          <p className={`product__eyebrow ${bodyClassName}`}>{section.eyebrow}</p>
          <h2 className="product__title" id="software-heading">
            {section.title}
          </h2>
        </div>
        <p className={`product__body ${bodyClassName}`}>{section.description}</p>
      </div>
      <SoftwareCarousel bodyClassName={bodyClassName} slides={slides} />
      <div className="software__desktop">
        <div className="software__heading">
          <p className={`software__pill ${bodyClassName}`}>{section.eyebrow}</p>
          <h2 className="software__title">{section.title.replace(/\.$/, '')}</h2>
          <p className={`software__lead ${bodyClassName}`}>{section.description}</p>
        </div>
        <div className="software__rows">
          {softwareFeatures.map((feature) => (
            <article
              className={`software__row${feature.flip ? ' software__row--flip' : ''}`}
              key={feature.src}
            >
              <div className="software__shot">
                <img
                  alt={feature.alt}
                  className={
                    feature.contain ? 'software__image software__image--contain' : 'software__image'
                  }
                  height={feature.height ?? 1230}
                  src={feature.src}
                  width={feature.width ?? 2184}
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
