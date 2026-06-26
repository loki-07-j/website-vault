import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import SectionHeader from '@/components/common/SectionHeader'
import { featuredMenu } from '@/data/menu.data'
import { motionEase } from '@/config/theme.config'

export default function SignatureBiryanis() {
  return (
    <section className="section-inner py-24 lg:py-32">
      <SectionHeader
        eyebrow="Chef’s Crown"
        title={<>The handis worth <span className="text-saffron-grad">the wait</span></>}
        subtitle="A taste of our most-loved plates — sealed, slow-cooked and served with ceremony."
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-14">
        {featuredMenu.map((item, i) => (
          <motion.div key={item.id} className="group card-ember overflow-hidden flex flex-col"
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.6, ease: motionEase, delay: i * 0.08 }}>
            <div className="relative aspect-[4/3] overflow-hidden">
              <img src={item.image} alt={item.name} loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(12,6,4,0.6), transparent 55%)' }} />
              <span className="absolute top-3 left-3 tag">Signature</span>
            </div>
            <div className="p-5 flex flex-col flex-1">
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-display text-lg text-cream-100 leading-snug">{item.name}</h3>
                <span className="font-sans text-sm font-bold text-saffron-400 shrink-0">{item.price}</span>
              </div>
              <p className="font-sans text-[13px] text-muted-400 leading-relaxed mt-2">{item.description}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="text-center mt-14">
        <Link to="/menu" className="btn-saffron group">
          See the Full Menu <ArrowRight size={17} className="group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </section>
  )
}
