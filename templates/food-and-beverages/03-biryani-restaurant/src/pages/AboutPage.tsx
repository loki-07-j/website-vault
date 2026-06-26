import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Flame, Wheat, Soup, Award } from 'lucide-react'
import SEO from '@/components/common/SEO'
import PageHero from '@/components/common/PageHero'
import SectionHeader from '@/components/common/SectionHeader'
import { team } from '@/data/team.data'
import { site, images } from '@/config/template.config'
import { motionEase } from '@/config/theme.config'

const values = [
  { Icon: Flame, title: 'Cooked on coal', text: 'Real fire, embers on the lid — never a shortcut.' },
  { Icon: Wheat, title: 'Aged basmati', text: 'Long-grain rice, matured for the perfect dum.' },
  { Icon: Soup, title: '38 fresh spices', text: 'Ground each dawn, balanced by hand and nose.' },
  { Icon: Award, title: 'Nizami recipes', text: 'Heirloom methods from the royal kitchens.' },
]

export default function AboutPage() {
  return (
    <>
      <SEO title="Our Story" description="The heritage behind Zafraan — royal Hyderabadi dum biryani since 1998." />
      <PageHero eyebrow="Our Story" title="Born in the old city" subtitle="One handi, one fire, one stubborn belief — that biryani cannot be rushed." image={images.aboutMain} />

      <section className="section-inner py-24 grid lg:grid-cols-2 gap-16 items-center">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.7, ease: motionEase }}>
          <span className="eyebrow mb-4"><span className="w-7 h-px bg-saffron-500/60" /> Since {site.established}</span>
          <h2 className="font-display text-4xl md:text-5xl text-cream-100 leading-[1.12] mt-3">From a lane <span className="text-saffron-grad">to a legacy</span></h2>
          <div className="prose-spice mt-6 space-y-4">
            <p>{site.name} opened with a single handi on a coal fire in a narrow Hyderabad lane. Word travelled the way only biryani can — by aroma. Soon a queue formed, and it never quite left.</p>
            <p>Twenty-five years later, we have grown, but the method has not changed. We still marinate overnight, seal every pot with dough, and break the crust at your table. The Nizam’s recipes, our family’s patience.</p>
          </div>
        </motion.div>
        <motion.div className="grid grid-cols-2 gap-4" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.7, ease: motionEase, delay: 0.1 }}>
          <img src="/assets/images/05.jpg" alt="Biryani ingredients" className="rounded-2xl object-cover aspect-[3/4] w-full shadow-ember" loading="lazy" />
          <img src="/assets/images/20.jpg" alt="Slow-fried birista" className="rounded-2xl object-cover aspect-[3/4] w-full mt-8 shadow-ember" loading="lazy" />
        </motion.div>
      </section>

      <section className="bg-char-900 py-24 border-y border-char-500/40">
        <div className="section-inner">
          <SectionHeader eyebrow="What we stand for" title={<>The craft in <span className="text-saffron-grad">every handi</span></>} />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-14">
            {values.map((v, i) => (
              <motion.div key={v.title} className="card-ember p-7" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.6, ease: motionEase, delay: i * 0.08 }}>
                <span className="grid place-items-center w-12 h-12 rounded-2xl bg-saffron-500/12 text-saffron-400 mb-5"><v.Icon size={22} /></span>
                <h3 className="font-display text-xl text-cream-100">{v.title}</h3>
                <p className="font-sans text-sm text-muted-400 leading-relaxed mt-2.5">{v.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-inner py-24">
        <SectionHeader eyebrow="The People" title={<>The hands behind <span className="text-saffron-grad">the dum</span></>} />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-14">
          {team.map((m, i) => (
            <motion.div key={m.id} className="group text-center" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.6, ease: motionEase, delay: i * 0.08 }}>
              <div className="rounded-2xl overflow-hidden aspect-[4/5] shadow-ember">
                <img src={m.image} alt={m.name} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <h3 className="font-display text-lg text-cream-100 mt-4">{m.name}</h3>
              <p className="font-sans text-xs uppercase tracking-wider text-saffron-400 mt-1">{m.role}</p>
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
