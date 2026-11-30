import React from 'react'

import type { CmsBlock } from '@/lib/cms/types'

export function ApplicationContact({
  bodyClassName,
  content,
}: {
  bodyClassName: string
  content?: CmsBlock
}) {
  return (
    <section aria-labelledby="application-contact-heading" className="app-contact" id="contact">
      <div className="app-contact__content">
        <div className="app-contact__heading">
          <img
            alt=""
            className="app-contact__mark app-contact__mark--mobile"
            height={48}
            src="/logo-light.svg"
            width={48}
          />
          <img
            alt=""
            className="app-contact__mark app-contact__mark--desktop"
            height={2911}
            src={content?.imageDesktop?.url ?? '/images/application/desktop-mark.png'}
            width={2911}
          />
          <div className="app-contact__copy">
            <div className="app-contact__intro">
              <p className={`app-contact__eyebrow ${bodyClassName}`}>{content?.eyebrow ?? 'Request a demo'}</p>
              <h2 className="app-contact__title" id="application-contact-heading">
                {content?.title ?? 'Bring your mission to Forte'}
              </h2>
            </div>
            <p className={`app-contact__body ${bodyClassName}`}>
              {content?.description ??
                'Tell us about your site, operating environment, and team’s needs. Explore how coordinated drone fleets could support your operations.'}
            </p>
          </div>
        </div>
        <div className={`contact__form app-contact__form ${bodyClassName}`}>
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
