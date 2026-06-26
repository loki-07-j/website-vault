import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { Link } from 'react-router-dom'
import SEO from '@/components/common/SEO'
import SectionHeader from '@/components/common/SectionHeader'
import { faqItems, faqCategories } from '@/data/faq.data'
import { fadeUp, staggerContainer } from '@/hooks/useScrollReveal'

export default function FAQPage() {
  const [openId, setOpenId]       = useState<string | null>(null)
  const [category, setCategory]   = useState('All')

  const filtered = category === 'All' ? faqItems : faqItems.filter((f) => f.category === category)

  return (
    <>
      <SEO
        title="FAQ — Frequently Asked Questions"
        description="Everything you need to know about Aurum Grill — reservations, menu, private events, opening hours, dress code and more. Find answers to common questions."
      />

      {/* Page Hero */}
      <section className="relative pt-28 pb-20 lg:pt-36 lg:pb-24">
        <div className="absolute inset-0 z-0">
          <img src="/assets/images/28.jpg" alt="FAQ" className="w-full h-full object-cover" loading="eager" />
          <div className="absolute inset-0 page-hero-overlay" />
        </div>
        <div className="section-inner relative z-10 text-center">
          <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0, transition: { delay: 0.2 } }}
            className="inline-flex items-center gap-2 text-xs font-sans font-semibold uppercase tracking-[0.25em] text-gold-500 mb-5">
            <span className="w-6 h-px bg-gold-500" /> Got Questions? <span className="w-6 h-px bg-gold-500" />
          </motion.span>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0, transition: { delay: 0.35, duration: 0.8 } }}
            className="font-serif text-5xl sm:text-6xl lg:text-7xl text-cream-100">
            Frequently Asked <span className="text-gold-gradient">Questions</span>
          </motion.h1>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-dark-900">
        <div className="section-inner max-w-4xl">
          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            <button onClick={() => setCategory('All')}
              className={`px-4 py-2 rounded-sm font-sans text-sm font-medium transition-all ${category === 'All' ? 'bg-gold-500 text-dark-900' : 'border border-dark-500 text-muted-400 hover:border-gold-600 hover:text-gold-400'}`}>
              All
            </button>
            {faqCategories.map((cat) => (
              <button key={cat} onClick={() => setCategory(cat)}
                className={`px-4 py-2 rounded-sm font-sans text-sm font-medium transition-all ${category === cat ? 'bg-gold-500 text-dark-900' : 'border border-dark-500 text-muted-400 hover:border-gold-600 hover:text-gold-400'}`}>
                {cat}
              </button>
            ))}
          </div>

          {/* FAQ Accordion */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            className="space-y-3"
          >
            {filtered.map((item) => (
              <motion.div key={item.id} variants={fadeUp} className="glass-card rounded-xl border-gold-glow overflow-hidden">
                <button
                  onClick={() => setOpenId(openId === item.id ? null : item.id)}
                  className="w-full p-5 flex items-start gap-4 text-left"
                  aria-expanded={openId === item.id}
                >
                  <ChevronDown className={`w-5 h-5 text-gold-500 shrink-0 mt-0.5 transition-transform duration-300 ${openId === item.id ? 'rotate-180' : ''}`} />
                  <span className="font-serif text-sm sm:text-base text-cream-100 leading-snug">{item.question}</span>
                </button>
                <AnimatePresence>
                  {openId === item.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1, transition: { duration: 0.3 } }}
                      exit={{ height: 0, opacity: 0, transition: { duration: 0.2 } }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5 pl-14 border-t border-dark-600 pt-4">
                        <p className="font-sans text-sm text-muted-400 leading-relaxed">{item.answer}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </motion.div>

          {/* Still need help */}
          <div className="mt-14 text-center glass-card rounded-2xl p-8 border-gold-glow">
            <h3 className="font-serif text-2xl text-cream-100 mb-3">Still Have Questions?</h3>
            <p className="font-sans text-sm text-muted-400 mb-6">Our team is happy to help with any query, reservation or special request.</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link to="/contact" className="btn-gold">Contact Us</Link>
              <a href="tel:+919876543210" className="btn-outline">Call: +91 98765 43210</a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
