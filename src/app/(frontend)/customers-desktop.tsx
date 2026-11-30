import React from 'react'

export type CustomerCard = {
  src: string
  width?: number
  height?: number
  alt: string
  title: string
  description: string
}

const defaultCustomerCards: CustomerCard[] = [
  {
    src: '/images/home/customer-residential.png',
    width: 1415,
    height: 1890,
    alt: 'Drone and cameras watching a gated residential street at night',
    title: 'Residential.',
    description: 'Smarter community protection. 24/7 automated patrols for safer communities.',
  },
  {
    src: '/images/home/customer-industrial.png',
    width: 1415,
    height: 1890,
    alt: 'Drone and cameras monitoring a warehouse loading yard',
    title: 'Industrial.',
    description: 'Secure large-scale sites. Monitor assets, perimeters, and critical areas.',
  },
  {
    src: '/images/home/customer-public.png',
    width: 1415,
    height: 1890,
    alt: 'Drone and cameras over a civic plaza and public building',
    title: 'Public & Institutional.',
    description: 'Security without disruption. Continuous monitoring for sensitive environments.',
  },
  {
    src: '/images/home/customer-security.png',
    width: 1415,
    height: 1890,
    alt: 'Security operators watching drone feeds in a control room',
    title: 'Security Companies.',
    description: 'Scale your security services. Add smart drone protection to your operations.',
  },
]

export type CustomersDesktopHeading = {
  eyebrow: string
  title: string
  description: string
}

const defaultHeading: CustomersDesktopHeading = {
  eyebrow: 'Who we serve',
  title: 'One platform. Different needs.',
  description:
    'Forte adapts to every environment, making security smarter, faster, and more efficient.',
}

export function CustomersDesktop({
  bodyClassName,
  cards: customerCards = defaultCustomerCards,
  heading = defaultHeading,
}: {
  bodyClassName: string
  cards?: CustomerCard[]
  heading?: CustomersDesktopHeading
}) {
  return (
    <div className="customers__desktop">
      <div className="customers__heading">
        <p className={`customers__pill ${bodyClassName}`}>{heading.eyebrow}</p>
        <h2 className="customers__title">{heading.title}</h2>
        <p className={`customers__body ${bodyClassName}`}>{heading.description}</p>
      </div>
      <div className="customers-grid">
        {customerCards.map((card) => (
          <article className="customers-grid__card" key={card.title}>
            <div className="customers-grid__media">
              <img
                alt={card.alt}
                className="customers-grid__image"
                height={card.height ?? 1890}
                src={card.src}
                width={card.width ?? 1415}
              />
            </div>
            <p className={`customers-grid__caption ${bodyClassName}`}>
              <span className="customers-grid__label">{card.title}</span>{' '}
              <span className="customers-grid__detail">{card.description}</span>
            </p>
          </article>
        ))}
      </div>
    </div>
  )
}
