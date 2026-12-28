import serviceAbTesting from '../assets/images/services/service-ab-testing.webp'
import serviceCroAnalytics from '../assets/images/services/service-cro-analytics.png'
import serviceCroAudit from '../assets/images/services/service-cro-audit.webp'
import serviceThemeSupport from '../assets/images/services/service-theme-support.webp'
import serviceUxDesign from '../assets/images/services/service-ux-design.webp'

export const SERVICES_PAGE_HERO = {
  eyebrow: 'Services',
  headingPrimary: 'Five ways we grow',
  headingAccent: 'your Shopify sales.',
  desktopSubheading:
    'We find what stops shoppers from buying, fix it on Shopify, and check that it worked.',
  mobileSubheading: 'We find what stops shoppers from buying and fix it.',
  ctaLabel: 'See our work',
  resultsEyebrow: 'Results from real stores',
  desktopResults: [
    { id: 'miriyam', value: '+30%', label: 'Miriyam conversion rate' },
    { id: 'claura', value: '+21%', label: 'Claura conversion rate' },
    { id: 'funk', value: '+40%', label: 'Funk for Hire sales' },
    { id: 'masculino', value: '+12%', label: 'Masculino Latino order value' },
  ],
  mobileResults: [
    { id: 'miriyam', value: '+30%', label: 'Miriyam conversion rate' },
    { id: 'claura', value: '+21%', label: 'Claura conversion rate' },
    { id: 'funk', value: '+40%', label: 'Funk for Hire sales' },
    { id: 'masculino', value: '+12%', label: 'Masculino order value' },
  ],
}

export const SERVICES_PAGE_SHOWCASE = [
  {
    id: 'cro',
    index: '01',
    tabLabel: 'CRO',
    title: 'CRO and revenue diagnosis',
    description:
      'We find where shoppers drop off, and fix the biggest money leaks first.',
    image: serviceCroAnalytics,
    imageAlt: 'Shopify sales over time, channel breakdown, and AOV analytics dashboard',
    included: [
      'Conversion audit',
      'Revenue leak analysis',
      'Customer journey mapping',
      'Funnel performance review',
      'User behaviour analysis',
      'Heatmaps and session recordings',
      'Growth opportunity roadmap',
    ],
    desktopVariant: 'Service=CRO (142:9251)',
    mobileVariant: 'Service=CRO and revenue diagnosis (26:2876)',
  },
  {
    id: 'ab-testing',
    index: '02',
    tabLabel: 'AB testing',
    title: 'A/B testing',
    description:
      'We try each change on real visitors and keep only what sells more.',
    image: serviceAbTesting,
    imageAlt: 'A/B split test comparing Add to Cart vs Buy Now conversion rates',
    included: [
      'A/B test strategy',
      'Hypothesis development',
      'Landing page testing',
      'Product page optimisation',
      'Checkout flow testing',
      'Copy and messaging tests',
      'Experiment analysis and reporting',
    ],
    desktopVariant: 'Service=AB testing (142:9316)',
    mobileVariant: 'Service=A/B testing (26:2921)',
  },
  {
    id: 'design',
    index: '03',
    tabLabel: 'Design',
    title: 'Design and development',
    description:
      'Store pages designed to sell, built properly on Shopify, fast on every phone.',
    image: serviceUxDesign,
    imageAlt: 'Responsive Shopify ecommerce wireframes across desktop, mobile, and tablet',
    included: [
      'UX and UI design',
      'Conversion-focused wireframes',
      'Custom Shopify development',
      'Interaction design',
      'Theme customisation',
      'Performance optimisation',
      'Ongoing design and development support',
    ],
    desktopVariant: 'Service=Design (142:9381)',
    mobileVariant: 'Service=Design and development (26:2962)',
  },
  {
    id: 'migration',
    index: '04',
    tabLabel: 'Migration',
    title: 'Moving to Shopify',
    description:
      'Your products, orders and Google rankings move with you. No lost sales on launch day.',
    image: serviceThemeSupport,
    imageAlt: 'Shopify theme customisation and Core Web Vitals speed performance panel',
    included: [
      'Store migration strategy',
      'Product and catalogue migration',
      'Custom theme development',
      'Order history transfer',
      'Redirect and URL mapping',
      'SEO preservation',
      'Launch and quality checks',
    ],
    desktopVariant: 'Service=Migration (142:9446)',
    mobileVariant: 'Service=Moving to Shopify (26:3005)',
  },
  {
    id: 'seo',
    index: '05',
    tabLabel: 'SEO',
    title: 'Search engine optimisation',
    mobileTitle: 'Search engine optimization',
    description:
      'Get found on Google by people already looking for what you sell.',
    mobileDescription:
      'We help shoppers find your store on Google and in AI answers.',
    image: serviceCroAudit,
    imageAlt: 'Website behaviour and organic session insights dashboard',
    included: [
      'Technical SEO audits',
      'Keyword research',
      'On-page optimisation',
      'Collection and product page SEO',
      'Content strategy',
      'Site speed optimisation',
      'SEO reporting and growth tracking',
    ],
    mobileIncluded: [
      'Technical SEO',
      'Product page content',
      'Site speed',
      'Schema setup',
      'Monthly report',
    ],
    desktopVariant: 'Service=SEO (142:9511)',
    mobileVariant: 'Service=Search engine optimization (26:3048)',
  },
]

export const SERVICES_WHERE_TO_START = {
  eyebrow: 'Where to start',
  headingPrimary: 'Not sure which one',
  headingAccent: 'you need?',
  desktopIntro:
    'Start with the problem you can see. On the first call we will tell you honestly.',
  mobileIntro:
    'Match what you see in your store to where we would start. Or book a call and we will tell you.',
  cards: [
    {
      id: 'cro',
      targetServiceId: 'cro',
      eyebrow: 'If you see',
      problem: 'Lots of visitors, but few orders.',
      answerLabel: 'Start with',
      recommendation: 'CRO and revenue diagnosis',
    },
    {
      id: 'ab-testing',
      targetServiceId: 'ab-testing',
      eyebrow: 'If you see',
      problem: 'Not sure a change will really work.',
      answerLabel: 'Start with',
      recommendation: 'A/B testing',
    },
    {
      id: 'design-migration',
      targetServiceId: 'design',
      eyebrow: 'If you see',
      problem: 'An old store, or not on Shopify yet.',
      answerLabel: 'Start with',
      recommendation: 'Design or moving to Shopify',
    },
  ],
}
