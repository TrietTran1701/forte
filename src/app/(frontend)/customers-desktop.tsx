import React from 'react'

type CustomerCard = {
  src: string
  width: number
  height: number
  alt: string
  title: string
  description: string
}

export function CustomersDesktop({
  bodyClassName,
  customerCards,
  eyebrow,
  title,
  body,
}: {
  bodyClassName: string
  customerCards: CustomerCard[]
  eyebrow: string
  title: string
  body: string
}) {
  return (
    <div className="customers__desktop">
      <div className="customers__heading">
        <p className={`customers__pill ${bodyClassName}`}>{eyebrow}</p>
        <h2 className="customers__title">{title}</h2>
        <p className={`customers__body ${bodyClassName}`}>{body}</p>
      </div>
      <div className="customers-grid">
        {customerCards.map((card) => (
          <article className="customers-grid__card" key={card.title}>
            <div className="customers-grid__media">
              <img
                alt={card.alt}
                className="customers-grid__image"
                height={card.height}
                src={card.src}
                width={card.width}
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
