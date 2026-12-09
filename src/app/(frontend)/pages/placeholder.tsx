import React from 'react'

import { bodyFont } from '../fonts'
import type { PageDefinition } from './types'

/**
 * The "under construction" page. Any slug in site-nav.ts that has no page file of its own
 * (today: technology) renders this. Creating pages/<slug>.tsx and listing it in registry.ts
 * replaces it.
 */
export const placeholderPage: Omit<PageDefinition, 'slug'> = {
  hasHero: false,
  async describe(site) {
    return `${site.construction.line1} ${site.construction.line2}`
  },
  Sections({ site, label }) {
    return (
      <section className="construction">
        <nav aria-label="Breadcrumb" className={`construction__crumb ${bodyFont.className}`}>
          <a href="/">Home</a>
          <img alt="" height={24} src="/chevron-right.svg" width={24} />
          <span aria-current="page">{label}</span>
        </nav>
        <div className="construction__art">
          <img
            alt={site.construction.image.alt}
            className="construction__illustration"
            height={site.construction.image.height}
            src={site.construction.image.src}
            width={site.construction.image.width}
          />
        </div>
        <div className="construction__copy">
          <h1>{site.construction.title}</h1>
          <p className={bodyFont.className}>
            {site.construction.line1}
            <br />
            {site.construction.line2}
          </p>
        </div>
        <a className={`construction__return ${bodyFont.className}`} href="/">
          {site.construction.returnLabel}
        </a>
      </section>
    )
  },
}
