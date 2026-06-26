import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ZoomIn } from 'lucide-react'
import SEO from '@/components/common/SEO'
import { fadeUp, staggerContainer } from '@/hooks/useScrollReveal'

const galleryImages = [
  { src: '/assets/images/01.jpg', alt: 'Signature plated dish', category: 'Food' },
  { src: '/assets/images/02.jpg', alt: 'Luxury dining interior', category: 'Interior' },
  { src: '/assets/images/03.jpg', alt: 'Kitchen brigade at work', category: 'Kitchen' },
  { src: '/assets/images/04.jpg', alt: 'Multi-dish spread', category: 'Food' },
  { src: '/assets/images/05.jpg', alt: 'Grilled meat selection', category: 'Food' },
  { src: '/assets/images/06.jpg', alt: 'Chef plating with steam', category: 'Kitchen' },
  { src: '/assets/images/08.jpg', alt: 'Guests dining together', category: 'Experience' },
  { src: '/assets/images/12.jpg', alt: 'Braised pork dish', category: 'Food' },
  { src: '/assets/images/13.jpg', alt: 'Seared fish fillet', category: 'Food' },
  { src: '/assets/images/14.jpg', alt: 'Smoky meat platter', category: 'Food' },
  { src: '/assets/images/15.jpg', alt: 'Overhead food spread', category: 'Food' },
  { src: '/assets/images/16.jpg', alt: 'Crispy grilled chicken', category: 'Food' },
  { src: '/assets/images/22.jpg', alt: 'Private dining celebration', category: 'Events' },
  { src: '/assets/images/23.jpg', alt: 'Modern restaurant interior', category: 'Interior' },
  { src: '/assets/images/24.jpg', alt: 'Dining room with pendant lights', category: 'Interior' },
  { src: '/assets/images/26.jpg', alt: 'Service team in action', category: 'Kitchen' },
]

const categories = ['All', 'Food', 'Interior', 'Kitchen', 'Events', 'Experience']

export default function GalleryPage() {
  const [filter, setFilter] = useState('All')
  const [lightbox, setLightbox] = useState<string | null>(null)

  const filtered = filter === 'All' ? galleryImages : galleryImages.filter((i) => i.category === filter)

  return (
    <>
      <SEO
        title="Gallery"
        description="Visual tour of Aurum Grill — our stunning dishes, luxury interiors, passionate kitchen team and unforgettable dining experiences in Chennai."
        image="/assets/images/01.jpg"
      />

      {/* Page Hero */}
      <section className="relative pt-28 pb-20 lg:pt-36 lg:pb-24 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="/assets/images/27.jpg" alt="Gallery" className="w-full h-full object-cover" loading="eager" />
          <div className="absolute inset-0 page-hero-overlay" />
        </div>
        <div className="section-inner relative z-10 text-center">
          <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0, transition: { delay: 0.2 } }}
            className="inline-flex items-center gap-2 text-xs font-sans font-semibold uppercase tracking-[0.25em] text-gold-500 mb-5">
            <span className="w-6 h-px bg-gold-500" /> Visual Gallery <span className="w-6 h-px bg-gold-500" />
          </motion.span>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0, transition: { delay: 0.35, duration: 0.8 } }}
            className="font-serif text-5xl sm:text-6xl lg:text-7xl text-cream-100">
            Inside <span className="text-gold-gradient">Aurum Grill</span>
          </motion.h1>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-16 lg:py-20 bg-dark-900">
        <div className="section-inner">
          {/* Filter */}
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {categories.map((cat) => (
              <button key={cat} onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-sm font-sans text-sm font-medium transition-all duration-200 ${
                  filter === cat ? 'bg-gold-500 text-dark-900' : 'border border-dark-500 text-muted-400 hover:border-gold-600 hover:text-gold-400'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={filter}
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0 }}
              className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4"
            >
              {filtered.map((img) => (
                <motion.div
                  key={img.src}
                  variants={fadeUp}
                  className="break-inside-avoid group relative cursor-pointer rounded-xl overflow-hidden border border-gold-500/10 hover:border-gold-500/30 transition-all duration-300"
                  onClick={() => setLightbox(img.src)}
                >
                  <img src={img.src} alt={img.alt} className="w-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
                  <div className="absolute inset-0 bg-dark-950/0 group-hover:bg-dark-950/40 transition-all duration-300 flex items-center justify-center">
                    <ZoomIn className="w-8 h-8 text-gold-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-dark-950/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <p className="font-sans text-xs text-cream-200">{img.alt}</p>
                    <span className="tag-gold mt-1">{img.category}</span>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-dark-950/95 flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}
          >
            <button onClick={() => setLightbox(null)}
              className="absolute top-4 right-4 w-10 h-10 rounded-full border border-dark-500 flex items-center justify-center text-muted-400 hover:text-cream-100 transition-colors">
              <X className="w-5 h-5" />
            </button>
            <motion.img
              src={lightbox}
              alt="Gallery image"
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1, transition: { type: 'spring', stiffness: 200, damping: 25 } }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="max-w-full max-h-[85vh] object-contain rounded-xl shadow-dish"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
