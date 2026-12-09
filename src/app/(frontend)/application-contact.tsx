import React from 'react'

import type { CmsImage, DemoForm } from '@/lib/content/types'

import { DemoFields } from './demo-fields'

export function ApplicationContact({
  bodyClassName,
  eyebrow,
  title,
  body,
  demo,
  mark,
  desktopMark,
}: {
  bodyClassName: string
  eyebrow: string
  title: string
  body: string
  demo: DemoForm
  mark: CmsImage
  desktopMark: CmsImage
}) {
  return (
    <section aria-labelledby="application-contact-heading" className="app-contact" id="contact">
      <div className="app-contact__content">
        <div className="app-contact__heading">
          <img
            alt={mark.alt}
            className="app-contact__mark app-contact__mark--mobile"
            height={48}
            src={mark.src}
            width={48}
          />
          <img
            alt={desktopMark.alt}
            className="app-contact__mark app-contact__mark--desktop"
            height={desktopMark.height}
            src={desktopMark.src}
            width={desktopMark.width}
          />
          <div className="app-contact__copy">
            <div className="app-contact__intro">
              <p className={`app-contact__eyebrow ${bodyClassName}`}>{eyebrow}</p>
              <h2 className="app-contact__title" id="application-contact-heading">
                {title}
              </h2>
            </div>
            <p className={`app-contact__body ${bodyClassName}`}>{body}</p>
          </div>
        </div>
        <DemoFields bodyClassName={bodyClassName} className="app-contact__form" demo={demo} />
      </div>
    </section>
  )
}
