import { useState } from 'react'
import { motion } from 'framer-motion'
import { Briefcase, MapPin, Clock, ChevronDown, CheckCircle2 } from 'lucide-react'
import { Star, Users, Flame, TrendingUp } from 'lucide-react'
import SEO from '@/components/common/SEO'
import SectionHeader from '@/components/common/SectionHeader'
import { jobListings, cultureValues } from '@/data/careers.data'
import { fadeUp, staggerContainer } from '@/hooks/useScrollReveal'

const iconMap: Record<string, React.ElementType> = { Star, Users, Flame, TrendingUp }

export default function CareersPage() {
  const [open, setOpen] = useState<string | null>(null)

  return (
    <>
      <SEO
        title="Careers at Aurum Grill"
        description="Join the award-winning kitchen and hospitality team at Aurum Grill, Chennai. Open positions in culinary, front of house, beverages and events management."
        image="/assets/images/26.jpg"
      />

      {/* Page Hero */}
      <section className="relative pt-28 pb-20 lg:pt-36 lg:pb-24">
        <div className="absolute inset-0 z-0">
          <img src="/assets/images/26.jpg" alt="Aurum Grill team" className="w-full h-full object-cover" loading="eager" />
          <div className="absolute inset-0 bg-dark-950/82" />
        </div>
        <div className="section-inner relative z-10 text-center">
          <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0, transition: { delay: 0.2 } }}
            className="inline-flex items-center gap-2 text-xs font-sans font-semibold uppercase tracking-[0.25em] text-gold-500 mb-5">
            <span className="w-6 h-px bg-gold-500" /> Join Our Family <span className="w-6 h-px bg-gold-500" />
          </motion.span>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0, transition: { delay: 0.35, duration: 0.8 } }}
            className="font-serif text-5xl sm:text-6xl lg:text-7xl text-cream-100">
            Build Your Career at<br /><span className="text-gold-gradient">Aurum Grill</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0, transition: { delay: 0.5 } }}
            className="font-sans text-base text-muted-400 max-w-xl mx-auto mt-4">
            We hire passionate, dedicated professionals who share our obsession with quality and hospitality.
          </motion.p>
        </div>
      </section>

      {/* Culture */}
      <section className="py-20 bg-dark-900">
        <div className="section-inner">
          <div className="mb-12">
            <SectionHeader eyebrow="Life at Aurum" title="Why Work With Us" subtitle="More than a job — a community of culinary artists who challenge each other to reach greatness." />
          </div>
          <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {cultureValues.map(({ icon, title, description }) => {
              const Icon = iconMap[icon] ?? Star
              return (
                <motion.div key={title} variants={fadeUp} className="glass-card rounded-xl p-5 border-gold-glow hover:shadow-gold transition-all duration-300 text-center">
                  <div className="w-12 h-12 rounded-xl bg-gold-500/10 border border-gold-500/20 flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-6 h-6 text-gold-500" />
                  </div>
                  <h3 className="font-serif text-base text-cream-100 mb-2">{title}</h3>
                  <p className="font-sans text-xs text-muted-400 leading-relaxed">{description}</p>
                </motion.div>
              )
            })}
          </motion.div>
          <div className="mt-10 grid sm:grid-cols-3 gap-4">
            {['/assets/images/25.jpg', '/assets/images/03.jpg', '/assets/images/26.jpg'].map((src) => (
              <div key={src} className="rounded-xl overflow-hidden aspect-video border border-gold-500/10">
                <img src={src} alt="Aurum Grill team at work" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Job Listings */}
      <section className="py-16 bg-dark-800">
        <div className="section-inner">
          <div className="mb-10">
            <SectionHeader eyebrow="Open Positions" title="Current Opportunities" subtitle="We are always looking for extraordinary talent. See what's available today." />
          </div>
          <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }} className="space-y-3">
            {jobListings.map((job) => (
              <motion.div key={job.id} variants={fadeUp} className="glass-card rounded-xl border-gold-glow overflow-hidden">
                <button
                  onClick={() => setOpen(open === job.id ? null : job.id)}
                  className="w-full p-5 flex items-start sm:items-center justify-between gap-4 text-left"
                >
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <h3 className="font-serif text-base text-cream-100">{job.title}</h3>
                      <span className="tag-gold">{job.type}</span>
                    </div>
                    <div className="flex flex-wrap gap-3">
                      <span className="flex items-center gap-1 font-sans text-xs text-muted-400"><Briefcase className="w-3 h-3" />{job.department}</span>
                      <span className="flex items-center gap-1 font-sans text-xs text-muted-400"><MapPin className="w-3 h-3" />{job.location}</span>
                      {job.salary && <span className="flex items-center gap-1 font-sans text-xs text-gold-500"><Clock className="w-3 h-3" />{job.salary}</span>}
                    </div>
                  </div>
                  <ChevronDown className={`w-5 h-5 text-muted-400 shrink-0 transition-transform duration-300 ${open === job.id ? 'rotate-180' : ''}`} />
                </button>
                {open === job.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1, transition: { duration: 0.3 } }}
                    exit={{ height: 0, opacity: 0 }}
                    className="border-t border-dark-600 p-5"
                  >
                    <p className="font-sans text-sm text-muted-400 leading-relaxed mb-4">{job.description}</p>
                    <h4 className="font-serif text-sm text-cream-200 mb-2">Requirements</h4>
                    <ul className="space-y-1.5 mb-5">
                      {job.requirements.map((r) => (
                        <li key={r} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-gold-500 mt-0.5 shrink-0" />
                          <span className="font-sans text-xs text-muted-400">{r}</span>
                        </li>
                      ))}
                    </ul>
                    <a href="mailto:careers@aurumgrill.com" className="btn-gold text-sm px-5 py-2.5 inline-flex">
                      Apply for This Role
                    </a>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </motion.div>
          <div className="mt-8 text-center">
            <p className="font-sans text-sm text-muted-400 mb-3">Don't see the right role? Send us your CV anyway.</p>
            <a href="mailto:careers@aurumgrill.com" className="btn-outline inline-flex">careers@aurumgrill.com</a>
          </div>
        </div>
      </section>
    </>
  )
}
