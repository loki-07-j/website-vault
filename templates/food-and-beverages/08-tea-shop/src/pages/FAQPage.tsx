import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus, Minus, ArrowRight } from 'lucide-react'
import SEO from '../components/common/SEO'
import PageHero from '../components/common/PageHero'
import { faqs } from '../data/faq.data'
import { motionEase } from '../config/theme.config'

export default function FAQPage() {
  const groups = useMemo(() => Array.from(new Set(faqs.map(f => f.group))), [])
  const [open, setOpen] = useState<string | null>(faqs[0].question)

  return (
    <>
      <SEO title="FAQ" description="Answers about visiting, our teas, tastings and orders at Amara Tea House." image="/assets/images/02.jpg" />
      <PageHero
        eyebrow="Good questions, honest answers"
        title="Frequently Asked"
        subtitle="Everything you might want to know before you visit, order or book — and a few things you didn’t think to ask."
        image="/assets/images/02.jpg"
        crumb="FAQ"
      />

      <section className="section">
        <div className="container-amara grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          {/* aside */}
          <div>
            <h2 className="font-display text-3xl text-porcelain-100">Still curious?</h2>
            <p className="mt-3 text-sm leading-relaxed text-sage-400">
              Can’t find your answer? Our hosts are happy to help — drop us a line and we’ll reply within a day.
            </p>
            <Link to="/contact" className="btn-primary mt-6">Ask us anything <ArrowRight className="h-4 w-4" /></Link>

            <div className="mt-10 overflow-hidden rounded-3xl border border-ink-600">
              <img src="/assets/images/14.jpg" alt="A guest enjoying tea" className="aspect-[4/3] w-full object-cover" loading="lazy" />
            </div>
          </div>

          {/* accordions */}
          <div className="space-y-10">
            {groups.map(group => (
              <div key={group}>
                <h3 className="eyebrow mb-4">{group}</h3>
                <div className="space-y-3">
                  {faqs.filter(f => f.group === group).map(f => {
                    const isOpen = open === f.question
                    return (
                      <div key={f.question} className="card overflow-hidden">
                        <button
                          onClick={() => setOpen(isOpen ? null : f.question)}
                          className="flex w-full items-center justify-between gap-4 p-5 text-left"
                        >
                          <span className="font-display text-lg text-porcelain-100">{f.question}</span>
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-ink-500 text-jade-300">
                            {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                          </span>
                        </button>
                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.35, ease: motionEase }}
                            >
                              <p className="px-5 pb-5 text-sm leading-relaxed text-sage-400">{f.answer}</p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
