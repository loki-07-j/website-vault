import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle2, Crown, Briefcase, Heart, ChefHat, Users, Mail } from 'lucide-react'
import SEO from '@/components/common/SEO'
import SectionHeader from '@/components/common/SectionHeader'
import { eventTypes, eventHighlights } from '@/data/events.data'
import { fadeUp, scaleIn, staggerContainer } from '@/hooks/useScrollReveal'

const iconMap: Record<string, React.ElementType> = { Crown, Briefcase, Heart, ChefHat }

export default function EventsPage() {
  return (
    <>
      <SEO
        title="Private Events & Dining"
        description="Host your private event at Aurum Grill — Chennai's finest event dining venue. Corporate dinners, weddings, celebrations and the exclusive Chef's Table. Up to 80 guests."
        image="/assets/images/22.jpg"
      />

      {/* Page Hero */}
      <section className="relative pt-28 pb-20 lg:pt-36 lg:pb-24 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="/assets/images/22.jpg" alt="Private events at Aurum Grill" className="w-full h-full object-cover" loading="eager" />
          <div className="absolute inset-0 bg-dark-950/80" />
        </div>
        <div className="section-inner relative z-10 text-center">
          <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0, transition: { delay: 0.2 } }}
            className="inline-flex items-center gap-2 text-xs font-sans font-semibold uppercase tracking-[0.25em] text-gold-500 mb-5">
            <span className="w-6 h-px bg-gold-500" /> Private Events & Celebrations <span className="w-6 h-px bg-gold-500" />
          </motion.span>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0, transition: { delay: 0.35, duration: 0.8 } }}
            className="font-serif text-5xl sm:text-6xl lg:text-7xl text-cream-100">
            Every Occasion<br /><span className="text-gold-gradient">Made Extraordinary</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0, transition: { delay: 0.5 } }}
            className="font-sans text-base text-muted-400 max-w-xl mx-auto mt-4">
            From intimate dinners to grand celebrations — Aurum Grill's private event programme delivers flawless hospitality and unforgettable food.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0, transition: { delay: 0.65 } }} className="mt-7 flex gap-3 justify-center flex-wrap">
            <a href="mailto:events@aurumgrill.com" className="btn-gold">Enquire Now <ArrowRight className="w-4 h-4" /></a>
            <a href="tel:+919876543210" className="btn-outline">Call Our Events Team</a>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-10 bg-dark-950 border-y border-dark-600">
        <div className="section-inner">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {eventHighlights.map(({ stat, label }, i) => (
              <div key={label} className={i < 3 ? 'lg:border-r border-dark-700' : ''}>
                <p className="font-serif text-3xl font-bold text-gold-gradient mb-1">{stat}</p>
                <p className="font-sans text-xs text-muted-400 uppercase tracking-widest">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Event Types */}
      <section className="py-20 lg:py-28 bg-dark-900">
        <div className="section-inner">
          <div className="mb-12">
            <SectionHeader eyebrow="Event Packages" title="Experiences We Craft" subtitle="Four distinct event experiences — each one designed to be the best evening your guests have ever attended." />
          </div>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-6"
          >
            {eventTypes.map((evt) => {
              const Icon = iconMap[evt.icon] ?? Crown
              return (
                <motion.article key={evt.id} variants={fadeUp} className="glass-card rounded-2xl overflow-hidden border-gold-glow hover:shadow-card-hover transition-shadow duration-300">
                  <div className="relative h-56 overflow-hidden">
                    <img src={evt.image} alt={evt.title} className="w-full h-full object-cover" loading="lazy" />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-950/85 to-transparent" />
                    <div className="absolute bottom-4 left-4 flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-gold-500/15 border border-gold-500/30 flex items-center justify-center">
                        <Icon className="w-4 h-4 text-gold-400" />
                      </div>
                      <div>
                        <p className="font-serif text-base text-cream-100">{evt.title}</p>
                        <p className="font-sans text-[10px] text-gold-400">{evt.subtitle}</p>
                      </div>
                    </div>
                    <div className="absolute top-3 right-3">
                      <span className="tag-gold flex items-center gap-1"><Users className="w-3 h-3" />{evt.capacity}</span>
                    </div>
                  </div>
                  <div className="p-6">
                    <p className="font-sans text-sm text-muted-400 leading-relaxed mb-4">{evt.description}</p>
                    <ul className="grid grid-cols-2 gap-2 mb-5">
                      {evt.features.map((f) => (
                        <li key={f} className="flex items-start gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-gold-500 shrink-0 mt-0.5" />
                          <span className="font-sans text-xs text-muted-400">{f}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="flex items-center justify-between pt-4 border-t border-dark-500">
                      <span className="font-serif text-sm text-gold-400">{evt.priceNote}</span>
                      <a href="mailto:events@aurumgrill.com" className="flex items-center gap-1 font-sans text-xs text-gold-500 hover:text-gold-400 transition-colors">
                        Enquire <ArrowRight className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                </motion.article>
              )
            })}
          </motion.div>
        </div>
      </section>

      {/* Venue Photos */}
      <section className="py-16 bg-dark-800">
        <div className="section-inner">
          <div className="mb-10">
            <SectionHeader eyebrow="Our Venues" title="Spaces That Inspire" subtitle="From intimate private chambers to grand open-plan pavilions — our spaces set the stage for extraordinary gatherings." />
          </div>
          <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {['/assets/images/23.jpg', '/assets/images/02.jpg', '/assets/images/24.jpg'].map((src, i) => (
              <motion.div key={i} variants={scaleIn} className="rounded-xl overflow-hidden aspect-[4/3] border border-gold-500/10 hover:border-gold-500/25 transition-colors">
                <img src={src} alt="Aurum Grill private dining space" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" loading="lazy" />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Enquiry CTA */}
      <section className="py-16 bg-dark-950 border-t border-dark-600">
        <div className="section-inner text-center">
          <h2 className="font-serif text-3xl sm:text-4xl text-cream-100 mb-4">Start Planning Your Event</h2>
          <p className="font-sans text-base text-muted-400 mb-8 max-w-xl mx-auto">Our Events Manager Kavitha Nair will personally guide you through every detail — from menu design to décor coordination.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href="mailto:events@aurumgrill.com" className="btn-gold"><Mail className="w-4 h-4" />Email: events@aurumgrill.com</a>
            <a href="tel:+919876543210" className="btn-outline">Call: +91 98765 43210</a>
          </div>
        </div>
      </section>
    </>
  )
}
