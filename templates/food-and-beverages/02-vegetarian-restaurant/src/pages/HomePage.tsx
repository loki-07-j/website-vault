import SEO from '@/components/common/SEO'
import HeroSection from '@/components/home/HeroSection'
import AboutPreview from '@/components/home/AboutPreview'
import FeaturedMenu from '@/components/home/FeaturedMenu'
import QualitySection from '@/components/home/QualitySection'
import TestimonialsSection from '@/components/home/TestimonialsSection'
import EventsCTA from '@/components/home/EventsCTA'
import BlogPreview from '@/components/home/BlogPreview'

export default function HomePage() {
  return (
    <>
      <SEO description="Verdant — a plant-forward, farm-to-table vegetarian kitchen in Bengaluru. Seasonal menus, private events and pure-vegetarian fine dining." />
      <HeroSection />
      <AboutPreview />
      <FeaturedMenu />
      <QualitySection />
      <TestimonialsSection />
      <EventsCTA />
      <BlogPreview />
    </>
  )
}
