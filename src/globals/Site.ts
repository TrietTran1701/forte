import type { GlobalConfig } from 'payload'

import { sitePages } from '../app/(frontend)/site-nav'
import { fixedRows, image, linkFields, paragraph, text } from '../fields'
import { revalidate } from '../hooks/revalidate'

// Follows the page list in site-nav.ts, so a new page is revalidated and gets a label row automatically.
const pages = ['/', ...sitePages.map((page) => `/${page.slug}`)]

export const Site: GlobalConfig = {
  slug: 'site',
  label: 'Site',
  admin: { group: 'Pages' },
  access: { read: () => true },
  versions: { drafts: true },
  hooks: { afterChange: [revalidate(pages)] },
  fields: [
    text('name', 'Site name'),
    text('headline', 'SEO headline'),
    paragraph('description', 'SEO description'),
    fixedRows('nav', 'Navigation labels', sitePages.length, [text('label', 'Label')]),
    text('contactLabel', 'Header contact label'),
    image('logo', 'Header logo'),
    image('logoLight', 'Header logo on dark photos'),
    paragraph('footerTagline', 'Footer tagline'),
    image('footerLogo', 'Footer wordmark'),
    image('footerLogoDesktop', 'Footer wordmark, desktop'),
    text('footerLegal', 'Footer legal line'),
    text('overviewHeading', 'Footer overview heading'),
    fixedRows('overviewLinks', 'Footer overview links', 2, linkFields),
    text('companyHeading', 'Footer company heading'),
    fixedRows('companyLinks', 'Footer company links', 2, linkFields),
    text('socialHeading', 'Footer social heading'),
    fixedRows('socialLinks', 'Footer social links', 2, linkFields),
    fixedRows('demoBenefits', 'Demo benefits', 4, [text('text', 'Benefit')]),
    text('demoEmailLabel', 'Email field label'),
    text('demoEmailPlaceholder', 'Email field placeholder'),
    text('demoButtonLabel', 'Demo button label'),
    text('constructionTitle', 'Under-construction title'),
    text('constructionLine1', 'Under-construction line 1'),
    text('constructionLine2', 'Under-construction line 2'),
    text('constructionReturnLabel', 'Return link label'),
    image('constructionImage', 'Under-construction illustration'),
    image('constructionDesktopImage', 'Under-construction illustration, desktop'),
  ],
}
