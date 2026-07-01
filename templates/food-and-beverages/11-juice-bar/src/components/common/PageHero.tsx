import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ChevronRight } from 'lucide-react'
import { motionEase } from '../../config/theme.config'

interface Props {
  eyebrow?: string
  title: React.ReactNode
  subtitle?: string
  image: string
  crumb?: string
}

/** Bright inner-page hero — image with a coloured wash + breadcrumb. */
export default function PageHero({ eyebrow, title, subtitle, image, crumb }: Props) {
  return (
    <section className="relative flex min-h-[52vh] items-end overflow-hidden">
      <div className="absolute inset-0">
        <img src={image} alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-plum-900 via-plum-900/55 to-plum-900/25" />
        <div className="absolute inset-0 bg-gradient-to-r from-berry-700/40 to-transparent" />
      </div>

      <div className="container-viva relative z-10 pb-14 pt-28 text-coconut-50">
        <motion.nav
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: motionEase }}
          className="mb-5 flex items-center gap-2 text-xs text-white/70"
        >
          <Link to="/" className="hover:text-berry-300">Home</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-berry-300">{crumb ?? title}</span>
        </motion.nav>

        {eyebrow && (
          <motion.span
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: motionEase, delay: 0.05 }}
            className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-berry-300 backdrop-blur-sm"
          >
            {eyebrow}
          </motion.span>
        )}
        <motion.h1
          initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: motionEase, delay: 0.1 }}
          className="mt-4 max-w-4xl font-display text-5xl font-bold leading-[0.95] sm:text-6xl lg:text-7xl text-balance"
        >
          {title}
        </motion.h1>
        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: motionEase, delay: 0.18 }}
            className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-white/80 text-pretty"
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </section>
  )
}
