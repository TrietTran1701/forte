import React from 'react'

import { withDefaults, type SectionContent } from './cms-content'

export type ApplicationUseCase = {
  src: string
  desktopSrc: string
  desktopWidth?: number
  desktopHeight?: number
  alt: string
  title: string
  description: string
}

const defaultMobile: Required<SectionContent> = {
  eyebrow: 'Emergency Response',
  title: 'Extend your team’s reach across large sites',
  description:
    'Support security teams with drone fleets that work together on patrol missions. Collect aerial information across agricultural, industrial, and private properties to help teams understand conditions on site.',
}

const defaultDesktop: Required<SectionContent> = {
  eyebrow: 'Emergency Response',
  title: 'Coordinate aerial support when time matters',
  description:
    'Deploy synchronized drones to support rescue coordination and provide real-time aerial information.',
}

const defaultUseCases: ApplicationUseCase[] = [
  {
    src: '/images/application/Icon/Coastlines%20Icon.png',
    desktopSrc: '/images/application/desktop-icon-coast.png',
    desktopWidth: 1536,
    desktopHeight: 1024,
    alt: '',
    title: 'Coastlines',
    description: 'Support coastal rescue coordination with aerial views.',
  },
  {
    src: '/images/application/Icon/Highways%20Icon.png',
    desktopSrc: '/images/application/desktop-icon-highway.png',
    desktopWidth: 1536,
    desktopHeight: 1024,
    alt: '',
    title: 'Highways',
    description: 'Provide aerial context to help teams assess incidents and coordinate response.',
  },
  {
    src: '/images/application/Icon/Remote%20Areas%20Icon.png',
    desktopSrc: '/images/application/desktop-icon-remote.png',
    desktopWidth: 1536,
    desktopHeight: 1024,
    alt: '',
    title: 'Remote Areas',
    description: 'Support situational assessment where access on the ground is difficult.',
  },
]

export function ApplicationResponse({
  bodyClassName,
  content,
  desktopContent,
  useCases = defaultUseCases,
  desktopImageSrc = '/images/application/desktop-response.png',
  mobileImageSrc = '/images/application/Mobile_Respond.png',
}: {
  bodyClassName: string
  /** Mobile copy (`applications.response`). */
  content?: SectionContent
  /** Desktop panel copy (`applications.response.desktop`). */
  desktopContent?: SectionContent
  useCases?: ApplicationUseCase[]
  desktopImageSrc?: string
  mobileImageSrc?: string
}) {
  const mobile = withDefaults(defaultMobile, content)
  const desktop = withDefaults(defaultDesktop, desktopContent)

  return (
    <section aria-label={desktop.title} className="response">
      <img
        alt=""
        className="response__photo"
        height={941}
        src={desktopImageSrc}
        width={1672}
      />
      <img
        alt=""
        className="response__image"
        height={912}
        src={mobileImageSrc}
        width={375}
      />
      <div className="response__overlay" />
      <div className="response__copy">
        <div className="response__intro">
          <p className={`response__eyebrow ${bodyClassName}`}>{mobile.eyebrow}</p>
          <h2 className="response__title">{mobile.title}</h2>
        </div>
        <p className={`response__body ${bodyClassName}`}>{mobile.description}</p>
        <ul className="response__list">
          {useCases.map((item) => (
            <li className="response__item" key={item.title}>
              <img alt={item.alt} className="response__icon" height={36} src={item.src} width={36} />
              <h3 className={`response__label ${bodyClassName}`}>{item.title}</h3>
              <p className={`response__detail ${bodyClassName}`}>{item.description}</p>
            </li>
          ))}
        </ul>
      </div>
      <div className="response__desktop">
        <div className={`response__panel ${bodyClassName}`}>
          <div className="response__heading">
            <p className="response__pill">{desktop.eyebrow}</p>
            <h2 className="response__desktop-title">{desktop.title}</h2>
            <p className="response__desktop-body">{desktop.description}</p>
            <div className="response__rule" />
          </div>
          <ul className="response__benefits">
            {useCases.map((item) => (
              <li className="response__benefit" key={item.title}>
                <img
                  alt=""
                  className="response__benefit-icon"
                  height={item.desktopHeight ?? 1024}
                  src={item.desktopSrc}
                  width={item.desktopWidth ?? 1536}
                />
                <h3 className="response__benefit-title">{item.title}</h3>
                <p className="response__benefit-body">{item.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
