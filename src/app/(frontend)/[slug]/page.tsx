import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import React from 'react'

import { getSiteContent } from '@/lib/content/load'

import { PageShell } from '../page-shell'
import { getPageDefinition } from '../pages/registry'
import { getSitePage, sitePages } from '../site-nav'
import '../styles.css'

export const dynamicParams = false

export function generateStaticParams() {
  return sitePages.map((page) => ({ slug: page.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const sitePage = getSitePage(slug)
  const page = getPageDefinition(slug)
  if (!sitePage || !page) return {}

  const site = await getSiteContent()
  const nav = site.nav.find((item) => item.slug === slug)

  return {
    title: nav?.label || sitePage.crumb,
    description: await page.describe(site),
  }
}

export default async function InnerPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const sitePage = getSitePage(slug)
  const page = getPageDefinition(slug)
  if (!sitePage || !page) notFound()

  const site = await getSiteContent()
  const label = site.nav.find((item) => item.slug === slug)?.label || sitePage.crumb

  return (
    <PageShell page={page} site={site}>
      {await page.Sections({ site, slug, label })}
    </PageShell>
  )
}
