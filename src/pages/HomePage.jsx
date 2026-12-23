import { SiteLayout } from '../components/layout/SiteLayout'
import { BrandWallSection } from '../components/sections/BrandWallSection'
import { HeroSection } from '../components/sections/HeroSection'
import { HowWeThinkSection } from '../components/sections/HowWeThinkSection'
import { HowWeWorkSection } from '../components/sections/HowWeWorkSection'
import { OurWorkSection } from '../components/sections/OurWorkSection'
import { ServicesSection } from '../components/sections/ServicesSection'
import { TheProblemSection } from '../components/sections/TheProblemSection'
import { WhyUsSection } from '../components/sections/WhyUsSection'

export function HomePage() {
  return (
    <SiteLayout>
      <HeroSection />
      <BrandWallSection />
      <OurWorkSection />
      <TheProblemSection />
      <WhyUsSection />
      <ServicesSection />
      <HowWeThinkSection />
      <HowWeWorkSection />
    </SiteLayout>
  )
}
