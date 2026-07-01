import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Instagram, Facebook, Youtube, Music2, MapPin, Phone, Mail, Clock, ArrowRight, Check } from 'lucide-react'
import Logo from './Logo'
import { nav, social, contact, site } from '../../config/template.config'

const socialIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  instagram: Instagram, facebook: Facebook, youtube: Youtube, tiktok: Music2,
}

const exploreLinks = nav.filter(n => ['/', '/about', '/menu', '/events', '/gallery'].includes(n.path))
const moreLinks = [
  { label: 'Crew', path: '/team' },
  { label: 'Careers', path: '/careers' },
  { label: 'Journal', path: '/blog' },
  { label: 'FAQ', path: '/faq' },
  { label: 'Order Now', path: '/reservations' },
]

export default function Footer() {
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)
  const subscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.trim()) return
    setDone(true); setEmail(''); setTimeout(() => setDone(false), 3500)
  }

  return (
    <footer className="relative mt-10 overflow-hidden rounded-t-[2.5rem] bg-plum-800 text-coconut-50">
      {/* rainbow top edge */}
      <div className="h-1.5 w-full bg-rainbow" />

      <div className="container-viva">
        {/* newsletter */}
        <div className="grid gap-8 border-b border-white/10 py-14 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-berry-300">
              The Fresh List
            </span>
            <h3 className="mt-4 font-display text-3xl font-bold sm:text-4xl text-balance">
              Get first dibs on new presses &amp; cleanse drops.
            </h3>
          </div>
          <form onSubmit={subscribe} className="flex w-full flex-col gap-3 sm:flex-row">
            <input
              type="email" required value={email} onChange={e => setEmail(e.target.value)}
              placeholder="you@email.com"
              className="flex-1 rounded-full border-2 border-white/15 bg-white/5 px-5 py-3.5 text-coconut-50 placeholder:text-white/40 outline-none transition focus:border-berry-400"
              aria-label="Email address"
            />
            <button type="submit" className="btn-primary shrink-0">
              {done ? (<><Check className="h-4 w-4" /> Done!</>) : (<>Subscribe <ArrowRight className="h-4 w-4" /></>)}
            </button>
          </form>
        </div>

        {/* main */}
        <div className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
          <div>
            <Logo light />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/60">{site.description}</p>
            <div className="mt-6 flex items-center gap-3">
              {social.map(s => {
                const I = socialIcons[s.icon] ?? Music2
                return (
                  <a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label}
                     className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white/70 transition-all hover:bg-berry-500 hover:text-white">
                    <I className="h-[1.05rem] w-[1.05rem]" />
                  </a>
                )
              })}
            </div>
          </div>

          <div>
            <h4 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-white/40">Explore</h4>
            <ul className="mt-5 space-y-3">
              {exploreLinks.map(l => (
                <li key={l.path}><Link to={l.path} className="text-sm text-white/80 transition-colors hover:text-berry-300">{l.label}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-white/40">More</h4>
            <ul className="mt-5 space-y-3">
              {moreLinks.map(l => (
                <li key={l.path}><Link to={l.path} className="text-sm text-white/80 transition-colors hover:text-berry-300">{l.label}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-white/40">Find Us</h4>
            <ul className="mt-5 space-y-4 text-sm text-white/70">
              <li className="flex gap-3"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-berry-400" /><span>{contact.address.line1}<br />{contact.address.line2}</span></li>
              <li><a href={contact.phoneHref} className="flex gap-3 hover:text-berry-300"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-berry-400" /> {contact.phone}</a></li>
              <li><a href={contact.emailHref} className="flex gap-3 hover:text-berry-300"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-berry-400" /> {contact.email}</a></li>
              <li className="flex gap-3"><Clock className="mt-0.5 h-4 w-4 shrink-0 text-berry-400" /><span>{contact.hours[0].day}: {contact.hours[0].time}</span></li>
            </ul>
          </div>
        </div>

        {/* bottom */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-6 pb-24 text-xs text-white/50 sm:flex-row lg:pb-6">
          <p>© {new Date().getFullYear()} {site.brandFull}. Pressed fresh in Bengaluru since {site.established}.</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link to="/privacy-policy" className="hover:text-berry-300">Privacy</Link>
            <Link to="/terms" className="hover:text-berry-300">Terms</Link>
            <Link to="/cookie-policy" className="hover:text-berry-300">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
