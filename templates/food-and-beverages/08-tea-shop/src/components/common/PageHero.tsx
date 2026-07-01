import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ChevronRight } from 'lucide-react'
import { motionEase } from '../../config/theme.config'

interface Props {
  eyebrow?: string
  title: string
  subtitle?: string
  image: string
  crumb?: string
}

export default function PageHero({ eyebrow, title, subtitle, image, crumb }: Props) {
  return (
    <section className="relative flex min-h-[58vh] items-end overflow-hidden pt-20">
      <div className="absolute inset-0">
        <img src={image} alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/70 to-ink-900/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-900/80 to-transparent" />
      </div>

      <div className="container-amara relative z-10 pb-16">
        <motion.nav
          initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: motionEase }}
          className="mb-5 flex items-center gap-2 text-xs text-sage-400"
        >
          <Link to="/" className="hover:text-jade-300">Home</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-jade-300">{crumb ?? title}</span>
        </motion.nav>

        {eyebrow && (
          <motion.span
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: motionEase, delay: 0.05 }}
            className="eyebrow"
          >
            {eyebrow}
          </motion.span>
        )}
        <motion.h1
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: motionEase, delay: 0.1 }}
          className="mt-4 max-w-4xl text-5xl leading-[1.02] sm:text-6xl lg:text-7xl text-balance"
        >
          {title}
        </motion.h1>
        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: motionEase, delay: 0.18 }}
            className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-sage-300 text-pretty"
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </section>
  )
}
