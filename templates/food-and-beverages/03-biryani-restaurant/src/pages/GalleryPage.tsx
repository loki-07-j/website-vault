import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import SEO from '@/components/common/SEO'
import PageHero from '@/components/common/PageHero'

const shots = [1,10,27,5,18,20,23,15,2,3,4,6,7,8,11,14,16,21,24,25,26,28]
  .map(n => `/assets/images/${String(n).padStart(2, '0')}.jpg`)

export default function GalleryPage() {
  const [active, setActive] = useState<string | null>(null)
  return (
    <>
      <SEO title="Gallery" description="A look inside Zafraan — the handis, the coal, the spread and the room." />
      <PageHero eyebrow="Gallery" title="A feast for the eyes" subtitle="The fire, the steam and the spread — moments from Zafraan." image="/assets/images/27.jpg" />

      <section className="section-inner py-20">
        <div className="columns-2 md:columns-3 lg:columns-4 gap-4 [column-fill:_balance]">
          {shots.map((src, i) => (
            <motion.button key={src + i} onClick={() => setActive(src)}
              className="mb-4 block w-full overflow-hidden rounded-2xl shadow-ember group border border-char-500/40"
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.5, delay: (i % 6) * 0.05 }}>
              <img src={src} alt="Zafraan gallery" loading="lazy" className="w-full object-cover transition-transform duration-700 group-hover:scale-105" />
            </motion.button>
          ))}
        </div>
      </section>

      <AnimatePresence>
        {active && (
          <motion.div className="fixed inset-0 z-50 grid place-items-center bg-char-900/90 backdrop-blur-sm p-4"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setActive(null)}>
            <button className="absolute top-5 right-5 grid place-items-center w-11 h-11 rounded-full glass-spice text-cream-100" aria-label="Close"><X size={20} /></button>
            <motion.img src={active} alt="Zafraan gallery" className="max-h-[85vh] max-w-[92vw] rounded-2xl shadow-plate object-contain"
              initial={{ scale: 0.92, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.92, opacity: 0 }} onClick={e => e.stopPropagation()} />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
