import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { VaultProvider, useVault } from './context/VaultContext'
import { useLenis, scrollToTop } from './hooks/useLenis'
import VaultExperience from './components/vault/VaultExperience'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import PageTransition from './components/layout/PageTransition'

import Home             from './pages/Home'
import Templates        from './pages/Templates'
import Categories       from './pages/Categories'
import Pricing          from './pages/Pricing'
import Preview          from './pages/Preview'
import Prompt           from './pages/Prompt'
import Login            from './pages/Login'
import Register         from './pages/Register'
import Contact          from './pages/Contact'
import FAQ              from './pages/FAQ'
import PrivacyPolicy    from './pages/PrivacyPolicy'
import TermsConditions  from './pages/TermsConditions'
import CookiePolicy     from './pages/CookiePolicy'
import NotFound         from './pages/NotFound'

const FULLSCREEN_PATHS = ['/login', '/register']

function AppRoutes() {
  const location = useLocation()
  const isFullscreen = FULLSCREEN_PATHS.includes(location.pathname)

  useLenis()

  // Reset scroll to top on every route change (Lenis-aware)
  useEffect(() => {
    scrollToTop(true)
  }, [location.pathname])

  return (
    <>
      {!isFullscreen && <Navbar />}

      <AnimatePresence mode="wait" initial={false}>
        <Routes location={location} key={location.pathname}>
          <Route path="/"           element={<PageTransition><Home /></PageTransition>} />
          <Route path="/templates"  element={<PageTransition><Templates /></PageTransition>} />
          <Route path="/categories" element={<PageTransition><Categories /></PageTransition>} />
          <Route path="/pricing"    element={<PageTransition><Pricing /></PageTransition>} />
          <Route path="/preview/:slug" element={<PageTransition><Preview /></PageTransition>} />
          <Route path="/prompt/:slug"  element={<PageTransition><Prompt /></PageTransition>} />
          <Route path="/login"      element={<PageTransition><Login /></PageTransition>} />
          <Route path="/register"   element={<PageTransition><Register /></PageTransition>} />
          <Route path="/contact"    element={<PageTransition><Contact /></PageTransition>} />
          <Route path="/faq"        element={<PageTransition><FAQ /></PageTransition>} />
          <Route path="/privacy"    element={<PageTransition><PrivacyPolicy /></PageTransition>} />
          <Route path="/terms"      element={<PageTransition><TermsConditions /></PageTransition>} />
          <Route path="/cookies"    element={<PageTransition><CookiePolicy /></PageTransition>} />
          <Route path="*"           element={<PageTransition><NotFound /></PageTransition>} />
        </Routes>
      </AnimatePresence>

      {!isFullscreen && <Footer />}
    </>
  )
}

function VaultGate() {
  const { isUnlocked } = useVault()

  if (!isUnlocked) {
    return <VaultExperience />
  }

  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}

export default function App() {
  return (
    <VaultProvider>
      <VaultGate />
    </VaultProvider>
  )
}
