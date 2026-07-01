import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'
import SEO from '../components/common/SEO'
import PageHero from '../components/common/PageHero'
import SectionHeader from '../components/common/SectionHeader'
import { crew } from '../data/team.data'
import { motionEase } from '../config/theme.config'
import { images } from '../config/template.config'

export default function TeamPage() {
  return (
    <>
      <SEO title="The Crew" description="Meet the people who press, blend and pour your juice every morning at Vivid." />
      <PageHero eyebrow="The crew" title="The people behind the press" subtitle="Early risers, fruit nerds and the friendliest faces in Indiranagar." image={images.interiorWide} crumb="Crew" />

      <section className="section">
        <div className="container-viva">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {crew.map((m, i) => (
              <motion.div
                key={m.id}
                initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.55, ease: motionEase, delay: i * 0.07 }}
                className="card card-hover group overflow-hidden"
              >
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img src={m.image} alt={m.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-x-0 bottom-0 translate-y-2 bg-gradient-to-t from-plum-900/90 to-transparent p-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    <p className="flex items-center gap-1.5 text-xs text-white/90"><Sparkles className="h-3.5 w-3.5 text-sunny-400" /> {m.funFact}</p>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-display text-lg font-bold text-plum-ink">{m.name}</h3>
                  <p className="text-sm font-semibold text-berry-600">{m.role}</p>
                  <p className="mt-2 text-sm leading-relaxed text-ash-500">{m.bio}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* join */}
          <div className="mt-14 overflow-hidden rounded-[2rem] bg-tang-grad px-8 py-12 text-center text-white sm:px-12">
            <SectionHeader align="center" title={<span className="text-coconut-50">Want to join the crew?</span>} intro={<span className="text-white/85">We’re always looking for early risers who love good juice and good people.</span>} className="mx-auto" />
            <Link to="/careers" className="btn mt-6 bg-white px-7 py-3.5 text-tangerine-600 hover:-translate-y-0.5">See open roles <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>
    </>
  )
}
