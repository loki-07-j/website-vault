import { motion } from 'framer-motion'
import { fadeUp, staggerContainer } from '@/hooks/useScrollReveal'

interface SectionHeaderProps {
  eyebrow?:   string
  title:      string
  subtitle?:  string
  align?:     'left' | 'center' | 'right'
  titleClass?: string
  dark?:      boolean
}

export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align     = 'center',
  titleClass = '',
  dark      = false,
}: SectionHeaderProps) {
  const alignClass = {
    left:   'text-left  items-start',
    center: 'text-center items-center',
    right:  'text-right  items-end',
  }[align]

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
      className={`flex flex-col gap-3 ${alignClass}`}
    >
      {eyebrow && (
        <motion.span
          variants={fadeUp}
          className="inline-flex items-center gap-2 text-xs font-sans font-semibold uppercase tracking-[0.25em] text-gold-500"
        >
          <span className="w-6 h-px bg-gold-500" />
          {eyebrow}
          <span className="w-6 h-px bg-gold-500" />
        </motion.span>
      )}

      <motion.h2
        variants={fadeUp}
        className={`font-serif ${titleClass || 'text-3xl sm:text-4xl lg:text-5xl'} ${
          dark ? 'text-dark-900' : 'text-cream-100'
        } leading-tight`}
      >
        {title}
      </motion.h2>

      {subtitle && (
        <motion.p
          variants={fadeUp}
          className={`max-w-2xl font-sans text-base sm:text-lg leading-relaxed ${
            dark ? 'text-dark-600' : 'text-muted-400'
          } ${align === 'center' ? 'mx-auto' : ''}`}
        >
          {subtitle}
        </motion.p>
      )}

      <motion.div variants={fadeUp} className="gold-line w-16 mt-1" />
    </motion.div>
  )
}
