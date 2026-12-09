import React from 'react'

type UseCase = {
  src: string
  desktopSrc: string
  desktopWidth: number
  desktopHeight: number
  alt: string
  title: string
  description: string
}

export function ApplicationResponse({
  bodyClassName,
  useCases,
  image,
  desktopImage,
  eyebrow,
  title,
  body,
  desktopTitle,
  desktopBody,
}: {
  bodyClassName: string
  useCases: UseCase[]
  image: { src: string; width: number; height: number }
  desktopImage: { src: string; width: number; height: number }
  eyebrow: string
  title: string
  body: string
  desktopTitle: string
  desktopBody: string
}) {
  return (
    <section aria-label={desktopTitle} className="response">
      <img
        alt=""
        className="response__photo"
        height={desktopImage.height}
        src={desktopImage.src}
        width={desktopImage.width}
      />
      <img
        alt=""
        className="response__image"
        height={image.height}
        src={image.src}
        width={image.width}
      />
      <div className="response__overlay" />
      <div className="response__copy">
        <div className="response__intro">
          <p className={`response__eyebrow ${bodyClassName}`}>{eyebrow}</p>
          <h2 className="response__title">{title}</h2>
        </div>
        <p className={`response__body ${bodyClassName}`}>{body}</p>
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
            <p className="response__pill">{eyebrow}</p>
            <h2 className="response__desktop-title">{desktopTitle}</h2>
            <p className="response__desktop-body">{desktopBody}</p>
            <div className="response__rule" />
          </div>
          <ul className="response__benefits">
            {useCases.map((item) => (
              <li className="response__benefit" key={item.title}>
                <img
                  alt=""
                  className="response__benefit-icon"
                  height={item.desktopHeight}
                  src={item.desktopSrc}
                  width={item.desktopWidth}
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
