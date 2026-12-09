import React from 'react'

import { getContactContent } from '@/lib/content/load'

import { ContactHero } from '../contact-hero'
import { bodyFont } from '../fonts'
import type { PageDefinition } from './types'

export const contactPage: PageDefinition = {
  slug: 'contact',
  hasHero: true,
  stageModifier: 'contact',
  async describe(site) {
    const contact = await getContactContent()
    return `${contact.title}. ${site.demo.benefits.join(', ')}.`
  },
  async Sections({ site }) {
    const contact = await getContactContent()
    return (
      <ContactHero
        benefits={site.demo.benefits}
        bodyClassName={bodyFont.className}
        demo={site.demo}
        desktopImage={contact.desktopImage}
        eyebrow={contact.eyebrow}
        image={contact.image}
        title={contact.title}
      />
    )
  },
}
