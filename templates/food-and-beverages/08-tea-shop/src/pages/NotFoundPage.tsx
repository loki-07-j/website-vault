import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Home, BookOpen } from 'lucide-react'
import SEO from '../components/common/SEO'
import { motionEase } from '../config/theme.config'

export default function NotFoundPage() {
  return (
    <>
      <SEO title="Page not found" />
      <section className="relative flex min-h-[100svh] items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src="/assets/images/01.jpg" alt="" className="h-full w-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/80 to-ink-900/60" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: motionEase }}
          className="container-amara relative z-10 text-center"
        >
          <p className="font-display text-[7rem] leading-none jade-text sm:text-[11rem]">404</p>
          <h1 className="mt-2 font-display text-3xl text-porcelain-100 sm:text-4xl">This cup has gone cold.</h1>
          <p className="mx-auto mt-4 max-w-md text-base text-sage-400">
            The page you were looking for has steeped away. Let’s get you back to something warm.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link to="/" className="btn-primary"><Home className="h-4 w-4" /> Back home</Link>
            <Link to="/menu" className="btn-outline"><BookOpen className="h-4 w-4" /> Browse the tea menu</Link>
          </div>
        </motion.div>
      </section>
    </>
  )
}
