import SEO from '../components/common/SEO'
import HeroSection from '../components/home/HeroSection'
import OriginsMarquee from '../components/home/OriginsMarquee'
import StorySection from '../components/home/StorySection'
import SignatureTeas from '../components/home/SignatureTeas'
import RitualVideo from '../components/home/RitualVideo'
import TastingCTA from '../components/home/TastingCTA'
import TestimonialsSection from '../components/home/TestimonialsSection'
import BlogPreview from '../components/home/BlogPreview'
import VisitCTA from '../components/home/VisitCTA'

export default function HomePage() {
  return (
    <>
      <SEO />
      <HeroSection />
      <OriginsMarquee />
      <StorySection />
      <SignatureTeas />
      <RitualVideo />
      <TastingCTA />
      <TestimonialsSection />
      <BlogPreview />
      <VisitCTA />
    </>
  )
}
