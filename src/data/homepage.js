import storeClaura from '../assets/images/store-claura.webp'
import storeFunkForHire from '../assets/images/store-funk-for-hire.webp'
import storeHov from '../assets/images/store-hov.webp'
import storeMasculinoLatino from '../assets/images/store-masculino-latino.webp'
import storeMiriyam from '../assets/images/store-miriyam.webp'
import storeMrja from '../assets/images/store-mrja.webp'
import storeQueUniverse from '../assets/images/store-que-universe.webp'
import storeThreeSixty from '../assets/images/store-three-sixty.webp'

export const HERO_DATA = {
  badge: 'Shopify CRO agency for D2C brands',
  headingPrimary: 'More sales.',
  headingAccent: 'Same traffic.',
  subheading:
    'We find where shoppers drop off between your product page and checkout. Then we fix it, and show you the numbers.',
  primaryCta: 'Book a call',
  secondaryCta: 'See our work',
  proofLine: 'Brand that chose us',
  arcCards: [
    {
      id: 'que-universe',
      name: 'Que Universe',
      image: storeQueUniverse,
      desktopLeft: '-322.98px',
      desktopTop: '477.02px',
      desktopBoxSize: 'size-[417.193px]',
      rotation: '-rotate-45',
      imgClass: 'object-cover',
    },
    {
      id: 'claura',
      name: 'Claura',
      image: storeClaura,
      desktopLeft: '-65.08px',
      desktopTop: '290.2px',
      desktopBoxSize: 'w-[390.167px] h-[415.788px]',
      rotation: '-rotate-30',
      imgClass: 'object-cover',
    },
    {
      id: 'hov',
      name: 'HOV',
      image: storeHov,
      desktopLeft: '246.32px',
      desktopTop: '187.18px',
      desktopBoxSize: 'w-[336.551px] h-[386.048px]',
      rotation: '-rotate-15',
      imgClass: 'object-cover object-left',
    },
    {
      id: 'miriyam',
      name: 'Miriyam',
      image: storeMiriyam,
      desktopLeft: '590px',
      desktopTop: '175px',
      desktopBoxSize: 'w-[260px] h-[330px]',
      rotation: 'rotate-0',
      imgClass: 'object-cover',
    },
    {
      id: 'three-sixty',
      name: 'Three Sixty',
      image: storeThreeSixty,
      desktopLeft: '857.13px',
      desktopTop: '187.18px',
      desktopBoxSize: 'w-[336.551px] h-[386.048px]',
      rotation: 'rotate-15',
      imgClass: 'object-cover object-left',
    },
    {
      id: 'masculino-latino',
      name: 'Masculino Latino',
      image: storeMasculinoLatino,
      desktopLeft: '1114.92px',
      desktopTop: '290.2px',
      desktopBoxSize: 'w-[390.167px] h-[415.788px]',
      rotation: 'rotate-30',
      imgClass: 'object-cover',
    },
    {
      id: 'mrja',
      name: 'Mrja',
      image: storeMrja,
      desktopLeft: '1345.79px',
      desktopTop: '477.02px',
      desktopBoxSize: 'size-[417.193px]',
      rotation: 'rotate-45',
      imgClass: 'object-cover',
    },
    {
      id: 'funk-for-hire',
      name: 'Funk for Hire',
      image: storeFunkForHire,
      desktopLeft: '1534.02px',
      desktopTop: '734.92px',
      desktopBoxSize: 'w-[415.788px] h-[390.167px]',
      rotation: 'rotate-60',
      imgClass: 'object-cover',
    },
  ],
}

export const OUR_WORK_DATA = {
  headingPrimary: 'Built to',
  headingAccent: 'Convert.',
  subheading:
    'Real Shopify stores and real results from our client pilots. Here is what we changed, and what happened next.',
  metrics: [
    {
      id: 'miriyam',
      value: '+69%',
      label: 'more orders',
      brand: 'Miriyam',
    },
    {
      id: 'claura',
      value: '+21%',
      label: 'conversion rate',
      brand: 'Claura',
    },
    {
      id: 'funk-for-hire',
      value: '+40%',
      label: 'sales',
      brand: 'Funk for Hire',
    },
    {
      id: 'masculino-latino',
      value: '+12%',
      label: 'average order value',
      brand: 'Masculino Latino',
    },
  ],
  cases: [
    {
      id: 'miriyam',
      slug: 'miriyam',
      index: '01',
      category: 'KERALA SAREES',
      pilotTag: '30 DAY PILOT',
      brand: 'Miriyam',
      summary: 'Also +6% average order value, and the site got 8% faster.',
      image: storeMiriyam,
      imageRadius: 'rounded-[28px]',
      imageWrapClass: 'h-[138.55%] left-[-15.04%] top-[-26.88%] w-[130.79%]',
      results: [
        { label: '+69% more orders', variant: 'primary' },
        { label: '+30% conversion rate', variant: 'soft' },
      ],
    },
    {
      id: 'claura',
      slug: 'claura',
      index: '02',
      category: "WOMEN'S FASHION",
      pilotTag: '30 DAY PILOT',
      brand: 'Claura',
      summary: 'Also +6% average order value, and the site got 8% faster.',
      image: storeClaura,
      imageRadius: 'rounded-[12.46px]',
      imageWrapClass: 'inset-0 size-full object-cover object-[50%_58%]',
      results: [{ label: '+21% conversion rate', variant: 'primary' }],
    },
    {
      id: 'funk-for-hire',
      index: '03',
      category: 'VEGAN BAGS AND WALLETS',
      pilotTag: null,
      brand: 'Funk for Hire',
      summary:
        'An offers section, print picker, cross-sell and create your own combo offer. +22% average order value.',
      image: storeFunkForHire,
      imageRadius: 'rounded-[16.02px]',
      imageWrapClass: 'h-[200.11%] left-0 top-[-50.06%] w-full',
      results: [{ label: '+40% sales', variant: 'primary' }],
    },
  ],
}

export const FINAL_CALL_DATA = {
  headingPrefix: 'Is your store leaving money on the',
  headingAccent: 'table?',
  subheading:
    'Tell us about your store. We will show you where we think it is losing sales.',
  replyNote: 'We reply within one business day.',
  ctaLabel: 'Book a call',
}
