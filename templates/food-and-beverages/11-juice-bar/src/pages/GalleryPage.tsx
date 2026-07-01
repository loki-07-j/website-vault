import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import SEO from '../components/common/SEO'
import PageHero from '../components/common/PageHero'
import { images as cfg } from '../config/template.config'

const gallery = [
  '02', '13', '03', '15', '08', '06',
  '12', '19', '14', '07', '22', '04',
  '17', '21', '16', '18', '23', '01',
].map(n => `/assets/images/${n}.jpg`)

/* simple varied spans for a masonry feel */
const spans = ['', 'row-span-2', '', '', 'row-span-2', '', '', '', 'row-span-2', '', '', '']

export default function GalleryPage() {
  const [active, setActive] = useState<string | null>(null)

  return (
    <>
      <SEO title="Gallery" description="A splash of colour — inside the Vivid juicery, our blends and the people who make them." />
      <PageHero eyebrow="Gallery" title="A splash of colour" subtitle="The juices, the bar and the people. Tap any photo to take a closer look." image={cfg.hero} crumb="Gallery" />

      <section className="section">
        <div className="container-viva">
          <div className="grid auto-rows-[200px] grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {gallery.map((src, i) => (
              <motion.button
                key={src}
                onClick={() => setActive(src)}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: (i % 4) * 0.05 }}
                className={`group relative overflow-hidden rounded-3xl ${spans[i % spans.length]}`}
              >
                <img src={src} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-plum-900/0 transition-colors group-hover:bg-plum-900/20" />
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* lightbox */}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-plum-900/90 p-4 backdrop-blur-sm"
          >
            <button aria-label="Close" className="absolute right-5 top-5 flex h-12 w-12 items-center justify-center rounded-full border border-white/20 text-white hover:border-berry-400">
              <X className="h-5 w-5" />
            </button>
            <motion.img
              initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
              src={active} alt="" className="max-h-[85vh] max-w-[92vw] rounded-2xl object-contain shadow-2xl"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
