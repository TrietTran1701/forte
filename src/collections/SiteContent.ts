import type { CollectionConfig } from 'payload'

export const SiteContent: CollectionConfig = {
  slug: 'site-content',
  labels: {
    singular: 'Website Content',
    plural: 'Website Content',
  },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'key', 'updatedAt'],
    group: 'Website',
    description:
      'Full landing-page copy and linked images. Seed fills these rows; edit here to update the public site.',
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'key',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      admin: {
        description: 'Stable id used by the frontend, e.g. home.hero or products.software.1 — do not rename casually.',
      },
    },
    {
      name: 'eyebrow',
      type: 'text',
      admin: {
        description: 'Small label above the title (optional)',
      },
    },
    {
      name: 'title',
      type: 'text',
      admin: {
        description: 'Main heading / card title shown on the website',
      },
    },
    {
      name: 'description',
      type: 'textarea',
      admin: {
        description: 'Body copy. For benefit lists, put one item per line.',
      },
    },
    {
      name: 'ctaLabel',
      type: 'text',
      admin: {
        description: 'Button label (optional)',
      },
    },
    {
      name: 'ctaHref',
      type: 'text',
      admin: {
        description: 'Button link, e.g. /contact (optional)',
      },
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      admin: {
        description: 'Primary / mobile image when desktop+mobile are not split',
      },
    },
    {
      name: 'imageDesktop',
      type: 'upload',
      relationTo: 'media',
      admin: {
        description: 'Desktop image (optional)',
      },
    },
    {
      name: 'imageMobile',
      type: 'upload',
      relationTo: 'media',
      admin: {
        description: 'Mobile image (optional)',
      },
    },
  ],
}
