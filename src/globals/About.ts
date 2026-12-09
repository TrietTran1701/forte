import type { GlobalConfig } from 'payload'

import { fixedRows, image, paragraph, text } from '../fields'
import { revalidate } from '../hooks/revalidate'

export const About: GlobalConfig = {
  slug: 'about',
  label: 'About',
  admin: { group: 'Pages' },
  access: { read: () => true },
  versions: { drafts: true },
  hooks: { afterChange: [revalidate(['/about-us'])] },
  fields: [
    text('heroEyebrow', 'Hero eyebrow'),
    text('heroTitle', 'Hero title'),
    paragraph('heroBody', 'Hero body'),
    text('heroCta', 'Hero button'),
    image('heroImage', 'Hero photo'),
    image('heroDesktopImage', 'Hero photo, desktop'),
    text('teamEyebrow', 'Team eyebrow'),
    text('teamTitle', 'Team title'),
    paragraph('teamBody', 'Team body'),
    text('teamManagementLabel', 'Management heading'),
    text('teamAdvisorsLabel', 'Advisors heading'),
    text('teamDetailsLabel', 'Details label'),
    text('teamDetailTitle', 'Bio heading'),
    text('teamBackLabel', 'Back label'),
    text('teamCrumbLabel', 'Team breadcrumb'),
    fixedRows('members', 'Team members', 6, [
      {
        name: 'group',
        label: 'Group',
        type: 'select',
        required: true,
        options: [
          { label: 'Management', value: 'management' },
          { label: 'Advisors', value: 'advisors' },
        ],
      },
      text('name', 'Name'),
      text('role', 'Role'),
      paragraph('summary', 'Summary'),
      paragraph('bio', 'Bio'),
      text('initials', 'Initials'),
      image('cardImage', 'Card photo', false),
      image('portrait', 'Portrait', false),
    ]),
    text('partnersEyebrow', 'Partners eyebrow'),
    text('partnersTitle', 'Partners title'),
    paragraph('partnersBody', 'Partners body'),
    text('investorsLabel', 'Investors heading'),
    text('partnersLabel', 'Strategic partners heading'),
    fixedRows('investors', 'Investors', 4, [
      image('image', 'Logo'),
      image('desktopImage', 'Desktop logo'),
    ]),
    fixedRows('partners', 'Strategic partners', 3, [
      image('image', 'Logo'),
      image('desktopImage', 'Desktop logo'),
    ]),
  ],
}
