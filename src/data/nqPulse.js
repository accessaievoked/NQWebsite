export const NQ_PULSE_HERO = {
  eyebrow: 'NQ Pulse',
  headingPrimary: 'Know what your store is doing,',
  headingAccent: 'every day.',
  subheading:
    'NQ Pulse tracks your funnel, speed and tests in one place, and keeps a record of every change we make. No guessing, no surprises.',
  primaryCta: 'Book a call',
  secondaryCta: 'See what Pulse tracks',
  toast: {
    id: 'leak-found',
    label: 'Leak found on the cart page',
    node: '206:11167',
  },
}

export const PULSE_DASHBOARD_META = {
  name: 'NQ Pulse',
  dateRange: 'Last 7 days',
}

export const PULSE_KPI_CARDS = [
  {
    id: 'conversion-rate',
    label: 'Conversion rate',
    value: '2.4%',
    delta: '+0.3',
    deltaTone: 'positive',
    node: '206:11109',
  },
  {
    id: 'order-value',
    label: 'Order value',
    value: 'Rs 1,640',
    delta: '+6%',
    deltaTone: 'positive',
    node: '206:11114',
  },
  {
    id: 'page-speed',
    label: 'Page speed',
    value: '2.1s',
    delta: '-8%',
    deltaTone: 'neutral',
    node: '206:11119',
  },
]

export const PULSE_INSIGHTS_ROWS = [
  {
    id: 'collection-page',
    pageName: 'Collection page',
    visitors: '4,470',
    conversionRate: '2.8%',
    status: 'Leak',
    statusTone: 'leak',
    node: '206:11129',
  },
  {
    id: 'product-page',
    pageName: 'Product page',
    visitors: '3,844',
    conversionRate: '8.9%',
    status: 'Healthy',
    statusTone: 'healthy',
    node: '206:11136',
  },
  {
    id: 'cart-page',
    pageName: 'Cart page',
    visitors: '1,750',
    conversionRate: '1.8%',
    status: 'Leak',
    statusTone: 'leak',
    node: '206:11143',
  },
]

export const PULSE_RECENT_CHANGES = [
  {
    id: 'offer-bar',
    change: 'Offer bar went live',
    when: 'Today',
    node: '206:11152',
  },
  {
    id: 'cart-test',
    change: 'Cart test started',
    when: 'Yesterday',
    node: '206:11157',
  },
  {
    id: 'speed-check',
    change: 'Speed check passed',
    when: '3 days ago',
    node: '206:11162',
  },
]

export const PULSE_TRACKS_SECTION = {
  headingPrimary: 'One place for',
  headingAccent: 'everything.',
  intro: 'Pulse watches four things all the time, so we fix what matters first.',
  funnelLeaks: {
    title: 'Funnel leaks',
    subtitle: 'See where shoppers drop off, page by page.',
  },
  pageSpeed: {
    title: 'Page speed',
    subtitle: 'Catch slow pages before they cost you sales.',
    cardLabel: 'Product page speed',
    value: '2.1s',
    change: '0.4s faster than last week',
    bars: [
      { id: 'images', label: 'Images', widthPercent: 49, node: '206:11216' },
      { id: 'scripts', label: 'Scripts', widthPercent: 33, node: '206:11220' },
      { id: 'fonts', label: 'Fonts', widthPercent: 18, node: '206:11224' },
    ],
  },
  testsRunning: {
    title: 'Tests running',
    subtitle: 'Every A/B test, its status and who is winning',
    cardTitle: 'A/B tests',
  },
}
