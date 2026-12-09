export type CmsImage = {
  src: string
  alt: string
  width: number
  height: number
}

export type NavLink = {
  label: string
  href: string
}

export type DemoForm = {
  benefits: string[]
  emailLabel: string
  emailPlaceholder: string
  buttonLabel: string
}

export type SiteContent = {
  name: string
  headline: string
  description: string
  title: string
  nav: { slug: string; label: string }[]
  contactLabel: string
  logo: CmsImage
  logoLight: CmsImage
  footerTagline: string
  footerLogo: CmsImage
  footerLogoDesktop: CmsImage
  footerLegal: string
  overviewHeading: string
  overviewLinks: NavLink[]
  companyHeading: string
  companyLinks: NavLink[]
  socialHeading: string
  socialLinks: NavLink[]
  demo: DemoForm
  construction: {
    title: string
    line1: string
    line2: string
    returnLabel: string
    image: CmsImage
    desktopImage: CmsImage
  }
}

export type Slide = {
  title: string
  description: string
  image: CmsImage
}

export type HomeContent = {
  heroHeadline: string
  heroLine1: string
  heroLine2: string
  heroCta: string
  heroImage: CmsImage
  heroDesktopImage: CmsImage
  aboutEyebrow: string
  aboutTitle: string
  aboutBody: string
  aboutSlides: Array<Slide & { headingImage: CmsImage; extendedImage: CmsImage }>
  productEyebrow: string
  productTitle: string
  productBody: string
  productDesktopBody: string
  productSlides: Array<
    Slide & { desktopTitle: string; desktopDescription: string; desktopImage: CmsImage }
  >
  customersEyebrow: string
  customersTitle: string
  customersBody: string
  customersDesktopBody: string
  customerSlides: Array<Slide & { detail?: string; desktopDescription: string; desktopImage: CmsImage }>
  contactEyebrow: string
  contactTitle: string
  contactImage: CmsImage
  contactDesktopImage: CmsImage
}

export type ProductsContent = {
  heroEyebrow: string
  heroTitle: string
  heroBody: string
  heroCta: string
  heroImage: CmsImage
  heroDesktopImage: CmsImage
  softwareEyebrow: string
  softwareTitle: string
  softwareBody: string
  softwareDesktopTitle: string
  softwareSlides: Array<Slide & { desktopImage: CmsImage }>
  hardwareEyebrow: string
  hardwareTitle: string
  hardwareBody: string
  hardwareSlides: Array<
    Slide & {
      label: string
      desktopTitle: string
      desktopDescription: string
      desktopImage: CmsImage
    }
  >
  contactTitleLine1: string
  contactTitleLine2: string
  contactBody: string
  contactImage: CmsImage
  contactDesktopImage: CmsImage
}

export type ApplicationsContent = {
  heroEyebrow: string
  heroTitle: string
  heroBody: string
  heroCta: string
  heroImage: CmsImage
  heroDesktopImage: CmsImage
  idealEyebrow: string
  idealTitle: string
  idealBody: string
  idealSlides: Array<Slide & { desktopImage: CmsImage }>
  responseEyebrow: string
  responseTitle: string
  responseBody: string
  responseDesktopTitle: string
  responseDesktopBody: string
  responseImage: CmsImage
  responseDesktopImage: CmsImage
  responseCases: Array<Slide & { icon: CmsImage; desktopIcon: CmsImage }>
  contactEyebrow: string
  contactTitle: string
  contactBody: string
  contactMark: CmsImage
  contactDesktopMark: CmsImage
}

export type TeamMember = {
  id: string
  group: 'management' | 'advisors'
  groupLabel: string
  name: string
  title: string
  summary: string
  bio: string[]
  initials: string
  cardImage?: string
  portrait?: string
}

export type Logo = CmsImage & { desktopImage: CmsImage }

export type AboutContent = {
  heroEyebrow: string
  heroTitle: string
  heroBody: string
  heroCta: string
  heroImage: CmsImage
  heroDesktopImage: CmsImage
  teamEyebrow: string
  teamTitle: string
  teamBody: string
  teamManagementLabel: string
  teamAdvisorsLabel: string
  teamDetailsLabel: string
  teamDetailTitle: string
  teamBackLabel: string
  teamCrumbLabel: string
  members: TeamMember[]
  partnersEyebrow: string
  partnersTitle: string
  partnersBody: string
  investorsLabel: string
  partnersLabel: string
  investors: Logo[]
  partners: Logo[]
}

export type ContactContent = {
  eyebrow: string
  title: string
  image: CmsImage
  desktopImage: CmsImage
}
