import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import SEO from '@/components/common/SEO'
import PageHero from '@/components/common/PageHero'
import { menu, menuCategories } from '@/data/menu.data'
import { images } from '@/config/template.config'
import { cn } from '@/utils/cn'

export default function MenuPage() {
  const [active, setActive] = useState<string>('All')
  const tabs = ['All', ...menuCategories]
  const items = active === 'All' ? menu : menu.filter(m => m.category === active)

  return (
    <>
      <SEO title="Menu" description="Explore Zafraan's royal menu — signature dum biryanis, kebabs, breads, salans and Hyderabadi sweets." />
      <PageHero eyebrow="The Menu" title="Royal by the handful" subtitle="Biryanis sealed for dum, kebabs off the coal, and sweets from the old city." image={images.spread} />

      <section className="section-inner py-20">
        <div className="flex flex-wrap justify-center gap-2.5 mb-14">
          {tabs.map(tab => (
            <button key={tab} onClick={() => setActive(tab)}
              className={cn('px-5 py-2.5 rounded-full font-sans text-sm font-semibold transition-all duration-200',
                active === tab ? 'bg-saffron-500 text-char-900 shadow-glow' : 'bg-char-700 text-cream-200 hover:bg-char-600')}>
              {tab}
            </button>
          ))}
        </div>

        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {items.map(item => (
              <motion.article key={item.id} layout
                initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="group card-ember overflow-hidden flex flex-col">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img src={item.image} alt={item.name} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  {item.signature && <span className="absolute top-3 left-3 tag">Signature</span>}
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-lg text-cream-100 leading-snug">{item.name}</h3>
                    <span className="font-sans text-sm font-bold text-saffron-400 shrink-0">{item.price}</span>
                  </div>
                  <p className="font-sans text-[13px] text-muted-400 leading-relaxed mt-2 flex-1">{item.description}</p>
                  {item.tags && <div className="flex flex-wrap gap-1.5 mt-4">{item.tags.map(t => <span key={t} className="tag">{t}</span>)}</div>}
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="text-center mt-16 card-ember p-10 max-w-2xl mx-auto">
          <h3 className="font-display text-3xl text-cream-100">Crave it already?</h3>
          <p className="font-sans text-muted-400 mt-2">Order a sealed handi to your door, or reserve a table for the full reveal.</p>
          <div className="flex flex-col xs:flex-row gap-3 justify-center mt-6">
            <Link to="/reservations" className="btn-saffron group">Order Online <ArrowRight size={17} className="group-hover:translate-x-1 transition-transform" /></Link>
            <Link to="/reservations" className="btn-outline">Reserve a Table</Link>
          </div>
        </div>
      </section>
    </>
  )
}
