import type { CollectionConfig } from 'payload'

export const SiteContent: CollectionConfig = {
  slug: 'site-content',
  admin: {
    useAsTitle: 'key',
    defaultColumns: ['key', 'title', 'updatedAt'],
    description:
      'Editable website copy and images. Each row is one block on the site (hero, card, footer, …).',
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
        description: 'Stable id used by the frontend, e.g. home.hero or products.software.1',
      },
    },
    {
      name: 'eyebrow',
      type: 'text',
    },
    {
      name: 'title',
      type: 'text',
    },
    {
      name: 'description',
      type: 'textarea',
    },
    {
      name: 'ctaLabel',
      type: 'text',
    },
    {
      name: 'ctaHref',
      type: 'text',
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
    },
    {
      name: 'imageMobile',
      type: 'upload',
      relationTo: 'media',
    },
  ],
}
