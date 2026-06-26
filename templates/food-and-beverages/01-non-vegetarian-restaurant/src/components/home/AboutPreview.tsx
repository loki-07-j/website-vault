import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { fadeUp, fadeLeft, fadeRight, staggerContainer } from '@/hooks/useScrollReveal'

const values = [
  'Premium ingredients sourced from trusted farms daily',
  'Heritage recipes elevated with modern culinary technique',
  'Every dish hand-crafted by Michelin-trained chefs',
  'Zero compromise on quality — from sourcing to plating',
]

export default function AboutPreview() {
  return (
    <section className="py-20 lg:py-28 bg-dark-900 overflow-hidden">
      <div className="section-inner">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center"
        >
          {/* Image stack */}
          <motion.div variants={fadeLeft} className="relative">
            <div className="relative z-10">
              <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-card-hover border border-gold-500/10">
                <img
                  src="/assets/images/02.jpg"
                  alt="Aurum Grill luxury interior dining room"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-950/50 to-transparent" />
              </div>
              {/* Overlapping second image */}
              <div className="absolute -bottom-8 -right-6 w-48 sm:w-56 h-36 sm:h-44 rounded-xl overflow-hidden shadow-dish border-2 border-dark-700 z-20">
                <img
                  src="/assets/images/06.jpg"
                  alt="Chef crafting a dish at Aurum Grill"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-dark-950/20" />
              </div>
            </div>
            {/* Year badge */}
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="absolute -top-4 -left-4 z-20 w-20 h-20 hidden sm:flex items-center justify-center"
            >
              <div className="w-full h-full rounded-full border border-gold-500/30 bg-dark-800 flex flex-col items-center justify-center">
                <p className="font-serif text-gold-500 text-lg font-bold leading-none">15</p>
                <p className="font-sans text-[8px] text-muted-400 uppercase tracking-widest">Years</p>
              </div>
            </motion.div>
            {/* Decorative gold lines */}
            <div className="absolute top-4 left-4 w-16 h-16 border-t border-l border-gold-500/20 rounded-tl-lg pointer-events-none" />
            <div className="absolute -bottom-10 right-8 w-24 h-24 border-b border-r border-gold-500/10 rounded-br-lg pointer-events-none" />
          </motion.div>

          {/* Text */}
          <motion.div variants={fadeRight} className="mt-10 lg:mt-0">
            <motion.span
              variants={fadeUp}
              className="inline-flex items-center gap-2 text-xs font-sans font-semibold uppercase tracking-[0.25em] text-gold-500 mb-5"
            >
              <span className="w-6 h-px bg-gold-500" />
              Our Story
            </motion.span>

            <motion.h2 variants={fadeUp} className="font-serif text-4xl sm:text-5xl text-cream-100 leading-tight mb-5">
              A Legacy Forged<br />
              <span className="text-gold-gradient">in Fire & Flavour</span>
            </motion.h2>

            <motion.p variants={fadeUp} className="font-sans text-base text-muted-400 leading-relaxed mb-4">
              Born in Chennai in 2010, Aurum Grill was built on a single conviction: non-vegetarian cuisine deserved the same reverence and artistry as the world's finest kitchens. Fifteen years later, that conviction has become our identity.
            </motion.p>
            <motion.p variants={fadeUp} className="font-sans text-base text-muted-400 leading-relaxed mb-8">
              Our Michelin-trained Executive Chef Arjun Mehta leads a team of specialists who bring regional mastery — from Chettinad spice traditions to open-fire grill techniques — to every single plate.
            </motion.p>

            <motion.ul variants={staggerContainer} className="space-y-3 mb-8">
              {values.map((v) => (
                <motion.li key={v} variants={fadeUp} className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-gold-500 mt-0.5 shrink-0" />
                  <span className="font-sans text-sm text-cream-200 leading-relaxed">{v}</span>
                </motion.li>
              ))}
            </motion.ul>

            <motion.div variants={fadeUp}>
              <Link to="/about" className="btn-gold inline-flex">
                Our Full Story
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
