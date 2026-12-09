import config from '@payload-config'
import { getPayload } from 'payload'

import { sitePages } from '@/app/(frontend)/site-nav'

import type {
  AboutContent,
  ApplicationsContent,
  CmsImage,
  ContactContent,
  HomeContent,
  ProductsContent,
  SiteContent,
  TeamMember,
} from './types'

type MediaDoc = {
  url?: string | null
  alt?: string | null
  width?: number | null
  height?: number | null
}

type Doc = Record<string, unknown>

const slugs = ['site', 'home', 'products', 'applications', 'about', 'contact'] as const

function image(value: unknown): CmsImage {
  const media = value && typeof value === 'object' ? (value as MediaDoc) : null
  return {
    src: media?.url || '',
    alt: media?.alt || '',
    width: media?.width || 1,
    height: media?.height || 1,
  }
}

function optionalSrc(value: unknown) {
  const src = image(value).src
  return src || undefined
}

function text(value: unknown) {
  return typeof value === 'string' ? value : ''
}

function rows(value: unknown) {
  return Array.isArray(value) ? (value as Doc[]) : []
}

function links(value: unknown) {
  return rows(value).map((row) => ({ label: text(row.label), href: text(row.href) }))
}

function benefits(value: unknown) {
  return rows(value).map((row) => text(row.text))
}

function paragraphs(value: unknown) {
  return text(value)
    .split(/\n\s*\n/)
    .map((part) => part.trim())
    .filter(Boolean)
}

async function readGlobal(slug: (typeof slugs)[number]) {
  const payload = await getPayload({ config })
  const doc = (await payload.findGlobal({ slug, depth: 1, draft: false })) as unknown as Doc
  if (!doc || Object.keys(doc).length === 0) {
    throw new Error(`Missing “${slug}” content. Run npm run seed.`)
  }
  return doc
}

export async function getSiteContent(): Promise<SiteContent> {
  const doc = await readGlobal('site')
  const name = text(doc.name)
  const headline = text(doc.headline)
  const nav = rows(doc.nav)

  return {
    name,
    headline,
    description: text(doc.description),
    title: `${name} — ${headline}`,
    nav: sitePages.map((page, index) => ({
      slug: page.slug,
      label: text(nav[index]?.label) || page.label,
    })),
    contactLabel: text(doc.contactLabel),
    logo: image(doc.logo),
    logoLight: image(doc.logoLight),
    footerTagline: text(doc.footerTagline),
    footerLogo: image(doc.footerLogo),
    footerLogoDesktop: image(doc.footerLogoDesktop),
    footerLegal: text(doc.footerLegal),
    overviewHeading: text(doc.overviewHeading),
    overviewLinks: links(doc.overviewLinks),
    companyHeading: text(doc.companyHeading),
    companyLinks: links(doc.companyLinks),
    socialHeading: text(doc.socialHeading),
    socialLinks: links(doc.socialLinks),
    demo: {
      benefits: benefits(doc.demoBenefits),
      emailLabel: text(doc.demoEmailLabel),
      emailPlaceholder: text(doc.demoEmailPlaceholder),
      buttonLabel: text(doc.demoButtonLabel),
    },
    construction: {
      title: text(doc.constructionTitle),
      line1: text(doc.constructionLine1),
      line2: text(doc.constructionLine2),
      returnLabel: text(doc.constructionReturnLabel),
      image: image(doc.constructionImage),
      desktopImage: image(doc.constructionDesktopImage),
    },
  }
}

export async function getHomeContent(): Promise<HomeContent> {
  const doc = await readGlobal('home')
  return {
    heroHeadline: text(doc.heroHeadline),
    heroLine1: text(doc.heroLine1),
    heroLine2: text(doc.heroLine2),
    heroCta: text(doc.heroCta),
    heroImage: image(doc.heroImage),
    heroDesktopImage: image(doc.heroDesktopImage),
    aboutEyebrow: text(doc.aboutEyebrow),
    aboutTitle: text(doc.aboutTitle),
    aboutBody: text(doc.aboutBody),
    aboutSlides: rows(doc.aboutSlides).map((row) => ({
      title: text(row.title),
      description: text(row.description),
      image: image(row.image),
      headingImage: image(row.headingImage),
      extendedImage: image(row.extendedImage),
    })),
    productEyebrow: text(doc.productEyebrow),
    productTitle: text(doc.productTitle),
    productBody: text(doc.productBody),
    productDesktopBody: text(doc.productDesktopBody),
    productSlides: rows(doc.productSlides).map((row) => ({
      title: text(row.title),
      description: text(row.description),
      desktopTitle: text(row.desktopTitle),
      desktopDescription: text(row.desktopDescription),
      image: image(row.image),
      desktopImage: image(row.desktopImage),
    })),
    customersEyebrow: text(doc.customersEyebrow),
    customersTitle: text(doc.customersTitle),
    customersBody: text(doc.customersBody),
    customersDesktopBody: text(doc.customersDesktopBody),
    customerSlides: rows(doc.customerSlides).map((row) => ({
      title: text(row.title),
      description: text(row.description),
      detail: text(row.detail) || undefined,
      desktopDescription: text(row.desktopDescription),
      image: image(row.image),
      desktopImage: image(row.desktopImage),
    })),
    contactEyebrow: text(doc.contactEyebrow),
    contactTitle: text(doc.contactTitle),
    contactImage: image(doc.contactImage),
    contactDesktopImage: image(doc.contactDesktopImage),
  }
}

export async function getProductsContent(): Promise<ProductsContent> {
  const doc = await readGlobal('products')
  return {
    heroEyebrow: text(doc.heroEyebrow),
    heroTitle: text(doc.heroTitle),
    heroBody: text(doc.heroBody),
    heroCta: text(doc.heroCta),
    heroImage: image(doc.heroImage),
    heroDesktopImage: image(doc.heroDesktopImage),
    softwareEyebrow: text(doc.softwareEyebrow),
    softwareTitle: text(doc.softwareTitle),
    softwareBody: text(doc.softwareBody),
    softwareDesktopTitle: text(doc.softwareDesktopTitle),
    softwareSlides: rows(doc.softwareSlides).map((row) => ({
      title: text(row.title),
      description: text(row.description),
      image: image(row.image),
      desktopImage: image(row.desktopImage),
    })),
    hardwareEyebrow: text(doc.hardwareEyebrow),
    hardwareTitle: text(doc.hardwareTitle),
    hardwareBody: text(doc.hardwareBody),
    hardwareSlides: rows(doc.hardwareSlides).map((row) => ({
      title: text(row.desktopTitle),
      description: text(row.description),
      label: text(row.label),
      desktopTitle: text(row.desktopTitle),
      desktopDescription: text(row.desktopDescription),
      image: image(row.image),
      desktopImage: image(row.desktopImage),
    })),
    contactTitleLine1: text(doc.contactTitleLine1),
    contactTitleLine2: text(doc.contactTitleLine2),
    contactBody: text(doc.contactBody),
    contactImage: image(doc.contactImage),
    contactDesktopImage: image(doc.contactDesktopImage),
  }
}

export async function getApplicationsContent(): Promise<ApplicationsContent> {
  const doc = await readGlobal('applications')
  return {
    heroEyebrow: text(doc.heroEyebrow),
    heroTitle: text(doc.heroTitle),
    heroBody: text(doc.heroBody),
    heroCta: text(doc.heroCta),
    heroImage: image(doc.heroImage),
    heroDesktopImage: image(doc.heroDesktopImage),
    idealEyebrow: text(doc.idealEyebrow),
    idealTitle: text(doc.idealTitle),
    idealBody: text(doc.idealBody),
    idealSlides: rows(doc.idealSlides).map((row) => ({
      title: text(row.title),
      description: text(row.description),
      image: image(row.image),
      desktopImage: image(row.desktopImage),
    })),
    responseEyebrow: text(doc.responseEyebrow),
    responseTitle: text(doc.responseTitle),
    responseBody: text(doc.responseBody),
    responseDesktopTitle: text(doc.responseDesktopTitle),
    responseDesktopBody: text(doc.responseDesktopBody),
    responseImage: image(doc.responseImage),
    responseDesktopImage: image(doc.responseDesktopImage),
    responseCases: rows(doc.responseCases).map((row) => ({
      title: text(row.title),
      description: text(row.description),
      image: image(row.icon),
      icon: image(row.icon),
      desktopIcon: image(row.desktopIcon),
    })),
    contactEyebrow: text(doc.contactEyebrow),
    contactTitle: text(doc.contactTitle),
    contactBody: text(doc.contactBody),
    contactMark: image(doc.contactMark),
    contactDesktopMark: image(doc.contactDesktopMark),
  }
}

export async function getAboutContent(): Promise<AboutContent> {
  const doc = await readGlobal('about')
  const members: TeamMember[] = rows(doc.members).map((row) => ({
    id: text(row.name),
    group: row.group === 'advisors' ? 'advisors' : 'management',
    groupLabel: row.group === 'advisors' ? text(doc.teamAdvisorsLabel) : text(doc.teamManagementLabel),
    name: text(row.name),
    title: text(row.role),
    summary: text(row.summary),
    bio: paragraphs(row.bio),
    initials: text(row.initials),
    cardImage: optionalSrc(row.cardImage),
    portrait: optionalSrc(row.portrait),
  }))

  return {
    heroEyebrow: text(doc.heroEyebrow),
    heroTitle: text(doc.heroTitle),
    heroBody: text(doc.heroBody),
    heroCta: text(doc.heroCta),
    heroImage: image(doc.heroImage),
    heroDesktopImage: image(doc.heroDesktopImage),
    teamEyebrow: text(doc.teamEyebrow),
    teamTitle: text(doc.teamTitle),
    teamBody: text(doc.teamBody),
    teamManagementLabel: text(doc.teamManagementLabel),
    teamAdvisorsLabel: text(doc.teamAdvisorsLabel),
    teamDetailsLabel: text(doc.teamDetailsLabel),
    teamDetailTitle: text(doc.teamDetailTitle),
    teamBackLabel: text(doc.teamBackLabel),
    teamCrumbLabel: text(doc.teamCrumbLabel),
    members,
    partnersEyebrow: text(doc.partnersEyebrow),
    partnersTitle: text(doc.partnersTitle),
    partnersBody: text(doc.partnersBody),
    investorsLabel: text(doc.investorsLabel),
    partnersLabel: text(doc.partnersLabel),
    investors: rows(doc.investors).map((row) => ({
      ...image(row.image),
      desktopImage: image(row.desktopImage),
    })),
    partners: rows(doc.partners).map((row) => ({
      ...image(row.image),
      desktopImage: image(row.desktopImage),
    })),
  }
}

export async function getContactContent(): Promise<ContactContent> {
  const doc = await readGlobal('contact')
  return {
    eyebrow: text(doc.eyebrow),
    title: text(doc.title),
    image: image(doc.image),
    desktopImage: image(doc.desktopImage),
  }
}
