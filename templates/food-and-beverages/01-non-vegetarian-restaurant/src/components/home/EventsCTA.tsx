import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'
import { fadeUp, staggerContainer } from '@/hooks/useScrollReveal'

export default function EventsCTA() {
  return (
    <section className="relative py-20 lg:py-28 overflow-hidden">
      {/* BG */}
      <div className="absolute inset-0 z-0">
        <img
          src="/assets/images/22.jpg"
          alt="Private dining and celebrations at Aurum Grill"
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-dark-950/75" />
        <div className="absolute inset-0 bg-gradient-to-r from-dark-950/90 via-dark-950/50 to-transparent" />
      </div>

      {/* Ambient gold glow */}
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-96 h-96 bg-gold-500/10 blur-3xl rounded-full pointer-events-none" />

      <div className="section-inner relative z-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="max-w-2xl"
        >
          <motion.div variants={fadeUp} className="flex items-center gap-2 mb-5">
            <Sparkles className="w-4 h-4 text-gold-500" />
            <span className="font-sans text-xs font-semibold uppercase tracking-[0.25em] text-gold-500">
              Private Events & Celebrations
            </span>
          </motion.div>

          <motion.h2 variants={fadeUp} className="font-serif text-4xl sm:text-5xl lg:text-6xl text-cream-100 leading-tight mb-5">
            Make Every Occasion<br />
            <span className="text-gold-gradient">Unforgettable</span>
          </motion.h2>

          <motion.p variants={fadeUp} className="font-sans text-base text-muted-400 leading-relaxed mb-8 max-w-xl">
            From intimate anniversary dinners to grand corporate galas — Aurum Grill's private dining programme turns every gathering into a masterclass in hospitality. Bespoke menus, dedicated staff and venues crafted for perfection.
          </motion.p>

          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-3">
            <Link to="/events" className="btn-gold">
              Plan Your Event
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a href="mailto:events@aurumgrill.com" className="btn-outline">
              Email Our Events Team
            </a>
          </motion.div>

          <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-6">
            {[
              ['500+', 'Events Hosted'],
              ['80',   'Max Guest Capacity'],
              ['4',    'Private Venue Spaces'],
              ['98%',  'Client Satisfaction'],
            ].map(([val, label]) => (
              <div key={label}>
                <p className="font-serif text-2xl text-gold-400 font-bold">{val}</p>
                <p className="font-sans text-xs text-muted-400 mt-0.5">{label}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
