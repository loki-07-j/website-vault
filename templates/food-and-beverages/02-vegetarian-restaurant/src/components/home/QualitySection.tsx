import { motion } from 'framer-motion'
import { Sprout, MapPin, Recycle, HeartHandshake } from 'lucide-react'
import { images } from '@/config/template.config'
import { motionEase } from '@/config/theme.config'

const values = [
  { Icon: Sprout, title: 'Grown, not shipped', text: 'Heirloom, organic produce picked at its peak — never frozen, never flown halfway across the world.' },
  { Icon: MapPin, title: '40+ local farms', text: 'We partner directly with small growers across Karnataka, so your plate supports real families.' },
  { Icon: Recycle, title: 'Zero-waste kitchen', text: 'Peels, stems and trimmings all find a purpose. What can’t be cooked is composted back to the soil.' },
  { Icon: HeartHandshake, title: 'Cooked with care', text: 'Slow fire, gentle hands and time — the three ingredients no supplier can deliver.' },
]

export default function QualitySection() {
  return (
    <section className="relative py-24 lg:py-32 overflow-hidden bg-forest-900 text-cream-100">
      {/* faint produce texture */}
      <div className="absolute inset-0 opacity-[0.10]">
        <img src={images.qualityBg} alt="" className="w-full h-full object-cover" aria-hidden />
      </div>
      <div className="absolute inset-0 bg-forest-900/80" />

      <div className="section-inner relative">
        <motion.div
          className="text-center max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.7, ease: motionEase }}
        >
          <span className="eyebrow justify-center text-sage-300 mb-4">
            <span className="w-6 h-px bg-sage-500/60" /> Why Verdant
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-semibold text-cream-50 leading-[1.1] mt-3">
            Luxury, measured in <span className="italic text-sage-300">freshness</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
          {values.map((v, i) => (
            <motion.div
              key={v.title}
              className="rounded-3xl p-7 bg-cream-50/5 border border-cream-100/10 backdrop-blur-sm"
              initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, ease: motionEase, delay: i * 0.08 }}
            >
              <span className="grid place-items-center w-12 h-12 rounded-2xl bg-sage-500/20 text-sage-300 mb-5">
                <v.Icon size={22} />
              </span>
              <h3 className="font-display text-xl font-semibold text-cream-50">{v.title}</h3>
              <p className="font-sans text-sm text-cream-200/70 leading-relaxed mt-2.5">{v.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
