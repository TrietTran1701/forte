import React from 'react'

import { getSiteContentMap } from '@/lib/cms/get-site-content'
import { linesFromDescription } from '@/lib/cms/text'
import type { CmsBlock } from '@/lib/cms/types'
import { getSiteUrl, siteDescription, siteHeadline, siteName } from '@/lib/site'

import { AboutDesktop } from './about-desktop'
import { CardCarousel } from './card-carousel'
import { mapBlocks, sectionFromBlock } from './cms-blocks'
import { Emphasized, imageMimeType } from './cms-content'
import { HeroFit } from './hero-fit'
import { HomeScroll } from './home-scroll'
import { CustomersCarousel } from './customers-carousel'
import { CustomersDesktop } from './customers-desktop'
import { bodyFont, displayFont } from './fonts'
import { ProductCarousel } from './product-carousel'
import { ProductDesktop } from './product-desktop'
import { SiteFooter } from './site-footer'
import { SiteHeader } from './site-header'
import { SiteLogo } from './site-logo'
import { sitePages } from './site-nav'
import './styles.css'

const desktopNav = sitePages.filter((page) => page.slug !== 'contact' && page.slug !== 'technology')

const siteUrl = getSiteUrl()

const defaultContactBenefits = [
  '24/7 autonomous monitoring',
  'Real-time alerts & visibility',
  'Scalable site protection',
  'Expert support',
]

const benefitsEmphasis = [
  'mission control',
  'autonomous drone fleets',
  'coordinate faster',
  'greater control',
]
const solutionsEmphasis = [
  'surveillance software and autonomous',
  'multi-drone missions',
  'AI-supported analysis.',
]
const customersEmphasis = ['every environment']

function buildStructuredData(headline: string, description: string) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${siteUrl}/#organization`,
        name: siteName,
        url: siteUrl,
        logo: `${siteUrl}/logo.svg`,
        description,
      },
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        name: siteName,
        url: siteUrl,
        description,
        publisher: { '@id': `${siteUrl}/#organization` },
      },
      {
        '@type': 'WebPage',
        '@id': `${siteUrl}/#webpage`,
        url: siteUrl,
        name: `${siteName} — ${headline}`,
        description,
        isPartOf: { '@id': `${siteUrl}/#website` },
        about: { '@id': `${siteUrl}/#organization` },
      },
    ],
  }
}

export default async function HomePage() {
  const content = await getSiteContentMap()

  const hero = content.get('home.hero')
  const benefits = content.get('home.benefits')
  const solutions = content.get('home.solutions')
  const customers = content.get('home.customers')
  const contact = content.get('home.contact')
  const footer = content.get('site.footer')

  const headline = hero?.title ?? siteHeadline
  const description = hero?.description ?? siteDescription
  const heroDescription = description.split(/(?<=delivering )/)
  const structuredData = buildStructuredData(headline, description)

  const heroDesktopSrc = hero?.imageDesktop?.url ?? '/images/home-hero-desktop.webp'
  const heroMobileSrc = hero?.imageMobile?.url ?? '/images/home-hero-mobile.webp'
  const heroDesktopType = imageMimeType(heroDesktopSrc)
  const heroMobileType = imageMimeType(heroMobileSrc)

  const imageSlide = (block: CmsBlock) =>
    block.image?.url && block.title && block.description
      ? {
          src: block.image.url,
          alt: block.image.alt || block.title,
          title: block.title,
          description: block.description,
        }
      : null

  const featureSlides = mapBlocks(content, 'home.feature', imageSlide)
  const productSlides = mapBlocks(content, 'home.product', imageSlide)
  const productDesktopSlides = mapBlocks(content, 'home.productDesktop', imageSlide)
  const aboutSlides = mapBlocks(content, 'home.aboutDesktop', (block) => {
    if (!block.image?.url || !block.imageDesktop?.url || !block.title || !block.description) {
      return null
    }
    // Desktop benefit cards share their alt text with the matching mobile feature card.
    const feature = content.get(`home.feature.${block.key.split('.').pop()}`)
    return {
      headingSrc: block.image.url,
      extendedSrc: block.imageDesktop.url,
      alt: feature?.image?.alt || block.image.alt || block.title,
      title: block.title,
      description: block.description,
      headingWidth: block.image.width ?? undefined,
      headingHeight: block.image.height ?? undefined,
      extendedWidth: block.imageDesktop.width ?? undefined,
      extendedHeight: block.imageDesktop.height ?? undefined,
    }
  })
  const customerSlides = mapBlocks(content, 'home.customer', (block) => {
    const slide = imageSlide(block)
    if (!slide) return null
    // Extra lines in the CMS description render as the card's secondary detail line.
    const [first, ...rest] = linesFromDescription(block.description)
    return {
      ...slide,
      description: first ?? slide.description,
      detail: rest.length > 0 ? rest.join(' ') : undefined,
    }
  })
  const customerCards = mapBlocks(content, 'home.customer', (block) => {
    const image = block.imageDesktop ?? block.image
    if (!image?.url || !block.title || !block.description) return null
    return {
      src: image.url,
      alt: image.alt || block.title,
      title: block.title,
      description: linesFromDescription(block.description).join(' '),
      width: image.width ?? undefined,
      height: image.height ?? undefined,
    }
  })

  const contactBenefitLines = linesFromDescription(contact?.description)
  const contactBenefits =
    contactBenefitLines.length > 0 ? contactBenefitLines : defaultContactBenefits

  return (
    <div className={`empty-stage empty-stage--home ${displayFont.className}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <HomeScroll />
      <SiteHeader bodyClassName={bodyFont.className} compactActions="past-hero">
        <SiteLogo />
        <div className="empty-stage__actions">
          <nav aria-label="Primary" className={bodyFont.className}>
            <ul className="empty-stage__nav">
              {desktopNav.map((page) => (
                <li key={page.slug}>
                  <a href={`/${page.slug}`}>{page.label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <a className={`empty-stage__contact ${bodyFont.className}`} href="/contact">
            Contact Us
          </a>
        </div>
      </SiteHeader>
      <HeroFit />
      <section className="hero home-hero">
        <link
          rel="preload"
          as="image"
          href={heroDesktopSrc}
          type={heroDesktopType}
          media="(min-width: 768px)"
          fetchPriority="high"
        />
        <link
          rel="preload"
          as="image"
          href={heroMobileSrc}
          type={heroMobileType}
          media="(max-width: 767px)"
          fetchPriority="high"
        />
        <div className="home-hero__media">
          <picture>
            <source
              media="(min-width: 768px)"
              srcSet={heroDesktopSrc}
              type={heroDesktopType}
            />
            <img
              alt=""
              className="hero__image"
              fetchPriority="high"
              height={812}
              src={heroMobileSrc}
              width={375}
            />
          </picture>
          <div aria-hidden="true" className="home-hero__veil" />
        </div>
        <div className="hero__copy">
          <div className="hero__text">
            <h1>{headline}</h1>
            <p className={bodyFont.className}>
              {heroDescription[0]}
              <br className="home-hero__break" />
              {heroDescription[1]}
            </p>
          </div>
          <a className={`hero__cta ${bodyFont.className}`} href={hero?.ctaHref ?? '/contact'}>
            {hero?.ctaLabel ?? 'Get a Demo'}
          </a>
        </div>
      </section>
      <section aria-labelledby="about-heading" className="about">
        <AboutDesktop
          bodyClassName={bodyFont.className}
          heading={sectionFromBlock(benefits)}
          slides={aboutSlides}
        />
        <div className="about__copy">
          <div className="about__intro">
            <p className={`about__eyebrow ${bodyFont.className}`}>
              {benefits?.eyebrow ?? 'Key Benefits'}
            </p>
            <h2 className="about__title" id="about-heading">
              {benefits?.title ?? 'Intelligent control for autonomous operations.'}
            </h2>
          </div>
          <p className={`about__body ${bodyFont.className}`}>
            <Emphasized
              className="about__emphasis"
              phrases={benefitsEmphasis}
              text={
                benefits?.description ??
                'Forte combines intelligent mission control with autonomous drone fleets to help security teams see more, coordinate faster, and operate with greater control.'
              }
            />
          </p>
        </div>
        <CardCarousel bodyClassName={bodyFont.className} slides={featureSlides} />
      </section>
      <section aria-labelledby="product-heading" className="product">
        <ProductDesktop bodyClassName={bodyFont.className} slides={productDesktopSlides} />
        <div className="product__copy">
          <div className="product__intro">
            <p className={`product__eyebrow ${bodyFont.className}`}>
              {solutions?.eyebrow ?? 'Industry solutions'}
            </p>
            <h2 className="product__title" id="product-heading">
              {solutions?.title ?? 'One mission. Multiple drones. AI-assisted control.'}
            </h2>
          </div>
          <p className={`product__body ${bodyFont.className}`}>
            <Emphasized
              className="product__emphasis"
              phrases={solutionsEmphasis}
              text={
                solutions?.description ??
                'Forte brings intelligent surveillance software and autonomous drones together in one platform, enabling teams to coordinate multi-drone missions, monitor complex sites, and respond faster with AI-supported analysis.'
              }
            />
          </p>
        </div>
        <ProductCarousel bodyClassName={bodyFont.className} slides={productSlides} />
      </section>
      <section aria-labelledby="customers-heading" className="customers">
        <CustomersDesktop
          bodyClassName={bodyFont.className}
          cards={customerCards}
          heading={
            customers?.eyebrow && customers.title && customers.description
              ? {
                  eyebrow: customers.eyebrow,
                  title: customers.title,
                  description: customers.description,
                }
              : undefined
          }
        />
        <div className="customers__copy">
          <div className="customers__intro">
            <p className={`customers__eyebrow ${bodyFont.className}`}>
              {customers?.eyebrow ?? 'Who we serve'}
            </p>
            <h2 className="customers__title" id="customers-heading">
              {customers?.title ?? 'One platform. Different needs.'}
            </h2>
          </div>
          <p className={`customers__body ${bodyFont.className}`}>
            <Emphasized
              className="customers__emphasis"
              phrases={customersEmphasis}
              text={
                customers?.description ??
                'Forte adapts to every environment, making security smarter, faster, and more efficient.'
              }
            />
          </p>
        </div>
        <CustomersCarousel bodyClassName={bodyFont.className} slides={customerSlides} />
      </section>
      <section aria-labelledby="contact-heading" className="contact" id="contact">
        <img
          alt=""
          className="contact__photo"
          height={941}
          src={contact?.imageDesktop?.url ?? '/images/home/contact-desktop.png'}
          width={1672}
        />
        <img
          alt=""
          className="contact__image"
          height={1672}
          src={contact?.imageMobile?.url ?? '/images/contact.png'}
          width={941}
        />
        <div aria-hidden="true" className="contact__shade" />
        <div className="contact__content">
          <div className="contact__copy">
            <div className="contact__intro">
              <p className={`contact__eyebrow ${bodyFont.className}`}>
                {contact?.eyebrow ?? 'Request a demo'}
              </p>
              <h2 className="contact__title" id="contact-heading">
                {contact?.title ?? 'See Forte in action'}
              </h2>
            </div>
            <ul className={`contact__benefits ${bodyFont.className}`}>
              {contactBenefits.map((benefit) => (
                <li key={benefit}>{benefit}</li>
              ))}
            </ul>
          </div>
          <div className={`contact__form ${bodyFont.className}`}>
            <label className="contact__field">
              <img alt="" className="contact__mail" height={20} src="/mail.svg" width={20} />
              <input
                aria-label="Work email address"
                placeholder="Work email address"
                type="email"
              />
            </label>
            <a className="contact__submit" href={contact?.ctaHref ?? '/contact'}>
              {contact?.ctaLabel ?? 'Get a Demo'}
            </a>
          </div>
        </div>
      </section>
      <SiteFooter bodyClassName={bodyFont.className} content={footer} />
    </div>
  )
}
