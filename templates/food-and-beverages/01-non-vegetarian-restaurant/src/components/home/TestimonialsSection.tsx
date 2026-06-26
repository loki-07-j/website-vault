import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react'
import { fadeUp, staggerContainer } from '@/hooks/useScrollReveal'
import { testimonials } from '@/data/testimonials.data'
import SectionHeader from '@/components/common/SectionHeader'

export default function TestimonialsSection() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return
    const t = setInterval(() => setActive((a) => (a + 1) % testimonials.length), 5000)
    return () => clearInterval(t)
  }, [paused])

  const prev = () => setActive((a) => (a - 1 + testimonials.length) % testimonials.length)
  const next = () => setActive((a) => (a + 1) % testimonials.length)

  return (
    <section className="relative py-20 lg:py-28 overflow-hidden">
      {/* BG image with overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/assets/images/08.jpg"
          alt="Guests dining at Aurum Grill"
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-dark-950/88" />
        <div className="absolute inset-0 bg-gradient-to-r from-dark-950/60 to-dark-950/40" />
      </div>

      <div className="section-inner relative z-10">
        <div className="mb-12">
          <SectionHeader
            eyebrow="Guest Reviews"
            title="What Our Guests Say"
            subtitle="Genuine words from the people who matter most — our guests."
          />
        </div>

        {/* Testimonial carousel */}
        <div
          className="max-w-3xl mx-auto"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="relative glass-card rounded-2xl p-8 sm:p-10 border-gold-glow shadow-gold-lg">
            <Quote className="w-10 h-10 text-gold-500/30 absolute top-6 left-6" />

            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0, transition: { duration: 0.5 } }}
                exit={{ opacity: 0, y: -10, transition: { duration: 0.3 } }}
              >
                {/* Stars */}
                <div className="flex gap-1 mb-6 justify-center">
                  {Array.from({ length: testimonials[active].rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-gold-500 text-gold-500" />
                  ))}
                </div>

                {/* Quote */}
                <blockquote className="font-accent text-lg sm:text-xl italic text-cream-100 text-center leading-relaxed mb-8">
                  "{testimonials[active].quote}"
                </blockquote>

                {/* Author */}
                <div className="flex flex-col items-center gap-1">
                  <p className="font-serif text-base text-cream-100">{testimonials[active].name}</p>
                  <p className="font-sans text-xs text-muted-400">{testimonials[active].title}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="w-1 h-1 rounded-full bg-gold-500" />
                    <span className="font-sans text-[10px] text-gold-600 uppercase tracking-widest">
                      {testimonials[active].platform}
                    </span>
                    <span className="w-1 h-1 rounded-full bg-gold-500" />
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-8">
              <button
                onClick={prev}
                className="w-9 h-9 rounded-full border border-dark-500 flex items-center justify-center text-muted-400 hover:text-gold-400 hover:border-gold-600 transition-all"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActive(i)}
                    className={`rounded-full transition-all duration-300 ${
                      i === active
                        ? 'w-6 h-1.5 bg-gold-500'
                        : 'w-1.5 h-1.5 bg-dark-500 hover:bg-muted-500'
                    }`}
                    aria-label={`Go to testimonial ${i + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={next}
                className="w-9 h-9 rounded-full border border-dark-500 flex items-center justify-center text-muted-400 hover:text-gold-400 hover:border-gold-600 transition-all"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Platform logos row */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-10 flex flex-wrap justify-center gap-6"
        >
          {['Google Reviews', 'Zomato', 'TripAdvisor', 'Instagram'].map((p) => (
            <motion.span
              key={p}
              variants={fadeUp}
              className="font-sans text-xs text-muted-600 uppercase tracking-[0.2em]"
            >
              {p}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
