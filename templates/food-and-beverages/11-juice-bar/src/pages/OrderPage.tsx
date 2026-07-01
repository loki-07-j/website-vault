import { useState } from 'react'
import { motion } from 'framer-motion'
import { Check, ShoppingBag, Truck, Leaf, Clock } from 'lucide-react'
import SEO from '../components/common/SEO'
import PageHero from '../components/common/PageHero'
import { useFormValidation } from '../hooks/useFormValidation'
import { contact, images } from '../config/template.config'
import { cn } from '../utils/cn'

const orderTypes = [
  { key: 'pickup', label: 'Pickup', icon: ShoppingBag, note: 'Ready in 15 min' },
  { key: 'delivery', label: 'Delivery', icon: Truck, note: 'Across Bengaluru' },
  { key: 'cleanse', label: 'Cleanse', icon: Leaf, note: '1, 3 or 5 days' },
]

export default function OrderPage() {
  const [type, setType] = useState('pickup')
  const { values, errors, submitted, setSubmitted, set, validate, reset } = useFormValidation(
    { name: '', phone: '', email: '', date: '', notes: '' },
    { name: ['required'], phone: ['required', 'phone'], email: ['email'] },
  )

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (validate()) setSubmitted(true)
  }

  return (
    <>
      <SEO title="Order" description="Order fresh-pressed juice for pickup or delivery, or book a cold-pressed cleanse." />
      <PageHero
        eyebrow="Order ahead"
        title="Skip the queue, keep the freshness"
        subtitle="Order for pickup or delivery, or book one of our cleanses. We’ll press it fresh and have it cold and ready."
        image={images.counter}
        crumb="Order"
      />

      <section className="section">
        <div className="container-viva grid gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          {/* form */}
          <div>
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }}
                className="rounded-3xl border border-lime-300 bg-lime-300/15 p-10 text-center"
              >
                <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-lime-500 text-white">
                  <Check className="h-8 w-8" />
                </span>
                <h2 className="mt-5 font-display text-3xl font-bold text-plum-ink">Order received!</h2>
                <p className="mx-auto mt-3 max-w-md text-ash-500">
                  Thanks {values.name.split(' ')[0] || 'friend'} — we’ll call you on {values.phone} to confirm your {type}.
                  Get ready to drink the rainbow. 🌈
                </p>
                <button onClick={reset} className="btn-outline mt-8">Place another order</button>
              </motion.div>
            ) : (
              <form onSubmit={onSubmit} className="rounded-3xl border border-coconut-200 bg-white p-6 shadow-soft sm:p-8">
                {/* order type */}
                <p className="label">I’d like</p>
                <div className="grid grid-cols-3 gap-3">
                  {orderTypes.map(t => (
                    <button
                      type="button" key={t.key} onClick={() => setType(t.key)}
                      className={cn(
                        'flex flex-col items-center gap-1.5 rounded-2xl border-2 p-4 text-center transition-all',
                        type === t.key ? 'border-berry-500 bg-berry-50' : 'border-coconut-200 hover:border-berry-300',
                      )}
                    >
                      <t.icon className={cn('h-6 w-6', type === t.key ? 'text-berry-600' : 'text-ash-400')} />
                      <span className="font-display text-sm font-bold text-plum-ink">{t.label}</span>
                      <span className="text-[0.7rem] text-ash-400">{t.note}</span>
                    </button>
                  ))}
                </div>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="label">Name *</label>
                    <input className="input" value={values.name} onChange={e => set('name', e.target.value)} placeholder="Your name" />
                    {errors.name && <p className="mt-1 text-xs text-berry-600">{errors.name}</p>}
                  </div>
                  <div>
                    <label className="label">Phone *</label>
                    <input className="input" value={values.phone} onChange={e => set('phone', e.target.value)} placeholder="+91 …" />
                    {errors.phone && <p className="mt-1 text-xs text-berry-600">{errors.phone}</p>}
                  </div>
                  <div>
                    <label className="label">Email</label>
                    <input className="input" value={values.email} onChange={e => set('email', e.target.value)} placeholder="you@email.com" />
                    {errors.email && <p className="mt-1 text-xs text-berry-600">{errors.email}</p>}
                  </div>
                  <div>
                    <label className="label">{type === 'cleanse' ? 'Start date' : 'Pickup / delivery time'}</label>
                    <input className="input" value={values.date} onChange={e => set('date', e.target.value)} placeholder="When?" />
                  </div>
                </div>

                <div className="mt-4">
                  <label className="label">Your order / notes</label>
                  <textarea className="input min-h-[110px] resize-none" value={values.notes} onChange={e => set('notes', e.target.value)} placeholder="e.g. 2× Green Machine, 1× Açaí bowl, no honey…" />
                </div>

                <button type="submit" className="btn-primary mt-6 w-full justify-center text-base">
                  <ShoppingBag className="h-5 w-5" /> Place order
                </button>
                <p className="mt-3 text-center text-xs text-ash-400">We’ll call to confirm. No payment taken online.</p>
              </form>
            )}
          </div>

          {/* aside */}
          <aside className="space-y-6">
            <div className="overflow-hidden rounded-3xl">
              <img src={images.hero} alt="Fresh juices" className="aspect-[4/3] w-full object-cover" />
            </div>
            <div className="rounded-3xl border border-coconut-200 bg-coconut-100 p-6">
              <h3 className="font-display text-lg font-bold text-plum-ink">Opening hours</h3>
              <ul className="mt-4 space-y-2 text-sm text-ash-600">
                {contact.hours.map(h => (
                  <li key={h.day} className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2"><Clock className="h-4 w-4 text-berry-500" /> {h.day}</span>
                    <span className="font-semibold text-plum-ink">{h.time}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 border-t border-coconut-200 pt-5 text-sm text-ash-600">
                <p className="font-semibold text-plum-ink">{contact.address.line1}</p>
                <p>{contact.address.line2}</p>
                <a href={contact.phoneHref} className="mt-2 inline-block font-semibold text-berry-600">{contact.phone}</a>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
