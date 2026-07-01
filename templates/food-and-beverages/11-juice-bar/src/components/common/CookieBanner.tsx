import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Cookie } from 'lucide-react'
import { motionEase } from '../../config/theme.config'

const KEY = 'viva_cookie_consent'

export default function CookieBanner() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => {
      if (!localStorage.getItem(KEY)) setShow(true)
    }, 1200)
    return () => clearTimeout(t)
  }, [])

  const decide = (value: 'accepted' | 'declined') => {
    localStorage.setItem(KEY, value)
    setShow(false)
  }

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 40 }}
          transition={{ duration: 0.5, ease: motionEase }}
          className="fixed inset-x-4 bottom-28 z-40 mx-auto max-w-xl rounded-3xl border border-coconut-200 bg-white p-5 shadow-pop lg:bottom-5"
          role="dialog"
          aria-label="Cookie consent"
        >
          <div className="flex items-start gap-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-berry-50 text-berry-500">
              <Cookie className="h-5 w-5" />
            </span>
            <div className="flex-1">
              <p className="text-sm leading-relaxed text-ash-600">
                We use cookies to blend a smoother experience — remembering your preferences and
                seeing what’s popular. See our{' '}
                <Link to="/cookie-policy" className="font-semibold text-berry-600 underline underline-offset-2">Cookie Policy</Link>.
              </p>
              <div className="mt-4 flex gap-3">
                <button onClick={() => decide('accepted')} className="btn-primary px-5 py-2.5 text-sm">Accept</button>
                <button onClick={() => decide('declined')} className="btn-ghost text-sm">Decline</button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
