import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, ArrowRight } from 'lucide-react'
import SEO from '../components/common/SEO'
import PageHero from '../components/common/PageHero'
import { faqs } from '../data/faq.data'
import { images } from '../config/template.config'

const groups = [...new Set(faqs.map(f => f.group))]

export default function FAQPage() {
  const [open, setOpen] = useState<string | null>(faqs[0].question)

  return (
    <>
      <SEO title="FAQ" description="Everything you wanted to know about cold-pressed juice, cleanses, ordering and dietary needs at Vivid." />
      <PageHero eyebrow="FAQ" title="Questions, answered" subtitle="Cold pressing, cleanses, ordering and allergens — the things people ask us most." image={images.counter} crumb="FAQ" />

      <section className="section">
        <div className="container-viva max-w-3xl">
          {groups.map(group => (
            <div key={group} className="mb-10">
              <h2 className="mb-4 font-display text-sm font-bold uppercase tracking-[0.16em] text-berry-600">{group}</h2>
              <div className="space-y-3">
                {faqs.filter(f => f.group === group).map(f => {
                  const isOpen = open === f.question
                  return (
                    <div key={f.question} className="overflow-hidden rounded-2xl border border-coconut-200 bg-white">
                      <button onClick={() => setOpen(isOpen ? null : f.question)} className="flex w-full items-center justify-between gap-4 p-5 text-left">
                        <span className="font-display text-base font-bold text-plum-ink">{f.question}</span>
                        <Plus className={`h-5 w-5 shrink-0 text-berry-500 transition-transform ${isOpen ? 'rotate-45' : ''}`} />
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                          >
                            <p className="border-t border-coconut-200 px-5 py-4 text-sm leading-relaxed text-ash-600">{f.answer}</p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  )
                })}
              </div>
            </div>
          ))}

          <div className="rounded-3xl bg-berry-grad p-8 text-center text-white">
            <h3 className="font-display text-2xl font-bold text-coconut-50">Still curious?</h3>
            <p className="mt-2 text-white/85">Our crew is happy to help with anything we missed.</p>
            <Link to="/contact" className="btn mt-5 bg-white px-6 py-3 text-berry-600 hover:-translate-y-0.5">Get in touch <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>
    </>
  )
}
