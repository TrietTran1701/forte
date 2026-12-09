import React from 'react'

import type { SiteContent } from '@/lib/content/types'

import { bodyFont, displayFont } from './fonts'
import { HeroFit } from './hero-fit'
import { PageScroll } from './home-scroll'
import type { PageDefinition } from './pages/types'
import { footerContent, SiteFooter } from './site-footer'
import { SiteHeader } from './site-header'
import { SiteLogo } from './site-logo'
import { inDesktopNav } from './site-nav'

/**
 * The frame every inner page shares: header, the page's own sections, the desktop
 * "under construction" block, and the footer. Pages never repeat this; they pass their
 * sections as children. See pages/registry.ts.
 */
export function PageShell({
  site,
  page,
  children,
}: {
  site: SiteContent
  page: PageDefinition
  children: React.ReactNode
}) {
  const desktopNav = site.nav.filter((item) => inDesktopNav(item.slug))
  const { hasHero } = page
  const stageClass = [
    'empty-stage',
    hasHero ? 'empty-stage--hero' : '',
    page.stageModifier ? `empty-stage--${page.stageModifier}` : '',
    hasHero ? '' : 'empty-stage--fit',
    displayFont.className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={stageClass}>
      {hasHero ? <HeroFit /> : null}
      {hasHero ? <PageScroll entrances={page.entrances} /> : null}
      <SiteHeader
        bodyClassName={bodyFont.className}
        compactActions={hasHero ? 'past-hero' : 'always'}
        showMenu={hasHero}
        solid={!hasHero}
      >
        <SiteLogo logo={site.logo} logoLight={site.logoLight} name={site.name} />
        <div className="empty-stage__actions">
          <nav aria-label="Primary" className={bodyFont.className}>
            <ul className="empty-stage__nav">
              {desktopNav.map((item) => (
                <li key={item.slug}>
                  <a aria-current={item.slug === page.slug ? 'page' : undefined} href={`/${item.slug}`}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <a className={`empty-stage__contact ${bodyFont.className}`} href="/contact">
            {site.contactLabel}
          </a>
        </div>
      </SiteHeader>
      {children}
      <section className="empty-stage__content">
        <img
          alt={site.construction.desktopImage.alt}
          className="empty-stage__illustration"
          height={site.construction.desktopImage.height}
          src={site.construction.desktopImage.src}
          width={site.construction.desktopImage.width}
        />
        <div className="empty-stage__copy">
          <h1>{site.construction.title}</h1>
          <p>
            {site.construction.line1}
            <br />
            {site.construction.line2}
          </p>
        </div>
      </section>
      <SiteFooter
        bodyClassName={bodyFont.className}
        swapped={page.footerSwapped}
        {...footerContent(site)}
      />
    </div>
  )
}
