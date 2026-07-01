import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'
import SectionHeader from '../common/SectionHeader'
import { motionEase } from '../../config/theme.config'
import { testimonials } from '../../data/testimonials.data'

export default function TestimonialsSection() {
  return (
    <section className="section bg-coconut-100">
      <div className="container-viva">
        <SectionHeader
          align="center"
          eyebrow="Loved in Bengaluru"
          title={<>Don’t take our <span className="berry-text">word</span> for it</>}
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {testimonials.map((t, i) => (
            <motion.figure
              key={t.id}
              initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, ease: motionEase, delay: (i % 2) * 0.08 }}
              className="relative rounded-3xl border border-coconut-200 bg-white p-7 shadow-soft"
            >
              <Quote className="absolute right-6 top-6 h-8 w-8 text-berry-100" />
              <div className="flex">
                {Array.from({ length: t.rating }).map((_, s) => (
                  <Star key={s} className="h-4 w-4 fill-sunny-500 text-sunny-500" />
                ))}
              </div>
              <blockquote className="mt-4 text-lg leading-relaxed text-plum-ink/90 text-pretty">“{t.quote}”</blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                {t.image && <img src={t.image} alt={t.name} className="h-11 w-11 rounded-full object-cover" />}
                <div>
                  <div className="font-display font-bold text-plum-ink">{t.name}</div>
                  <div className="text-sm text-ash-400">{t.role}</div>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  )
}
