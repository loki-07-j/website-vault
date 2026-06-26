import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import SEO from '@/components/common/SEO'
import PageHero from '@/components/common/PageHero'
import { team } from '@/data/team.data'
import { motionEase } from '@/config/theme.config'

export default function TeamPage() {
  return (
    <>
      <SEO title="Our Team" description="Meet the chefs and hosts behind Verdant." />
      <PageHero eyebrow="The People" title="The hands behind the harvest" subtitle="A small, devoted team who treat every vegetable — and every guest — with care." image="/assets/images/31.jpg" />

      <section className="section-inner py-24">
        <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {team.map((m, i) => (
            <motion.div
              key={m.id}
              className="group card-organic overflow-hidden flex flex-col sm:flex-row"
              initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }} transition={{ duration: 0.6, ease: motionEase, delay: i * 0.08 }}
            >
              <div className="sm:w-2/5 aspect-[4/5] sm:aspect-auto overflow-hidden">
                <img src={m.image} alt={m.name} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="p-6 sm:w-3/5 flex flex-col justify-center">
                <h3 className="font-display text-2xl font-semibold text-forest-800">{m.name}</h3>
                <p className="font-sans text-xs uppercase tracking-wider text-clay-500 mt-1">{m.role}</p>
                <p className="font-sans text-sm text-muted-500 leading-relaxed mt-3">{m.bio}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-16">
          <p className="font-sans text-muted-500">Want to join the team?</p>
          <Link to="/careers" className="btn-forest mt-4 group">
            View Open Roles <ArrowRight size={17} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>
    </>
  )
}
