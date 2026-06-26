import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Check, X, Zap, Star, Crown, ArrowRight } from 'lucide-react'

const plans = [
  {
    id: 'starter',
    icon: Zap,
    name: 'Starter',
    price: { monthly: 19, annual: 15 },
    description: 'Perfect for freelancers and individuals launching their first project.',
    color: '#94a3b8',
    features: [
      { label: '10 Premium Templates', included: true },
      { label: 'Download Access', included: true },
      { label: 'Commercial License', included: true },
      { label: 'Basic Support', included: true },
      { label: 'Future Updates', included: false },
      { label: 'Source Files', included: false },
      { label: 'Priority Support', included: false },
      { label: 'Custom Requests', included: false },
    ],
    cta: 'Get Started',
    popular: false,
  },
  {
    id: 'creator',
    icon: Star,
    name: 'Creator',
    price: { monthly: 39, annual: 29 },
    description: 'For creators and agencies who need variety and flexibility.',
    color: '#c9a84c',
    features: [
      { label: '25 Premium Templates', included: true },
      { label: 'Download Access', included: true },
      { label: 'Commercial License', included: true },
      { label: 'Priority Support', included: true },
      { label: 'Future Updates', included: true },
      { label: 'Source Files', included: true },
      { label: 'Exclusive Templates', included: false },
      { label: 'Custom Requests', included: false },
    ],
    cta: 'Start Creating',
    popular: true,
  },
  {
    id: 'pro',
    icon: Crown,
    name: 'Pro',
    price: { monthly: 79, annual: 59 },
    description: 'The complete Website Vault for serious professionals and agencies.',
    color: '#a78bfa',
    features: [
      { label: 'Complete Vault (100+ Templates)', included: true },
      { label: 'Download Access', included: true },
      { label: 'Commercial License', included: true },
      { label: 'Priority Support', included: true },
      { label: 'Future Updates Included', included: true },
      { label: 'Source Files', included: true },
      { label: 'Exclusive Templates', included: true },
      { label: 'Custom Requests', included: true },
    ],
    cta: 'Unlock Everything',
    popular: false,
  },
]

const faqItems = [
  {
    q: 'Can I use templates for client projects?',
    a: 'Yes — all plans include a commercial license. You can use templates for unlimited client projects.',
  },
  {
    q: 'Are templates really one-time payments?',
    a: 'The Pro plan is a one-time purchase with lifetime access. Starter and Creator are monthly subscriptions.',
  },
  {
    q: 'What happens after I download a template?',
    a: 'You get the full source code. Customise it however you want — it is yours to use and modify.',
  },
  {
    q: 'Do you offer refunds?',
    a: 'Yes — we offer a 7-day money-back guarantee if you are not satisfied.',
  },
]

export default function Pricing() {
  const [billing, setBilling] = useState<'monthly' | 'annual'>('monthly')

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-14">
          <p className="section-label mb-3">Simple Pricing</p>
          <h1 className="text-5xl md:text-6xl font-black mb-4">
            Choose Your <span className="gold-text">Plan</span>
          </h1>
          <p className="text-vault-light text-lg max-w-xl mx-auto mb-8">
            One-time access or flexible subscriptions. No hidden fees.
          </p>

          {/* Billing toggle */}
          <div className="inline-flex items-center gap-1 p-1 rounded-xl border border-vault-border bg-vault-card">
            <button
              className={`px-5 py-2 rounded-lg text-sm font-medium transition-all ${
                billing === 'monthly'
                  ? 'bg-vault-gold/15 text-vault-gold border border-vault-gold/30'
                  : 'text-vault-muted hover:text-vault-white'
              }`}
              onClick={() => setBilling('monthly')}
            >
              Monthly
            </button>
            <button
              className={`px-5 py-2 rounded-lg text-sm font-medium transition-all ${
                billing === 'annual'
                  ? 'bg-vault-gold/15 text-vault-gold border border-vault-gold/30'
                  : 'text-vault-muted hover:text-vault-white'
              }`}
              onClick={() => setBilling('annual')}
            >
              Annual
              <span
                className="ml-1.5 text-[10px] px-1.5 py-0.5 rounded-full font-bold"
                style={{ background: 'rgba(201,168,76,0.15)', color: '#c9a84c' }}
              >
                Save 25%
              </span>
            </button>
          </div>
        </div>

        {/* Plans */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          {plans.map((plan, i) => {
            const Icon = plan.icon
            const price = plan.price[billing]

            return (
              <motion.div
                key={plan.id}
                className={`relative rounded-2xl p-8 flex flex-col ${
                  plan.popular
                    ? 'border-2'
                    : 'card-vault'
                }`}
                style={plan.popular ? {
                  border: `2px solid ${plan.color}`,
                  background: 'linear-gradient(160deg, #1e1a0a 0%, #17171c 100%)',
                  boxShadow: `0 0 60px ${plan.color}20`,
                } : {}}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
              >
                {plan.popular && (
                  <div
                    className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider"
                    style={{ background: plan.color, color: '#08080a' }}
                  >
                    Most Popular
                  </div>
                )}

                <div className="mb-6">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                    style={{ background: `${plan.color}15`, border: `1px solid ${plan.color}30` }}
                  >
                    <Icon size={22} style={{ color: plan.color }} />
                  </div>
                  <h3 className="text-xl font-black mb-1">{plan.name}</h3>
                  <p className="text-vault-muted text-sm leading-relaxed">{plan.description}</p>
                </div>

                <div className="mb-8">
                  <div className="flex items-end gap-1">
                    <span className="text-5xl font-black">${price}</span>
                    <span className="text-vault-muted text-sm mb-2">/ mo</span>
                  </div>
                  {billing === 'annual' && (
                    <p className="text-xs text-vault-muted mt-1">Billed ${price * 12}/year</p>
                  )}
                </div>

                <ul className="space-y-3 mb-8 flex-1">
                  {plan.features.map(feature => (
                    <li key={feature.label} className="flex items-center gap-3 text-sm">
                      {feature.included ? (
                        <Check size={16} style={{ color: plan.color, flexShrink: 0 }} />
                      ) : (
                        <X size={16} className="text-vault-border flex-shrink-0" />
                      )}
                      <span className={feature.included ? 'text-vault-white' : 'text-vault-muted'}>
                        {feature.label}
                      </span>
                    </li>
                  ))}
                </ul>

                <Link
                  to="/register"
                  className={`flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl font-semibold text-sm transition-all ${
                    plan.popular ? 'btn-primary' : 'btn-secondary'
                  }`}
                  style={plan.popular ? {} : { borderColor: `${plan.color}50`, color: plan.color }}
                >
                  {plan.cta}
                  <ArrowRight size={16} />
                </Link>
              </motion.div>
            )
          })}
        </div>

        {/* FAQ */}
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-black text-center mb-10">
            Frequently Asked <span className="gold-text">Questions</span>
          </h2>
          <div className="space-y-4">
            {faqItems.map((item, i) => (
              <motion.div
                key={i}
                className="card-vault p-6"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.08 }}
              >
                <h4 className="font-semibold text-vault-white mb-2">{item.q}</h4>
                <p className="text-vault-muted text-sm leading-relaxed">{item.a}</p>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-10">
            <p className="text-vault-muted text-sm mb-3">Still have questions?</p>
            <Link to="/contact" className="btn-secondary text-sm">
              Contact Support
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
