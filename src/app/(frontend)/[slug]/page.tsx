import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import React from 'react'

import { getSiteContentMap } from '@/lib/cms/get-site-content'
import type { CmsBlock } from '@/lib/cms/types'

import { mapBlocks, sectionFromBlock, type ContentMap } from '../cms-blocks'
import { bodyFont, displayFont } from '../fonts'
import { HeroFit } from '../hero-fit'
import { PageScroll } from '../home-scroll'
import { AboutHero } from '../about-hero'
import { AboutPartners } from '../about-partners'
import { AboutTeam } from '../about-team'
import { ApplicationContact } from '../application-contact'
import { ContactHero } from '../contact-hero'
import { ApplicationCustomers } from '../application-customers'
import { ApplicationHero } from '../application-hero'
import { ApplicationResponse } from '../application-response'
import { ProductHero } from '../product-hero'
import { SoftwareSection } from '../software-section'
import { HardwareSection } from '../hardware-section'
import { ProductContact } from '../product-contact'
import { SiteFooter } from '../site-footer'
import { SiteHeader } from '../site-header'
import { SiteLogo } from '../site-logo'
import { getSitePage, sitePages } from '../site-nav'
import '../styles.css'

export const dynamicParams = false

export function generateStaticParams() {
  return sitePages.map((page) => ({ slug: page.slug }))
}

const withTerminalPunctuation = (text: string) => (/[.!?]$/.test(text) ? text : `${text}.`)

const imageSlide = (block: CmsBlock) =>
  block.image?.url && block.title && block.description
    ? {
        src: block.image.url,
        alt: block.image.alt || block.title,
        title: block.title,
        description: block.description,
      }
    : null

function productProps(content: ContentMap) {
  return {
    softwareSlides: mapBlocks(content, 'products.software', imageSlide),
    softwareFeatures: mapBlocks(content, 'products.software', (block) => {
      const image = block.imageDesktop ?? block.image
      if (!image?.url || !block.title || !block.description) return null
      const position = Number(block.key.split('.').pop()) - 1
      return {
        src: image.url,
        alt: image.alt || block.title,
        width: image.width ?? undefined,
        height: image.height ?? undefined,
        title: block.title,
        description: block.description,
        contain: position === 0,
        flip: position % 2 === 1,
      }
    }),
    hardwareCards: mapBlocks(content, 'products.hardware', (block) => {
      if (!block.image?.url || !block.title || !block.description) return null
      const position = Number(block.key.split('.').pop()) - 1
      return {
        src: block.image.url,
        alt: block.image.alt || block.title,
        width: block.image.width ?? undefined,
        height: block.image.height ?? undefined,
        label: withTerminalPunctuation(block.title),
        description: block.description,
        framed: position === 1,
      }
    }),
    hardwareDesktop: mapBlocks(content, 'products.hardware', (block) => {
      const image = block.imageDesktop ?? block.image
      if (!image?.url || !block.title || !block.description) return null
      return {
        src: image.url,
        alt: image.alt || block.title,
        width: image.width ?? undefined,
        height: image.height ?? undefined,
        title: block.title,
        description: block.description,
      }
    }),
  }
}

function applicationProps(content: ContentMap) {
  const response = content.get('applications.response')

  return {
    customerSlides: mapBlocks(content, 'applications.customer', (block) => {
      if (!block.image?.url || !block.imageDesktop?.url || !block.title || !block.description) {
        return null
      }
      return {
        src: block.image.url,
        desktopSrc: block.imageDesktop.url,
        desktopWidth: block.imageDesktop.width ?? undefined,
        desktopHeight: block.imageDesktop.height ?? undefined,
        alt: block.image.alt || block.title,
        title: block.title,
        description: block.description,
      }
    }),
    useCases: mapBlocks(content, 'applications.response', (block) => {
      if (!block.image?.url || !block.imageDesktop?.url || !block.title || !block.description) {
        return null
      }
      return {
        src: block.image.url,
        desktopSrc: block.imageDesktop.url,
        desktopWidth: block.imageDesktop.width ?? undefined,
        desktopHeight: block.imageDesktop.height ?? undefined,
        alt: '',
        title: block.title,
        description: block.description,
      }
    }),
    responseDesktopImage: response?.imageDesktop?.url,
    responseMobileImage: response?.imageMobile?.url ?? response?.image?.url,
  }
}

function aboutProps(content: ContentMap) {
  const logos = mapBlocks(content, 'about.partner', (block) => {
    const image = block.image
    if (!image?.url || !block.title) return null
    return {
      mobile: { src: image.url, alt: block.title },
      desktop: {
        src: block.imageDesktop?.url ?? image.url,
        alt: block.title,
        width: block.imageDesktop?.width ?? undefined,
        height: block.imageDesktop?.height ?? undefined,
      },
    }
  })

  // The first four logos are investors; the remainder are strategic partners.
  return {
    team: mapBlocks(content, 'about.team', (block) => {
      if (!block.image?.url || !block.title || !block.description) return null
      return {
        src: block.image.url,
        desktopSrc: block.imageDesktop?.url ?? block.image.url,
        title: block.title,
        body: block.description,
      }
    }),
    investors: logos?.slice(0, 4),
    partners: logos?.slice(4),
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const page = getSitePage(slug)

  if (!page) return {}

  const content = await getSiteContentMap()

  return {
    title: page.crumb,
    description:
      slug === 'products'
        ? (content.get('products.hero')?.description ??
          'Intelligent mission control, autonomous drones, and wireless charging. Designed to work together.')
        : slug === 'applications'
          ? (content.get('applications.hero')?.description ??
            'Forte combines collaborative drone autonomy with AI-assisted visual analysis to support teams on the ground.')
          : slug === 'about-us'
            ? (content.get('about.hero')?.description ??
              'To unlock the full potential of accessible robotics, bringing forth a future where fully autonomous, multi-agent systems collaborate seamlessly to serve human needs.')
            : slug === 'contact'
              ? 'See Forte in action. Request a demo for 24/7 autonomous monitoring, real-time alerts, and scalable site protection.'
              : 'We’re working on something great. Please check back later.',
  }
}

export default async function PlaceholderPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const page = getSitePage(slug)

  if (!page) notFound()

  const content = await getSiteContentMap()
  const product = productProps(content)
  const application = applicationProps(content)
  const about = aboutProps(content)

  const desktopNav = sitePages.filter(
    (item) => item.slug !== 'contact' && item.slug !== 'technology',
  )
  const isProducts = slug === 'products'
  const isApplications = slug === 'applications'
  const isAbout = slug === 'about-us'
  const isContact = slug === 'contact'
  const hasHero = isProducts || isApplications || isAbout || isContact

  return (
    <div
      className={`empty-stage${isProducts ? ' empty-stage--products' : ''}${isApplications ? ' empty-stage--applications' : ''}${isAbout ? ' empty-stage--about' : ''}${isContact ? ' empty-stage--contact' : ''}${hasHero ? '' : ' empty-stage--fit'} ${displayFont.className}`}
    >
      {hasHero ? <HeroFit /> : null}
      {hasHero ? <PageScroll /> : null}
      <SiteHeader
        bodyClassName={bodyFont.className}
        compactActions={hasHero ? 'past-hero' : 'always'}
        showMenu={hasHero}
        solid={!hasHero}
      >
        <SiteLogo />
        <div className="empty-stage__actions">
          <nav aria-label="Primary" className={bodyFont.className}>
            <ul className="empty-stage__nav">
              {desktopNav.map((item) => (
                <li key={item.slug}>
                  <a aria-current={item.slug === slug ? 'page' : undefined} href={`/${item.slug}`}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <a className={`empty-stage__contact ${bodyFont.className}`} href="/contact">
            Contact Us
          </a>
        </div>
      </SiteHeader>
      {isProducts ? (
        <ProductHero bodyClassName={bodyFont.className} content={content.get('products.hero')} />
      ) : null}
      {isApplications ? (
        <ApplicationHero
          bodyClassName={bodyFont.className}
          content={content.get('applications.hero')}
        />
      ) : null}
      {isAbout ? (
        <AboutHero bodyClassName={bodyFont.className} content={content.get('about.hero')} />
      ) : null}
      {isContact ? (
        <ContactHero bodyClassName={bodyFont.className} content={content.get('contact.hero')} />
      ) : null}
      {isAbout ? (
        <AboutTeam
          bodyClassName={bodyFont.className}
          content={sectionFromBlock(content.get('about.team'))}
          items={about.team}
        />
      ) : null}
      {isAbout ? (
        <AboutPartners
          bodyClassName={bodyFont.className}
          content={sectionFromBlock(content.get('about.partners'))}
          desktopInvestors={about.investors?.map((logo) => logo.desktop)}
          desktopPartners={about.partners?.map((logo) => logo.desktop)}
          investors={about.investors?.map((logo) => logo.mobile)}
          partners={about.partners?.map((logo) => logo.mobile)}
        />
      ) : null}
      {isApplications ? (
        <ApplicationCustomers
          bodyClassName={bodyFont.className}
          heading={sectionFromBlock(content.get('applications.customers'))}
          slides={application.customerSlides}
        />
      ) : null}
      {isApplications ? (
        <ApplicationResponse
          bodyClassName={bodyFont.className}
          content={sectionFromBlock(content.get('applications.response'))}
          desktopContent={sectionFromBlock(content.get('applications.response.desktop'))}
          desktopImageSrc={application.responseDesktopImage}
          mobileImageSrc={application.responseMobileImage}
          useCases={application.useCases}
        />
      ) : null}
      {isApplications ? (
        <ApplicationContact
          bodyClassName={bodyFont.className}
          content={content.get('applications.contact')}
        />
      ) : null}
      {isProducts ? (
        <SoftwareSection
          bodyClassName={bodyFont.className}
          content={sectionFromBlock(content.get('products.software'))}
          features={product.softwareFeatures}
          slides={product.softwareSlides}
        />
      ) : null}
      {isProducts ? (
        <HardwareSection
          bodyClassName={bodyFont.className}
          cards={product.hardwareCards}
          content={sectionFromBlock(content.get('products.hardware'))}
          desktopItems={product.hardwareDesktop}
        />
      ) : null}
      {isProducts ? (
        <ProductContact
          bodyClassName={bodyFont.className}
          content={content.get('products.contact')}
        />
      ) : null}
      {hasHero ? null : (
        <section className="construction">
          <nav aria-label="Breadcrumb" className={`construction__crumb ${bodyFont.className}`}>
            <a href="/">Home</a>
            <img alt="" height={24} src="/chevron-right.svg" width={24} />
            <span aria-current="page">{page.crumb}</span>
          </nav>
          <div className="construction__art">
            <img
              alt=""
              className="construction__illustration"
              height={307}
              src="/images/Empty%20Stage%20(Mobile).png.png"
              width={263}
            />
          </div>
          <div className="construction__copy">
            <h1>Page Under Construction</h1>
            <p className={bodyFont.className}>
              We’re working on something great.
              <br />
              Please check back later.
            </p>
          </div>
          <a className={`construction__return ${bodyFont.className}`} href="/">
            Return to Home
          </a>
        </section>
      )}
      <section className="empty-stage__content">
        <img
          alt=""
          className="empty-stage__illustration"
          height={448}
          src="/images/Empty%20Stage%20(Desktop).png.png"
          width={384}
        />
        <div className="empty-stage__copy">
          <h1>Page Under Construction</h1>
          <p>
            We’re working on something great.
            <br />
            Please check back later.
          </p>
        </div>
      </section>
      <SiteFooter
        bodyClassName={bodyFont.className}
        content={content.get('site.footer')}
        swapped={isAbout}
      />
    </div>
  )
}
