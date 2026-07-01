import { motion } from 'framer-motion'
import { MapPin, Phone, Mail, Clock, Check, Send } from 'lucide-react'
import SEO from '../components/common/SEO'
import PageHero from '../components/common/PageHero'
import { useFormValidation } from '../hooks/useFormValidation'
import { contact, images } from '../config/template.config'

export default function ContactPage() {
  const { values, errors, submitted, setSubmitted, set, validate, reset } = useFormValidation(
    { name: '', email: '', subject: '', message: '' },
    { name: ['required'], email: ['required', 'email'], message: ['required'] },
  )

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (validate()) setSubmitted(true)
  }

  const details = [
    { icon: MapPin, label: 'Visit', value: `${contact.address.line1}, ${contact.address.line2}` },
    { icon: Phone, label: 'Call', value: contact.phone, href: contact.phoneHref },
    { icon: Mail, label: 'Email', value: contact.email, href: contact.emailHref },
  ]

  return (
    <>
      <SEO title="Visit & Contact" description="Find the Vivid juicery in Indiranagar, Bengaluru — or send us a message about orders, cleanses and events." />
      <PageHero eyebrow="Say hello" title="Come thirsty" subtitle="Pop in for a press, order a cleanse, or ask us about events and catering. We’d love to hear from you." image={images.interiorWide} crumb="Visit" />

      <section className="section">
        <div className="container-viva grid gap-12 lg:grid-cols-[1fr_1.1fr]">
          {/* details */}
          <div>
            <div className="grid gap-4">
              {details.map(d => (
                <div key={d.label} className="flex items-start gap-4 rounded-2xl border border-coconut-200 bg-white p-5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-berry-50 text-berry-500"><d.icon className="h-5 w-5" /></span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-ash-400">{d.label}</p>
                    {d.href
                      ? <a href={d.href} className="font-display text-lg font-bold text-plum-ink hover:text-berry-600">{d.value}</a>
                      : <p className="font-display text-lg font-bold text-plum-ink">{d.value}</p>}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 rounded-2xl border border-coconut-200 bg-coconut-100 p-5">
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-ash-400"><Clock className="h-4 w-4 text-berry-500" /> Opening hours</p>
              <ul className="mt-3 space-y-1.5 text-sm text-ash-600">
                {contact.hours.map(h => (
                  <li key={h.day} className="flex justify-between"><span>{h.day}</span><span className="font-semibold text-plum-ink">{h.time}</span></li>
                ))}
              </ul>
            </div>

            <div className="mt-4 overflow-hidden rounded-2xl border border-coconut-200">
              <iframe
                title="Vivid location"
                className="h-56 w-full"
                loading="lazy"
                src={`https://maps.google.com/maps?q=${encodeURIComponent(contact.address.mapQuery)}&output=embed`}
              />
            </div>
          </div>

          {/* form */}
          <div>
            {submitted ? (
              <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="rounded-3xl border border-lime-300 bg-lime-300/15 p-10 text-center">
                <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-lime-500 text-white"><Check className="h-8 w-8" /></span>
                <h2 className="mt-5 font-display text-3xl font-bold text-plum-ink">Message sent!</h2>
                <p className="mx-auto mt-3 max-w-md text-ash-500">Thanks {values.name.split(' ')[0] || 'friend'} — we’ll get back to you within a day. 🍊</p>
                <button onClick={reset} className="btn-outline mt-8">Send another</button>
              </motion.div>
            ) : (
              <form onSubmit={onSubmit} className="rounded-3xl border border-coconut-200 bg-white p-6 shadow-soft sm:p-8">
                <h2 className="font-display text-2xl font-bold text-plum-ink">Send us a message</h2>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="label">Name *</label>
                    <input className="input" value={values.name} onChange={e => set('name', e.target.value)} placeholder="Your name" />
                    {errors.name && <p className="mt-1 text-xs text-berry-600">{errors.name}</p>}
                  </div>
                  <div>
                    <label className="label">Email *</label>
                    <input className="input" value={values.email} onChange={e => set('email', e.target.value)} placeholder="you@email.com" />
                    {errors.email && <p className="mt-1 text-xs text-berry-600">{errors.email}</p>}
                  </div>
                </div>
                <div className="mt-4">
                  <label className="label">Subject</label>
                  <input className="input" value={values.subject} onChange={e => set('subject', e.target.value)} placeholder="Orders, cleanses, events…" />
                </div>
                <div className="mt-4">
                  <label className="label">Message *</label>
                  <textarea className="input min-h-[140px] resize-none" value={values.message} onChange={e => set('message', e.target.value)} placeholder="How can we help?" />
                  {errors.message && <p className="mt-1 text-xs text-berry-600">{errors.message}</p>}
                </div>
                <button type="submit" className="btn-primary mt-6 w-full justify-center text-base"><Send className="h-4 w-4" /> Send message</button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
