import { Suspense, lazy } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from '@/components/common/Layout'

const HomePage         = lazy(() => import('@/pages/HomePage'))
const AboutPage        = lazy(() => import('@/pages/AboutPage'))
const MenuPage         = lazy(() => import('@/pages/MenuPage'))
const ReservationsPage = lazy(() => import('@/pages/ReservationsPage'))
const GalleryPage      = lazy(() => import('@/pages/GalleryPage'))
const EventsPage       = lazy(() => import('@/pages/EventsPage'))
const TeamPage         = lazy(() => import('@/pages/TeamPage'))
const CareersPage      = lazy(() => import('@/pages/CareersPage'))
const BlogPage         = lazy(() => import('@/pages/BlogPage'))
const BlogPostPage     = lazy(() => import('@/pages/BlogPostPage'))
const FAQPage          = lazy(() => import('@/pages/FAQPage'))
const ContactPage      = lazy(() => import('@/pages/ContactPage'))
const PrivacyPolicyPage = lazy(() => import('@/pages/PrivacyPolicyPage'))
const TermsPage         = lazy(() => import('@/pages/TermsPage'))
const CookiePolicyPage  = lazy(() => import('@/pages/CookiePolicyPage'))
const NotFoundPage      = lazy(() => import('@/pages/NotFoundPage'))

function PageLoader() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-cream-100">
      <div className="flex flex-col items-center gap-4">
        <div className="w-9 h-9 border-2 border-forest-700/20 border-t-forest-600 rounded-full animate-spin" />
        <p className="font-sans text-xs text-muted-500 uppercase tracking-[0.2em]">Loading</p>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route element={<Layout />}>
            <Route index            element={<HomePage />} />
            <Route path="about"      element={<AboutPage />} />
            <Route path="menu"       element={<MenuPage />} />
            <Route path="reservations" element={<ReservationsPage />} />
            <Route path="gallery"    element={<GalleryPage />} />
            <Route path="events"     element={<EventsPage />} />
            <Route path="team"       element={<TeamPage />} />
            <Route path="careers"    element={<CareersPage />} />
            <Route path="blog"       element={<BlogPage />} />
            <Route path="blog/:slug" element={<BlogPostPage />} />
            <Route path="faq"        element={<FAQPage />} />
            <Route path="contact"    element={<ContactPage />} />
            <Route path="privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="terms"          element={<TermsPage />} />
            <Route path="cookie-policy"  element={<CookiePolicyPage />} />
            <Route path="*"              element={<NotFoundPage />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}
