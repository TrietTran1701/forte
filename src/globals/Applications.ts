import type { GlobalConfig } from 'payload'

import { fixedRows, image, paragraph, text } from '../fields'
import { revalidate } from '../hooks/revalidate'

export const Applications: GlobalConfig = {
  slug: 'applications',
  label: 'Applications',
  admin: { group: 'Pages' },
  access: { read: () => true },
  versions: { drafts: true },
  hooks: { afterChange: [revalidate(['/applications'])] },
  fields: [
    text('heroEyebrow', 'Hero eyebrow'),
    text('heroTitle', 'Hero title'),
    paragraph('heroBody', 'Hero body'),
    text('heroCta', 'Hero button'),
    image('heroImage', 'Hero photo'),
    image('heroDesktopImage', 'Hero photo, desktop'),
    text('idealEyebrow', 'Patrols eyebrow'),
    text('idealTitle', 'Patrols title'),
    paragraph('idealBody', 'Patrols body'),
    fixedRows('idealSlides', 'Patrol cards', 3, [
      text('title', 'Title'),
      paragraph('description', 'Description'),
      image('image', 'Photo'),
      image('desktopImage', 'Desktop photo'),
    ]),
    text('responseEyebrow', 'Response eyebrow'),
    text('responseTitle', 'Response title'),
    paragraph('responseBody', 'Response body'),
    text('responseDesktopTitle', 'Response title, desktop'),
    paragraph('responseDesktopBody', 'Response body, desktop'),
    image('responseImage', 'Response photo'),
    image('responseDesktopImage', 'Response photo, desktop'),
    fixedRows('responseCases', 'Response cases', 3, [
      text('title', 'Title'),
      paragraph('description', 'Description'),
      image('icon', 'Icon'),
      image('desktopIcon', 'Desktop icon'),
    ]),
    text('contactEyebrow', 'Contact eyebrow'),
    text('contactTitle', 'Contact title'),
    paragraph('contactBody', 'Contact body'),
    image('contactMark', 'Contact mark'),
    image('contactDesktopMark', 'Contact mark, desktop'),
  ],
}
