import { motion } from 'framer-motion'
import SectionHeader from '../common/SectionHeader'
import { motionEase } from '../../config/theme.config'

const rainbow = [
  { color: '#EC1C64', label: 'Reds & Pinks', note: 'Beetroot, watermelon, strawberry', good: 'Heart & circulation' },
  { color: '#FF7A18', label: 'Oranges', note: 'Carrot, orange, mango', good: 'Immunity & skin' },
  { color: '#FFC107', label: 'Yellows', note: 'Pineapple, turmeric, lemon', good: 'Energy & glow' },
  { color: '#97D700', label: 'Greens', note: 'Kale, spinach, cucumber', good: 'Detox & minerals' },
  { color: '#8A3FFC', label: 'Purples', note: 'Açaí, blueberry, grape', good: 'Antioxidants' },
]

export default function BenefitsSection() {
  return (
    <section className="section">
      <div className="container-viva">
        <SectionHeader
          align="center"
          eyebrow="Why drink the rainbow"
          title={<>Every colour does a <span className="berry-text">different job</span></>}
          intro="It’s not just pretty. Each colour family carries its own crew of nutrients — so we build a menu that spans the whole spectrum."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {rainbow.map((r, i) => (
            <motion.div
              key={r.label}
              initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, ease: motionEase, delay: i * 0.07 }}
              className="group overflow-hidden rounded-3xl border border-coconut-200 bg-white p-6 text-center transition-all hover:-translate-y-1.5 hover:shadow-pop"
            >
              <span
                className="mx-auto flex h-16 w-16 items-center justify-center rounded-blob transition-transform duration-500 group-hover:scale-110"
                style={{ background: r.color }}
              >
                <span className="h-5 w-5 rounded-full bg-white/70" />
              </span>
              <h4 className="mt-4 font-display text-lg font-bold text-plum-ink">{r.label}</h4>
              <p className="mt-1 text-xs text-ash-400">{r.note}</p>
              <p className="mt-3 text-sm font-semibold" style={{ color: r.color }}>{r.good}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
