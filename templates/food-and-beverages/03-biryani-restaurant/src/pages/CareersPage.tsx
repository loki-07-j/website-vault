import { motion } from 'framer-motion'
import { MapPin, Clock, ArrowRight } from 'lucide-react'
import SEO from '@/components/common/SEO'
import PageHero from '@/components/common/PageHero'
import { jobs } from '@/data/careers.data'
import { contact } from '@/config/template.config'
import { motionEase } from '@/config/theme.config'

const perks = ['Shared staff meals', 'Learn from masters', 'Fair pay & days off', 'Festive bonuses']

export default function CareersPage() {
  return (
    <>
      <SEO title="Careers" description="Join the Zafraan kitchen and floor team in Hyderabad." />
      <PageHero eyebrow="Careers" title="Cook with us" subtitle="We hire for heart and hunger to learn. The craft, our masters will teach." image="/assets/images/05.jpg" />

      <section className="section-inner py-24">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {perks.map((p, i) => (
            <motion.div key={p} className="card-ember p-6 text-center" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.07 }}>
              <p className="font-sans text-sm font-semibold text-cream-200">{p}</p>
            </motion.div>
          ))}
        </div>

        <h2 className="font-display text-3xl text-cream-100 mb-8">Open positions</h2>
        <div className="space-y-4">
          {jobs.map((j, i) => (
            <motion.div key={j.id} className="card-ember p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5"
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.5, ease: motionEase, delay: i * 0.06 }}>
              <div className="flex-1">
                <h3 className="font-display text-xl text-cream-100">{j.title}</h3>
                <div className="flex flex-wrap gap-4 mt-2 text-sm text-muted-400 font-sans">
                  <span className="inline-flex items-center gap-1.5"><Clock size={14} className="text-saffron-400" />{j.type}</span>
                  <span className="inline-flex items-center gap-1.5"><MapPin size={14} className="text-saffron-400" />{j.location}</span>
                </div>
                <p className="font-sans text-sm text-muted-400 leading-relaxed mt-3 max-w-2xl">{j.description}</p>
              </div>
              <a href={`mailto:${contact.email}?subject=Application: ${encodeURIComponent(j.title)}`} className="btn-saffron shrink-0 group">
                Apply <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </motion.div>
          ))}
        </div>
        <p className="font-sans text-sm text-muted-400 text-center mt-12">Don’t see your role? Write to <a href={`mailto:${contact.email}`} className="text-saffron-400 underline">{contact.email}</a>.</p>
      </section>
    </>
  )
}
