import { useState } from 'react'
import { motion } from 'framer-motion'
import { MapPin, Briefcase, ArrowRight, Check } from 'lucide-react'
import SEO from '../components/common/SEO'
import PageHero from '../components/common/PageHero'
import SectionHeader from '../components/common/SectionHeader'
import Reveal from '../components/common/Reveal'
import { jobs, perks } from '../data/careers.data'
import { images } from '../config/template.config'

export default function CareersPage() {
  const [openId, setOpenId] = useState<string | null>(null)

  return (
    <>
      <SEO title="Careers" description="Join Vivid — barista, press room, delivery and more. Free juice, real growth and good hours." />
      <PageHero eyebrow="Careers" title="Build something fresh with us" subtitle="If you love good juice and good people — and don’t mind a 6am press — we’d love to meet you." image={images.counter} crumb="Careers" />

      {/* perks */}
      <section className="section">
        <div className="container-viva">
          <SectionHeader align="center" eyebrow="Why Vivid" title={<>More than a <span className="berry-text">paycheck</span></>} />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {perks.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.07} className="rounded-3xl border border-coconut-200 bg-white p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-lime-300/40 text-lime-600"><Check className="h-5 w-5" /></span>
                <h3 className="mt-4 font-display text-lg font-bold text-plum-ink">{p.title}</h3>
                <p className="mt-2 text-sm text-ash-500">{p.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* openings */}
      <section className="section bg-coconut-100">
        <div className="container-viva max-w-3xl">
          <SectionHeader align="center" eyebrow="Open roles" title="Come press with us" />
          <div className="mt-10 space-y-4">
            {jobs.map((job, i) => {
              const open = openId === job.id
              return (
                <motion.div
                  key={job.id}
                  initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }} transition={{ duration: 0.45, delay: i * 0.05 }}
                  className="overflow-hidden rounded-2xl border border-coconut-200 bg-white"
                >
                  <button onClick={() => setOpenId(open ? null : job.id)} className="flex w-full items-center justify-between gap-4 p-5 text-left">
                    <div>
                      <h3 className="font-display text-lg font-bold text-plum-ink">{job.title}</h3>
                      <div className="mt-1 flex flex-wrap gap-3 text-xs text-ash-400">
                        <span className="inline-flex items-center gap-1"><Briefcase className="h-3.5 w-3.5" /> {job.department} · {job.type}</span>
                        <span className="inline-flex items-center gap-1"><MapPin className="h-3.5 w-3.5" /> {job.location}</span>
                      </div>
                    </div>
                    <span className={`shrink-0 text-2xl text-berry-500 transition-transform ${open ? 'rotate-45' : ''}`}>+</span>
                  </button>
                  {open && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} className="border-t border-coconut-200 px-5 pb-5 pt-4">
                      <p className="text-sm leading-relaxed text-ash-500">{job.blurb}</p>
                      <a href="mailto:hello@vividjuicery.in" className="btn-primary mt-4 px-5 py-2.5 text-sm">Apply now <ArrowRight className="h-4 w-4" /></a>
                    </motion.div>
                  )}
                </motion.div>
              )
            })}
          </div>
          <p className="mt-8 text-center text-sm text-ash-400">
            Don’t see your role? Email <a href="mailto:hello@vividjuicery.in" className="font-semibold text-berry-600">hello@vividjuicery.in</a> — we love meeting good people.
          </p>
        </div>
      </section>
    </>
  )
}
