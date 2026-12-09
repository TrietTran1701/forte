import React from 'react'

import type { CmsImage, NavLink, SiteContent } from '@/lib/content/types'

export function footerContent(site: SiteContent) {
  return {
    tagline: site.footerTagline,
    logo: site.footerLogo,
    desktopLogo: site.footerLogoDesktop,
    legal: site.footerLegal,
    overviewHeading: site.overviewHeading,
    overviewLinks: site.overviewLinks,
    companyHeading: site.companyHeading,
    companyLinks: site.companyLinks,
    socialHeading: site.socialHeading,
    socialLinks: site.socialLinks,
  }
}

export function SiteFooter({
  bodyClassName,
  swapped = false,
  tagline,
  logo,
  desktopLogo,
  legal,
  overviewHeading,
  overviewLinks,
  companyHeading,
  companyLinks,
  socialHeading,
  socialLinks,
}: {
  bodyClassName: string
  swapped?: boolean
  tagline: string
  logo: CmsImage
  desktopLogo: CmsImage
  legal: string
  overviewHeading: string
  overviewLinks: NavLink[]
  companyHeading: string
  companyLinks: NavLink[]
  socialHeading: string
  socialLinks: NavLink[]
}) {
  const icons = ['/linkedin.svg', '/facebook.svg']

  return (
    <footer className={`footer${swapped ? ' footer--swapped' : ''} ${bodyClassName}`}>
      <div className="footer__desktop">
        <div className="footer__identity">
          <img
            alt={desktopLogo.alt}
            className="footer__logo"
            height={desktopLogo.height}
            src={desktopLogo.src}
            width={desktopLogo.width}
          />
          <p className="footer__tagline">{tagline}</p>
        </div>
        <div className="footer__links">
          <FooterColumn heading={overviewHeading} links={overviewLinks} />
          <FooterColumn heading={companyHeading} links={companyLinks} />
          <FooterColumn heading={socialHeading} links={socialLinks} />
        </div>
      </div>
      <div className="footer__main">
        <div className="footer__brand">
          <img alt={logo.alt} className="footer__logo" height={logo.height} src={logo.src} width={logo.width} />
          <p className="footer__tagline">{tagline}</p>
        </div>
        <div className="footer__nav">
          <div className="footer__columns">
            <MobileColumn heading={overviewHeading} links={overviewLinks} />
            <MobileColumn heading={companyHeading} links={companyLinks} />
          </div>
          <MobileColumn heading={socialHeading} links={socialLinks} />
        </div>
      </div>
      <div className="footer__bar">
        <div className="footer__bar-inner">
          <div className="footer__social">
            {socialLinks.map((link, index) => (
              <a aria-label={link.label} className="footer__icon-link" href={link.href} key={link.label}>
                <img alt="" className="footer__icon" height={24} src={icons[index] || icons[0]} width={24} />
              </a>
            ))}
          </div>
          <p className="footer__legal">{legal}</p>
        </div>
      </div>
    </footer>
  )
}

function FooterColumn({ heading, links }: { heading: string; links: NavLink[] }) {
  return (
    <div className="footer__links-column">
      <p className="footer__links-heading">{heading}</p>
      <ul className="footer__links-list">
        {links.map((link) => (
          <li key={link.href}>
            <a href={link.href}>{link.label}</a>
          </li>
        ))}
      </ul>
    </div>
  )
}

function MobileColumn({ heading, links }: { heading: string; links: NavLink[] }) {
  return (
    <div className="footer__column">
      <p className="footer__heading">{heading}</p>
      <ul className="footer__list">
        {links.map((link) => (
          <li className="footer__item" key={link.href}>
            <a className="footer__link" href={link.href}>
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
