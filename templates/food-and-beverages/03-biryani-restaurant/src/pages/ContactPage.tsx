import { useState } from 'react'
import { motion } from 'framer-motion'
import { Check, MapPin, Phone, Mail, Clock } from 'lucide-react'
import SEO from '@/components/common/SEO'
import PageHero from '@/components/common/PageHero'
import { useFormValidation } from '@/hooks/useFormValidation'
import { contact, hours, images } from '@/config/template.config'

export default function ContactPage() {
  const [done, setDone] = useState(false)
  const form = useFormValidation(
    { name: '', email: '', subject: '', message: '' },
    { name: ['required'], email: ['required', 'email'], message: ['required'] },
  )
  function submit(e: React.FormEvent) { e.preventDefault(); if (form.validate()) { setDone(true); form.reset() } }

  return (
    <>
      <SEO title="Contact" description="Get in touch with Zafraan — reservations, catering and general enquiries." />
      <PageHero eyebrow="Say Salaam" title="We’d love to hear from you" image={images.contactHero} />

      <section className="section-inner py-24 grid lg:grid-cols-[1fr_1.2fr] gap-12">
        <div className="space-y-5">
          {[
            { Icon: MapPin, title: 'Visit', lines: [contact.address.full] },
            { Icon: Phone, title: 'Call', lines: [contact.phone] },
            { Icon: Mail, title: 'Email', lines: [contact.email, contact.reservationsEmail] },
            { Icon: Clock, title: 'Hours', lines: hours.map(h => `${h.day} · ${h.time}`) },
          ].map(c => (
            <div key={c.title} className="card-ember p-6">
              <div className="flex items-center gap-3 mb-2.5">
                <span className="grid place-items-center w-10 h-10 rounded-xl bg-saffron-500/12 text-saffron-400"><c.Icon size={18} /></span>
                <h3 className="font-display text-lg text-cream-100">{c.title}</h3>
              </div>
              {c.lines.map(l => <p key={l} className="font-sans text-sm text-muted-400 leading-relaxed">{l}</p>)}
            </div>
          ))}
        </div>

        <motion.div className="card-ember p-8 sm:p-10" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          {done ? (
            <div className="text-center py-16">
              <span className="grid place-items-center w-16 h-16 rounded-full bg-saffron-500/15 text-saffron-400 mx-auto mb-5"><Check size={28} /></span>
              <h2 className="font-display text-3xl text-cream-100">Message sent!</h2>
              <p className="font-sans text-muted-400 mt-3">Shukriya — we’ll reply within one business day.</p>
              <button onClick={() => setDone(false)} className="btn-outline mt-7">Send another</button>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-5" noValidate>
              <h2 className="font-display text-3xl text-cream-100 mb-2">Send a message</h2>
              <div className="grid sm:grid-cols-2 gap-5">
                <label className="block">
                  <span className="font-sans text-xs font-semibold text-cream-200 mb-1.5 block">Name</span>
                  <input className="input-field" value={form.values.name} onChange={e => form.set('name', e.target.value)} placeholder="Your name" />
                  {form.errors.name && <span className="font-sans text-xs text-chili-400 mt-1 block">{form.errors.name}</span>}
                </label>
                <label className="block">
                  <span className="font-sans text-xs font-semibold text-cream-200 mb-1.5 block">Email</span>
                  <input className="input-field" value={form.values.email} onChange={e => form.set('email', e.target.value)} placeholder="you@email.com" />
                  {form.errors.email && <span className="font-sans text-xs text-chili-400 mt-1 block">{form.errors.email}</span>}
                </label>
              </div>
              <label className="block">
                <span className="font-sans text-xs font-semibold text-cream-200 mb-1.5 block">Subject</span>
                <input className="input-field" value={form.values.subject} onChange={e => form.set('subject', e.target.value)} placeholder="How can we help?" />
              </label>
              <label className="block">
                <span className="font-sans text-xs font-semibold text-cream-200 mb-1.5 block">Message</span>
                <textarea rows={5} className="input-field resize-none" value={form.values.message} onChange={e => form.set('message', e.target.value)} placeholder="Tell us more…" />
                {form.errors.message && <span className="font-sans text-xs text-chili-400 mt-1 block">{form.errors.message}</span>}
              </label>
              <button type="submit" className="btn-saffron w-full">Send Message</button>
            </form>
          )}
        </motion.div>
      </section>
    </>
  )
}
