import SEO from '@/components/common/SEO'
import HeroSection from '@/components/home/HeroSection'
import AboutPreview from '@/components/home/AboutPreview'
import ProcessSection from '@/components/home/ProcessSection'
import SignatureBiryanis from '@/components/home/SignatureBiryanis'
import TestimonialsSection from '@/components/home/TestimonialsSection'
import EventsCTA from '@/components/home/EventsCTA'
import BlogPreview from '@/components/home/BlogPreview'

export default function HomePage() {
  return (
    <>
      <SEO description="Zafraan — royal Hyderabadi dum biryani, slow-cooked on coal and sealed with saffron. Dine in, order online or host a feast." />
      <HeroSection />
      <AboutPreview />
      <ProcessSection />
      <SignatureBiryanis />
      <TestimonialsSection />
      <EventsCTA />
      <BlogPreview />
    </>
  )
}
