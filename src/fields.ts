import type { ArrayField, Field, UploadField } from 'payload'

const emphasisDescription = 'Wrap a phrase in asterisks to emphasize it, for example *mission control*.'

/**
 * Fields are required by default. When adding a field to a page that is already live, pass
 * `false`: the live page has no value for it yet, and a required empty field would stop editors
 * from saving that page until they fill it in.
 */
export const text = (name: string, label: string, required = true): Field => ({
  name,
  label,
  type: 'text',
  required,
})

export const paragraph = (
  name: string,
  label: string,
  emphasized = false,
  required = true,
): Field => ({
  name,
  label,
  type: 'textarea',
  required,
  admin: emphasized ? { description: emphasisDescription } : undefined,
})

export const image = (name: string, label: string, required = true): UploadField => ({
  name,
  label,
  type: 'upload',
  relationTo: 'media',
  required,
})

export const fixedRows = (
  name: string,
  label: string,
  count: number,
  fields: Field[],
): ArrayField => ({
  name,
  label,
  type: 'array',
  minRows: count,
  maxRows: count,
  required: true,
  fields,
})

export const linkFields: Field[] = [
  text('label', 'Label'),
  text('href', 'Link'),
]
