import { useState } from 'react'
import { MapPin, Phone, Mail, Clock, Check } from 'lucide-react'
import SEO from '../components/common/SEO'
import PageHero from '../components/common/PageHero'
import Reveal from '../components/common/Reveal'
import { useFormValidation } from '../hooks/useFormValidation'
import { contact, social } from '../config/template.config'

const subjects = ['General enquiry', 'Reservations', 'Private event / booking', 'Orders & gifting', 'Careers', 'Press']

export default function ContactPage() {
  const [done, setDone] = useState(false)
  const { values, errors, set, validate, reset } = useFormValidation(
    { name: '', email: '', phone: '', subject: subjects[0], message: '' },
    { name: ['required'], email: ['required', 'email'], message: ['required'] },
  )

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setDone(true); reset(); setTimeout(() => setDone(false), 5000)
  }

  const cards = [
    { icon: MapPin, title: 'Visit', lines: [contact.address.line1, contact.address.line2] },
    { icon: Phone, title: 'Call', lines: [contact.phone], href: contact.phoneHref },
    { icon: Mail, title: 'Email', lines: [contact.email], href: contact.emailHref },
    { icon: Clock, title: 'Hours', lines: contact.hours.map(h => `${h.day}: ${h.time}`) },
  ]

  return (
    <>
      <SEO title="Visit Us" description="Find Amara Tea House in Alwarpet, Chennai — hours, directions and a line to our hosts." image="/assets/images/33.jpg" />
      <PageHero
        eyebrow="We’d love to pour you a cup"
        title="Visit Us"
        subtitle="Find us in Alwarpet, drop us a line, or just turn up — the kettle is on."
        image="/assets/images/33.jpg"
        crumb="Visit Us"
      />

      {/* contact cards */}
      <section className="section">
        <div className="container-amara">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {cards.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.07}>
                <div className="card h-full p-6">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-jade-500/12 text-jade-300">
                    <c.icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-display text-xl text-porcelain-100">{c.title}</h3>
                  <div className="mt-2 space-y-0.5">
                    {c.lines.map(l =>
                      c.href ? (
                        <a key={l} href={c.href} className="block text-sm text-sage-400 hover:text-jade-300">{l}</a>
                      ) : (
                        <p key={l} className="text-sm text-sage-400">{l}</p>
                      ),
                    )}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* form + map */}
          <div className="mt-14 grid gap-10 lg:grid-cols-2">
            <Reveal>
              <form onSubmit={submit} className="card p-7 sm:p-9">
                <h2 className="font-display text-3xl text-porcelain-100">Send a message</h2>
                <p className="mt-2 text-sm text-sage-400">We reply to every note within a day.</p>
                <div className="mt-7 grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="label">Name</label>
                    <input className="input" value={values.name} onChange={e => set('name', e.target.value)} placeholder="Your name" />
                    {errors.name && <p className="mt-1.5 text-xs text-clay-400">{errors.name}</p>}
                  </div>
                  <div>
                    <label className="label">Phone</label>
                    <input className="input" value={values.phone} onChange={e => set('phone', e.target.value)} placeholder="+91 … (optional)" />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="label">Email</label>
                    <input className="input" value={values.email} onChange={e => set('email', e.target.value)} placeholder="you@email.com" />
                    {errors.email && <p className="mt-1.5 text-xs text-clay-400">{errors.email}</p>}
                  </div>
                  <div className="sm:col-span-2">
                    <label className="label">Subject</label>
                    <select className="input" value={values.subject} onChange={e => set('subject', e.target.value)}>
                      {subjects.map(s => <option key={s}>{s}</option>)}
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label className="label">Message</label>
                    <textarea rows={4} className="input resize-none" value={values.message} onChange={e => set('message', e.target.value)} placeholder="How can we help?" />
                    {errors.message && <p className="mt-1.5 text-xs text-clay-400">{errors.message}</p>}
                  </div>
                </div>
                <button type="submit" className="btn-primary mt-7 w-full">
                  {done ? (<><Check className="h-4 w-4" /> Message sent — thank you</>) : 'Send message'}
                </button>
              </form>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="flex h-full flex-col gap-6">
                <div className="overflow-hidden rounded-3xl border border-ink-600">
                  <iframe
                    title="Amara Tea House location"
                    src={`https://www.google.com/maps?q=${encodeURIComponent(contact.address.mapQuery)}&output=embed`}
                    className="h-72 w-full grayscale-[0.3]"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
                <div className="card flex-1 p-7">
                  <h3 className="font-display text-2xl text-porcelain-100">Follow the leaf</h3>
                  <p className="mt-2 text-sm text-sage-400">New harvests, tastings and quiet invitations land first on our socials.</p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    {social.map(s => (
                      <a key={s.label} href={s.href} target="_blank" rel="noreferrer"
                         className="rounded-full border border-ink-600 px-4 py-2 text-sm text-sage-300 transition-all hover:border-jade-400 hover:text-jade-300">
                        {s.label} <span className="text-sage-500">{s.handle}</span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  )
}
