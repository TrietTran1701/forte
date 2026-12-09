import { sitePages } from '../app/(frontend)/site-nav'

const file = (path: string, alt: string) => ({ file: path, alt })

export const siteSeed = {
  name: 'Forte',
  headline: 'Powering collaborative autonomy for robotic fleets.',
  description:
    'We build mission control software delivering co-intelligence and collaborative autonomy to robotic fleets.',
  // One label per page in site-nav.ts, in the same order.
  nav: sitePages.map((page) => ({ label: page.label })),
  contactLabel: 'Contact Us',
  logo: file('logo.svg', 'Forte'),
  logoLight: file('logo-light.svg', 'Forte'),
  footerTagline: 'Southeast Asia’s leading provider of autonomous drone-based security systems',
  footerLogo: file('images/footer-wordmark.png', 'Forte'),
  footerLogoDesktop: file('images/home/footer-logo.png', 'Forte'),
  footerLegal: '© 2026 Forte. All rights reserved.',
  overviewHeading: 'Overview',
  overviewLinks: [
    { label: 'Products', href: '/products' },
    { label: 'Applications', href: '/applications' },
  ],
  companyHeading: 'Company',
  companyLinks: [
    { label: 'About us', href: '/about-us' },
    { label: 'Contact', href: '/contact' },
  ],
  socialHeading: 'Social',
  socialLinks: [
    { label: 'LinkedIn', href: '#linkedin' },
    { label: 'Facebook', href: '#facebook' },
  ],
  demoBenefits: [
    { text: '24/7 autonomous monitoring' },
    { text: 'Real-time alerts & visibility' },
    { text: 'Scalable site protection' },
    { text: 'Expert support' },
  ],
  demoEmailLabel: 'Work email address',
  demoEmailPlaceholder: 'Work email address',
  demoButtonLabel: 'Get a Demo',
  constructionTitle: 'Page Under Construction',
  constructionLine1: 'We’re working on something great.',
  constructionLine2: 'Please check back later.',
  constructionReturnLabel: 'Return to Home',
  constructionImage: file('images/Empty Stage (Mobile).png.png', ''),
  constructionDesktopImage: file('images/Empty Stage (Desktop).png.png', ''),
}

export const homeSeed = {
  heroHeadline: 'Powering collaborative autonomy for robotic fleets.',
  heroLine1: 'We build mission control software delivering ',
  heroLine2: 'co-intelligence and collaborative autonomy to robotic fleets.',
  heroCta: 'Get a Demo',
  heroImage: file('images/home-hero-mobile.webp', ''),
  heroDesktopImage: file('images/home-hero-desktop.webp', ''),
  aboutEyebrow: 'Key Benefits',
  aboutTitle: 'Intelligent control for autonomous operations.',
  aboutBody:
    'Forte combines intelligent *mission control* with *autonomous drone fleets* to help security teams see more, *coordinate faster*, and operate with *greater control*.',
  aboutSlides: [
    {
      title: 'Rapid Deployment',
      description: 'Deliver highly effective, easy-to-deploy drone security solutions',
      image: file(
        'images/key-1.webp',
        'Drone fleet over a warehouse with live feed, patrol route, and fleet status',
      ),
      headingImage: file(
        'images/home/key-1-heading.webp',
        'Drone fleet over a warehouse with live feed, patrol route, and fleet status',
      ),
      extendedImage: file(
        'images/home/key-1-extended.webp',
        'Drone fleet over a warehouse with live feed, patrol route, and fleet status',
      ),
    },
    {
      title: 'Monitor Continuously',
      description: 'Enable continuous surveillance with minimal human error or delay',
      image: file(
        'images/key-2.webp',
        'Drone launching from a dock with site-ready checks and an auto-patrol route',
      ),
      headingImage: file(
        'images/home/key-2-heading.webp',
        'Drone launching from a dock with site-ready checks and an auto-patrol route',
      ),
      extendedImage: file(
        'images/home/key-2-extended.webp',
        'Drone launching from a dock with site-ready checks and an auto-patrol route',
      ),
    },
    {
      title: 'Lower Operating Costs',
      description: 'Reduce operational costs while improving safety and visibility',
      image: file(
        'images/key-3.webp',
        'Operator reviewing live drone feeds, alert trends, and operational efficiency',
      ),
      headingImage: file(
        'images/home/key-3-heading.webp',
        'Operator reviewing live drone feeds, alert trends, and operational efficiency',
      ),
      extendedImage: file(
        'images/home/key-3-extended.webp',
        'Operator reviewing live drone feeds, alert trends, and operational efficiency',
      ),
    },
  ],
  productEyebrow: 'Industry solutions',
  productTitle: 'One mission. Multiple drones. AI-assisted control.',
  productBody:
    'Forte brings intelligent *surveillance software and autonomous* drones together in one platform, enabling teams to coordinate *multi-drone missions*, monitor complex sites, and respond faster with *AI-supported analysis.*',
  productDesktopBody:
    'Forte brings intelligent surveillance software and autonomous drones together in one platform, enabling teams to coordinate multi-drone missions, monitor complex sites, and respond faster with AI-supported analysis.',
  productSlides: [
    {
      title: 'Coordinate.',
      description:
        'Manage multiple drones simultaneously for the same mission from one centralized control platform.',
      desktopTitle: 'Connect.',
      desktopDescription:
        'Integrate compatible drones and existing security systems through Forte’s software platform and open API.',
      image: file('images/Product 1.png', 'Forte dashboard coordinating a connected drone fleet'),
      desktopImage: file(
        'images/home/product-connect.png',
        'Forte dashboard coordinating connected drones, docks, and fleet telemetry',
      ),
    },
    {
      title: 'Monitor.',
      description:
        'Assign patrol zones, routes, and coverage tasks across large or hard to cover environments with better continuity.',
      desktopTitle: 'Monitor.',
      desktopDescription:
        'Define patrol areas, schedule missions, and let drones monitor large or hard-to-cover environments with fewer blind spots.',
      image: file('images/Product 3.png', 'Forte monitor with live patrol routes and fleet status'),
      desktopImage: file(
        'images/home/product-monitor.png',
        'Forte monitor with live patrol routes, fleet status, and a restricted-zone alert',
      ),
    },
    {
      title: 'Respond.',
      description:
        'Use AI to detect, support situation analysis, and help teams act faster through realtime alerts and live operational visibility.',
      desktopTitle: 'Respond.',
      desktopDescription:
        'Receive real-time alerts, review live feeds, and deploy drones quickly when an incident requires attention.',
      image: file('images/Product 2.png', 'Forte incident console detecting a perimeter breach'),
      desktopImage: file(
        'images/home/product-respond.png',
        'Forte incident console detecting a perimeter breach and dispatching drones',
      ),
    },
  ],
  customersEyebrow: 'Who we serve',
  customersTitle: 'One platform. Different needs.',
  customersBody:
    'Forte adapts to *every environment*, making security smarter, faster, and more efficient.',
  customersDesktopBody:
    'Forte adapts to every environment, making security smarter, faster, and more efficient.',
  customerSlides: [
    {
      title: 'Residential.',
      description: 'Smarter community protection. 24/7 automated patrols for safer communities.',
      desktopDescription:
        'Smarter community protection. 24/7 automated patrols for safer communities.',
      image: file('images/Customer 1.png', 'Drone and cameras watching a gated residential street'),
      desktopImage: file(
        'images/home/customer-residential.png',
        'Drone and cameras watching a gated residential street at night',
      ),
    },
    {
      title: 'Industrial.',
      description: 'Secure large-scale sites',
      detail: 'Monitor assets, perimeters, and critical areas.',
      desktopDescription: 'Secure large-scale sites. Monitor assets, perimeters, and critical areas.',
      image: file('images/Customer 2.png', 'Drone and cameras monitoring a warehouse loading yard'),
      desktopImage: file(
        'images/home/customer-industrial.png',
        'Drone and cameras monitoring a warehouse loading yard',
      ),
    },
    {
      title: 'Public & Institutional.',
      description: 'Security without disruption. Continuous monitoring for sensitive environments.',
      desktopDescription:
        'Security without disruption. Continuous monitoring for sensitive environments.',
      image: file(
        'images/Customer 3.png',
        'Drone and cameras over a civic plaza and public building',
      ),
      desktopImage: file(
        'images/home/customer-public.png',
        'Drone and cameras over a civic plaza and public building',
      ),
    },
    {
      title: 'Security Companies.',
      description: 'Scale your security services. Add smart drone protection to your operations.',
      desktopDescription:
        'Scale your security services. Add smart drone protection to your operations.',
      image: file(
        'images/Customer 4.png',
        'Security operators watching drone feeds in a control room',
      ),
      desktopImage: file(
        'images/home/customer-security.png',
        'Security operators watching drone feeds in a control room',
      ),
    },
  ],
  contactEyebrow: 'Request a demo',
  contactTitle: 'See Forte in action',
  contactImage: file('images/contact.png', ''),
  contactDesktopImage: file('images/home/contact-desktop.png', ''),
}

export const productsSeed = {
  heroEyebrow: 'Products',
  heroTitle: 'One mission. A coordinated fleet.',
  heroBody:
    'Intelligent mission control, autonomous drones, and wireless charging. Designed to work together.',
  heroCta: 'Get a Demo',
  heroImage: file('images/product/hero-mobile.webp', ''),
  heroDesktopImage: file('images/product/hero-desktop.webp', ''),
  softwareEyebrow: 'Intelligent Mission Control',
  softwareTitle: 'Bring your drones together around one mission.',
  softwareBody:
    'Coordinate multiple drones through software built for collaborative autonomy. Integrated AI and computer vision support visual data analysis.',
  softwareDesktopTitle: 'Bring your drones together around one mission',
  softwareSlides: [
    {
      title: 'Collaborative Fleet Control',
      description: 'Coordinate drones to work together on shared tasks across a mission.',
      image: file(
        'images/product/software-1.png',
        'Forte fleet control dashboard coordinating drones across a site',
      ),
      desktopImage: file(
        'images/product/software-desktop-1.png',
        'Forte fleet control dashboard coordinating drones across a site',
      ),
    },
    {
      title: 'AI-Assisted Visual Analysis',
      description:
        'Use AI and computer vision to support the processing and interpretation of aerial imagery.',
      image: file('images/product/software-2.png', 'Forte visual analysis of aerial imagery'),
      desktopImage: file(
        'images/product/software-desktop-2.png',
        'Forte visual analysis of aerial imagery',
      ),
    },
    {
      title: 'Autonomy for Accessible Robotics',
      description:
        'Expand what lower-cost drones can achieve through intelligent software and coordinated operation.',
      image: file(
        'images/product/software-3.png',
        'Forte autonomy software extending lower-cost drones',
      ),
      desktopImage: file(
        'images/product/software-desktop-3.png',
        'Forte autonomy software extending lower-cost drones',
      ),
    },
  ],
  hardwareEyebrow: 'Integrated Hardware',
  hardwareTitle: 'Built to work together, from flight to charging',
  hardwareBody:
    'Purpose-built drones and lightweight landing pads support the mission control software as part of a connected operational system.',
  hardwareSlides: [
    {
      label: 'Native Autonomous Drones.',
      description: 'Fleets purpose-built for seamless software integration.',
      desktopTitle: 'Native Autonomous Drones',
      desktopDescription: 'Fleets purpose-built for seamless software integration.',
      image: file(
        'images/product/hardware-1.png',
        'Autonomous drones parked on a wet landing surface at sunset',
      ),
      desktopImage: file(
        'images/product/hardware-desktop-1.png',
        'Autonomous drones parked on a wet landing surface at sunset',
      ),
    },
    {
      label: 'Native Autonomous Drones.',
      description: 'Fleets purpose-built for seamless software integration.',
      desktopTitle: 'Next-Gen Landing Pads',
      desktopDescription: 'Ultra-light design with automated, rapid wireless charging.',
      image: file('images/product/hardware-2.png', 'A drone resting on a circular landing pad'),
      desktopImage: file(
        'images/product/hardware-desktop-2.png',
        'A drone resting on a circular landing pad',
      ),
    },
  ],
  contactTitleLine1: 'Software Licensing.',
  contactTitleLine2: 'Hardware Rental.',
  contactBody:
    'Discuss software licensing and hardware rental options based on your mission, site conditions, and deployment needs.',
  contactImage: file('images/product/contact.png', ''),
  contactDesktopImage: file('images/product/contact-desktop.png', ''),
}

export const applicationsSeed = {
  heroEyebrow: 'Applications',
  heroTitle: 'Drone fleets for security and response.',
  heroBody:
    'Forte combines collaborative drone autonomy with AI-assisted visual analysis to support teams on the ground.',
  heroCta: 'Get a Demo',
  heroImage: file('images/application/hero-mobile.webp', ''),
  heroDesktopImage: file('images/application/hero-desktop.webp', ''),
  idealEyebrow: 'Automated Security & Patrols',
  idealTitle: 'Extend your team’s reach across large sites',
  idealBody:
    'Support security teams with drone fleets that work together on patrol missions. Collect aerial information to help teams understand conditions on site.',
  idealSlides: [
    {
      title: 'Industrial Zones',
      description:
        'Give security teams aerial visibility across factories, industrial parks, and surrounding areas.',
      image: file('images/application/Mobile_Patrol 1.png', 'Drones flying over an industrial park'),
      desktopImage: file(
        'images/application/desktop-industrial.png',
        'Drones flying over an industrial park',
      ),
    },
    {
      title: 'Agricultural Sites',
      description:
        'Support patrols across farmland and agricultural facilities with coordinated aerial observation.',
      image: file(
        'images/application/Mobile_Patrol 2.png',
        'Drones flying over farmland and agricultural buildings',
      ),
      desktopImage: file(
        'images/application/desktop-agricultural.png',
        'Drones flying over farmland and agricultural buildings',
      ),
    },
    {
      title: 'Private Properties & Estates',
      description: 'Extend security coverage across large properties with mobile aerial support.',
      image: file('images/application/Mobile_Patrol 3.png', 'Drones flying over a private estate'),
      desktopImage: file(
        'images/application/desktop-estate.png',
        'Drones flying over a private estate',
      ),
    },
  ],
  responseEyebrow: 'Emergency Response',
  responseTitle: 'Extend your team’s reach across large sites',
  responseBody:
    'Support security teams with drone fleets that work together on patrol missions. Collect aerial information across agricultural, industrial, and private properties to help teams understand conditions on site.',
  responseDesktopTitle: 'Coordinate aerial support when time matters',
  responseDesktopBody:
    'Deploy synchronized drones to support rescue coordination and provide real-time aerial information.',
  responseImage: file('images/application/Mobile_Respond.png', ''),
  responseDesktopImage: file('images/application/desktop-response.png', ''),
  responseCases: [
    {
      title: 'Coastlines',
      description: 'Support coastal rescue coordination with aerial views.',
      icon: file('images/application/Icon/Coastlines Icon.png', ''),
      desktopIcon: file('images/application/desktop-icon-coast.png', ''),
    },
    {
      title: 'Highways',
      description: 'Provide aerial context to help teams assess incidents and coordinate response.',
      icon: file('images/application/Icon/Highways Icon.png', ''),
      desktopIcon: file('images/application/desktop-icon-highway.png', ''),
    },
    {
      title: 'Remote Areas',
      description: 'Support situational assessment where access on the ground is difficult.',
      icon: file('images/application/Icon/Remote Areas Icon.png', ''),
      desktopIcon: file('images/application/desktop-icon-remote.png', ''),
    },
  ],
  contactEyebrow: 'Request a demo',
  contactTitle: 'Bring your mission to Forte',
  contactBody:
    'Tell us about your site, operating environment, and team’s needs. Explore how coordinated drone fleets could support your operations.',
  contactMark: file('logo-light.svg', ''),
  contactDesktopMark: file('images/application/desktop-mark.png', ''),
}

export const aboutSeed = {
  heroEyebrow: 'About Forte',
  heroTitle: 'Unlocking the potential of accessible robotics.',
  heroBody:
    'To unlock the full potential of accessible robotics, bringing forth a future where fully autonomous, multi-agent systems collaborate seamlessly to serve human needs.',
  heroCta: 'Learn More',
  heroImage: file('images/about/hero-mobile.webp', ''),
  heroDesktopImage: file('images/about/hero-desktop.webp', ''),
  teamEyebrow: 'Meet Our Team',
  teamTitle: 'A multidisciplinary team with a shared mission.',
  teamBody:
    'Forte is led by engineers, researchers, and operators with global experience in deep technology, systems engineering, and real-world deployment.',
  teamManagementLabel: 'Management',
  teamAdvisorsLabel: 'Advisors',
  teamDetailsLabel: 'Details',
  teamDetailTitle: 'Detail Bio',
  teamBackLabel: 'Back to team',
  teamCrumbLabel: 'Team',
  members: [
    {
      group: 'management',
      name: 'Dr. Tuan Anh Tran',
      role: 'Cofounder & CEO',
      summary:
        'Ph.D. in technology from the University of Oxford, with experience in emerging technologies and deep-tech ventures.',
      bio: 'Dr. Tuan Anh Tran is a deep-tech entrepreneur and former VC investor with a PhD in advanced technologies from Oxford University. His background spans frontier technology research, advanced engineering, and startup innovation across Asia, Europe, and the US.\n\nPrior to cofounding Forte, he worked on next-gen technologies in Silicon Valley and invested in more than 20 deep-tech startups globally, focusing on artificial intelligence, robotics, advanced hardware, and other frontier technologies.',
      initials: 'TA',
      cardImage: file('images/about/members/tuan-anh-card.webp', ''),
      portrait: file('images/about/members/tuan-anh-portrait.webp', ''),
    },
    {
      group: 'management',
      name: 'Khoa Pham',
      role: 'Cofounder & CCO',
      summary:
        'International political analyst and entrepreneur, trained at the Fletcher School at Tufts University, with 15+ years of leadership experience.',
      bio: 'Khoa Pham is a seasoned entrepreneur, investor, and international affairs specialist trained at Fletcher School of Tufts University (USA). He has more than 15 years of experience building one of the region’s leading edtech businesses serving over 100,000 students.\n\nKhoa is a former investment banker, a founding member of WEF’s Global Shapers Vietnam, and the founder of VietBroader and other organizations connecting elite Vietnamese minds. He also serves as a board member of prominent international schools in Vietnam.',
      initials: 'KP',
      cardImage: file('images/about/members/khoa-pham.webp', ''),
      portrait: file('images/about/members/khoa-pham.webp', ''),
    },
    {
      group: 'management',
      name: 'Duc Nguyen',
      role: 'Products Head',
      summary:
        'Senior systems engineer trained at KTH in Sweden, with 15+ years of experience in wireless signal and digital systems.',
      bio: 'Duc Nguyen is a seasoned technologist and infrastructure architect trained at the KTH Royal Institute of Technology (Sweden) with an MSc in Electrical Engineering. He has 15 years of experience in advanced data-centric systems, spanning frontier tech R&D, solutions development, and large-scale deployment.\n\nDuc used to lead the end-to-end engineering and rollout of mission-critical digital infrastructure, including building large-scale data centers and nationwide sports live-streaming platforms used by millions of users.',
      initials: 'DN',
    },
    {
      group: 'advisors',
      name: 'Deep-Tech Advisor',
      role: 'Computer Vision & Aerospace Systems',
      summary:
        'Deep-tech scientist and engineering leader with over 15 years of experience in computer vision and machine learning. Led autonomous drone development for a major European defence company.',
      bio: 'Deep-tech scientist and engineering leader with a Ph.D. in Computer Science from École des Mines de Paris. He brings over 15 years of experience in computer vision and machine learning, with a background spanning advanced algorithms and aerospace systems innovation. He specializes in computational fluid dynamics (CFD) and led the development of autonomous drones for a European defence major.',
      initials: 'DT',
    },
    {
      group: 'advisors',
      name: 'AI Research Advisor',
      role: 'Machine Learning & Data Systems',
      summary:
        'AI researcher and technology leader with over 15 years of R&D experience. He has led AI and data initiatives at startups and established technology companies.',
      bio: 'Seasoned AI researcher and technology leader trained at Johns Hopkins University, where he earned his Ph.D. in Electrical Engineering. He has more than 15 years of R&D experience in computer vision and machine learning, scaling advanced data solutions across high-growth markets. Throughout his career, he has spearheaded AI and big data initiatives at both agile startups and prominent national and regional technology champions.',
      initials: 'AR',
    },
    {
      group: 'advisors',
      name: 'Industrial Systems Advisor',
      role: 'Simulation & Advanced Manufacturing',
      summary:
        'Research scientist with over 15 years of R&D experience at a national laboratory, focused on physical systems simulation and advanced manufacturing for next-generation powertrains.',
      bio: 'Accomplished research scientist and industrial systems expert with a Ph.D. in Digital Imaging from Oxford University. He brings over 15 years of R&D experience within a tier-1 national laboratory, bridging frontier research with heavy engineering. His work focuses on physical systems simulation and the advanced manufacturing of next-generation powertrains.',
      initials: 'IS',
    },
  ],
  partnersEyebrow: 'Meet Our Partners',
  partnersTitle: 'Building with trusted partners',
  partnersBody:
    'We are supported by investors and strategic partners who share our belief in a more capable and accessible future for robotic operations.',
  investorsLabel: 'Investors',
  partnersLabel: 'Strategic Partners',
  investors: [
    {
      image: file('images/about/Logo/Logo 1.png', 'SOSV'),
      desktopImage: file('images/about/desktop-logo-sosv.png', 'SOSV'),
    },
    {
      image: file('images/about/Logo/Logo 2.png', 'HAX'),
      desktopImage: file('images/about/desktop-logo-hax.png', 'HAX'),
    },
    {
      image: file('images/about/Logo/Logo 3.png', 'Ascend Vietnam Ventures'),
      desktopImage: file('images/about/desktop-logo-ascend.png', 'Ascend Vietnam Ventures'),
    },
    {
      image: file('images/about/Logo/Logo 4.png', 'DO Ventures'),
      desktopImage: file('images/about/desktop-logo-do.png', 'DO Ventures'),
    },
  ],
  partners: [
    {
      image: file('images/about/Logo/Logo 5.png', 'Google for Startups'),
      desktopImage: file('images/about/desktop-logo-google.png', 'Google for Startups'),
    },
    {
      image: file('images/about/Logo/Logo 6.png', 'Microsoft for Startups'),
      desktopImage: file('images/about/desktop-logo-microsoft.png', 'Microsoft for Startups'),
    },
    {
      image: file('images/about/Logo/Logo 7.png', 'Wistron'),
      desktopImage: file('images/about/desktop-logo-wistron.png', 'Wistron'),
    },
  ],
}

export const contactSeed = {
  eyebrow: 'Request a demo',
  title: 'See Forte in action',
  image: file('images/contact.png', ''),
  desktopImage: file('images/home/contact-desktop.png', ''),
}

/**
 * Every page's seed, in the order they are written. A new page adds one line here.
 * `npm run seed` writes all of them; `npm run seed -- --only <slug>` writes one.
 */
export const seeds = [
  ['site', siteSeed],
  ['home', homeSeed],
  ['products', productsSeed],
  ['applications', applicationsSeed],
  ['about', aboutSeed],
  ['contact', contactSeed],
] as const
