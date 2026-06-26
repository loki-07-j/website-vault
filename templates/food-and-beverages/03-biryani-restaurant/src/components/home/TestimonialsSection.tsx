import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'
import SectionHeader from '@/components/common/SectionHeader'
import { testimonials } from '@/data/testimonials.data'
import { motionEase } from '@/config/theme.config'

export default function TestimonialsSection() {
  return (
    <section className="section-inner py-24 lg:py-32">
      <SectionHeader eyebrow="Guest Stories" title={<>Loved across <span className="text-saffron-grad">generations</span></>} />
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-14">
        {testimonials.map((t, i) => (
          <motion.figure key={t.id} className="card-ember p-7 flex flex-col"
            initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }} transition={{ duration: 0.6, ease: motionEase, delay: i * 0.07 }}>
            <Quote size={26} className="text-saffron-500 mb-4" />
            <div className="flex gap-0.5 mb-3">
              {Array.from({ length: t.rating }).map((_, s) => <Star key={s} size={14} className="fill-saffron-500 text-saffron-500" />)}
            </div>
            <blockquote className="font-sans text-[15px] text-cream-200 leading-relaxed flex-1">“{t.quote}”</blockquote>
            <figcaption className="mt-5 pt-4 border-t border-char-500/50">
              <p className="font-display text-base text-cream-100">{t.author}</p>
              <p className="font-sans text-xs text-muted-500 mt-0.5">{t.role}</p>
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </section>
  )
}
