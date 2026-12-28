import cottonOvershirtModel from '../assets/images/plugins/cotton-overshirt-model.webp'
import everydayLinenShirt from '../assets/images/plugins/everyday-linen-shirt.webp'
import reel1 from '../assets/images/plugins/reel-1.webp'
import reel2 from '../assets/images/plugins/reel-2.webp'
import reel3 from '../assets/images/plugins/reel-3.webp'
import reel4 from '../assets/images/plugins/reel-4.webp'
import shoppable1Shirt from '../assets/images/plugins/shoppable-1-shirt.webp'
import shoppable2Chino from '../assets/images/plugins/shoppable-2-chino.webp'
import shoppable3Overshirt from '../assets/images/plugins/shoppable-3-overshirt.webp'
import shoppable4Kurta from '../assets/images/plugins/shoppable-4-kurta.webp'
import wishlistThumb2 from '../assets/images/plugins/wishlist-thumb-2.webp'
import wishlistThumb3 from '../assets/images/plugins/wishlist-thumb-3.webp'

export const PLUGINS_HERO_DATA = {
  eyebrow: 'Plugins',
  subheading:
    'Six Shopify plugins built by the Next Quarter team. Each one fixes a gap we kept finding while improving stores.',
  primaryCta: 'Book a call',
  secondaryLink: 'See all six plugins',
  productMock: {
    addressText: 'yourstore.com/products/everyday-linen-shirt',
    category: "Men's shirts",
    productName: 'Everyday linen shirt',
    ratingText: '4.8 (312 reviews)',
    mobileRatingText: '4.8 (312)',
    price: '₹1,499',
    heroImage: everydayLinenShirt,
    reviewQuote: '"Soft fabric and it fits true to size."',
    reviewAuthor: 'Verified buyer',
    pointsText: 'Earn 150 points on this order',
    sizes: [
      { label: 'S', soldOut: false },
      { label: 'M', soldOut: false },
      { label: 'L', soldOut: false },
      { label: 'XL', soldOut: true },
    ],
    looks: [
      { id: 'look-1', image: reel1, alt: 'Shop the look outfit 1' },
      { id: 'look-2', image: reel2, alt: 'Shop the look outfit 2' },
      { id: 'look-3', image: reel3, alt: 'Shop the look outfit 3' },
      { id: 'look-4', image: reel4, alt: 'Shop the look outfit 4' },
    ],
  },
}

export const PLUGINS_COLLECTION = {
  headingPrefix: 'Six plugins, one goal:',
  headingAccent: 'more orders.',
  subheadingLine1: 'They work on any Shopify theme, and we match',
  subheadingLine2: "each one to your store's look.",
  wishlist: {
    name: 'NQ Wishlist',
    description: 'Shoppers save what they love and come back to buy it.',
    featuredImage: cottonOvershirtModel,
    featuredTitle: 'Everyday linen shirt',
    featuredPrice: '₹1,499',
    items: [
      {
        id: 'linen-shirt',
        name: 'Everyday linen shirt',
        price: '₹1,499',
        image: cottonOvershirtModel,
      },
      {
        id: 'relaxed-chino',
        name: 'Relaxed chino',
        price: '₹1,899',
        image: wishlistThumb2,
      },
      {
        id: 'cotton-overshirt',
        name: 'Cotton overshirt',
        price: '₹2,199',
        image: wishlistThumb3,
      },
    ],
    toastText: 'Price dropped on a saved item',
  },
  review: {
    name: 'NQ Review',
    description: 'Star ratings and photo reviews right on the product page.',
    ratingValue: '4.8',
    reviewCount: '312 reviews',
    bars: [
      { stars: '5', pct: '82%', widthClass: 'w-[82%]' },
      { stars: '4', pct: '12%', widthClass: 'w-[12%]' },
      { stars: '3', pct: '4%', widthClass: 'w-[4%]' },
      { stars: '2', pct: '1%', widthClass: 'w-[2%]' },
      { stars: '1', pct: '1%', widthClass: 'w-[2%]' },
    ],
    quote: 'Great fit, and the colour is just like the photos.',
    photos: [
      { id: 'rev-1', image: wishlistThumb3, alt: 'Customer review photo 1' },
      { id: 'rev-2', image: shoppable3Overshirt, alt: 'Customer review photo 2' },
    ],
  },
  shoppable: {
    name: 'NQ Shoppable',
    description:
      'Turn your videos and photos into a store people can buy from.',
    reels: [
      {
        id: 'reel-1',
        image: shoppable1Shirt,
        alt: 'Everyday linen shirt shoppable reel',
        narrow: false,
      },
      {
        id: 'reel-2',
        image: shoppable2Chino,
        alt: 'Relaxed chino shoppable reel',
        narrow: false,
      },
      {
        id: 'reel-3',
        image: shoppable3Overshirt,
        alt: 'Cotton overshirt shoppable reel',
        narrow: false,
      },
      {
        id: 'reel-4',
        image: shoppable4Kurta,
        alt: 'Linen kurta shoppable reel',
        narrow: true,
      },
    ],
  },
  notifyMe: {
    name: 'NQ Notify Me',
    description: 'Tell shoppers the moment a sold out size is back.',
    alertTitle: 'Back in stock',
    alertBody: 'Everyday linen shirt in XL is here again.',
  },
  judgeme: {
    name: 'NQ Judgeme',
    description: "Your Judge.me reviews, shown in your store's own style.",
    cards: [
      {
        id: 'jm-1',
        quote: '"Fabric feels premium and it washed well."',
        reviewer: 'Verified buyer',
        source: 'via Judge.me',
        photos: [everydayLinenShirt, wishlistThumb3],
      },
      {
        id: 'jm-2',
        quote: '"Delivery was quick and the size was spot on."',
        reviewer: 'Verified buyer',
        source: 'via Judge.me',
        photos: [],
      },
      {
        id: 'jm-3',
        quote: '"Third order from this store. Still happy."',
        reviewer: 'Verified buyer',
        source: 'via Judge.me',
        photos: [],
      },
    ],
    syncNote: 'Synced from Judge.me, styled like your store',
  },
  loyalty: {
    name: 'NQ Loyalty',
    description: 'Points and rewards that bring shoppers back again.',
    pointsLabel: 'Your points',
    pointsValue: '1,250',
    tierNote: '750 more points to reach Gold',
    toastText: 'You earned 150 points',
    rewards: [
      {
        id: 'r100',
        title: '₹100 off your next order',
        cost: '500 points',
      },
      {
        id: 'free-ship',
        title: 'Free shipping',
        cost: '300 points',
      },
      {
        id: 'early-access',
        title: 'Early access to the sale',
        cost: '1,000 points',
      },
    ],
  },
}

export const GET_PLUGINS_CTA = {
  body: 'We set them up, match them to your theme and track what they add to your sales.',
  ctaLabel: 'Book a call',
}
