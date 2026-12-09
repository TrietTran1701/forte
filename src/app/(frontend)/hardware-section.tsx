import React from 'react'

const crops = ['hardware__photo--drones', 'hardware__photo--pads']

type HardwareCard = {
  src: string
  alt: string
  width: number
  height: number
  label: string
  description: string
  framed?: boolean
}

type HardwareDesktopCard = {
  src: string
  alt: string
  width: number
  height: number
  title: string
  description: string
}

export function HardwareSection({
  bodyClassName,
  eyebrow,
  title,
  body,
  hardwareCards,
  hardwareDesktop,
}: {
  bodyClassName: string
  eyebrow: string
  title: string
  body: string
  hardwareCards: HardwareCard[]
  hardwareDesktop: HardwareDesktopCard[]
}) {
  return (
    <section aria-labelledby="hardware-heading" className="product hardware">
      <div className="product__copy">
        <div className="product__intro">
          <p className={`product__eyebrow ${bodyClassName}`}>{eyebrow}</p>
          <h2 className="product__title" id="hardware-heading">
            {title}
          </h2>
        </div>
        <p className={`product__body ${bodyClassName}`}>{body}</p>
      </div>
      <div className="hardware__list">
        {hardwareCards.map((card) => (
          <article className="hardware__card" key={card.src}>
            <div className="hardware__media">
              <img
                alt={card.alt}
                className={card.framed ? 'hardware__image hardware__image--framed' : 'hardware__image'}
                height={card.height}
                src={card.src}
                width={card.width}
              />
            </div>
            <p className={`hardware__caption ${bodyClassName}`}>
              <span className="hardware__label">{card.label}</span> {card.description}
            </p>
          </article>
        ))}
      </div>
      <div className="hardware__desktop">
        <div className="hardware__heading">
          <p className={`hardware__pill ${bodyClassName}`}>{eyebrow}</p>
          <h2 className="hardware__title">{title}</h2>
          <p className={`hardware__lead ${bodyClassName}`}>{body}</p>
        </div>
        <div className="hardware__grid">
          {hardwareDesktop.map((card, index) => (
            <article className="hardware__tile" key={card.src}>
              <img
                alt={card.alt}
                className={`hardware__photo ${crops[index] || ''}`}
                height={card.height}
                src={card.src}
                width={card.width}
              />
              <div className={`hardware__overlay ${bodyClassName}`}>
                <h3 className="hardware__name">{card.title}</h3>
                <p className="hardware__detail">{card.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
