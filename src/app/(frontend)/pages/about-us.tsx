import React from 'react'

import { getAboutContent } from '@/lib/content/load'

import { AboutHero } from '../about-hero'
import { AboutPartners } from '../about-partners'
import { AboutTeam } from '../about-team'
import { bodyFont } from '../fonts'
import type { PageDefinition } from './types'

export const aboutPage: PageDefinition = {
  slug: 'about-us',
  hasHero: true,
  stageModifier: 'about',
  footerSwapped: true,
  async describe() {
    return (await getAboutContent()).heroBody
  },
  async Sections() {
    const about = await getAboutContent()
    return (
      <>
        <AboutHero
          body={about.heroBody}
          bodyClassName={bodyFont.className}
          cta={about.heroCta}
          desktopImage={about.heroDesktopImage}
          eyebrow={about.heroEyebrow}
          image={about.heroImage}
          title={about.heroTitle}
        />
        <AboutTeam
          advisorsLabel={about.teamAdvisorsLabel}
          backLabel={about.teamBackLabel}
          body={about.teamBody}
          bodyClassName={bodyFont.className}
          crumbLabel={about.teamCrumbLabel}
          detailTitle={about.teamDetailTitle}
          detailsLabel={about.teamDetailsLabel}
          eyebrow={about.teamEyebrow}
          managementLabel={about.teamManagementLabel}
          members={about.members}
          title={about.teamTitle}
        />
        <AboutPartners
          body={about.partnersBody}
          bodyClassName={bodyFont.className}
          eyebrow={about.partnersEyebrow}
          investors={about.investors}
          investorsLabel={about.investorsLabel}
          partners={about.partners}
          partnersLabel={about.partnersLabel}
          title={about.partnersTitle}
        />
      </>
    )
  },
}
