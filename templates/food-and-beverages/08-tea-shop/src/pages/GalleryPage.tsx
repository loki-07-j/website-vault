import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import SEO from '../components/common/SEO'
import PageHero from '../components/common/PageHero'
import { motionEase } from '../config/theme.config'

type Cat = 'All' | 'Interiors' | 'The Tea' | 'The Ritual' | 'People'

interface Shot { src: string; cat: Exclude<Cat, 'All'>; tall?: boolean }

const shots: Shot[] = [
  { src: '/assets/images/04.jpg', cat: 'The Ritual', tall: true },
  { src: '/assets/images/30.jpg', cat: 'Interiors' },
  { src: '/assets/images/25.jpg', cat: 'The Tea' },
  { src: '/assets/images/08.jpg', cat: 'People' },
  { src: '/assets/images/01.jpg', cat: 'The Ritual' },
  { src: '/assets/images/05.jpg', cat: 'Interiors', tall: true },
  { src: '/assets/images/16.jpg', cat: 'The Ritual' },
  { src: '/assets/images/26.jpg', cat: 'The Tea' },
  { src: '/assets/images/27.jpg', cat: 'People' },
  { src: '/assets/images/31.jpg', cat: 'Interiors' },
  { src: '/assets/images/10.jpg', cat: 'The Tea', tall: true },
  { src: '/assets/images/17.jpg', cat: 'The Ritual' },
  { src: '/assets/images/15.jpg', cat: 'People' },
  { src: '/assets/images/32.jpg', cat: 'Interiors' },
  { src: '/assets/images/24.jpg', cat: 'The Tea' },
  { src: '/assets/images/09.jpg', cat: 'People', tall: true },
  { src: '/assets/images/22.jpg', cat: 'The Tea' },
  { src: '/assets/images/33.jpg', cat: 'Interiors' },
]

const cats: Cat[] = ['All', 'Interiors', 'The Tea', 'The Ritual', 'People']

export default function GalleryPage() {
  const [cat, setCat] = useState<Cat>('All')
  const [active, setActive] = useState<number | null>(null)

  const list = useMemo(() => (cat === 'All' ? shots : shots.filter(s => s.cat === cat)), [cat])

  const move = (dir: number) => {
    if (active === null) return
    setActive((active + dir + list.length) % list.length)
  }

  return (
    <>
      <SEO title="Gallery" description="Inside Amara Tea House — interiors, tea, the brewing ritual and the people who make it." image="/assets/images/30.jpg" />
      <PageHero
        eyebrow="A look inside"
        title="The Gallery"
        subtitle="The room, the leaf, the ritual and the people — a few frames from a slow afternoon at Amara."
        image="/assets/images/05.jpg"
        crumb="Gallery"
      />

      <section className="section">
        <div className="container-amara">
          <div className="flex flex-wrap gap-2.5">
            {cats.map(c => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={`rounded-full border px-5 py-2.5 font-sans text-sm transition-all ${
                  cat === c ? 'border-jade-400 bg-jade-500/15 text-jade-200' : 'border-ink-600 text-sage-400 hover:border-jade-500/40 hover:text-porcelain-200'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <motion.div layout className="mt-10 columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5">
            {list.map((s, i) => (
              <motion.button
                layout
                key={s.src}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, ease: motionEase, delay: (i % 6) * 0.05 }}
                onClick={() => setActive(i)}
                className="group relative block w-full overflow-hidden rounded-2xl border border-ink-600"
              >
                <img
                  src={s.src}
                  alt={s.cat}
                  loading="lazy"
                  className={`w-full object-cover transition-transform duration-700 group-hover:scale-105 ${s.tall ? 'aspect-[3/4]' : 'aspect-[4/3]'}`}
                />
                <div className="absolute inset-0 bg-ink-950/0 transition-colors duration-300 group-hover:bg-ink-950/30" />
                <span className="absolute bottom-3 left-3 chip opacity-0 transition-opacity group-hover:opacity-100">{s.cat}</span>
              </motion.button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* lightbox */}
      <AnimatePresence>
        {active !== null && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-ink-950/95 p-4 backdrop-blur"
            onClick={() => setActive(null)}
          >
            <button className="absolute right-5 top-5 flex h-12 w-12 items-center justify-center rounded-full border border-ink-500 text-porcelain-100 hover:border-jade-400" aria-label="Close">
              <X className="h-5 w-5" />
            </button>
            <button onClick={e => { e.stopPropagation(); move(-1) }} className="absolute left-4 flex h-12 w-12 items-center justify-center rounded-full border border-ink-500 text-porcelain-100 hover:border-jade-400 sm:left-8" aria-label="Previous">
              <ChevronLeft className="h-6 w-6" />
            </button>
            <motion.img
              key={list[active].src}
              initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35, ease: motionEase }}
              src={list[active].src}
              alt={list[active].cat}
              onClick={e => e.stopPropagation()}
              className="max-h-[85vh] max-w-[90vw] rounded-2xl border border-ink-500 object-contain"
            />
            <button onClick={e => { e.stopPropagation(); move(1) }} className="absolute right-4 flex h-12 w-12 items-center justify-center rounded-full border border-ink-500 text-porcelain-100 hover:border-jade-400 sm:right-8" aria-label="Next">
              <ChevronRight className="h-6 w-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
