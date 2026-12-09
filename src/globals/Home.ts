import type { GlobalConfig } from 'payload'

import { fixedRows, image, paragraph, text } from '../fields'
import { revalidate } from '../hooks/revalidate'

const slide = [text('title', 'Title'), paragraph('description', 'Description')]

export const Home: GlobalConfig = {
  slug: 'home',
  label: 'Home',
  admin: { group: 'Pages' },
  access: { read: () => true },
  versions: { drafts: true },
  hooks: { afterChange: [revalidate(['/'])] },
  fields: [
    text('heroHeadline', 'Hero headline'),
    text('heroLine1', 'Hero description, line 1'),
    text('heroLine2', 'Hero description, line 2'),
    text('heroCta', 'Hero button'),
    image('heroImage', 'Hero photo'),
    image('heroDesktopImage', 'Hero photo, desktop'),
    text('aboutEyebrow', 'Benefits eyebrow'),
    text('aboutTitle', 'Benefits title'),
    paragraph('aboutBody', 'Benefits body', true),
    fixedRows('aboutSlides', 'Benefit cards', 3, [
      ...slide,
      image('image', 'Photo'),
      image('headingImage', 'Desktop photo, collapsed'),
      image('extendedImage', 'Desktop photo, expanded'),
    ]),
    text('productEyebrow', 'Solutions eyebrow'),
    text('productTitle', 'Solutions title'),
    paragraph('productBody', 'Solutions body', true),
    paragraph('productDesktopBody', 'Solutions body, desktop'),
    fixedRows('productSlides', 'Solution cards', 3, [
      text('title', 'Title'),
      paragraph('description', 'Description'),
      text('desktopTitle', 'Desktop title'),
      paragraph('desktopDescription', 'Desktop description'),
      image('image', 'Photo'),
      image('desktopImage', 'Desktop photo'),
    ]),
    text('customersEyebrow', 'Customers eyebrow'),
    text('customersTitle', 'Customers title'),
    paragraph('customersBody', 'Customers body', true),
    paragraph('customersDesktopBody', 'Customers body, desktop'),
    fixedRows('customerSlides', 'Customer cards', 4, [
      text('title', 'Title'),
      paragraph('description', 'Description'),
      { name: 'detail', label: 'Second line', type: 'text' },
      paragraph('desktopDescription', 'Desktop description'),
      image('image', 'Photo'),
      image('desktopImage', 'Desktop photo'),
    ]),
    text('contactEyebrow', 'Contact eyebrow'),
    text('contactTitle', 'Contact title'),
    image('contactImage', 'Contact photo'),
    image('contactDesktopImage', 'Contact photo, desktop'),
  ],
}
