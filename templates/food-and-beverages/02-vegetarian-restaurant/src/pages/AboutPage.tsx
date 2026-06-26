import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Sprout, MapPin, Recycle, HeartHandshake } from 'lucide-react'
import SEO from '@/components/common/SEO'
import PageHero from '@/components/common/PageHero'
import SectionHeader from '@/components/common/SectionHeader'
import { team } from '@/data/team.data'
import { site, images } from '@/config/template.config'
import { motionEase } from '@/config/theme.config'

const values = [
  { Icon: Sprout, title: 'Seasonal first', text: 'The land writes our menu. We cook what is fresh, now.' },
  { Icon: MapPin, title: 'Hyper-local', text: 'Over forty farm partners within a day’s drive.' },
  { Icon: Recycle, title: 'Zero-waste', text: 'Every scrap is used, then returned to the soil.' },
  { Icon: HeartHandshake, title: 'Genuine care', text: 'Hospitality is a craft we practise every service.' },
]

export default function AboutPage() {
  return (
    <>
      <SEO title="Our Story" description="The story behind Verdant — a farm-to-table pure-vegetarian kitchen in Bengaluru." />
      <PageHero
        eyebrow="Our Story"
        title="Rooted in something real"
        subtitle="A plant-forward kitchen built on soil, season and slow craft."
        image={images.aboutMain}
      />

      {/* intro */}
      <section className="section-inner py-24 grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.7, ease: motionEase }}
        >
          <span className="eyebrow mb-4"><span className="w-6 h-px bg-leaf-500/60" /> Since {site.established}</span>
          <h2 className="font-display text-4xl md:text-5xl font-semibold text-forest-800 leading-[1.1] mt-3">
            A restaurant that <span className="italic text-clay-500">starts in the soil</span>
          </h2>
          <div className="prose-veg mt-6 space-y-4">
            <p>{site.name} was born from a frustration: that vegetarian dining was so often an afterthought. We set out to build the opposite — a place where vegetables are the headline act, not the supporting cast.</p>
            <p>We buy direct from small farms, change the menu with the seasons, and cook over fire and time. The result is food that tastes alive, served in a room full of light and green.</p>
          </div>
        </motion.div>
        <motion.div
          className="grid grid-cols-2 gap-4"
          initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.7, ease: motionEase, delay: 0.1 }}
        >
          <img src="/assets/images/33.jpg" alt="Fresh herbs" className="rounded-3xl object-cover aspect-[3/4] w-full shadow-soft" loading="lazy" />
          <img src="/assets/images/22.jpg" alt="Kitchen at work" className="rounded-3xl object-cover aspect-[3/4] w-full mt-8 shadow-soft" loading="lazy" />
        </motion.div>
      </section>

      {/* values */}
      <section className="bg-cream-200/60 py-24">
        <div className="section-inner">
          <SectionHeader eyebrow="What guides us" title={<>The principles on <span className="italic text-clay-500">every plate</span></>} />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-14">
            {values.map((v, i) => (
              <motion.div key={v.title} className="card-organic p-7"
                initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.6, ease: motionEase, delay: i * 0.08 }}>
                <span className="grid place-items-center w-12 h-12 rounded-2xl bg-leaf-500/12 text-forest-600 mb-5"><v.Icon size={22} /></span>
                <h3 className="font-display text-xl font-semibold text-forest-800">{v.title}</h3>
                <p className="font-sans text-sm text-muted-500 leading-relaxed mt-2.5">{v.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* team */}
      <section className="section-inner py-24">
        <SectionHeader eyebrow="The People" title={<>Hands that <span className="italic text-clay-500">grow the table</span></>} />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-14">
          {team.map((m, i) => (
            <motion.div key={m.id} className="group text-center"
              initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.6, ease: motionEase, delay: i * 0.08 }}>
              <div className="rounded-3xl overflow-hidden aspect-[4/5] shadow-soft">
                <img src={m.image} alt={m.name} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <h3 className="font-display text-lg font-semibold text-forest-800 mt-4">{m.name}</h3>
              <p className="font-sans text-xs uppercase tracking-wider text-clay-500 mt-1">{m.role}</p>
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-12">
          <Link to="/team" className="btn-outline group">Meet the full team <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" /></Link>
        </div>
      </section>
    </>
  )
}
