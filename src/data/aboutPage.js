import aboutStore1 from '../assets/images/about/about-store-1.webp'
import aboutStore2 from '../assets/images/about/about-store-2.webp'
import aboutStore3 from '../assets/images/about/about-store-3.webp'
import aboutStore3Purse from '../assets/images/about/about-store-3-purse.webp'
import aboutStoryAnalytics from '../assets/images/about/about-story-analytics.webp'
import aboutStoryStore from '../assets/images/about/about-story-store.webp'

export const ABOUT_HERO_DATA = {
  headingLine1: 'We Believe Great',
  headingLine2: 'Ecommerce Starts',
  headingHighlight: 'With Understanding People',
  subheading:
    "We're a team of strategists, designers, developers, analysts, and growth specialists united by one goal: helping brands grow through better ecommerce experiences.",
  ctaLabel: 'Get In Touch',
  captionText: 'Shopify CRO Agency',
  collagePhotos: [
    {
      id: 'store-1',
      name: 'QUE Sports storefront preview',
      image: aboutStore1,
      desktopPos: 'left-0 top-[156px] h-[364px] w-[240px] rounded-[20px]',
      mobilePos: 'left-0 top-[50px] h-[230px] w-[150px] rounded-[16px]',
    },
    {
      id: 'store-2',
      name: 'Claura storefront preview',
      image: aboutStore2,
      desktopPos: 'right-0 top-[16px] h-[370px] w-[248px] rounded-[20px]',
      mobilePos: 'right-0 top-0 h-[140px] w-[190px] rounded-[16px]',
    },
    {
      id: 'store-3',
      name: 'Handbag storefront preview',
      image: aboutStore3,
      mobileImage: aboutStore3Purse,
      desktopPos: 'right-0 top-[402px] h-[278px] w-[248px] rounded-[20px]',
      mobilePos: 'right-[-20px] top-[142px] h-[188px] w-[234px] rounded-[16px]',
    },
  ],
}

export const ABOUT_ROLES = [
  'Strategists',
  'Designers',
  'Developers',
  'Analysts',
  'Growth specialists',
]

export const ABOUT_STORY_DATA = {
  headingPrimary: 'Our Story Began',
  headingAccent: 'With A Realization',
  storyImage: aboutStoryStore,
  analyticsImage: aboutStoryAnalytics,
  lines: [
    {
      id: 'noticed',
      label: 'What we noticed',
      text: 'Very few agencies in India were approaching projects through the lens of conversion optimization.',
      figmaNode: '12:2385 / 26:3664',
    },
    {
      id: 'believed',
      label: 'What we believed',
      text: 'Design decisions backed by data, and success measured by how a store performs.',
      figmaNode: '12:2388 / 26:3667',
    },
    {
      id: 'built',
      label: 'What we built',
      text: 'A team that combines strategy, analytics, CRO, design, and development.',
      figmaNode: '12:2391 / 26:3670',
    },
  ],
}
