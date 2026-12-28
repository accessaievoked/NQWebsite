import serviceAbTesting from '../assets/images/services/service-ab-testing.webp'
import serviceCroAnalytics from '../assets/images/services/service-cro-analytics.png'
import serviceCroAudit from '../assets/images/services/service-cro-audit.webp'
import serviceCustomApps from '../assets/images/services/service-custom-apps.webp'
import serviceThemeSupport from '../assets/images/services/service-theme-support.webp'
import serviceUxDesign from '../assets/images/services/service-ux-design.webp'

export const BRAND_WALL_DATA = {
  eyebrow: 'Trusted by',
  countValue: '50+',
  countAccent: 'brands.',
  tiles: {
    queUniverse: { id: 'que-universe', name: 'Que Universe' },
    miriyam: { id: 'miriyam', name: 'Miriyam', tag: 'Client' },
    indethnic: { id: 'indethnic', name: 'Indethnic' },
    funkForHire: { id: 'funk-for-hire', name: 'Funk for Hire', tag: 'Client' },
    covera: { id: 'covera', name: 'Covera', tag: 'Client' },
    masculinoLatino: {
      id: 'masculino-latino',
      name: 'Masculino Latino',
      tag: 'Client',
    },
    threeSixty: {
      id: 'three-sixty',
      name: 'Three Sixty',
      subtitle: 'LIVE THE LEATHER LIFE',
    },
    koblerr: { id: 'koblerr', name: 'Koblerr', tag: 'Client' },
    hov: { id: 'hov', name: 'HØV' },
    spriggle: { id: 'spriggle', name: 'Spriggle', tag: 'Client' },
    claura: { id: 'claura', name: 'Claura' },
  },
}

export const THE_PROBLEM_DATA = {
  sectionLabel: 'The problem',
  phrases: {
    line1: 'Your shoppers already want to buy.',
    line2Middle: 'Something before',
    line3Start: 'checkout',
    line3Accent: 'stops them.',
  },
  snippets: {
    offerTitle: 'Offers for you',
    offerText: 'Buy 2, get 10% off',
    offerAction: 'Apply',
    deliveryTitle: 'Delivery by Friday',
    deliveryPlaceholder: 'Enter your pincode',
    deliveryAction: 'Check',
    freeShippingMessage: 'You are 1 item away from free shipping',
    lowStockMessage: 'Hurry, only 3 left in stock',
  },
  subheadingLine1:
    'A slow page. An offer they never saw. No delivery date. A cart with one',
  subheadingLine2:
    'step too many. Small things like these quietly cost you sales every day.',
  ctaLabel: 'Find out where yours leaks',
}

export const WHY_US_DATA = {
  headingLine1: 'Data. Design.',
  headingLine2: 'Shopify build.',
  headingAccent: 'Most agencies stop at one.',
  body: 'Most stores hire three teams and lose weeks in every handoff. We are all three, as one team.',
  separatedBadge: 'Three teams, two handoffs',
  mergedBadge: 'One team, no handoffs',
  handoffLabel: 'Handoff',
  centerEyebrow: 'One team',
  centerTitle: 'Next Quarter',
  circles: [
    {
      id: 'data',
      separatedTitle: 'A data agency',
      mergedTitle: 'Data',
      note: 'Where shoppers drop off',
    },
    {
      id: 'design',
      separatedTitle: 'A design studio',
      mergedTitle: 'Design',
      note: 'Better offers and cart',
    },
    {
      id: 'build',
      separatedTitle: 'A Shopify developer',
      mergedTitle: 'Shopify build',
      note: 'A faster store',
    },
  ],
  ctaLabel: 'Book a call',
}

export const SERVICES_SHOWCASE_DATA = {
  sectionLabel: 'Services',
  headingPrimary: 'What we',
  headingAccent: 'do.',
  intro:
    'We look at how people really use your store, then design, build and test the fixes on Shopify. One team, start to finish.',
  items: [
    {
      id: 'find',
      index: '01',
      badge: 'FIND',
      tabLabel: 'Find',
      mobileTitle: 'CRO audit',
      description: 'We find where shoppers drop off, and why.',
      image: serviceCroAudit,
      imageAlt: 'Microsoft Clarity user behaviour and funnel leak analysis dashboard',
      variantName: 'Service=Find / CRO audit',
    },
    {
      id: 'test',
      index: '02',
      badge: 'TEST',
      tabLabel: 'Test',
      mobileTitle: 'A/B testing and tracking',
      description: 'Try changes on real visitors before you commit.',
      image: serviceAbTesting,
      imageAlt: 'A/B split test comparing Add to Cart vs Buy Now conversion rates',
      variantName: 'Service=Test / A/B testing and tracking',
    },
    {
      id: 'build',
      index: '03',
      badge: 'BUILD',
      tabLabel: 'Build',
      mobileTitle: 'Shopify design and development',
      description: 'New stores, redesigns and moves to Shopify.',
      image: serviceUxDesign,
      imageAlt: 'Responsive Shopify ecommerce wireframes across desktop, mobile, and tablet',
      variantName: 'Service=Build / Shopify design and development',
    },
    {
      id: 'extend',
      index: '04',
      badge: 'EXTEND',
      tabLabel: 'Extend',
      mobileTitle: 'Custom apps and plugins',
      description: 'Bundles, offers and cart features your theme does not have.',
      image: serviceCustomApps,
      imageAlt: 'Custom Shopify bundle builder and Style With combo drawer on HOV product page',
      variantName: 'Service=Extend / Custom apps and plugins',
    },
    {
      id: 'get-found',
      index: '05',
      badge: 'GET FOUND',
      tabLabel: 'Get found',
      mobileTitle: 'SEO and AI search',
      description: 'Show up on Google and in AI answers.',
      image: serviceCroAnalytics,
      imageAlt: 'Store sales over time and average order value analytics dashboard',
      variantName: 'Service=Get found / SEO and AI search',
    },
    {
      id: 'look-after',
      index: '06',
      badge: 'LOOK AFTER',
      tabLabel: 'Look after',
      mobileTitle: 'Monthly support',
      description: 'We keep your store fast and working, month after month.',
      image: serviceThemeSupport,
      imageAlt: 'Shopify theme customisation and Core Web Vitals speed monitoring',
      variantName: 'Service=Look after / Monthly support',
    },
  ],
}

export const HOW_WE_THINK_DATA = {
  sectionLabel: 'How we think',
  headingPrimary: 'Fix the',
  headingAccent: 'store.',
  intro:
    'Most brands grow by spending more on ads. But if most visitors still leave without buying, more ads just means more people leaving.',
  reframe: {
    mythLabel: 'A common myth',
    mythStatement: 'CRO is changing button colours.',
    realityLabel: 'What it really is',
    realityPrimary: 'CRO is finding',
    realityAccent: 'what stops people from buying.',
    narrative:
      'A shopper liked your ad enough to click. Then something on the page made them leave: a slow load, an offer they never saw, no delivery date, a cart with one step too many. We find that thing, and fix it.',
    proofNote: 'Learned across pilots with 38 Shopify brands',
  },
  reasons: [
    {
      id: 'offers',
      category: 'Offers',
      titleLead: 'Show the deal',
      titleAccent: 'before they leave.',
      description:
        'Bundles, combos and an offers section right on the product page. Shoppers add more when the deal is in front of them.',
    },
    {
      id: 'speed',
      category: 'Speed',
      titleLead: 'A faster store',
      titleAccent: 'sells more.',
      description:
        'Every extra second on a product page is one more reason to leave. We cut the apps, images and scripts that slow you down.',
    },
    {
      id: 'trust',
      category: 'Trust',
      titleLead: 'Answer the doubt',
      titleAccent: 'at the cart.',
      description:
        'Delivery dates, trust badges, reviews and clear returns. The questions a shopper has before paying, answered on the page.',
    },
  ],
}

export const HOW_WE_WORK_DATA = {
  sectionLabel: 'How we work',
  headingPrimary: 'How a pilot',
  headingAccent: 'works.',
  intro: 'Most of our pilots run for 10 to 15 days, so you see results before you commit to more.',
  mobilePilotValue: '10–15',
  mobilePilotLabel: 'days pilot',
  steps: [
    {
      number: '01',
      shortNumber: '1',
      title: 'Look',
      description:
        'We watch real shopper behaviour with GA4, Microsoft Clarity heatmaps and session recordings.',
      isHighlighted: false,
    },
    {
      number: '02',
      shortNumber: '2',
      title: 'Plan',
      description:
        'We list every leak we find, and start with the ones that cost you the most.',
      isHighlighted: false,
    },
    {
      number: '03',
      shortNumber: '3',
      title: 'Fix',
      description:
        'We design and build the changes on your store, from bundles to a faster cart.',
      isHighlighted: false,
    },
    {
      number: '04',
      shortNumber: '4',
      title: 'Measure',
      description:
        'We compare before and after, and show you what changed in your sales.',
      isHighlighted: true,
    },
  ],
  toolsLabel: 'Tools we use',
}
