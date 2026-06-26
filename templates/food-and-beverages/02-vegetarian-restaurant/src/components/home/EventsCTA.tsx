import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { images } from '@/config/template.config'
import { motionEase } from '@/config/theme.config'

export default function EventsCTA() {
  return (
    <section className="section-inner pb-24 lg:pb-32">
      <motion.div
        className="relative rounded-[2.5rem] overflow-hidden"
        initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.8, ease: motionEase }}
      >
        <img src={images.diningRoom} alt="Verdant private dining room" className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(110deg, rgba(16,39,26,0.92) 0%, rgba(16,39,26,0.7) 45%, rgba(16,39,26,0.25) 100%)' }} />

        <div className="relative px-8 sm:px-14 py-16 lg:py-24 max-w-xl">
          <span className="eyebrow text-sage-300 mb-4"><span className="w-6 h-px bg-sage-500/60" /> Private Events</span>
          <h2 className="font-display text-4xl md:text-5xl font-semibold text-cream-50 leading-[1.08] mt-3">
            Host something <span className="italic text-sage-300">memorable</span>
          </h2>
          <p className="font-sans text-base text-cream-200/85 leading-relaxed mt-5">
            From intimate private dinners to full restaurant buyouts — let us turn your celebration into a feast worth remembering.
          </p>
          <Link to="/events" className="btn-clay mt-9 group">
            Plan Your Event
            <ArrowRight size={17} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </motion.div>
    </section>
  )
}
