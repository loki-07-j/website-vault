import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { images } from '@/config/template.config'
import { motionEase } from '@/config/theme.config'

export default function EventsCTA() {
  return (
    <section className="section-inner pb-24 lg:pb-32">
      <motion.div className="relative rounded-[2rem] overflow-hidden border border-saffron-500/20"
        initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.8, ease: motionEase }}>
        <img src={images.spread} alt="Zafraan feast spread" className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(110deg, rgba(12,6,4,0.94) 0%, rgba(12,6,4,0.7) 45%, rgba(12,6,4,0.25) 100%)' }} />
        <div className="relative px-8 sm:px-14 py-16 lg:py-24 max-w-xl">
          <span className="eyebrow mb-4"><span className="w-7 h-px bg-saffron-500/60" /> Feasts & Events</span>
          <h2 className="font-display text-4xl md:text-5xl text-cream-100 leading-[1.1] mt-3">
            Host a <span className="text-saffron-grad">royal dawat</span>
          </h2>
          <p className="font-sans text-base text-cream-300 leading-relaxed mt-5">
            From a private room with a tableside dum reveal to outdoor catering for a thousand — we bring the handi, the fire and the feast.
          </p>
          <Link to="/events" className="btn-saffron mt-9 group">
            Plan Your Feast <ArrowRight size={17} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </motion.div>
    </section>
  )
}
