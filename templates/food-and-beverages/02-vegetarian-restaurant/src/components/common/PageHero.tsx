import { motion } from 'framer-motion'

interface Props {
  eyebrow?: string
  title: string
  subtitle?: string
  image: string
}

export default function PageHero({ eyebrow, title, subtitle, image }: Props) {
  return (
    <section className="relative pt-40 pb-20 overflow-hidden bg-forest-900">
      <div className="absolute inset-0">
        <img src={image} alt="" className="w-full h-full object-cover opacity-40" aria-hidden />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(16,39,26,0.95) 0%, rgba(16,39,26,0.6) 100%)' }} />
      </div>
      <div className="section-inner relative text-center">
        {eyebrow && (
          <motion.span
            className="eyebrow justify-center text-sage-300 mb-4"
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
          >
            <span className="w-6 h-px bg-sage-500/60" /> {eyebrow}
          </motion.span>
        )}
        <motion.h1
          className="font-display text-5xl md:text-6xl font-semibold text-cream-50 leading-[1.05] mt-3"
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.05 }}
        >
          {title}
        </motion.h1>
        {subtitle && (
          <motion.p
            className="font-sans text-base md:text-lg text-cream-200/80 leading-relaxed max-w-2xl mx-auto mt-5"
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.15 }}
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </section>
  )
}
