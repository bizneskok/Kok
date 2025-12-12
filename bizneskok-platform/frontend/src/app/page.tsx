import { HeroSection } from '@/components/HeroSection'
import { FeaturedProjects } from '@/components/FeaturedProjects'
import { CategoriesSection } from '@/components/CategoriesSection'
import { StatisticsSection } from '@/components/StatisticsSection'
import { HowItWorks } from '@/components/HowItWorks'
import { CallToAction } from '@/components/CallToAction'

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <FeaturedProjects />
      <CategoriesSection />
      <StatisticsSection />
      <HowItWorks />
      <CallToAction />
    </div>
  )
}