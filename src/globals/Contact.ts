import type { GlobalConfig } from 'payload'

import { image, text } from '../fields'
import { revalidate } from '../hooks/revalidate'

export const Contact: GlobalConfig = {
  slug: 'contact',
  label: 'Contact',
  admin: { group: 'Pages' },
  access: { read: () => true },
  versions: { drafts: true },
  hooks: { afterChange: [revalidate(['/contact'])] },
  fields: [
    text('eyebrow', 'Eyebrow'),
    text('title', 'Title'),
    image('image', 'Photo'),
    image('desktopImage', 'Photo, desktop'),
  ],
}
