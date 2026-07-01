import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Cookie } from 'lucide-react'
import { motionEase } from '../../config/theme.config'

const KEY = 'amara_cookie_consent'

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
          className="fixed inset-x-4 bottom-4 z-50 mx-auto max-w-xl rounded-2xl border border-ink-600 bg-ink-800/95 p-5 shadow-steep backdrop-blur-md lg:left-[calc(var(--rail)+1rem)]"
          role="dialog"
          aria-label="Cookie consent"
        >
          <div className="flex items-start gap-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-jade-500/15 text-jade-300">
              <Cookie className="h-5 w-5" />
            </span>
            <div className="flex-1">
              <p className="text-sm leading-relaxed text-sage-300">
                We use cookies to steep a better experience — remembering preferences and
                understanding how the site is used. See our{' '}
                <Link to="/cookie-policy" className="text-jade-300 underline underline-offset-2">Cookie Policy</Link>.
              </p>
              <div className="mt-4 flex gap-3">
                <button onClick={() => decide('accepted')} className="btn-primary px-5 py-2.5 text-xs">Accept</button>
                <button onClick={() => decide('declined')} className="btn-ghost text-xs">Decline</button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
