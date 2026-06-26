import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Flame, Wheat, Soup } from 'lucide-react'
import { images, site } from '@/config/template.config'
import { motionEase } from '@/config/theme.config'

const points = [
  { Icon: Wheat, label: 'Aged long-grain basmati' },
  { Icon: Flame, label: 'Sealed & cooked on coal dum' },
  { Icon: Soup, label: '38 spices, ground each dawn' },
]

export default function AboutPreview() {
  return (
    <section className="section-inner py-24 lg:py-32">
      <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
        {/* images */}
        <motion.div className="relative"
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }} transition={{ duration: 0.8, ease: motionEase }}>
          <div className="overflow-hidden aspect-[4/5] shadow-plate"
            style={{ borderRadius: '46% 46% 16px 16px / 26% 26% 16px 16px', border: '1px solid rgba(233,162,59,0.28)' }}>
            <img src={images.aboutMain} alt="Inside Zafraan" className="w-full h-full object-cover" loading="lazy" />
          </div>
          <div className="absolute -bottom-7 -right-3 sm:-right-7 w-40 sm:w-52 aspect-square rounded-2xl overflow-hidden border-4 border-char-800 shadow-ember hidden xs:block">
            <img src={images.aboutInset} alt="Biryani ingredients" className="w-full h-full object-cover" loading="lazy" />
          </div>
          <div className="absolute -top-4 -left-2 sm:-left-4 glass-spice rounded-2xl px-4 py-3 border border-saffron-500/30">
            <p className="font-display text-2xl text-saffron-400 leading-none">Est. {site.established}</p>
            <p className="font-sans text-[10px] uppercase tracking-[0.16em] text-muted-500 mt-1">Old City Roots</p>
          </div>
        </motion.div>

        {/* text */}
        <motion.div
          initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }} transition={{ duration: 0.7, ease: motionEase, delay: 0.1 }}>
          <span className="eyebrow mb-4"><span className="w-7 h-px bg-saffron-500/60" /> Our Story</span>
          <h2 className="font-display text-4xl md:text-5xl text-cream-100 leading-[1.12] mt-3">
            A quarter-century <span className="text-saffron-grad">on the dum</span>
          </h2>
          <p className="font-sans text-base text-muted-400 leading-relaxed mt-6">
            {site.name} began in a narrow lane of the old city, with one handi, one fire and one stubborn belief — that real biryani cannot be rushed. Twenty-five years on, we still seal every pot by hand and cook on coal.
          </p>
          <p className="font-sans text-base text-muted-400 leading-relaxed mt-4">
            The recipes are the Nizam’s; the patience is ours. Nothing here is faster than it should be — and that is exactly the point.
          </p>

          <ul className="mt-8 space-y-3.5">
            {points.map(({ Icon, label }) => (
              <li key={label} className="flex items-center gap-3">
                <span className="grid place-items-center w-9 h-9 rounded-full bg-saffron-500/12 text-saffron-400 shrink-0"><Icon size={16} /></span>
                <span className="font-sans text-[15px] text-cream-200">{label}</span>
              </li>
            ))}
          </ul>

          <Link to="/about" className="btn-ghost mt-9 text-base group">
            Read our full story <ArrowRight size={17} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
