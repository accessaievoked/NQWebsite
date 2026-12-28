import clauraChallenge from '../assets/images/claura/claura-challenge.webp'
import clauraBanner from '../assets/images/claura/claura-banner.webp'
import clauraOpt1 from '../assets/images/claura/claura-opt-1.webp'
import clauraOpt2 from '../assets/images/claura/claura-opt-2.webp'
import clauraOpt3 from '../assets/images/claura/claura-opt-3.webp'
import clauraResults from '../assets/images/claura/claura-results.webp'
import clauraWireframes from '../assets/images/claura/claura-wireframes.webp'
import masculinoChallenge from '../assets/images/masculino/masculino-challenge.webp'
import masculinoHero from '../assets/images/masculino/masculino-hero.webp'
import masculinoOpt1 from '../assets/images/masculino/masculino-opt-1.webp'
import masculinoOpt2 from '../assets/images/masculino/masculino-opt-2.webp'
import masculinoOpt3 from '../assets/images/masculino/masculino-opt-3.webp'
import masculinoResults from '../assets/images/masculino/masculino-results.webp'
import masculinoWireframes from '../assets/images/masculino/masculino-wireframes.webp'
import miriyamChallenge from '../assets/images/miriyam/miriyam-challenge.webp'
import miriyamHero from '../assets/images/miriyam/miriyam-hero.webp'
import miriyamOpt1 from '../assets/images/miriyam/miriyam-opt-1.webp'
import miriyamOpt2 from '../assets/images/miriyam/miriyam-opt-2.webp'
import miriyamOpt3 from '../assets/images/miriyam/miriyam-opt-3.webp'
import miriyamResults from '../assets/images/miriyam/miriyam-results.webp'
import miriyamWireframes from '../assets/images/miriyam/miriyam-wireframes.webp'
import mrjaChallenge from '../assets/images/mrja/mrja-challenge.webp'
import mrjaHero from '../assets/images/mrja/mrja-hero.webp'
import mrjaOpt1 from '../assets/images/mrja/mrja-opt-1.webp'
import mrjaResults from '../assets/images/mrja/mrja-results.webp'
import mrjaWireframes from '../assets/images/mrja/mrja-wireframes.webp'
import storeClaura from '../assets/images/store-claura.webp'
import storeMasculinoLatino from '../assets/images/store-masculino-latino.webp'
import storeMiriyam from '../assets/images/store-miriyam.webp'
import storeMrja from '../assets/images/store-mrja.webp'

export const CASE_STUDIES = {
  claura: {
    slug: 'claura',
    brand: 'Claura',
    category: "Women's Fashion",
    pilotTag: '15-day CRO pilot',
    heroImage: storeClaura,
    heroCollageImage: clauraBanner,
    collageOverlayChips: [
      {
        id: 'cr',
        value: '21%',
        label: 'Conversion Rate',
        isHighlighted: false,
        className:
          'left-[8px] top-[8px] lg:-left-[120px] lg:top-[8%]',
      },
      {
        id: 'aov',
        value: '6%',
        label: 'Average Order Value',
        isHighlighted: true,
        className:
          'right-[8px] top-[58%] -translate-y-1/2 lg:-right-[100px] lg:top-[48%]',
      },
      {
        id: 'speed',
        value: '8%',
        label: 'Site Speed',
        isHighlighted: false,
        className:
          'left-[14%] bottom-[8px] lg:left-[80px] lg:bottom-[10px]',
      },
    ],
    aboutImage: clauraWireframes,
    challengeImage: clauraChallenge,
    challengeImageFramed: true,
    challengeMobileImage: clauraResults,
    resultsImage: clauraResults,
    resultsImageFramed: true,
    heroNode: '130:7500 / 130:7716',
    heroSubheading:
      'How a 15-day CRO pilot helped Claura increase conversions and average order value.',
    aboutText:
      "Claura is an Indian women’s fashion brand offering a wide range of ethnic and casual apparel, including co-ord sets, dresses, kaftans, beachwear, night suits, loungewear, and everyday essentials. With a strong focus on affordable fashion and frequent promotions, the brand serves a large audience of value-conscious shoppers looking for both comfort and style.",
    challengeText:
      'While Claura had healthy traffic, there was an opportunity to improve how customers progressed through the buying journey. To address these gaps, we conducted a 15-day CRO pilot from April 20th to May 5th, implementing a set of targeted UI and conversion-focused improvements.',
    illustrativeNote:
      'If Claura generated 10 lakh in monthly sales, a 21% increase in Conversion Rate and a 6% increase in AOV could increase sales to approximately 12.8 lakh, assuming the same traffic.',
    optimizationIntro:
      'By analyzing customer behavior across the shopping journey, we identified key opportunities to reduce friction and increase purchase intent.',
    challengePoints: [
      'Lack of visual motivation around ongoing offers.',
      'Missed opportunities to increase basket size.',
      'Limited product discovery within the cart experience.',
      'No clear indication of how close customers were to unlocking promotional benefits.',
    ],
    stats: [
      {
        id: 'cr',
        value: '21%',
        label: 'Conversion Rate',
        note: 'Despite significantly lower traffic, Claura achieved a stronger conversion rate, indicating that more visitors were successfully turning into customers after the CRO improvements went live.',
      },
      {
        id: 'aov',
        value: '6%',
        label: 'Average Order Value',
        note: 'The introduction of offer-based progress bars and cart recommendations encouraged customers to add more items before checkout, resulting in higher basket values.',
      },
      {
        id: 'speed',
        value: '8%',
        label: 'Site Speed',
        note: 'Over the last 30 days, site speed improved to 1,740 ms, contributing to a smoother shopping experience and reducing potential friction during the buying journey.',
      },
    ],
    optimizations: [
      {
        number: '01',
        title: 'PDP Progress Bar',
        image: clauraOpt1,
        hasEmbeddedBadge: true,
        opportunity:
          'Customers lacked visibility of promotional incentives on the product page.',
        solution:
          'Added a visual reward tracker on the PDP to encourage higher purchase quantities.',
        impactChips: ['Average Basket Size', 'Offer Redemption', 'Purchase Intent'],
      },
      {
        number: '02',
        title: 'Cart Progress Bar',
        image: clauraOpt2,
        hasEmbeddedBadge: true,
        opportunity:
          'Customers lacked visibility of promotional incentives after entering the cart.',
        solution:
          'Added a visual reward tracker in the cart to encourage shoppers to add more before checkout.',
        impactChips: ['Basket Size', 'Offer Redemption'],
      },
      {
        number: '03',
        title: 'Cart Cross-Sell',
        image: clauraOpt3,
        hasEmbeddedBadge: true,
        opportunity:
          'Customers had limited product discovery opportunities within the cart.',
        solution:
          'Added a cart cross-sell section with relevant product recommendations.',
        impactChips: ['Average Order Value (AOV)', 'Cross-Sell Conversion'],
      },
    ],
  },
  masculino: {
    slug: 'masculino',
    brand: 'Masculino Latino',
    category: 'Menswear',
    pilotTag: '15-day CRO pilot',
    heroImage: storeMasculinoLatino,
    heroCollageImage: masculinoHero,
    collageOverlayChips: [
      {
        id: 'speed',
        value: '19%',
        label: 'Site Speed',
        isHighlighted: true,
        className:
          'right-[8px] top-[52%] -translate-y-1/2 lg:-right-[28px] lg:top-[52%]',
      },
    ],
    aboutImage: masculinoWireframes,
    challengeImage: masculinoChallenge,
    challengeImageFramed: false,
    challengeMobileImage: masculinoChallenge,
    resultsImage: masculinoResults,
    resultsImageFramed: false,
    heroNode: '130:7870 / 130:8086',
    heroSubheading:
      'How a 15-day CRO pilot with Masculino Latino helped increase average order value along with site speed.',
    aboutText:
      "Masculino Latino is India's first Italian-designed men's innerwear brand crafting briefs, cotton stretch trunks, side-cut styles, and value combos engineered for everyday comfort, performance, and breathability.",
    challengeText:
      'Shoppers visiting collection and product pages were mostly buying single units instead of unlocking tiered combo savings (10% OFF on ₹999, 15% OFF on ₹1499), leaving bundle AOV and storefront speed on the table.',
    illustrativeNote:
      'Measured across Masculino Latino’s Shopify storefront in the 30 days following the 15-day CRO pilot (19% Site Speed improvement and 12% Average Order Value lift).',
    optimizationIntro:
      'By surfacing tiered offers, interactive PDP combo builders, and Intertek certification trust cues, shoppers built higher-value baskets faster.',
    heroChips: [
      { id: 'aov', value: '12%', label: 'Average Order Value' },
      { id: 'speed', value: '19%', label: 'Site Speed' },
    ],
    challengePoints: [
      'Lack of visual motivation to pick multi-pack combos on product pages.',
      'Missed opportunities to highlight active bundle discounts across PDPs.',
      'Limited product discovery and trust cues around certified fabric quality.',
    ],
    stats: [
      {
        id: 'speed',
        value: '19%',
        label: 'Site Speed',
        note: 'Storefront performance optimizations cut heavy asset load times across mobile collection and trunk product pages.',
      },
      {
        id: 'aov',
        value: '12%',
        label: 'Average Order Value',
        note: 'Interactive Best Value Combo builders and visible 30% bundle offers encouraged shoppers to add multiple innerwear pieces per order.',
      },
    ],
    optimizations: [
      {
        number: '01',
        title: 'PDP Value Bundles',
        image: masculinoOpt1,
        hasEmbeddedBadge: true,
        opportunity:
          'Single-piece shoppers on trunk and brief PDPs needed an effortless way to mix sizes and build 3-pack combos without leaving the page.',
        solution:
          'Added a "Best Value Combo. Limited Time" interactive builder with size pills (S–XXL) and visual + slots right on the product page.',
        impactChips: ['Average Basket Size', 'Offer Redemption'],
      },
      {
        number: '02',
        title: 'Offers & Discounts',
        image: masculinoOpt2,
        hasEmbeddedBadge: true,
        opportunity:
          'Promotional codes like Flat 30% OFF on 3+ items were easy to overlook before shoppers reached the cart.',
        solution:
          'Featured an "Offers for you" coupon drawer module with one-click Apply paired with 100% Secure Payment Guarantee badges.',
        impactChips: ['Basket Size', 'Offer Redemption'],
      },
      {
        number: '03',
        title: 'PDP Trust Badges',
        image: masculinoOpt3,
        hasEmbeddedBadge: true,
        opportunity:
          'First-time buyers comparing premium innerwear needed clear proof of fabric comfort, hygiene, and breathability.',
        solution:
          'Added 6 visual feature icons (All-Day Comfort, No Mark Waistband, Anti-Odour, Moisture Wicking) plus International Intertek Verification.',
        impactChips: ['Average Order Value (AOV)', 'Cross-Sell Conversion'],
      },
    ],
  },
  miriyam: {
    slug: 'miriyam',
    brand: 'Miriyam',
    category: 'Kerala Sarees',
    pilotTag: '15-day CRO pilot',
    heroImage: storeMiriyam,
    heroCollageImage: miriyamHero,
    collageOverlayChips: [
      {
        id: 'cr',
        value: '30%',
        label: 'Conversion Rate',
        isHighlighted: false,
        className: 'left-[8px] top-[8px] lg:-left-[30px] lg:top-[22px]',
      },
      {
        id: 'orders',
        value: '69%',
        label: 'More orders',
        isHighlighted: true,
        className:
          'right-[8px] top-[58%] -translate-y-1/2 lg:-right-[32px] lg:top-[58%]',
      },
      {
        id: 'speed',
        value: '8%',
        label: 'Site Speed',
        isHighlighted: false,
        className: 'left-[8px] -bottom-[10px] lg:left-[88px] lg:-bottom-[14px]',
      },
    ],
    aboutImage: miriyamWireframes,
    challengeImage: miriyamChallenge,
    challengeImageFramed: false,
    challengeMobileImage: miriyamChallenge,
    resultsImage: miriyamResults,
    resultsImageFramed: false,
    heroNode: '130:8240 / 130:8456',
    heroSubheading:
      'How a 15-day CRO pilot helped Miriyam increase conversions and average order value.',
    aboutText:
      "Miriyam Store is a destination for beautifully crafted sarees designed for Kerala's church-going women. With an emphasis on quality, modest elegance, and enduring style, the brand offers pieces that are perfect for Sunday services, festive gatherings, and special occasions.",
    challengeText:
      'While Miriyam Store offered a curated collection of premium sarees, there were opportunities to strengthen the product experience and build greater customer confidence. To address these gaps, we conducted a 10-day CRO pilot from 30th June to 10th July, 2026, implementing targeted UX and conversion-focused improvements to create a more engaging and trustworthy shopping journey.',
    illustrativeTitle: 'Illustrative Example (Not Actual Client Data)',
    illustrativeNote:
      'If Miriyam.Store generated ₹10 lakh in monthly sales, a 30% increase in Conversion Rate and a 69% increase in orders could increase monthly sales to approximately ₹12.8 lakh, assuming the same traffic and customer acquisition levels.',
    optimizationIntro:
      'By analyzing customer behavior across the shopping journey, we identified key opportunities to reduce friction and increase purchase intent.',
    heroChips: [
      { id: 'cr', value: '30%', label: 'Conversion Rate' },
      { id: 'orders', value: '69%', label: 'More orders' },
      { id: 'speed', value: '8%', label: 'Site Speed' },
    ],
    challengePoints: [
      { lead: 'Lacked Structure', text: 'Product Information' },
      { lead: 'Low to No', text: 'Visibility of Offers' },
      { lead: 'Limited Trust', text: '& Purchase Assurance' },
      { lead: 'Minimal Urgency', text: '& Social Proof' },
    ],
    stats: [
      {
        id: 'cr',
        value: '30%',
        label: 'Conversion Rate',
        note: 'Made offers visible throughout the buying journey. Added trust, urgency, and delivery assurance. Reduced friction without redesigning the interface',
      },
      {
        id: 'orders',
        value: '69%',
        label: 'More Orders',
        note: 'Automatic discounts replaced coupon-based offers. Product bundles encouraged larger purchases. Improved product information hierarchy increased completed checkouts.',
      },
    ],
    optimizations: [
      {
        number: '01',
        title: 'Product Bundle',
        image: miriyamOpt1,
        hasEmbeddedBadge: true,
        opportunity:
          'Customers had no incentive to purchase complementary products.',
        solution:
          'Introduced product bundles to encourage multi-item purchases.',
        impactChips: ['Basket Size', 'Average Units per Order'],
      },
      {
        number: '02',
        title: 'Estimate Delivery',
        image: miriyamOpt2,
        hasEmbeddedBadge: true,
        opportunity: 'Customers lacked clarity on when their order would arrive.',
        solution:
          'Displayed estimated delivery dates for Kerala and other states.',
        impactChips: ['Purchase Confidence', 'Checkout Completion'],
      },
      {
        number: '03',
        title: 'Product Offers',
        image: miriyamOpt3,
        hasEmbeddedBadge: true,
        opportunity:
          'Promotional offers were difficult to discover during the buying journey.',
        solution: 'Highlighted offers across the PDP and Buy Now CTA.',
        impactChips: ['Offer Redemption', 'Conversion Rate'],
      },
    ],
  },
  mrja: {
    slug: 'mrja',
    brand: 'Mrja',
    category: 'Shopify Store',
    pilotTag: '15-day CRO pilot',
    heroImage: storeMrja,
    heroCollageImage: mrjaHero,
    collageOverlayChips: [
      {
        id: 'currency',
        value: '',
        label: 'Custom Currency Converter',
        isHighlighted: false,
        className: 'left-[8px] top-[8px] lg:-left-[30px] lg:top-[22px]',
      },
      {
        id: 'email',
        value: '',
        label: 'Automated Customer Email',
        isHighlighted: true,
        className:
          'right-[8px] top-[52%] -translate-y-1/2 lg:-right-[32px] lg:top-[52%]',
      },
      {
        id: 'intl',
        value: '',
        label: 'international customers',
        isHighlighted: false,
        className: 'left-[8px] -bottom-[10px] lg:left-[88px] lg:-bottom-[14px]',
      },
    ],
    aboutImage: mrjaWireframes,
    challengeImage: mrjaChallenge,
    challengeImageFramed: false,
    challengeMobileImage: mrjaChallenge,
    resultsImage: mrjaResults,
    resultsImageFramed: false,
    heroNode: '130:8610 / 130:8826',
    heroSubheading:
      'How a 15-day CRO pilot helped Mrja Collective expand its brand globally by making it accessible for the international audience.',
    aboutText:
      "Mrjā Collective is a curated destination for premium slow fashion, showcasing timeless prêt wear from independent Indian brands. By partnering with labels that prioritize quality craftsmanship, responsible production, and transparent sourcing, Mrjā celebrates India's rich design heritage while promoting a more thoughtful way of dressing.",
    challengeText:
      'While Mrjā Collective reflected its premium brand identity, opportunities existed to streamline the customer journey and enhance the overall shopping experience. To address these areas, we conducted a 10-day CRO pilot from April 6th to April 15th, 2026, introducing a series of strategic UX and CRO enhancements.',
    illustrativeTitle: 'Illustrative Example (Not Actual Client Data)',
    illustrativeNote:
      'If Claura generated ₹10 lakh in monthly sales, a 21% increase in Conversion Rate and a 6% increase in AOV could increase sales to approximately ₹12.8 lakh, assuming the same traffic.',
    optimizationIntro:
      'By analyzing customer behavior across the shopping journey, we identified key opportunities to reduce friction and increase purchase intent.',
    heroChips: [
      { id: 'currency', value: '', label: 'Custom Currency Converter' },
      { id: 'email', value: '', label: 'Automated Customer Email' },
      { id: 'intl', value: '', label: 'international customers' },
    ],
    challengePoints: [
      {
        lead: 'accessible and user-friendly for international customers.',
        text: 'As part of its global expansion strategy, MRJA sought to make its website more',
      },
      {
        lead: 'The website lacked automated customer communication workflows,',
        text: 'requiring manual intervention for customer follow-ups and engagement.',
      },
    ],
    stats: [
      {
        id: 'deliverables',
        value: '',
        label: 'Deliverables',
        note: 'Custom Currency Converter with Automatic Location-Based Detection n Automated Customer Email Workflows using Tags & Trigger-Based Automation',
      },
      {
        id: 'results',
        value: '',
        label: 'Results',
        note: 'A more localized shopping experience for international customers and a scalable customer communication system ready for future marketing campaigns.',
      },
    ],
    optimizations: [
      {
        number: '01',
        title: 'Footer Currency Converter',
        image: mrjaOpt1,
        hasEmbeddedBadge: true,
        opportunity: "Expand MRJA's reach in international markets.",
        solution:
          'Implemented automatic location-based currency conversion.',
        impactChips: ['Seamless shopping experience for global customers.'],
      },
    ],
  },
}

export const CASE_STUDY_SLUGS = ['claura', 'masculino', 'miriyam', 'mrja']
