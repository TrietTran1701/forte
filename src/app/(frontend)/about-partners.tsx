import React from 'react'

import type { CmsImage } from '@/lib/content/types'

const investorFrames = ['sosv', 'hax', 'ascend', 'do']

type Logo = CmsImage & { desktopImage: CmsImage }

function DesktopLogos({ items, frames }: { items: Logo[]; frames: string[] }) {
  return (
    <ul className="partners__logos">
      {items.map((item, index) => (
        <li className="partners__tile" key={item.alt}>
          <span className={`partners__logo-frame partners__logo-frame--${frames[index] || 'wide'}`}>
            <img
              alt={item.desktopImage.alt}
              height={item.desktopImage.height}
              src={item.desktopImage.src}
              width={item.desktopImage.width}
            />
          </span>
        </li>
      ))}
    </ul>
  )
}

function LogoGrid({ items }: { items: CmsImage[] }) {
  return (
    <ul className="partners__grid">
      {items.map((item) => (
        <li className="partners__card" key={item.alt}>
          <img alt={item.alt} height={item.height} src={item.src} width={item.width} />
        </li>
      ))}
    </ul>
  )
}

export function AboutPartners({
  bodyClassName,
  eyebrow,
  title,
  body,
  investorsLabel,
  partnersLabel,
  investors,
  partners,
}: {
  bodyClassName: string
  eyebrow: string
  title: string
  body: string
  investorsLabel: string
  partnersLabel: string
  investors: Logo[]
  partners: Logo[]
}) {
  return (
    <section aria-label={title} className="partners">
      <div className="partners__copy">
        <div className="partners__intro">
          <p className={`partners__eyebrow ${bodyClassName}`}>{eyebrow}</p>
          <h2 className="partners__title">{title}</h2>
        </div>
        <p className={`partners__body ${bodyClassName}`}>{body}</p>
      </div>
      <div className="partners__groups">
        <div className="partners__group">
          <h3 className={`partners__label ${bodyClassName}`}>{investorsLabel}</h3>
          <LogoGrid items={investors} />
        </div>
        <div className="partners__group">
          <h3 className={`partners__label ${bodyClassName}`}>{partnersLabel}</h3>
          <LogoGrid items={partners} />
        </div>
      </div>
      <div className="partners__desktop">
        <div className="partners__heading">
          <p className={`partners__pill ${bodyClassName}`}>{eyebrow}</p>
          <h2 className="partners__desktop-title">{title}</h2>
          <p className={`partners__lead ${bodyClassName}`}>{body}</p>
        </div>
        <div className="partners__rows">
          <div className="partners__row">
            <h3 className={`partners__row-title ${bodyClassName}`}>{investorsLabel}</h3>
            <DesktopLogos frames={investorFrames} items={investors} />
          </div>
          <div className="partners__row partners__row--strategic">
            <h3 className={`partners__row-title ${bodyClassName}`}>{partnersLabel}</h3>
            <DesktopLogos frames={partners.map(() => 'wide')} items={partners} />
          </div>
        </div>
      </div>
    </section>
  )
}
