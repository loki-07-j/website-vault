import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import SEO from '@/components/common/SEO'
import PageHero from '@/components/common/PageHero'

const shots = [1,3,4,8,12,16,18,20,22,24,29,31,33,36,5,7,9,11,13,17,25,27]
  .map(n => `/assets/images/${String(n).padStart(2, '0')}.jpg`)

export default function GalleryPage() {
  const [active, setActive] = useState<string | null>(null)

  return (
    <>
      <SEO title="Gallery" description="A look inside Verdant — our dishes, our room and our kitchen." />
      <PageHero eyebrow="Gallery" title="A feast for the eyes" subtitle="Moments from the kitchen, the farm and the table." image="/assets/images/16.jpg" />

      <section className="section-inner py-20">
        <div className="columns-2 md:columns-3 lg:columns-4 gap-4 [column-fill:_balance]">
          {shots.map((src, i) => (
            <motion.button
              key={src + i}
              onClick={() => setActive(src)}
              className="mb-4 block w-full overflow-hidden rounded-2xl shadow-soft group"
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.5, delay: (i % 6) * 0.05 }}
            >
              <img src={src} alt="Verdant gallery" loading="lazy"
                className="w-full object-cover transition-transform duration-700 group-hover:scale-105" />
            </motion.button>
          ))}
        </div>
      </section>

      <AnimatePresence>
        {active && (
          <motion.div
            className="fixed inset-0 z-50 grid place-items-center bg-forest-900/85 backdrop-blur-sm p-4"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
          >
            <button className="absolute top-5 right-5 grid place-items-center w-11 h-11 rounded-full glass-cream text-forest-800" aria-label="Close">
              <X size={20} />
            </button>
            <motion.img
              src={active} alt="Verdant gallery"
              className="max-h-[85vh] max-w-[92vw] rounded-2xl shadow-lift object-contain"
              initial={{ scale: 0.92, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.92, opacity: 0 }}
              onClick={e => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
