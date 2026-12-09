/**
 * Every inner page of the site, in menu order.
 *
 * - Add a new page at the END. The editable navigation labels in the Site admin screen are matched
 *   to these entries by position, so inserting in the middle would give a page another page's label.
 * - `desktopNav: false` keeps a page out of the top bar on desktop (the bar only has room for three
 *   links beside the Contact button at 768px). It still appears in the mobile menu and the footer.
 * - `menu: false` keeps it out of the mobile menu too (used for the unfinished Technology page).
 */
export const sitePages = [
  { slug: 'products', label: 'Products', crumb: 'Products' },
  { slug: 'applications', label: 'Applications', crumb: 'Applications' },
  { slug: 'technology', label: 'Technology', crumb: 'Technology', desktopNav: false, menu: false },
  { slug: 'about-us', label: 'About Us', crumb: 'About us' },
  { slug: 'contact', label: 'Contact Us', crumb: 'Contact Us', desktopNav: false },
] as const satisfies readonly SitePage[]

export type SitePage = {
  slug: string
  label: string
  crumb: string
  desktopNav?: boolean
  menu?: boolean
}

export function getSitePage(slug: string): SitePage | undefined {
  return sitePages.find((page) => page.slug === slug)
}

/** Whether a page gets a link in the desktop top bar. */
export const inDesktopNav = (slug: string) => getSitePage(slug)?.desktopNav !== false

/** Whether a page is listed in the mobile menu. */
export const inMobileMenu = (slug: string) => getSitePage(slug)?.menu !== false
