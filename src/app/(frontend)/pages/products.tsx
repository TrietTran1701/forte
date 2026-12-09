import React from 'react'

import { getProductsContent } from '@/lib/content/load'

import { bodyFont } from '../fonts'
import { HardwareSection } from '../hardware-section'
import { ProductContact } from '../product-contact'
import { ProductHero } from '../product-hero'
import { SoftwareSection } from '../software-section'
import type { PageDefinition } from './types'

export const productsPage: PageDefinition = {
  slug: 'products',
  hasHero: true,
  stageModifier: 'products',
  entrances: {
    desktop: [
      {
        trigger: '.software',
        box: '.software__heading',
        lines: ['.software__pill', '.software__title', '.software__lead'],
        items: '.software__row',
      },
      {
        trigger: '.hardware',
        box: '.hardware__heading',
        lines: ['.hardware__pill', '.hardware__title', '.hardware__lead'],
        items: '.hardware__tile',
      },
    ],
    mobile: [
      {
        trigger: '.software',
        box: '.product__copy',
        lines: ['.product__eyebrow', '.product__title', '.product__body'],
        items: '.software-carousel__card',
      },
      {
        trigger: '.hardware',
        box: '.product__copy',
        lines: ['.product__eyebrow', '.product__title', '.product__body'],
        items: '.hardware__card',
      },
    ],
  },
  async describe() {
    return (await getProductsContent()).heroBody
  },
  async Sections({ site }) {
    const products = await getProductsContent()
    return (
      <>
        <ProductHero
          body={products.heroBody}
          bodyClassName={bodyFont.className}
          cta={products.heroCta}
          desktopImage={products.heroDesktopImage}
          eyebrow={products.heroEyebrow}
          image={products.heroImage}
          title={products.heroTitle}
        />
        <SoftwareSection
          body={products.softwareBody}
          bodyClassName={bodyFont.className}
          desktopTitle={products.softwareDesktopTitle}
          eyebrow={products.softwareEyebrow}
          mobileSlides={products.softwareSlides.map((slide) => ({
            src: slide.image.src,
            alt: slide.image.alt,
            title: slide.title,
            description: slide.description,
          }))}
          softwareFeatures={products.softwareSlides.map((slide) => ({
            src: slide.desktopImage.src,
            alt: slide.desktopImage.alt,
            width: slide.desktopImage.width,
            height: slide.desktopImage.height,
            title: slide.title,
            description: slide.description,
          }))}
          title={products.softwareTitle}
        />
        <HardwareSection
          body={products.hardwareBody}
          bodyClassName={bodyFont.className}
          eyebrow={products.hardwareEyebrow}
          hardwareCards={products.hardwareSlides.map((slide, index) => ({
            src: slide.image.src,
            alt: slide.image.alt,
            width: slide.image.width,
            height: slide.image.height,
            label: slide.label,
            description: slide.description,
            framed: index === 1,
          }))}
          hardwareDesktop={products.hardwareSlides.map((slide) => ({
            src: slide.desktopImage.src,
            alt: slide.desktopImage.alt,
            width: slide.desktopImage.width,
            height: slide.desktopImage.height,
            title: slide.desktopTitle,
            description: slide.desktopDescription,
          }))}
          title={products.hardwareTitle}
        />
        <ProductContact
          body={products.contactBody}
          bodyClassName={bodyFont.className}
          demo={site.demo}
          desktopImage={products.contactDesktopImage}
          image={products.contactImage}
          titleLine1={products.contactTitleLine1}
          titleLine2={products.contactTitleLine2}
        />
      </>
    )
  },
}
