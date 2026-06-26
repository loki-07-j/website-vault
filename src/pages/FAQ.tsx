import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, Link as LinkIcon } from 'lucide-react'
import { Link } from 'react-router-dom'

const faqs = [
  {
    category: 'Templates',
    items: [
      {
        q: 'What types of templates are available?',
        a: 'Website Vault offers 141 templates across 10 industry sectors — Food & Beverages, Fashion & Apparel, Beauty & Personal Care, Automotive, Home & Construction, Technology & Startups, Marketing & Business, E-Commerce & Retail, Healthcare, Education — plus 41 Phase 2 industries including hospitality, wellness, logistics, portfolios and more.',
      },
      {
        q: 'Are templates mobile responsive?',
        a: 'Every template is fully responsive and tested across desktop, tablet and mobile viewports. They are built with mobile-first principles.',
      },
      {
        q: 'What tech stack are the templates built with?',
        a: 'Templates are built with React, TypeScript, Tailwind CSS and often include Framer Motion animations. Some include Lenis smooth scroll and Lucide icons.',
      },
      {
        q: 'Can I customise the templates?',
        a: 'Absolutely. You receive the full source code and can customise every element — colours, fonts, layouts, content and functionality.',
      },
    ],
  },
  {
    category: 'Licensing',
    items: [
      {
        q: 'Can I use templates for commercial projects?',
        a: 'Yes. All templates include a commercial license. You can use them for client projects, product launches, and business websites.',
      },
      {
        q: 'How many projects can I use one template on?',
        a: 'Each template can be used on unlimited projects. There are no per-project or per-domain restrictions.',
      },
      {
        q: 'Can I resell templates from Website Vault?',
        a: 'No. The license allows you to use templates in your own or client projects, but redistribution or resale of the original templates is not permitted.',
      },
    ],
  },
  {
    category: 'Payments & Plans',
    items: [
      {
        q: 'What plans are available?',
        a: 'We offer three plans: Starter (10 templates), Creator (25 templates) and Pro (full vault — 100+ templates). See our Pricing page for details.',
      },
      {
        q: 'Is there a free trial?',
        a: 'We do not currently offer a free trial, but we do have a 7-day money-back guarantee if you are not satisfied.',
      },
      {
        q: 'What payment methods do you accept?',
        a: 'We accept all major credit/debit cards, UPI, and popular digital wallets through our secure payment provider.',
      },
      {
        q: 'Are there refunds?',
        a: 'Yes — within 7 days of purchase if you have not downloaded more than 3 templates. Contact our support team to request a refund.',
      },
    ],
  },
  {
    category: 'Technical',
    items: [
      {
        q: 'What do I receive after downloading a template?',
        a: 'You receive a ZIP file containing the full source code, assets, and a README with setup instructions. No build tools are pre-configured unless the template requires them.',
      },
      {
        q: 'Do templates include backend functionality?',
        a: 'Templates are primarily frontend. Contact forms include basic validation but require a backend service (like Formspree or EmailJS) for actual email delivery.',
      },
      {
        q: 'Will I receive updates to templates I have already downloaded?',
        a: 'Creator and Pro plan members receive future updates to all templates they have downloaded. Starter plan members can purchase updates separately.',
      },
    ],
  },
]

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="border-b border-vault-border last:border-none">
      <button
        className="w-full flex items-start justify-between gap-4 py-5 text-left"
        onClick={() => setOpen(!open)}
      >
        <span className={`text-sm font-semibold transition-colors ${open ? '' : 'text-vault-light'}`}
          style={open ? { color: '#c9a84c' } : {}}>
          {q}
        </span>
        <ChevronDown
          size={18}
          className="flex-shrink-0 mt-0.5 text-vault-muted transition-transform duration-200"
          style={{ transform: open ? 'rotate(180deg)' : 'none' }}
        />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <p className="text-vault-muted text-sm leading-relaxed pb-5">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function FAQ() {
  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">

        <div className="text-center mb-16">
          <p className="section-label mb-3">Help Center</p>
          <h1 className="text-5xl md:text-6xl font-black mb-4">
            Frequently Asked <span className="gold-text">Questions</span>
          </h1>
          <p className="text-vault-light text-lg">
            Everything you need to know about Website Vault.
          </p>
        </div>

        <div className="space-y-8">
          {faqs.map(section => (
            <div key={section.category}>
              <h2 className="font-black text-lg mb-1 flex items-center gap-2">
                <span style={{ color: '#c9a84c' }}>—</span>
                {section.category}
              </h2>
              <div className="card-vault divide-y divide-vault-border px-6">
                {section.items.map(item => (
                  <FAQItem key={item.q} q={item.q} a={item.a} />
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center card-vault p-10">
          <h3 className="text-xl font-black mb-2">Still have questions?</h3>
          <p className="text-vault-muted text-sm mb-6">
            Our team is happy to help. Reach out and we'll respond within 24 hours.
          </p>
          <Link to="/contact" className="btn-primary inline-flex items-center gap-2">
            <LinkIcon size={16} />
            Contact Support
          </Link>
        </div>
      </div>
    </div>
  )
}
