import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import SectionHeader from '@/components/common/SectionHeader'
import { featuredMenu } from '@/data/menu.data'
import { motionEase } from '@/config/theme.config'

export default function FeaturedMenu() {
  return (
    <section className="bg-cream-200/60 py-24 lg:py-32">
      <div className="section-inner">
        <SectionHeader
          eyebrow="Chef’s Selection"
          title={<>The dishes our <span className="italic text-clay-500">guests return for</span></>}
          subtitle="A small taste of the menu — seasonal signatures plated with intention."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-14">
          {featuredMenu.map((item, i) => (
            <motion.div
              key={item.id}
              className="group card-organic overflow-hidden flex flex-col"
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, ease: motionEase, delay: i * 0.08 }}
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img src={item.image} alt={item.name} loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <span className="absolute top-3 left-3 tag bg-cream-50/90 backdrop-blur text-forest-700 border-transparent">
                  Signature
                </span>
              </div>
              <div className="p-5 flex flex-col flex-1">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-lg font-semibold text-forest-800 leading-snug">{item.name}</h3>
                  <span className="font-sans text-sm font-semibold text-clay-500 shrink-0">{item.price}</span>
                </div>
                <p className="font-sans text-[13px] text-muted-500 leading-relaxed mt-2">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-14">
          <Link to="/menu" className="btn-forest group">
            View the Full Menu
            <ArrowRight size={17} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  )
}
