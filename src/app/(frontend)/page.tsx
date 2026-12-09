import React from 'react'

import { getHomeContent, getSiteContent } from '@/lib/content/load'
import { getSiteUrl } from '@/lib/site'

import { AboutDesktop } from './about-desktop'
import { CardCarousel } from './card-carousel'
import { DemoFields } from './demo-fields'
import { Emphasis } from './emphasis'
import { footerContent, SiteFooter } from './site-footer'
import { HeroFit } from './hero-fit'
import { HomeScroll } from './home-scroll'
import { CustomersCarousel } from './customers-carousel'
import { CustomersDesktop } from './customers-desktop'
import { bodyFont, displayFont } from './fonts'
import { ProductCarousel } from './product-carousel'
import { ProductDesktop } from './product-desktop'
import { SiteHeader } from './site-header'
import { SiteLogo } from './site-logo'
import { inDesktopNav } from './site-nav'
import './styles.css'

export default async function HomePage() {
  const [site, home] = await Promise.all([getSiteContent(), getHomeContent()])
  const desktopNav = site.nav.filter((page) => inDesktopNav(page.slug))
  const siteUrl = getSiteUrl()

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${siteUrl}/#organization`,
        name: site.name,
        url: siteUrl,
        logo: `${siteUrl}/logo.svg`,
        description: site.description,
      },
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        name: site.name,
        url: siteUrl,
        description: site.description,
        publisher: { '@id': `${siteUrl}/#organization` },
      },
      {
        '@type': 'WebPage',
        '@id': `${siteUrl}/#webpage`,
        url: siteUrl,
        name: site.title,
        description: site.description,
        isPartOf: { '@id': `${siteUrl}/#website` },
        about: { '@id': `${siteUrl}/#organization` },
      },
    ],
  }

  return (
    <div className={`empty-stage empty-stage--home ${displayFont.className}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <HomeScroll />
      <SiteHeader bodyClassName={bodyFont.className} compactActions="past-hero">
        <SiteLogo logo={site.logo} logoLight={site.logoLight} name={site.name} />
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
            {site.contactLabel}
          </a>
        </div>
      </SiteHeader>
      <HeroFit />
      <section className="hero home-hero">
        <link
          rel="preload"
          as="image"
          href={home.heroDesktopImage.src}
          type="image/webp"
          media="(min-width: 768px)"
          fetchPriority="high"
        />
        <link
          rel="preload"
          as="image"
          href={home.heroImage.src}
          type="image/webp"
          media="(max-width: 767px)"
          fetchPriority="high"
        />
        <div className="home-hero__media">
          <picture>
            <source media="(min-width: 768px)" srcSet={home.heroDesktopImage.src} type="image/webp" />
            <img
              alt={home.heroImage.alt}
              className="hero__image"
              fetchPriority="high"
              height={home.heroImage.height}
              src={home.heroImage.src}
              width={home.heroImage.width}
            />
          </picture>
          <div aria-hidden="true" className="home-hero__veil" />
        </div>
        <div className="hero__copy">
          <div className="hero__text">
            <h1>{home.heroHeadline}</h1>
            <p className={bodyFont.className}>
              {home.heroLine1}
              <br className="home-hero__break" />
              {home.heroLine2}
            </p>
          </div>
          <a className={`hero__cta ${bodyFont.className}`} href="/contact">
            {home.heroCta}
          </a>
        </div>
      </section>
      <section aria-labelledby="about-heading" className="about">
        <AboutDesktop
          aboutSlides={home.aboutSlides.map((slide) => ({
            headingSrc: slide.headingImage.src,
            extendedSrc: slide.extendedImage.src,
            headingWidth: slide.headingImage.width,
            headingHeight: slide.headingImage.height,
            extendedWidth: slide.extendedImage.width,
            extendedHeight: slide.extendedImage.height,
            alt: slide.headingImage.alt,
            title: slide.title,
            description: slide.description,
          }))}
          body={home.aboutBody}
          bodyClassName={bodyFont.className}
          eyebrow={home.aboutEyebrow}
          title={home.aboutTitle}
        />
        <div className="about__copy">
          <div className="about__intro">
            <p className={`about__eyebrow ${bodyFont.className}`}>{home.aboutEyebrow}</p>
            <h2 className="about__title" id="about-heading">
              {home.aboutTitle}
            </h2>
          </div>
          <p className={`about__body ${bodyFont.className}`}>
            <Emphasis className="about__emphasis" text={home.aboutBody} />
          </p>
        </div>
        <CardCarousel
          bodyClassName={bodyFont.className}
          featureSlides={home.aboutSlides.map((slide) => ({
            src: slide.image.src,
            alt: slide.image.alt,
            title: slide.title,
            description: slide.description,
          }))}
        />
      </section>
      <section aria-labelledby="product-heading" className="product">
        <ProductDesktop
          body={home.productDesktopBody}
          bodyClassName={bodyFont.className}
          eyebrow={home.productEyebrow}
          productSlides={home.productSlides.map((slide) => ({
            src: slide.desktopImage.src,
            alt: slide.desktopImage.alt,
            title: slide.desktopTitle,
            description: slide.desktopDescription,
          }))}
          title={home.productTitle}
        />
        <div className="product__copy">
          <div className="product__intro">
            <p className={`product__eyebrow ${bodyFont.className}`}>{home.productEyebrow}</p>
            <h2 className="product__title" id="product-heading">
              {home.productTitle}
            </h2>
          </div>
          <p className={`product__body ${bodyFont.className}`}>
            <Emphasis className="product__emphasis" text={home.productBody} />
          </p>
        </div>
        <ProductCarousel
          bodyClassName={bodyFont.className}
          productSlides={home.productSlides.map((slide) => ({
            src: slide.image.src,
            alt: slide.image.alt,
            title: slide.title,
            description: slide.description,
          }))}
        />
      </section>
      <section aria-labelledby="customers-heading" className="customers">
        <CustomersDesktop
          body={home.customersDesktopBody}
          bodyClassName={bodyFont.className}
          customerCards={home.customerSlides.map((slide) => ({
            src: slide.desktopImage.src,
            width: slide.desktopImage.width,
            height: slide.desktopImage.height,
            alt: slide.desktopImage.alt,
            title: slide.title,
            description: slide.desktopDescription,
          }))}
          eyebrow={home.customersEyebrow}
          title={home.customersTitle}
        />
        <div className="customers__copy">
          <div className="customers__intro">
            <p className={`customers__eyebrow ${bodyFont.className}`}>{home.customersEyebrow}</p>
            <h2 className="customers__title" id="customers-heading">
              {home.customersTitle}
            </h2>
          </div>
          <p className={`customers__body ${bodyFont.className}`}>
            <Emphasis className="customers__emphasis" text={home.customersBody} />
          </p>
        </div>
        <CustomersCarousel
          bodyClassName={bodyFont.className}
          customerSlides={home.customerSlides.map((slide) => ({
            src: slide.image.src,
            alt: slide.image.alt,
            title: slide.title,
            description: slide.description,
            detail: slide.detail,
          }))}
        />
      </section>
      <section aria-labelledby="contact-heading" className="contact" id="contact">
        <img
          alt={home.contactDesktopImage.alt}
          className="contact__photo"
          height={home.contactDesktopImage.height}
          src={home.contactDesktopImage.src}
          width={home.contactDesktopImage.width}
        />
        <img
          alt={home.contactImage.alt}
          className="contact__image"
          height={home.contactImage.height}
          src={home.contactImage.src}
          width={home.contactImage.width}
        />
        <div aria-hidden="true" className="contact__shade" />
        <div className="contact__content">
          <div className="contact__copy">
            <div className="contact__intro">
              <p className={`contact__eyebrow ${bodyFont.className}`}>{home.contactEyebrow}</p>
              <h2 className="contact__title" id="contact-heading">
                {home.contactTitle}
              </h2>
            </div>
            <ul className={`contact__benefits ${bodyFont.className}`}>
              {site.demo.benefits.map((benefit) => (
                <li key={benefit}>{benefit}</li>
              ))}
            </ul>
          </div>
          <DemoFields bodyClassName={bodyFont.className} demo={site.demo} />
        </div>
      </section>
      <SiteFooter bodyClassName={bodyFont.className} {...footerContent(site)} />
    </div>
  )
}
