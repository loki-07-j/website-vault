import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Quote, Star, ChevronLeft, ChevronRight } from 'lucide-react'
import { testimonials } from '../../data/testimonials.data'
import { motionEase } from '../../config/theme.config'

export default function TestimonialsSection() {
  const [i, setI] = useState(0)
  const t = testimonials[i]
  const go = (dir: number) => setI(prev => (prev + dir + testimonials.length) % testimonials.length)

  return (
    <section className="section relative overflow-hidden bg-ink-950/40">
      <div className="container-amara">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          {/* portrait */}
          <div className="relative mx-auto w-full max-w-sm">
            <AnimatePresence mode="wait">
              <motion.div
                key={t.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.5, ease: motionEase }}
                className="overflow-hidden rounded-[2rem] border border-ink-600"
              >
                <img src={t.image} alt={t.name} className="aspect-[4/5] w-full object-cover" loading="lazy" />
              </motion.div>
            </AnimatePresence>
            <div className="absolute -right-3 -top-3 flex h-14 w-14 items-center justify-center rounded-full bg-jade-grad text-ink-950 shadow-glow">
              <Quote className="h-6 w-6" />
            </div>
          </div>

          {/* quote */}
          <div>
            <span className="eyebrow">Guest Book</span>
            <h2 className="mt-5 text-3xl sm:text-4xl leading-tight text-balance">Loved over many slow afternoons.</h2>

            <AnimatePresence mode="wait">
              <motion.blockquote
                key={t.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.45, ease: motionEase }}
                className="mt-7"
              >
                <div className="flex gap-1 text-honey-400">
                  {Array.from({ length: t.rating }).map((_, s) => <Star key={s} className="h-4 w-4 fill-current" />)}
                </div>
                <p className="mt-4 font-display text-2xl leading-relaxed text-porcelain-100/90 sm:text-[1.7rem]">
                  “{t.quote}”
                </p>
                <footer className="mt-6">
                  <p className="font-sans text-base font-medium text-jade-300">{t.name}</p>
                  <p className="text-sm text-sage-500">{t.role}</p>
                </footer>
              </motion.blockquote>
            </AnimatePresence>

            <div className="mt-9 flex items-center gap-4">
              <button onClick={() => go(-1)} aria-label="Previous" className="flex h-11 w-11 items-center justify-center rounded-full border border-ink-500 text-porcelain-100 transition-colors hover:border-jade-400 hover:text-jade-300">
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button onClick={() => go(1)} aria-label="Next" className="flex h-11 w-11 items-center justify-center rounded-full border border-ink-500 text-porcelain-100 transition-colors hover:border-jade-400 hover:text-jade-300">
                <ChevronRight className="h-5 w-5" />
              </button>
              <div className="ml-2 flex gap-1.5">
                {testimonials.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setI(idx)}
                    aria-label={`Testimonial ${idx + 1}`}
                    className={`h-1.5 rounded-full transition-all ${idx === i ? 'w-7 bg-jade-500' : 'w-2.5 bg-ink-500'}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
