import { motion } from 'framer-motion'
import SectionHeader from '../common/SectionHeader'
import { motionEase } from '../../config/theme.config'
import { images } from '../../config/template.config'

const steps = [
  { n: '01', title: 'Selection', text: 'We hand-pick whole, ripe fruit and vegetables from trusted local growers each dawn.', color: '#EC1C64' },
  { n: '02', title: 'Wash & Prep', text: 'Everything is triple-washed and prepped by hand — no shortcuts, no fillers.', color: '#FF7A18' },
  { n: '03', title: 'Cold Press', text: 'A slow hydraulic press crushes and squeezes — no heat, no oxidation, maximum nutrients.', color: '#97D700' },
  { n: '04', title: 'Bottle Fresh', text: 'Pressed straight into glass, sealed, chilled and on the shelf within the hour.', color: '#8A3FFC' },
]

export default function ProcessSection() {
  return (
    <section className="section bg-plum-800 text-coconut-50">
      <div className="container-viva">
        <SectionHeader
          eyebrow="From field to bottle"
          align="center"
          title={<span className="text-coconut-50">How we make every <span className="rainbow-text">drop</span></span>}
          intro={<span className="text-white/60">No concentrate, no powders, no heat. Just four honest steps between the field and your glass.</span>}
        />

        <div className="mt-12 overflow-hidden rounded-[2rem] border border-white/10">
          <img src={images.process} alt="The Vivid cold-press process" className="h-64 w-full object-cover sm:h-80" />
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, ease: motionEase, delay: i * 0.08 }}
              className="relative rounded-2xl border border-white/10 bg-white/5 p-6"
            >
              <span className="font-display text-4xl font-extrabold" style={{ color: s.color }}>{s.n}</span>
              <h4 className="mt-3 font-display text-xl font-bold text-coconut-50">{s.title}</h4>
              <p className="mt-2 text-sm leading-relaxed text-white/60">{s.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
