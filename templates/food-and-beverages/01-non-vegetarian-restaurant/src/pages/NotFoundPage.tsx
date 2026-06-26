import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Home, UtensilsCrossed } from 'lucide-react'
import SEO from '@/components/common/SEO'

export default function NotFoundPage() {
  return (
    <>
      <SEO title="404 — Page Not Found" description="The page you are looking for could not be found at Aurum Grill." />

      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* BG */}
        <div className="absolute inset-0 z-0">
          <img src="/assets/images/27.jpg" alt="Aurum Grill" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-dark-950/90" />
        </div>

        {/* Ambient glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gold-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="section-inner relative z-10 text-center py-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1, transition: { duration: 0.8, ease: [0.25,0.1,0.25,1] } }}
          >
            {/* Icon */}
            <div className="w-20 h-20 rounded-2xl bg-gold-500/10 border border-gold-500/20 flex items-center justify-center mx-auto mb-8 animate-pulse-gold">
              <UtensilsCrossed className="w-9 h-9 text-gold-500" />
            </div>

            {/* 404 */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0, transition: { delay: 0.2 } }}
              className="font-serif text-8xl sm:text-[10rem] font-bold text-gold-animated leading-none mb-4"
            >
              404
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0, transition: { delay: 0.35 } }}
              className="font-serif text-3xl sm:text-4xl text-cream-100 mb-4"
            >
              This Dish Left the Menu
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0, transition: { delay: 0.5 } }}
              className="font-sans text-base text-muted-400 max-w-md mx-auto mb-8 leading-relaxed"
            >
              The page you're looking for doesn't exist or has been moved. Perhaps you'd like to explore our menu or book a table instead?
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0, transition: { delay: 0.65 } }}
              className="flex flex-col sm:flex-row gap-3 justify-center"
            >
              <Link to="/" className="btn-gold">
                <Home className="w-4 h-4" />
                Back to Home
              </Link>
              <Link to="/menu" className="btn-outline">
                Explore Menu
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { delay: 0.8 } }}
              className="mt-10"
            >
              <Link
                to="/"
                className="inline-flex items-center gap-2 font-sans text-sm text-muted-500 hover:text-gold-400 transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Or press back in your browser
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  )
}
