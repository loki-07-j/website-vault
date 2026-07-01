import { useState } from 'react'
import { motion } from 'framer-motion'
import { Check, Clock, Users, CalendarDays, Phone } from 'lucide-react'
import SEO from '../components/common/SEO'
import PageHero from '../components/common/PageHero'
import Reveal from '../components/common/Reveal'
import { useFormValidation } from '../hooks/useFormValidation'
import { contact } from '../config/template.config'
import { motionEase } from '../config/theme.config'

const occasions = ['A quiet table', 'Tea tasting / flight', 'Business meeting', 'Celebration', 'Private room']
const times = ['8:30 AM', '10:00 AM', '11:30 AM', '1:00 PM', '3:00 PM', '4:30 PM', '6:00 PM', '7:30 PM', '9:00 PM']

export default function ReservationsPage() {
  const [done, setDone] = useState(false)
  const { values, errors, set, validate, reset } = useFormValidation(
    { name: '', email: '', phone: '', date: '', time: '3:00 PM', guests: '2', occasion: 'A quiet table', notes: '' },
    { name: ['required'], email: ['required', 'email'], phone: ['required', 'phone'], date: ['required'] },
  )

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setDone(true)
    reset()
    setTimeout(() => setDone(false), 5000)
  }

  return (
    <>
      <SEO title="Reservations" description="Reserve a table, a tasting or the private room at Amara Tea House." image="/assets/images/23.jpg" />
      <PageHero
        eyebrow="Hold your cup"
        title="Reserve a Table"
        subtitle="Walk-ins are always welcome at the tea bar. For weekends, tastings or the private room, let us hold your spot."
        image="/assets/images/23.jpg"
        crumb="Reservations"
      />

      <section className="section">
        <div className="container-amara grid gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          {/* form */}
          <Reveal>
            <form onSubmit={submit} className="card p-7 sm:p-9">
              <h2 className="font-display text-3xl text-porcelain-100">Request a reservation</h2>
              <p className="mt-2 text-sm text-sage-400">We confirm every booking by phone or email within a few hours.</p>

              <div className="mt-7 grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="label">Full name</label>
                  <input className="input" value={values.name} onChange={e => set('name', e.target.value)} placeholder="Your name" />
                  {errors.name && <p className="mt-1.5 text-xs text-clay-400">{errors.name}</p>}
                </div>
                <div>
                  <label className="label">Phone</label>
                  <input className="input" value={values.phone} onChange={e => set('phone', e.target.value)} placeholder="+91 …" />
                  {errors.phone && <p className="mt-1.5 text-xs text-clay-400">{errors.phone}</p>}
                </div>
                <div className="sm:col-span-2">
                  <label className="label">Email</label>
                  <input className="input" value={values.email} onChange={e => set('email', e.target.value)} placeholder="you@email.com" />
                  {errors.email && <p className="mt-1.5 text-xs text-clay-400">{errors.email}</p>}
                </div>
                <div>
                  <label className="label">Date</label>
                  <input type="date" className="input" value={values.date} onChange={e => set('date', e.target.value)} />
                  {errors.date && <p className="mt-1.5 text-xs text-clay-400">{errors.date}</p>}
                </div>
                <div>
                  <label className="label">Time</label>
                  <select className="input" value={values.time} onChange={e => set('time', e.target.value)}>
                    {times.map(t => <option key={t}>{t}</option>)}
                  </select>
                </div>
                <div>
                  <label className="label">Guests</label>
                  <select className="input" value={values.guests} onChange={e => set('guests', e.target.value)}>
                    {['1', '2', '3', '4', '5', '6', '7', '8+'].map(g => <option key={g}>{g}</option>)}
                  </select>
                </div>
                <div>
                  <label className="label">Occasion</label>
                  <select className="input" value={values.occasion} onChange={e => set('occasion', e.target.value)}>
                    {occasions.map(o => <option key={o}>{o}</option>)}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="label">Anything we should know?</label>
                  <textarea rows={3} className="input resize-none" value={values.notes} onChange={e => set('notes', e.target.value)} placeholder="Allergies, preferences, a tea you love…" />
                </div>
              </div>

              <button type="submit" className="btn-primary mt-7 w-full">
                {done ? (<><Check className="h-4 w-4" /> Request received — we’ll confirm shortly</>) : 'Request reservation'}
              </button>
              {done && (
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4, ease: motionEase }} className="mt-3 text-center text-sm text-jade-300">
                  Thank you — a host will reach out to confirm.
                </motion.p>
              )}
            </form>
          </Reveal>

          {/* info */}
          <Reveal delay={0.1}>
            <div className="overflow-hidden rounded-3xl border border-ink-600">
              <img src="/assets/images/33.jpg" alt="Amara interior" className="h-56 w-full object-cover" loading="lazy" />
              <div className="space-y-6 p-7">
                {[
                  { icon: Clock, title: 'Opening hours', lines: contact.hours.map(h => `${h.day} · ${h.time}`) },
                  { icon: Users, title: 'Groups & private room', lines: ['Tables of 4+ by reservation', 'Private tasting room seats 8–24'] },
                  { icon: CalendarDays, title: 'Tastings', lines: ['Origins flight daily · 3 PM', 'Gongfu flights weekends'] },
                  { icon: Phone, title: 'Prefer to call?', lines: [contact.phone, contact.email] },
                ].map(block => (
                  <div key={block.title} className="flex gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-jade-500/12 text-jade-300">
                      <block.icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-display text-lg text-porcelain-100">{block.title}</h3>
                      {block.lines.map(l => <p key={l} className="text-sm text-sage-400">{l}</p>)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
