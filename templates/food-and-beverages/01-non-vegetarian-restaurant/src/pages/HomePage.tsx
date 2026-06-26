import SEO               from '@/components/common/SEO'
import HeroSection        from '@/components/home/HeroSection'
import StatsSection       from '@/components/home/StatsSection'
import AboutPreview       from '@/components/home/AboutPreview'
import FeaturedMenu       from '@/components/home/FeaturedMenu'
import QualitySection     from '@/components/home/QualitySection'
import TestimonialsSection from '@/components/home/TestimonialsSection'
import EventsCTA          from '@/components/home/EventsCTA'
import BlogPreview        from '@/components/home/BlogPreview'

export default function HomePage() {
  return (
    <>
      <SEO
        title="AURUM GRILL — Premium Non-Vegetarian Fine Dining"
        description="Experience Aurum Grill — Chennai's premier non-vegetarian fine dining destination. Signature grills, heritage Chettinad curries, royal biryanis and artisan kebabs by Michelin-trained chefs. Reserve your table today."
        url="https://www.aurumgrill.com"
      />
      <HeroSection />
      <StatsSection />
      <AboutPreview />
      <FeaturedMenu />
      <QualitySection />
      <TestimonialsSection />
      <EventsCTA />
      <BlogPreview />
    </>
  )
}
