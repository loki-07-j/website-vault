import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Layout from './components/common/Layout'
import ScrollToTop from './components/common/ScrollToTop'
import HomePage from './pages/HomePage'

// Route-split the inner pages so the landing page stays light.
const AboutPage = lazy(() => import('./pages/AboutPage'))
const MenuPage = lazy(() => import('./pages/MenuPage'))
const OrderPage = lazy(() => import('./pages/OrderPage'))
const GalleryPage = lazy(() => import('./pages/GalleryPage'))
const EventsPage = lazy(() => import('./pages/EventsPage'))
const TeamPage = lazy(() => import('./pages/TeamPage'))
const CareersPage = lazy(() => import('./pages/CareersPage'))
const BlogPage = lazy(() => import('./pages/BlogPage'))
const BlogPostPage = lazy(() => import('./pages/BlogPostPage'))
const FAQPage = lazy(() => import('./pages/FAQPage'))
const ContactPage = lazy(() => import('./pages/ContactPage'))
const PrivacyPolicyPage = lazy(() => import('./pages/PrivacyPolicyPage'))
const TermsPage = lazy(() => import('./pages/TermsPage'))
const CookiePolicyPage = lazy(() => import('./pages/CookiePolicyPage'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'))

function PageFade({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

function AnimatedRoutes() {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait">
      <Suspense fallback={<div className="flex min-h-[60vh] items-center justify-center text-berry-500">Loading…</div>}>
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<PageFade><HomePage /></PageFade>} />
          <Route path="/about" element={<PageFade><AboutPage /></PageFade>} />
          <Route path="/menu" element={<PageFade><MenuPage /></PageFade>} />
          <Route path="/reservations" element={<PageFade><OrderPage /></PageFade>} />
          <Route path="/gallery" element={<PageFade><GalleryPage /></PageFade>} />
          <Route path="/events" element={<PageFade><EventsPage /></PageFade>} />
          <Route path="/team" element={<PageFade><TeamPage /></PageFade>} />
          <Route path="/careers" element={<PageFade><CareersPage /></PageFade>} />
          <Route path="/blog" element={<PageFade><BlogPage /></PageFade>} />
          <Route path="/blog/:slug" element={<PageFade><BlogPostPage /></PageFade>} />
          <Route path="/faq" element={<PageFade><FAQPage /></PageFade>} />
          <Route path="/contact" element={<PageFade><ContactPage /></PageFade>} />
          <Route path="/privacy-policy" element={<PageFade><PrivacyPolicyPage /></PageFade>} />
          <Route path="/terms" element={<PageFade><TermsPage /></PageFade>} />
          <Route path="/cookie-policy" element={<PageFade><CookiePolicyPage /></PageFade>} />
          <Route path="*" element={<PageFade><NotFoundPage /></PageFade>} />
        </Routes>
      </Suspense>
    </AnimatePresence>
  )
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <ScrollToTop />
      <Layout>
        <AnimatedRoutes />
      </Layout>
    </BrowserRouter>
  )
}
