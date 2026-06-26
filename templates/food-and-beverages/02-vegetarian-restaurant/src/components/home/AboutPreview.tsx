import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Leaf, Sun, Recycle } from 'lucide-react'
import { images, site } from '@/config/template.config'
import { motionEase } from '@/config/theme.config'

const points = [
  { Icon: Leaf, label: 'Heirloom & organic produce' },
  { Icon: Sun, label: 'Cooked fresh, twice daily' },
  { Icon: Recycle, label: 'A true zero-waste kitchen' },
]

export default function AboutPreview() {
  return (
    <section className="section-inner py-24 lg:py-32">
      <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
        {/* images */}
        <motion.div
          className="relative"
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }} transition={{ duration: 0.8, ease: motionEase }}
        >
          <div className="rounded-[2rem] overflow-hidden shadow-card aspect-[4/5]">
            <img src={images.aboutMain} alt="Inside the Verdant dining room" className="w-full h-full object-cover" loading="lazy" />
          </div>
          <div className="absolute -bottom-8 -right-4 sm:-right-8 w-40 sm:w-52 aspect-square rounded-[1.5rem] overflow-hidden border-4 border-cream-100 shadow-lift hidden xs:block">
            <img src={images.aboutInset} alt="Fresh herbs and produce" className="w-full h-full object-cover" loading="lazy" />
          </div>
          {/* badge */}
          <div className="absolute -top-5 -left-3 sm:-left-5 glass-cream rounded-2xl px-4 py-3 shadow-soft">
            <p className="font-display text-2xl font-semibold text-forest-700 leading-none">Est. {site.established}</p>
            <p className="font-sans text-[10px] uppercase tracking-[0.16em] text-muted-500 mt-1">Pure Vegetarian</p>
          </div>
        </motion.div>

        {/* text */}
        <motion.div
          initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }} transition={{ duration: 0.7, ease: motionEase, delay: 0.1 }}
        >
          <span className="eyebrow mb-4"><span className="w-6 h-px bg-leaf-500/60" /> Our Story</span>
          <h2 className="font-display text-4xl md:text-5xl font-semibold text-forest-800 leading-[1.08] mt-3">
            Garden to table, <span className="italic text-clay-500">every single day</span>
          </h2>
          <p className="font-sans text-base text-muted-500 leading-relaxed mt-6">
            {site.name} began with a simple belief — that vegetables, treated with real care, can be the most exciting food on the table. We work hand-in-hand with local farms, let the seasons write our menu, and cook with patience over fire and time.
          </p>
          <p className="font-sans text-base text-muted-500 leading-relaxed mt-4">
            No shortcuts, no compromise. Just honest, plant-forward cooking served in a room full of light and green.
          </p>

          <ul className="mt-8 space-y-3.5">
            {points.map(({ Icon, label }) => (
              <li key={label} className="flex items-center gap-3">
                <span className="grid place-items-center w-9 h-9 rounded-full bg-leaf-500/12 text-forest-600 shrink-0">
                  <Icon size={16} />
                </span>
                <span className="font-sans text-[15px] text-ink-700">{label}</span>
              </li>
            ))}
          </ul>

          <Link to="/about" className="btn-ghost mt-9 text-base group">
            Read our full story
            <ArrowRight size={17} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
