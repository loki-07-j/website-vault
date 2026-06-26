import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Cookie, X } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function CookieBanner() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const accepted = localStorage.getItem('aurum-cookies')
    if (!accepted) setTimeout(() => setVisible(true), 2000)
  }, [])

  const accept = () => {
    localStorage.setItem('aurum-cookies', 'accepted')
    setVisible(false)
  }
  const decline = () => {
    localStorage.setItem('aurum-cookies', 'declined')
    setVisible(false)
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 120, opacity: 0 }}
          animate={{ y: 0,   opacity: 1, transition: { type: 'spring', stiffness: 200, damping: 25 } }}
          exit={{   y: 120, opacity: 0, transition: { duration: 0.3 } }}
          className="fixed bottom-4 left-4 right-4 z-50 max-w-2xl mx-auto"
        >
          <div className="glass-card rounded-lg p-5 shadow-gold flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <Cookie className="w-6 h-6 text-gold-500 shrink-0" />
            <p className="flex-1 text-sm text-muted-400 font-sans leading-relaxed">
              We use cookies to enhance your dining experience on our website. By continuing, you agree to our{' '}
              <Link to="/cookie-policy" className="text-gold-400 hover:text-gold-300 underline underline-offset-2">
                Cookie Policy
              </Link>
              .
            </p>
            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={decline}
                className="px-4 py-2 text-xs font-sans font-medium text-muted-400 hover:text-cream-100 transition-colors border border-dark-500 rounded-sm"
              >
                Decline
              </button>
              <button
                onClick={accept}
                className="btn-gold text-xs px-4 py-2"
              >
                Accept All
              </button>
            </div>
            <button
              onClick={decline}
              className="absolute top-3 right-3 text-muted-500 hover:text-cream-100 transition-colors"
              aria-label="Close cookie banner"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
