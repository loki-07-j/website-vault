import { useState } from 'react'
import { motion } from 'framer-motion'
import { Check, Clock, MapPin, Phone, Users } from 'lucide-react'
import SEO from '@/components/common/SEO'
import PageHero from '@/components/common/PageHero'
import { useFormValidation } from '@/hooks/useFormValidation'
import { contact, hours, images } from '@/config/template.config'

export default function ReservationsPage() {
  const [done, setDone] = useState(false)
  const form = useFormValidation(
    { name: '', email: '', phone: '', date: '', time: '', guests: '2', notes: '' },
    { name: ['required'], email: ['required', 'email'], phone: ['required', 'phone'], date: ['required'], time: ['required'] },
  )

  function submit(e: React.FormEvent) {
    e.preventDefault()
    if (form.validate()) { setDone(true); form.reset() }
  }

  return (
    <>
      <SEO title="Reservations" description="Reserve a table at Verdant — pure-vegetarian, farm-to-table dining in Bengaluru." />
      <PageHero eyebrow="Reservations" title="Save your seat at the table" image={images.reservations} />

      <section className="section-inner py-24 grid lg:grid-cols-[1.4fr_1fr] gap-12">
        {/* form */}
        <motion.div
          className="card-organic p-8 sm:p-10"
          initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
        >
          {done ? (
            <div className="text-center py-16">
              <span className="grid place-items-center w-16 h-16 rounded-full bg-leaf-500/15 text-forest-600 mx-auto mb-5"><Check size={28} /></span>
              <h2 className="font-display text-3xl font-semibold text-forest-800">Request received!</h2>
              <p className="font-sans text-muted-500 mt-3 max-w-sm mx-auto">Thank you. Our team will confirm your reservation by phone or email within a few hours.</p>
              <button onClick={() => setDone(false)} className="btn-outline mt-7">Book another</button>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-5" noValidate>
              <h2 className="font-display text-3xl font-semibold text-forest-800 mb-2">Book a table</h2>
              <div className="grid sm:grid-cols-2 gap-5">
                <Field label="Full name" error={form.errors.name}>
                  <input className="input-field" value={form.values.name} onChange={e => form.set('name', e.target.value)} placeholder="Your name" />
                </Field>
                <Field label="Phone" error={form.errors.phone}>
                  <input className="input-field" value={form.values.phone} onChange={e => form.set('phone', e.target.value)} placeholder="+91 …" />
                </Field>
              </div>
              <Field label="Email" error={form.errors.email}>
                <input className="input-field" value={form.values.email} onChange={e => form.set('email', e.target.value)} placeholder="you@email.com" />
              </Field>
              <div className="grid sm:grid-cols-3 gap-5">
                <Field label="Date" error={form.errors.date}>
                  <input type="date" className="input-field" value={form.values.date} onChange={e => form.set('date', e.target.value)} />
                </Field>
                <Field label="Time" error={form.errors.time}>
                  <input type="time" className="input-field" value={form.values.time} onChange={e => form.set('time', e.target.value)} />
                </Field>
                <Field label="Guests">
                  <select className="input-field" value={form.values.guests} onChange={e => form.set('guests', e.target.value)}>
                    {[1,2,3,4,5,6,7,8].map(n => <option key={n} value={n}>{n} {n === 1 ? 'guest' : 'guests'}</option>)}
                  </select>
                </Field>
              </div>
              <Field label="Special requests">
                <textarea rows={3} className="input-field resize-none" value={form.values.notes} onChange={e => form.set('notes', e.target.value)} placeholder="Allergies, occasion, seating preference…" />
              </Field>
              <button type="submit" className="btn-forest w-full">Request Reservation</button>
              <p className="font-sans text-xs text-muted-400 text-center">Parties larger than 8? Please use our <a href="/events" className="text-forest-600 underline">Events</a> enquiry.</p>
            </form>
          )}
        </motion.div>

        {/* info */}
        <div className="space-y-5">
          {[
            { Icon: Clock, title: 'Opening hours', lines: hours.map(h => `${h.day} · ${h.time}`) },
            { Icon: MapPin, title: 'Find us', lines: [contact.address.full] },
            { Icon: Phone, title: 'Call us', lines: [contact.phone, contact.email] },
            { Icon: Users, title: 'Large groups', lines: ['Parties of 9+ are handled by our events team for a tailored experience.'] },
          ].map(card => (
            <div key={card.title} className="card-organic p-6">
              <div className="flex items-center gap-3 mb-3">
                <span className="grid place-items-center w-10 h-10 rounded-xl bg-leaf-500/12 text-forest-600"><card.Icon size={18} /></span>
                <h3 className="font-display text-lg font-semibold text-forest-800">{card.title}</h3>
              </div>
              {card.lines.map(l => <p key={l} className="font-sans text-sm text-muted-500 leading-relaxed">{l}</p>)}
            </div>
          ))}
        </div>
      </section>
    </>
  )
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="font-sans text-xs font-medium text-ink-700 mb-1.5 block">{label}</span>
      {children}
      {error && <span className="font-sans text-xs text-clay-600 mt-1 block">{error}</span>}
    </label>
  )
}
