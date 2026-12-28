export const SITE_URL = 'https://nxtqtr.com'
export const SITE_NAME = 'Next Quarter'
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.png`

export const PRERENDER_ROUTES = [
  '/',
  '/services',
  '/nq-pulse',
  '/plugins',
  '/about',
  '/case-studies/claura',
  '/case-studies/masculino',
  '/case-studies/miriyam',
  '/case-studies/mrja',
  '/outreach-policy',
]

export const ORGANIZATION_SCHEMA = {
  '@type': 'Organization',
  '@id': `${SITE_URL}/#organization`,
  name: 'Next Quarter',
  alternateName: [
    'NXTQTR',
    'Next Quarter Agency',
    'Next Quarter Shopify Agency',
  ],
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/logo.png`,
  description:
    'Next Quarter (NXTQTR) is a Shopify CRO and development agency in India that helps eCommerce brands increase conversion rate through UX design, A/B testing, and custom Shopify engineering.',
  email: 'hello@nxtqtr.com',
  address: {
    '@type': 'PostalAddress',
    addressCountry: 'IN',
  },
  // Replace placeholder URLs with live brand profiles once published
  sameAs: [
    'https://www.linkedin.com/company/YOUR-PAGE',
    'https://www.instagram.com/YOUR-HANDLE',
    'https://www.shopify.com/partners/directory/partner/YOUR-LISTING',
    'https://clutch.co/profile/YOUR-PROFILE',
  ],
}

export const WEBSITE_SCHEMA = {
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  url: `${SITE_URL}/`,
  name: 'Next Quarter',
  alternateName: 'NXTQTR',
  publisher: {
    '@id': `${SITE_URL}/#organization`,
  },
}

const HOMEPAGE_FAQ_SCHEMA = {
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What does a Shopify CRO agency do?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A Shopify CRO (Conversion Rate Optimization) agency audits analytics, heatmaps, and user behavior to find where shoppers drop off, then designs, builds, and A/B tests storefront fixes on Shopify to increase conversion rate and average order value.',
      },
    },
    {
      '@type': 'Question',
      name: 'How does Next Quarter (NXTQTR) run a 15-day CRO pilot?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Next Quarter follows a four-step pilot: Look (audit GA4, Clarity, and funnel leaks), Plan (prioritize high-impact UX and offer fixes), Fix (design and ship changes in Shopify Liquid and custom apps), and Measure (track conversion rate, AOV, and page speed lift).',
      },
    },
    {
      '@type': 'Question',
      name: 'What results have Shopify brands seen with Next Quarter?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Across client pilots, Miriyam achieved +30% conversion rate and +69% order growth, Claura achieved +21% conversion rate and +6% AOV, Funk for Hire achieved +40% cart-to-checkout rate, and Masculino Latino achieved +12% conversion rate.',
      },
    },
  ],
}

function buildBreadcrumbSchema(items) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  }
}

const CASE_STUDY_META = {
  claura: {
    brand: 'Claura',
    title: 'Claura Shopify Case Study | Next Quarter',
    description:
      'How Claura grew conversion rate by +21%, average order value by +6%, and site speed by +8% during a 15-day Shopify CRO pilot with Next Quarter.',
  },
  masculino: {
    brand: 'Masculino Latino',
    title: 'Masculino Latino Shopify Case Study | Next Quarter',
    description:
      'How Masculino Latino grew conversion rate by +12% and cart-to-checkout by +19% with PDP value bundles and offer optimization by Next Quarter.',
  },
  miriyam: {
    brand: 'Miriyam',
    title: 'Miriyam Shopify Case Study | Next Quarter',
    description:
      'How Miriyam grew conversion rate by +30%, orders by +69%, and site speed by +8% in a 15-day Shopify CRO pilot with Next Quarter.',
  },
  mrja: {
    brand: 'Mrja',
    title: 'Mrja Shopify Case Study | Next Quarter',
    description:
      'How Mrja improved international shopping UX, currency switching, and capture flows during a 15-day Shopify CRO pilot with Next Quarter.',
  },
}

const ROUTE_SEO = {
  '/': {
    title: 'Next Quarter | Shopify CRO & Development Agency',
    description:
      'Next Quarter (NXTQTR) is a Shopify agency for eCommerce brands: development, CRO, A/B testing and UI/UX that grow revenue.',
    ogDescription: 'Shopify agency for eCommerce brands.',
    robots: 'index, follow',
    schemas: [ORGANIZATION_SCHEMA, WEBSITE_SCHEMA, HOMEPAGE_FAQ_SCHEMA],
  },
  '/services': {
    title: 'Shopify Agency Services | Next Quarter',
    description:
      'Shopify development, CRO, A/B testing, UI/UX and speed optimisation from Next Quarter.',
    ogDescription:
      'Shopify development, CRO, A/B testing, UI/UX and speed optimisation from Next Quarter.',
    robots: 'index, follow',
    schemas: [
      ORGANIZATION_SCHEMA,
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Services', path: '/services' },
      ]),
      {
        '@type': 'Service',
        name: 'Shopify CRO, Development, A/B Testing & UI/UX',
        provider: { '@id': `${SITE_URL}/#organization` },
        serviceType: 'Shopify Conversion Rate Optimization & Development',
        areaServed: 'Worldwide',
        description:
          'Five core Shopify growth services: CRO and revenue diagnosis, Shopify UI/UX design, theme & custom development, A/B testing, and speed & SEO optimisation.',
      },
    ],
  },
  '/nq-pulse': {
    title: 'NQ Pulse — Daily Shopify CRO & Speed Monitoring | Next Quarter',
    description:
      'NQ Pulse tracks Shopify conversion rate, AOV, funnel leaks, page speed, and live A/B tests in one daily dashboard by Next Quarter.',
    ogDescription:
      'Daily Shopify funnel leak, page speed, and A/B test monitoring by Next Quarter.',
    robots: 'index, follow',
    schemas: [
      ORGANIZATION_SCHEMA,
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'NQ Pulse', path: '/nq-pulse' },
      ]),
      {
        '@type': 'SoftwareApplication',
        name: 'NQ Pulse',
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web, Shopify',
        publisher: { '@id': `${SITE_URL}/#organization` },
        description:
          'Daily Shopify analytics and CRO monitoring dashboard tracking funnel leaks, Core Web Vitals page speed, and running A/B experiments.',
      },
    ],
  },
  '/plugins': {
    title: 'Shopify CRO Plugins | Next Quarter',
    description:
      'Conversion-focused Shopify apps by Next Quarter: NQ Wishlist, NQ Review, NQ Shoppable, NQ Notify Me, NQ Judgeme, and NQ Loyalty.',
    ogDescription:
      'Lightweight Shopify CRO plugins built by Next Quarter to increase add-to-cart, social proof, and repeat orders.',
    robots: 'index, follow',
    schemas: [
      ORGANIZATION_SCHEMA,
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Plugins', path: '/plugins' },
      ]),
    ],
  },
  '/about': {
    title: 'About Next Quarter (NXTQTR) | Shopify Agency',
    description:
      'The team behind Next Quarter, a Shopify CRO and development agency in India.',
    ogDescription:
      'The team behind Next Quarter, a Shopify CRO and development agency in India.',
    robots: 'index, follow',
    schemas: [
      ORGANIZATION_SCHEMA,
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
      ]),
      {
        '@type': 'AboutPage',
        name: 'About Next Quarter (NXTQTR)',
        url: `${SITE_URL}/about`,
        mainEntity: { '@id': `${SITE_URL}/#organization` },
      },
    ],
  },
  '/outreach-policy': {
    title: 'Outreach Policy | Next Quarter',
    description:
      'Official outreach and sender compliance policy for Next Quarter (AI Evoked Private Limited).',
    ogDescription: 'Outreach policy for Next Quarter.',
    robots: 'noindex, follow',
    schemas: [
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Outreach Policy', path: '/outreach-policy' },
      ]),
    ],
  },
}

export function getRouteSeo(pathname = '/') {
  const cleanPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '')

  if (ROUTE_SEO[cleanPath]) {
    const meta = ROUTE_SEO[cleanPath]
    const canonical = `${SITE_URL}${cleanPath === '/' ? '/' : cleanPath}`
    return {
      ...meta,
      canonical,
      ogUrl: canonical,
      ogImage: DEFAULT_OG_IMAGE,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': meta.schemas,
      },
    }
  }

  const caseMatch = cleanPath.match(/^\/case-studies?\/([^/]+)$/i)
  if (caseMatch) {
    const slug = caseMatch[1].toLowerCase()
    const studyMeta = CASE_STUDY_META[slug]
    if (studyMeta) {
      const canonical = `${SITE_URL}/case-studies/${slug}`
      return {
        title: studyMeta.title,
        description: studyMeta.description,
        ogDescription: studyMeta.description,
        robots: 'index, follow',
        canonical,
        ogUrl: canonical,
        ogImage: DEFAULT_OG_IMAGE,
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            ORGANIZATION_SCHEMA,
            buildBreadcrumbSchema([
              { name: 'Home', path: '/' },
              { name: 'Case Studies', path: '/#our-work' },
              { name: studyMeta.brand, path: `/case-studies/${slug}` },
            ]),
            {
              '@type': 'Article',
              headline: studyMeta.title,
              description: studyMeta.description,
              mainEntityOfPage: canonical,
              author: { '@id': `${SITE_URL}/#organization` },
              publisher: { '@id': `${SITE_URL}/#organization` },
            },
          ],
        },
      }
    }
  }

  return {
    title: 'Page Not Found | Next Quarter',
    description:
      'The requested page could not be found on Next Quarter (NXTQTR).',
    ogDescription: 'Page not found on Next Quarter.',
    robots: 'noindex, nofollow',
    canonical: `${SITE_URL}${cleanPath}`,
    ogUrl: `${SITE_URL}${cleanPath}`,
    ogImage: DEFAULT_OG_IMAGE,
    jsonLd: null,
  }
}
