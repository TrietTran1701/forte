import type { SiteContentSeed } from './types'

/** Canonical marketing content — used by seed and as runtime fallback. */
export const siteContentSeed: SiteContentSeed[] = [
  {
    key: 'site.footer',
    title: 'Forte',
    description: 'Southeast Asia’s leading provider of autonomous drone-based security systems',
    image: 'home/footer-logo.png',
    imageMobile: 'footer-wordmark.png',
    alt: 'Forte',
  },
  {
    key: 'home.hero',
    title: 'Powering collaborative autonomy for robotic fleets.',
    description:
      'We build mission control software delivering co-intelligence and collaborative autonomy to robotic fleets.',
    ctaLabel: 'Get a Demo',
    ctaHref: '/contact',
    imageDesktop: 'home-hero-desktop.webp',
    imageMobile: 'home-hero-mobile.webp',
  },
  {
    key: 'home.benefits',
    eyebrow: 'Key Benefits',
    title: 'Intelligent control for autonomous operations.',
    description:
      'Forte combines intelligent mission control with autonomous drone fleets to help security teams see more, coordinate faster, and operate with greater control.',
  },
  {
    key: 'home.feature.1',
    title: 'Rapid Deployment',
    description: 'Deliver highly effective, easy-to-deploy drone security solutions',
    image: 'key-1.webp',
    alt: 'Drone fleet over a warehouse with live feed, patrol route, and fleet status',
  },
  {
    key: 'home.feature.2',
    title: 'Monitor Continuously',
    description: 'Enable continuous surveillance with minimal human error or delay',
    image: 'key-2.webp',
    alt: 'Drone launching from a dock with site-ready checks and an auto-patrol route',
  },
  {
    key: 'home.feature.3',
    title: 'Lower Operating Costs',
    description: 'Reduce operational costs while improving safety and visibility',
    image: 'key-3.webp',
    alt: 'Operator reviewing live drone feeds, alert trends, and operational efficiency',
  },
  {
    key: 'home.solutions',
    eyebrow: 'Industry solutions',
    title: 'One mission. Multiple drones. AI-assisted control.',
    description:
      'Forte brings intelligent surveillance software and autonomous drones together in one platform, enabling teams to coordinate multi-drone missions, monitor complex sites, and respond faster with AI-supported analysis.',
  },
  {
    key: 'home.product.1',
    title: 'Coordinate.',
    description:
      'Manage multiple drones simultaneously for the same mission from one centralized control platform.',
    image: 'Product 1.png',
    alt: 'Forte dashboard coordinating a connected drone fleet',
  },
  {
    key: 'home.product.2',
    title: 'Monitor.',
    description:
      'Assign patrol zones, routes, and coverage tasks across large or hard to cover environments with better continuity.',
    image: 'Product 3.png',
    alt: 'Forte monitor with live patrol routes and fleet status',
  },
  {
    key: 'home.product.3',
    title: 'Respond.',
    description:
      'Use AI to detect, support situation analysis, and help teams act faster through realtime alerts and live operational visibility.',
    image: 'Product 2.png',
    alt: 'Forte incident console detecting a perimeter breach',
  },
  {
    key: 'home.customers',
    eyebrow: 'Who we serve',
    title: 'One platform. Different needs.',
    description: 'Forte adapts to every environment, making security smarter, faster, and more efficient.',
  },
  {
    key: 'home.customer.1',
    title: 'Residential.',
    description: 'Smarter community protection. 24/7 automated patrols for safer communities.',
    image: 'Customer 1.png',
    imageDesktop: 'home/customer-residential.png',
    alt: 'Drone and cameras watching a gated residential street',
  },
  {
    key: 'home.customer.2',
    title: 'Industrial.',
    description: 'Secure large-scale sites. Monitor assets, perimeters, and critical areas.',
    image: 'Customer 2.png',
    imageDesktop: 'home/customer-industrial.png',
    alt: 'Drone and cameras monitoring a warehouse loading yard',
  },
  {
    key: 'home.customer.3',
    title: 'Public & Institutional.',
    description: 'Security without disruption. Continuous monitoring for sensitive environments.',
    image: 'Customer 3.png',
    imageDesktop: 'home/customer-public.png',
    alt: 'Drone and cameras over a civic plaza and public building',
  },
  {
    key: 'home.customer.4',
    title: 'Security Companies.',
    description: 'Scale your security services. Add smart drone protection to your operations.',
    image: 'Customer 4.png',
    imageDesktop: 'home/customer-security.png',
    alt: 'Security operators watching drone feeds in a control room',
  },
  {
    key: 'home.contact',
    eyebrow: 'Request a demo',
    title: 'See Forte in action',
    description:
      '24/7 autonomous monitoring\nReal-time alerts & visibility\nScalable site protection\nExpert support',
    ctaLabel: 'Get a Demo',
    ctaHref: '/contact',
    imageDesktop: 'home/contact-desktop.png',
    imageMobile: 'contact.png',
  },
  {
    key: 'home.aboutDesktop.1',
    title: 'Rapid Deployment',
    description: 'Deliver highly effective, easy-to-deploy drone security solutions',
    image: 'home/key-1-heading.webp',
    imageDesktop: 'home/key-1-extended.webp',
  },
  {
    key: 'home.aboutDesktop.2',
    title: 'Monitor Continuously',
    description: 'Enable continuous surveillance with minimal human error or delay',
    image: 'home/key-2-heading.webp',
    imageDesktop: 'home/key-2-extended.webp',
  },
  {
    key: 'home.aboutDesktop.3',
    title: 'Lower Operating Costs',
    description: 'Reduce operational costs while improving safety and visibility',
    image: 'home/key-3-heading.webp',
    imageDesktop: 'home/key-3-extended.webp',
  },
  {
    key: 'home.productDesktop.1',
    title: 'Connect.',
    description:
      'Integrate compatible drones and existing security systems through Forte’s software platform and open API.',
    image: 'home/product-connect.png',
    alt: 'Forte dashboard coordinating connected drones, docks, and fleet telemetry',
  },
  {
    key: 'home.productDesktop.2',
    title: 'Monitor.',
    description:
      'Define patrol areas, schedule missions, and let drones monitor large or hard-to-cover environments with fewer blind spots.',
    image: 'home/product-monitor.png',
    alt: 'Forte monitor with live patrol routes, fleet status, and a restricted-zone alert',
  },
  {
    key: 'home.productDesktop.3',
    title: 'Respond.',
    description:
      'Receive real-time alerts, review live feeds, and deploy drones quickly when an incident requires attention.',
    image: 'home/product-respond.png',
    alt: 'Forte incident console detecting a perimeter breach and dispatching drones',
  },
  {
    key: 'products.hero',
    eyebrow: 'Products',
    title: 'One mission. A coordinated fleet.',
    description:
      'Intelligent mission control, autonomous drones, and wireless charging. Designed to work together.',
    ctaLabel: 'Get a Demo',
    ctaHref: '/contact',
    imageDesktop: 'product/hero-desktop.webp',
    imageMobile: 'product/hero-mobile.webp',
  },
  {
    key: 'products.software',
    eyebrow: 'Intelligent Mission Control',
    title: 'Bring your drones together around one mission.',
    description:
      'Coordinate multiple drones through software built for collaborative autonomy. Integrated AI and computer vision support visual data analysis.',
  },
  {
    key: 'products.software.1',
    title: 'Collaborative Fleet Control',
    description: 'Coordinate drones to work together on shared tasks across a mission.',
    image: 'product/software-1.png',
    imageDesktop: 'product/software-desktop-1.png',
    alt: 'Forte fleet control dashboard coordinating drones across a site',
  },
  {
    key: 'products.software.2',
    title: 'AI-Assisted Visual Analysis',
    description:
      'Use AI and computer vision to support the processing and interpretation of aerial imagery.',
    image: 'product/software-2.png',
    imageDesktop: 'product/software-desktop-2.png',
    alt: 'Forte visual analysis of aerial imagery',
  },
  {
    key: 'products.software.3',
    title: 'Autonomy for Accessible Robotics',
    description:
      'Expand what lower-cost drones can achieve through intelligent software and coordinated operation.',
    image: 'product/software-3.png',
    imageDesktop: 'product/software-desktop-3.png',
    alt: 'Forte autonomy software extending lower-cost drones',
  },
  {
    key: 'products.hardware',
    eyebrow: 'Integrated Hardware',
    title: 'Built to work together, from flight to charging',
    description:
      'Purpose-built drones and lightweight landing pads support the mission control software as part of a connected operational system.',
  },
  {
    key: 'products.hardware.1',
    title: 'Native Autonomous Drones',
    description: 'Fleets purpose-built for seamless software integration.',
    image: 'product/hardware-1.png',
    imageDesktop: 'product/hardware-desktop-1.png',
    alt: 'Autonomous drones parked on a wet landing surface at sunset',
  },
  {
    key: 'products.hardware.2',
    title: 'Next-Gen Landing Pads',
    description: 'Ultra-light design with automated, rapid wireless charging.',
    image: 'product/hardware-2.png',
    imageDesktop: 'product/hardware-desktop-2.png',
    alt: 'A drone resting on a circular landing pad',
  },
  {
    key: 'products.contact',
    title: 'Software Licensing. Hardware Rental.',
    description:
      'Discuss software licensing and hardware rental options based on your mission, site conditions, and deployment needs.',
    ctaLabel: 'Get a Demo',
    ctaHref: '/contact',
    imageDesktop: 'product/contact-desktop.png',
    imageMobile: 'product/contact.png',
  },
  {
    key: 'applications.hero',
    eyebrow: 'Applications',
    title: 'Drone fleets for security and response.',
    description:
      'Forte combines collaborative drone autonomy with AI-assisted visual analysis to support teams on the ground.',
    ctaLabel: 'Get a Demo',
    ctaHref: '/contact',
    imageDesktop: 'application/hero-desktop.webp',
    imageMobile: 'application/hero-mobile.webp',
  },
  {
    key: 'applications.response',
    eyebrow: 'Emergency Response',
    title: 'Extend your team’s reach across large sites',
    description:
      'Support security teams with drone fleets that work together on patrol missions. Collect aerial information across agricultural, industrial, and private properties to help teams understand conditions on site.',
    imageDesktop: 'application/desktop-response.png',
    imageMobile: 'application/Mobile_Respond.png',
  },
  {
    key: 'applications.response.desktop',
    eyebrow: 'Emergency Response',
    title: 'Coordinate aerial support when time matters',
    description:
      'Deploy synchronized drones to support rescue coordination and provide real-time aerial information.',
  },
  {
    key: 'applications.response.1',
    title: 'Coastlines',
    description: 'Support coastal rescue coordination with aerial views.',
    image: 'application/Icon/Coastlines Icon.png',
    imageDesktop: 'application/desktop-icon-coast.png',
  },
  {
    key: 'applications.response.2',
    title: 'Highways',
    description: 'Provide aerial context to help teams assess incidents and coordinate response.',
    image: 'application/Icon/Highways Icon.png',
    imageDesktop: 'application/desktop-icon-highway.png',
  },
  {
    key: 'applications.response.3',
    title: 'Remote Areas',
    description: 'Support situational assessment where access on the ground is difficult.',
    image: 'application/Icon/Remote Areas Icon.png',
    imageDesktop: 'application/desktop-icon-remote.png',
  },
  {
    key: 'applications.customers',
    eyebrow: 'Who we serve',
    title: 'One platform. Different patrol needs.',
  },
  {
    key: 'applications.customer.1',
    title: 'Industrial Zones',
    description:
      'Give security teams aerial visibility across factories, industrial parks, and surrounding areas.',
    image: 'application/Mobile_Patrol 1.png',
    imageDesktop: 'application/desktop-industrial.png',
    alt: 'Drones flying over an industrial park',
  },
  {
    key: 'applications.customer.2',
    title: 'Agricultural Sites',
    description:
      'Support patrols across farmland and agricultural facilities with coordinated aerial observation.',
    image: 'application/Mobile_Patrol 2.png',
    imageDesktop: 'application/desktop-agricultural.png',
    alt: 'Drones flying over farmland and agricultural buildings',
  },
  {
    key: 'applications.customer.3',
    title: 'Private Properties & Estates',
    description: 'Extend security coverage across large properties with mobile aerial support.',
    image: 'application/Mobile_Patrol 3.png',
    imageDesktop: 'application/desktop-estate.png',
    alt: 'Drones flying over a private estate',
  },
  {
    key: 'applications.contact',
    eyebrow: 'Request a demo',
    title: 'Bring your mission to Forte',
    description:
      'Tell us about your site, operating environment, and team’s needs. Explore how coordinated drone fleets could support your operations.',
    ctaLabel: 'Get a Demo',
    ctaHref: '/contact',
    imageDesktop: 'application/desktop-mark.png',
  },
  {
    key: 'about.hero',
    eyebrow: 'About Forte',
    title: 'Unlocking the potential of accessible robotics.',
    description:
      'To unlock the full potential of accessible robotics, bringing forth a future where fully autonomous, multi-agent systems collaborate seamlessly to serve human needs.',
    ctaLabel: 'Learn More',
    ctaHref: '/contact',
    imageDesktop: 'about/hero-desktop.webp',
    imageMobile: 'about/hero-mobile.webp',
  },
  {
    key: 'about.team',
    eyebrow: 'Meet Our Team',
    title: 'A multidisciplinary team with a shared mission.',
    description:
      'Forte is led by engineers, researchers, and operators with global experience in deep technology, systems engineering, and real-world deployment.',
  },
  {
    key: 'about.team.1',
    title: 'Technology & Deep Tech',
    description:
      'Ph.D. in technology from the University of Oxford, with experience in emerging technologies and deep-tech ventures.',
    image: 'about/Icon/Technology Icon.png',
    imageDesktop: 'about/desktop-icon-tech.png',
  },
  {
    key: 'about.team.2',
    title: 'Entrepreneurship & Strategy',
    description:
      'International political analyst and entrepreneur, trained at the Fletcher School at Tufts University, with 15+ years of leadership experience.',
    image: 'about/Icon/Entrepreneurship Icon.png',
    imageDesktop: 'about/desktop-icon-entrepreneur.png',
  },
  {
    key: 'about.team.3',
    title: 'Systems Engineering',
    description:
      'Senior systems engineer trained at KTH in Sweden, with 15+ years of experience in wireless signal and digital systems.',
    image: 'about/Icon/Systems Icon.png',
    imageDesktop: 'about/desktop-icon-systems.png',
  },
  {
    key: 'about.team.4',
    title: 'Advisors',
    description:
      'Specialist expertise in computer vision, machine learning, electromagnetic energy, and fluid mechanics at leading institutions.',
    image: 'about/Icon/Advisors Icon.png',
    imageDesktop: 'about/desktop-icon-advisors.png',
  },
  {
    key: 'about.partners',
    eyebrow: 'Partners & Backers',
    title: 'Supported by leading partners.',
  },
  {
    key: 'about.partner.1',
    title: 'SOSV',
    image: 'about/Logo/Logo 1.png',
    imageDesktop: 'about/desktop-logo-sosv.png',
  },
  {
    key: 'about.partner.2',
    title: 'HAX',
    image: 'about/Logo/Logo 2.png',
    imageDesktop: 'about/desktop-logo-hax.png',
  },
  {
    key: 'about.partner.3',
    title: 'Ascend Vietnam Ventures',
    image: 'about/Logo/Logo 3.png',
    imageDesktop: 'about/desktop-logo-ascend.png',
  },
  {
    key: 'about.partner.4',
    title: 'DO Ventures',
    image: 'about/Logo/Logo 4.png',
    imageDesktop: 'about/desktop-logo-do.png',
  },
  {
    key: 'about.partner.5',
    title: 'Google for Startups',
    image: 'about/Logo/Logo 5.png',
    imageDesktop: 'about/desktop-logo-google.png',
  },
  {
    key: 'about.partner.6',
    title: 'Microsoft for Startups',
    image: 'about/Logo/Logo 6.png',
    imageDesktop: 'about/desktop-logo-microsoft.png',
  },
  {
    key: 'about.partner.7',
    title: 'Wistron',
    image: 'about/Logo/Logo 7.png',
    imageDesktop: 'about/desktop-logo-wistron.png',
  },
  {
    key: 'contact.hero',
    eyebrow: 'Request a demo',
    title: 'See Forte in action',
    description:
      '24/7 autonomous monitoring\nReal-time alerts & visibility\nScalable site protection\nExpert support',
    ctaLabel: 'Get a Demo',
    ctaHref: '/contact',
    imageDesktop: 'home/contact-desktop.png',
    imageMobile: 'contact.png',
  },
]

export function publicImageToSeedFilename(relativePath: string): string {
  return relativePath.split('/').join('--')
}

export function publicImageUrl(relativePath: string): string {
  return `/images/${relativePath.split('/').map(encodeURIComponent).join('/')}`
}
