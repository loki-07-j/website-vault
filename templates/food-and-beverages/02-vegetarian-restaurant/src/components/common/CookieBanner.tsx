import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Cookie } from 'lucide-react'

export default function CookieBanner() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    try {
      if (!localStorage.getItem('verdant_cookies')) setShow(true)
    } catch { /* ignore */ }
  }, [])

  function accept() {
    try { localStorage.setItem('verdant_cookies', 'accepted') } catch { /* ignore */ }
    setShow(false)
  }

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed bottom-4 inset-x-4 sm:inset-x-auto sm:right-6 sm:max-w-sm z-50 card-organic p-5"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 30 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex items-start gap-3">
            <Cookie size={20} className="text-clay-500 shrink-0 mt-0.5" />
            <div>
              <p className="font-sans text-sm text-ink-700 leading-relaxed">
                We use cookies to make your visit warmer — analytics and preferences only.
              </p>
              <div className="flex gap-2 mt-3">
                <button onClick={accept} className="btn-forest px-4 py-2 text-xs">Accept</button>
                <button onClick={() => setShow(false)} className="btn-ghost text-xs">Dismiss</button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
