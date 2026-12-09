import type { GlobalConfig } from 'payload'

import { fixedRows, image, paragraph, text } from '../fields'
import { revalidate } from '../hooks/revalidate'

export const Products: GlobalConfig = {
  slug: 'products',
  label: 'Products',
  admin: { group: 'Pages' },
  access: { read: () => true },
  versions: { drafts: true },
  hooks: { afterChange: [revalidate(['/products'])] },
  fields: [
    text('heroEyebrow', 'Hero eyebrow'),
    text('heroTitle', 'Hero title'),
    paragraph('heroBody', 'Hero body'),
    text('heroCta', 'Hero button'),
    image('heroImage', 'Hero photo'),
    image('heroDesktopImage', 'Hero photo, desktop'),
    text('softwareEyebrow', 'Software eyebrow'),
    text('softwareTitle', 'Software title'),
    paragraph('softwareBody', 'Software body'),
    text('softwareDesktopTitle', 'Software title, desktop'),
    fixedRows('softwareSlides', 'Software features', 3, [
      text('title', 'Title'),
      paragraph('description', 'Description'),
      image('image', 'Photo'),
      image('desktopImage', 'Desktop photo'),
    ]),
    text('hardwareEyebrow', 'Hardware eyebrow'),
    text('hardwareTitle', 'Hardware title'),
    paragraph('hardwareBody', 'Hardware body'),
    fixedRows('hardwareSlides', 'Hardware items', 2, [
      text('label', 'Label'),
      paragraph('description', 'Description'),
      text('desktopTitle', 'Desktop title'),
      paragraph('desktopDescription', 'Desktop description'),
      image('image', 'Photo'),
      image('desktopImage', 'Desktop photo'),
    ]),
    text('contactTitleLine1', 'Contact title, line 1'),
    text('contactTitleLine2', 'Contact title, line 2'),
    paragraph('contactBody', 'Contact body'),
    image('contactImage', 'Contact photo'),
    image('contactDesktopImage', 'Contact photo, desktop'),
  ],
}
