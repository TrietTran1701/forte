import React from 'react'

import type { CmsBlock } from '@/lib/cms/types'

const defaultTitle = 'Software Licensing. Hardware Rental.'

export function ProductContact({
  bodyClassName,
  content,
}: {
  bodyClassName: string
  content?: CmsBlock
}) {
  const titleLines = (content?.title || defaultTitle).split(/(?<=\.)\s+/)

  return (
    <section aria-labelledby="product-contact-heading" className="contact product-contact" id="contact">
      <img
        alt=""
        className="product-contact__photo"
        height={772}
        src={content?.imageDesktop?.url ?? '/images/product/contact-desktop.png'}
        width={2037}
      />
      <img
        alt=""
        className="contact__image product-contact__image"
        height={1844}
        src={content?.imageMobile?.url ?? '/images/product/contact.png'}
        width={853}
      />
      <div aria-hidden="true" className="contact__shade" />
      <div className="contact__content">
        <div className="contact__copy">
          <h2 className="contact__title" id="product-contact-heading">
            {titleLines.map((line, index) => (
              <React.Fragment key={index}>
                {index > 0 ? (
                  <>
                    {' '}
                    <br />
                  </>
                ) : null}
                {line}
              </React.Fragment>
            ))}
          </h2>
          <p className={`product-contact__body ${bodyClassName}`}>
            {content?.description ??
              'Discuss software licensing and hardware rental options based on your mission, site conditions, and deployment needs.'}
          </p>
        </div>
        <div className={`contact__form product-contact__form ${bodyClassName}`}>
          <label className="contact__field">
            <img alt="" className="contact__mail" height={20} src="/mail.svg" width={20} />
            <input aria-label="Work email address" placeholder="Work email address" type="email" />
          </label>
          <a className="contact__submit" href={content?.ctaHref ?? '/contact'}>
            {content?.ctaLabel ?? 'Get a Demo'}
          </a>
        </div>
      </div>
    </section>
  )
}
