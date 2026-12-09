import type { Metadata } from 'next'
import React from 'react'

import { getSiteContent } from '@/lib/content/load'
import { getSiteUrl } from '@/lib/site'

import './styles.css'

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSiteContent()

  return {
    metadataBase: new URL(getSiteUrl()),
    title: {
      default: site.title,
      template: `%s | ${site.name}`,
    },
    description: site.description,
    applicationName: site.name,
    authors: [{ name: site.name }],
    creator: site.name,
    alternates: {
      canonical: '/',
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
        'max-video-preview': -1,
      },
    },
    icons: {
      icon: [{ url: site.logo.src || '/logo.svg', type: 'image/svg+xml' }],
    },
    openGraph: {
      type: 'website',
      locale: 'en_US',
      url: '/',
      siteName: site.name,
      title: site.title,
      description: site.description,
    },
    twitter: {
      card: 'summary_large_image',
      title: site.title,
      description: site.description,
    },
  }
}

export default async function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props

  return (
    <html lang="en">
      <body>
        <main className="site-frame">{children}</main>
      </body>
    </html>
  )
}
