import React from 'react'

import { getApplicationsContent } from '@/lib/content/load'

import { ApplicationContact } from '../application-contact'
import { ApplicationCustomers } from '../application-customers'
import { ApplicationHero } from '../application-hero'
import { ApplicationResponse } from '../application-response'
import { bodyFont } from '../fonts'
import type { PageDefinition } from './types'

export const applicationsPage: PageDefinition = {
  slug: 'applications',
  hasHero: true,
  stageModifier: 'applications',
  entrances: {
    desktop: [
      {
        trigger: '.ideal',
        box: '.ideal__heading',
        lines: ['.ideal__pill', '.ideal__desktop-title', '.ideal__lead'],
        items: '.ideal__card',
      },
      {
        trigger: '.response',
        box: '.response__heading',
        lines: ['.response__pill', '.response__desktop-title', '.response__desktop-body'],
        items: '.response__benefit',
      },
    ],
    mobile: [
      {
        trigger: '.ideal',
        box: '.ideal__copy',
        lines: ['.ideal__eyebrow', '.ideal__title', '.ideal__body'],
        items: '.ideal-carousel__card',
      },
      {
        trigger: '.response',
        box: '.response__copy',
        lines: ['.response__eyebrow', '.response__title', '.response__body'],
        items: '.response__item',
      },
    ],
  },
  async describe() {
    return (await getApplicationsContent()).heroBody
  },
  async Sections({ site }) {
    const applications = await getApplicationsContent()
    return (
      <>
        <ApplicationHero
          body={applications.heroBody}
          bodyClassName={bodyFont.className}
          cta={applications.heroCta}
          desktopImage={applications.heroDesktopImage}
          eyebrow={applications.heroEyebrow}
          image={applications.heroImage}
          title={applications.heroTitle}
        />
        <ApplicationCustomers
          body={applications.idealBody}
          bodyClassName={bodyFont.className}
          customerSlides={applications.idealSlides.map((slide) => ({
            src: slide.image.src,
            desktopSrc: slide.desktopImage.src,
            desktopWidth: slide.desktopImage.width,
            desktopHeight: slide.desktopImage.height,
            alt: slide.image.alt,
            title: slide.title,
            description: slide.description,
          }))}
          eyebrow={applications.idealEyebrow}
          title={applications.idealTitle}
        />
        <ApplicationResponse
          body={applications.responseBody}
          bodyClassName={bodyFont.className}
          desktopBody={applications.responseDesktopBody}
          desktopImage={applications.responseDesktopImage}
          desktopTitle={applications.responseDesktopTitle}
          eyebrow={applications.responseEyebrow}
          image={applications.responseImage}
          title={applications.responseTitle}
          useCases={applications.responseCases.map((item) => ({
            src: item.icon.src,
            desktopSrc: item.desktopIcon.src,
            desktopWidth: item.desktopIcon.width,
            desktopHeight: item.desktopIcon.height,
            alt: item.icon.alt,
            title: item.title,
            description: item.description,
          }))}
        />
        <ApplicationContact
          body={applications.contactBody}
          bodyClassName={bodyFont.className}
          demo={site.demo}
          desktopMark={applications.contactDesktopMark}
          eyebrow={applications.contactEyebrow}
          mark={applications.contactMark}
          title={applications.contactTitle}
        />
      </>
    )
  },
}
