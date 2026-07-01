import { useState } from 'react'
import { MapPin, Briefcase, Check, ArrowRight } from 'lucide-react'
import SEO from '../components/common/SEO'
import PageHero from '../components/common/PageHero'
import SectionHeader from '../components/common/SectionHeader'
import Reveal from '../components/common/Reveal'
import { useFormValidation } from '../hooks/useFormValidation'
import { jobs, perks } from '../data/careers.data'

export default function CareersPage() {
  const [done, setDone] = useState(false)
  const { values, errors, set, validate, reset } = useFormValidation(
    { name: '', email: '', role: jobs[0].title, message: '' },
    { name: ['required'], email: ['required', 'email'] },
  )

  const apply = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setDone(true); reset(); setTimeout(() => setDone(false), 5000)
  }

  return (
    <>
      <SEO title="Careers" description="Join the Amara Tea House team — hosts, baristas, blenders and events roles in Chennai." image="/assets/images/27.jpg" />
      <PageHero
        eyebrow="Build the room with us"
        title="Careers at Amara"
        subtitle="We hire for curiosity and care first — the tea knowledge, we’ll teach. Come grow with a house that takes the leaf seriously."
        image="/assets/images/27.jpg"
        crumb="Careers"
      />

      {/* perks */}
      <section className="section">
        <div className="container-amara">
          <SectionHeader align="center" eyebrow="Why Amara" title={<>More than a <span className="jade-text">shift</span>.</>} className="mx-auto" />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {perks.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.08}>
                <div className="card h-full p-6 text-center">
                  <h3 className="font-display text-xl text-porcelain-100">{p.title}</h3>
                  <p className="mt-2 text-sm text-sage-400">{p.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* openings + form */}
      <section className="pb-24">
        <div className="container-amara grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h2 className="font-display text-3xl text-porcelain-100">Open positions</h2>
            <div className="mt-7 space-y-4">
              {jobs.map((job, i) => (
                <Reveal key={job.id} delay={i * 0.06}>
                  <div className="card card-hover group flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <h3 className="font-display text-xl text-porcelain-100">{job.title}</h3>
                      <div className="mt-2 flex flex-wrap gap-4 text-xs text-sage-400">
                        <span className="inline-flex items-center gap-1.5"><Briefcase className="h-3.5 w-3.5 text-jade-400" /> {job.department} · {job.type}</span>
                        <span className="inline-flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5 text-jade-400" /> {job.location}</span>
                      </div>
                      <p className="mt-3 max-w-lg text-sm text-sage-400">{job.blurb}</p>
                    </div>
                    <button
                      onClick={() => { set('role', job.title); document.getElementById('apply')?.scrollIntoView({ behavior: 'smooth' }) }}
                      className="btn-outline shrink-0"
                    >
                      Apply <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* form */}
          <div id="apply">
            <form onSubmit={apply} className="card sticky top-8 p-7 sm:p-8">
              <h2 className="font-display text-2xl text-porcelain-100">Apply now</h2>
              <p className="mt-2 text-sm text-sage-400">Tell us a little about you. We read every application.</p>
              <div className="mt-6 space-y-5">
                <div>
                  <label className="label">Full name</label>
                  <input className="input" value={values.name} onChange={e => set('name', e.target.value)} placeholder="Your name" />
                  {errors.name && <p className="mt-1.5 text-xs text-clay-400">{errors.name}</p>}
                </div>
                <div>
                  <label className="label">Email</label>
                  <input className="input" value={values.email} onChange={e => set('email', e.target.value)} placeholder="you@email.com" />
                  {errors.email && <p className="mt-1.5 text-xs text-clay-400">{errors.email}</p>}
                </div>
                <div>
                  <label className="label">Role</label>
                  <select className="input" value={values.role} onChange={e => set('role', e.target.value)}>
                    {jobs.map(j => <option key={j.id}>{j.title}</option>)}
                  </select>
                </div>
                <div>
                  <label className="label">Why Amara?</label>
                  <textarea rows={4} className="input resize-none" value={values.message} onChange={e => set('message', e.target.value)} placeholder="A few lines about you and your love of tea…" />
                </div>
              </div>
              <button type="submit" className="btn-primary mt-6 w-full">
                {done ? (<><Check className="h-4 w-4" /> Application sent</>) : 'Send application'}
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  )
}
