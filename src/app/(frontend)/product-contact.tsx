import React from 'react'

import type { CmsImage, DemoForm } from '@/lib/content/types'

import { DemoFields } from './demo-fields'

export function ProductContact({
  bodyClassName,
  titleLine1,
  titleLine2,
  body,
  demo,
  image,
  desktopImage,
}: {
  bodyClassName: string
  titleLine1: string
  titleLine2: string
  body: string
  demo: DemoForm
  image: CmsImage
  desktopImage: CmsImage
}) {
  return (
    <section aria-labelledby="product-contact-heading" className="contact product-contact" id="contact">
      <img
        alt={desktopImage.alt}
        className="product-contact__photo"
        height={desktopImage.height}
        src={desktopImage.src}
        width={desktopImage.width}
      />
      <img
        alt={image.alt}
        className="contact__image product-contact__image"
        height={image.height}
        src={image.src}
        width={image.width}
      />
      <div aria-hidden="true" className="contact__shade" />
      <div className="contact__content">
        <div className="contact__copy">
          <h2 className="contact__title" id="product-contact-heading">
            {titleLine1} <br />
            {titleLine2}
          </h2>
          <p className={`product-contact__body ${bodyClassName}`}>{body}</p>
        </div>
        <DemoFields bodyClassName={bodyClassName} className="product-contact__form" demo={demo} />
      </div>
    </section>
  )
}
