import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Check, ArrowRight } from 'lucide-react'
import SEO from '@/components/common/SEO'
import PageHero from '@/components/common/PageHero'
import { events } from '@/data/events.data'
import { images } from '@/config/template.config'
import { motionEase } from '@/config/theme.config'

export default function EventsPage() {
  return (
    <>
      <SEO title="Private Events" description="Host private dinners, celebrations and buyouts at Verdant in Bengaluru." />
      <PageHero
        eyebrow="Private Events"
        title="Gather, celebrate, feast"
        subtitle="From intimate dinners to full buyouts — we build the menu and the moment around you."
        image={images.eventsHero}
      />

      <section className="section-inner py-24 space-y-10">
        {events.map((e, i) => (
          <motion.div
            key={e.id}
            className={`grid lg:grid-cols-2 gap-8 lg:gap-14 items-center ${i % 2 === 1 ? 'lg:[&>*:first-child]:order-2' : ''}`}
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.7, ease: motionEase }}
          >
            <div className="rounded-[2rem] overflow-hidden aspect-[16/11] shadow-card">
              <img src={e.image} alt={e.name} className="w-full h-full object-cover" loading="lazy" />
            </div>
            <div>
              <span className="tag mb-4">{e.capacity}</span>
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-forest-800 leading-tight">{e.name}</h2>
              <p className="font-sans text-base text-muted-500 leading-relaxed mt-4">{e.description}</p>
              <ul className="grid grid-cols-2 gap-3 mt-6">
                {e.features.map(f => (
                  <li key={f} className="flex items-center gap-2 font-sans text-sm text-ink-700">
                    <Check size={15} className="text-leaf-500 shrink-0" /> {f}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}

        <div className="card-organic p-10 text-center max-w-2xl mx-auto">
          <h3 className="font-display text-3xl font-semibold text-forest-800">Tell us about your event</h3>
          <p className="font-sans text-muted-500 mt-3">Share your date and guest count and our events team will craft a proposal within 24 hours.</p>
          <Link to="/contact" className="btn-clay mt-7 group">
            Enquire Now <ArrowRight size={17} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>
    </>
  )
}
