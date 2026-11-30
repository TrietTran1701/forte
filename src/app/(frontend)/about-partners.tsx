import React from 'react'

import { withDefaults, type SectionContent } from './cms-content'

export type PartnerLogo = {
  src: string
  alt: string
  width?: number
  height?: number
}

export type DesktopPartnerLogo = PartnerLogo & {
  frame?: 'sosv' | 'hax' | 'ascend' | 'do' | 'wide'
}

const defaultContent: Required<SectionContent> = {
  eyebrow: 'Meet Our Partners',
  title: 'Building with trusted partners',
  description:
    'We are supported by investors and strategic partners who share our belief in a more capable and accessible future for robotic operations.',
}

const defaultInvestors: PartnerLogo[] = [
  { src: '/images/about/Logo/Logo%201.png', alt: 'SOSV', width: 103, height: 45 },
  { src: '/images/about/Logo/Logo%202.png', alt: 'HAX', width: 111, height: 52 },
  { src: '/images/about/Logo/Logo%203.png', alt: 'Ascend Vietnam Ventures', width: 128, height: 28 },
  { src: '/images/about/Logo/Logo%204.png', alt: 'DO Ventures', width: 84, height: 68 },
]

const defaultPartners: PartnerLogo[] = [
  { src: '/images/about/Logo/Logo%205.png', alt: 'Google for Startups', width: 147, height: 32 },
  { src: '/images/about/Logo/Logo%206.png', alt: 'Microsoft for Startups', width: 147, height: 32 },
  { src: '/images/about/Logo/Logo%207.png', alt: 'Wistron', width: 147, height: 32 },
]

type DesktopLogo = Required<DesktopPartnerLogo>

const defaultDesktopInvestors: DesktopLogo[] = [
  {
    src: '/images/about/desktop-logo-sosv.png',
    alt: 'SOSV',
    width: 1771,
    height: 767,
    frame: 'sosv',
  },
  {
    src: '/images/about/desktop-logo-hax.png',
    alt: 'HAX',
    width: 1004,
    height: 468,
    frame: 'hax',
  },
  {
    src: '/images/about/desktop-logo-ascend.png',
    alt: 'Ascend Vietnam Ventures',
    width: 1774,
    height: 887,
    frame: 'ascend',
  },
  {
    src: '/images/about/desktop-logo-do.png',
    alt: 'DO Ventures',
    width: 1254,
    height: 1254,
    frame: 'do',
  },
]

const defaultDesktopPartners: DesktopLogo[] = [
  {
    src: '/images/about/desktop-logo-google.png',
    alt: 'Google for Startups',
    width: 2122,
    height: 741,
    frame: 'wide',
  },
  {
    src: '/images/about/desktop-logo-microsoft.png',
    alt: 'Microsoft for Startups',
    width: 2121,
    height: 741,
    frame: 'wide',
  },
  {
    src: '/images/about/desktop-logo-wistron.png',
    alt: 'Wistron',
    width: 1774,
    height: 887,
    frame: 'wide',
  },
]

/** Fills missing dimensions from the default logo at the same position. */
function resolveLogos(items: PartnerLogo[], defaults: PartnerLogo[]): PartnerLogo[] {
  return items.map((item, index) => ({
    ...item,
    width: item.width ?? defaults[index]?.width,
    height: item.height ?? defaults[index]?.height,
  }))
}

/** Fills missing dimensions / crop frames from the default logo at the same position. */
function resolveDesktopLogos(items: DesktopPartnerLogo[], defaults: DesktopLogo[]): DesktopLogo[] {
  return items.map((item, index) => {
    const fallback = defaults[index]
    return {
      src: item.src,
      alt: item.alt,
      width: item.width ?? fallback?.width ?? 1254,
      height: item.height ?? fallback?.height ?? 1254,
      frame: item.frame ?? fallback?.frame ?? 'wide',
    }
  })
}

function DesktopLogos({ items }: { items: DesktopLogo[] }) {
  return (
    <ul className="partners__logos">
      {items.map((item) => (
        <li className="partners__tile" key={item.alt}>
          <span className={`partners__logo-frame partners__logo-frame--${item.frame}`}>
            <img alt={item.alt} height={item.height} src={item.src} width={item.width} />
          </span>
        </li>
      ))}
    </ul>
  )
}

function LogoGrid({ items }: { items: PartnerLogo[] }) {
  return (
    <ul className="partners__grid">
      {items.map((item) => (
        <li className="partners__card" key={item.alt}>
          <img alt={item.alt} height={item.height ?? 32} src={item.src} width={item.width ?? 147} />
        </li>
      ))}
    </ul>
  )
}

export function AboutPartners({
  bodyClassName,
  content,
  investors: investorLogos,
  partners: partnerLogos,
  desktopInvestors,
  desktopPartners,
}: {
  bodyClassName: string
  content?: SectionContent
  investors?: PartnerLogo[]
  partners?: PartnerLogo[]
  desktopInvestors?: DesktopPartnerLogo[]
  desktopPartners?: DesktopPartnerLogo[]
}) {
  const section = withDefaults(defaultContent, content)
  const investors = investorLogos
    ? resolveLogos(investorLogos, defaultInvestors)
    : defaultInvestors
  const partners = partnerLogos ? resolveLogos(partnerLogos, defaultPartners) : defaultPartners
  const desktopInvestorLogos = desktopInvestors
    ? resolveDesktopLogos(desktopInvestors, defaultDesktopInvestors)
    : defaultDesktopInvestors
  const desktopPartnerLogos = desktopPartners
    ? resolveDesktopLogos(desktopPartners, defaultDesktopPartners)
    : defaultDesktopPartners

  return (
    <section aria-label={section.title} className="partners">
      <div className="partners__copy">
        <div className="partners__intro">
          <p className={`partners__eyebrow ${bodyClassName}`}>{section.eyebrow}</p>
          <h2 className="partners__title">{section.title}</h2>
        </div>
        <p className={`partners__body ${bodyClassName}`}>{section.description}</p>
      </div>
      <div className="partners__groups">
        <div className="partners__group">
          <h3 className={`partners__label ${bodyClassName}`}>Investors</h3>
          <LogoGrid items={investors} />
        </div>
        <div className="partners__group">
          <h3 className={`partners__label ${bodyClassName}`}>Strategic Partners</h3>
          <LogoGrid items={partners} />
        </div>
      </div>
      <div className="partners__desktop">
        <div className="partners__heading">
          <p className={`partners__pill ${bodyClassName}`}>{section.eyebrow}</p>
          <h2 className="partners__desktop-title">{section.title}</h2>
          <p className={`partners__lead ${bodyClassName}`}>{section.description}</p>
        </div>
        <div className="partners__rows">
          <div className="partners__row">
            <h3 className={`partners__row-title ${bodyClassName}`}>Investors</h3>
            <DesktopLogos items={desktopInvestorLogos} />
          </div>
          <div className="partners__row partners__row--strategic">
            <h3 className={`partners__row-title ${bodyClassName}`}>Strategic Partners</h3>
            <DesktopLogos items={desktopPartnerLogos} />
          </div>
        </div>
      </div>
    </section>
  )
}
