import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Minus } from 'lucide-react'
import SEO from '@/components/common/SEO'
import PageHero from '@/components/common/PageHero'
import { faqs } from '@/data/faq.data'

export default function FAQPage() {
  const [open, setOpen] = useState<string | null>(faqs[0].question)
  const categories = [...new Set(faqs.map(f => f.category))]

  return (
    <>
      <SEO title="FAQ" description="Answers to common questions about dining, dietary needs and events at Verdant." />
      <PageHero eyebrow="Good to Know" title="Frequently asked" image="/assets/images/04.jpg" />

      <section className="section-inner py-24 max-w-3xl">
        {categories.map(cat => (
          <div key={cat} className="mb-12">
            <h2 className="font-display text-2xl font-semibold text-forest-800 mb-5">{cat}</h2>
            <div className="space-y-3">
              {faqs.filter(f => f.category === cat).map(f => {
                const isOpen = open === f.question
                return (
                  <div key={f.question} className="card-organic overflow-hidden">
                    <button
                      onClick={() => setOpen(isOpen ? null : f.question)}
                      className="w-full flex items-center justify-between gap-4 p-5 text-left"
                    >
                      <span className="font-sans font-medium text-ink-700">{f.question}</span>
                      <span className="grid place-items-center w-7 h-7 rounded-full bg-leaf-500/12 text-forest-600 shrink-0">
                        {isOpen ? <Minus size={15} /> : <Plus size={15} />}
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        >
                          <p className="font-sans text-sm text-muted-500 leading-relaxed px-5 pb-5">{f.answer}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )
              })}
            </div>
          </div>
        ))}

        <div className="card-organic p-8 text-center">
          <p className="font-sans text-muted-500">Still have a question?</p>
          <Link to="/contact" className="btn-forest mt-4">Get in touch</Link>
        </div>
      </section>
    </>
  )
}
