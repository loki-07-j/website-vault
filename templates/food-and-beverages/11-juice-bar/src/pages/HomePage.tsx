import SEO from '../components/common/SEO'
import HeroSection from '../components/home/HeroSection'
import Marquee from '../components/home/Marquee'
import BestSellers from '../components/home/BestSellers'
import StorySection from '../components/home/StorySection'
import ProcessSection from '../components/home/ProcessSection'
import BenefitsSection from '../components/home/BenefitsSection'
import CleanseCTA from '../components/home/CleanseCTA'
import TestimonialsSection from '../components/home/TestimonialsSection'
import BlogPreview from '../components/home/BlogPreview'
import OrderCTA from '../components/home/OrderCTA'

export default function HomePage() {
  return (
    <>
      <SEO />
      <HeroSection />
      <Marquee />
      <BestSellers />
      <StorySection />
      <ProcessSection />
      <BenefitsSection />
      <CleanseCTA />
      <TestimonialsSection />
      <BlogPreview />
      <OrderCTA />
    </>
  )
}
