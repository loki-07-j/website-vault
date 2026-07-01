import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Instagram, Facebook, Youtube, Share2, MapPin, Phone, Mail, Clock, ArrowRight, Check } from 'lucide-react'
import Logo from './Logo'
import { nav, social, contact, site } from '../../config/template.config'

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  instagram: Instagram, facebook: Facebook, youtube: Youtube,
}
const SocialIcon = ({ name }: { name: string }) => {
  const I = iconMap[name] ?? Share2
  return <I className="h-[1.05rem] w-[1.05rem]" />
}

const exploreLinks = nav.filter(n => ['/', '/about', '/menu', '/events', '/gallery'].includes(n.path))
const moreLinks = [
  { label: 'Tea Masters', path: '/team' },
  { label: 'Careers', path: '/careers' },
  { label: 'Journal', path: '/blog' },
  { label: 'FAQ', path: '/faq' },
  { label: 'Reservations', path: '/reservations' },
]

export default function Footer() {
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)

  const subscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.trim()) return
    setDone(true)
    setEmail('')
    setTimeout(() => setDone(false), 3500)
  }

  return (
    <footer className="relative mt-10 border-t border-ink-600/70 bg-ink-950">
      {/* newsletter strip */}
      <div className="container-amara">
        <div className="grid gap-8 border-b border-ink-700/60 py-14 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div>
            <span className="eyebrow">The Leaf Letter</span>
            <h3 className="mt-4 text-3xl sm:text-4xl text-balance">
              Seasonal harvests, brewing notes &amp; quiet invitations.
            </h3>
          </div>
          <form onSubmit={subscribe} className="flex w-full flex-col gap-3 sm:flex-row">
            <input
              type="email"
              required
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="you@email.com"
              className="input flex-1"
              aria-label="Email address"
            />
            <button type="submit" className="btn-primary shrink-0">
              {done ? (<><Check className="h-4 w-4" /> Subscribed</>) : (<>Subscribe <ArrowRight className="h-4 w-4" /></>)}
            </button>
          </form>
        </div>
      </div>

      {/* main */}
      <div className="container-amara grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
        {/* brand */}
        <div>
          <Logo />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-sage-400">{site.description}</p>
          <div className="mt-6 flex items-center gap-3">
            {social.map(s => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label}
                 className="flex h-9 w-9 items-center justify-center rounded-full border border-ink-600 text-sage-400 transition-all hover:border-jade-400 hover:text-jade-300">
                <SocialIcon name={s.icon} />
              </a>
            ))}
          </div>
        </div>

        {/* explore */}
        <div>
          <h4 className="font-sans text-xs uppercase tracking-[0.22em] text-sage-500">Explore</h4>
          <ul className="mt-5 space-y-3">
            {exploreLinks.map(l => (
              <li key={l.path}>
                <Link to={l.path} className="text-sm text-porcelain-200 transition-colors hover:text-jade-300">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* more */}
        <div>
          <h4 className="font-sans text-xs uppercase tracking-[0.22em] text-sage-500">Discover</h4>
          <ul className="mt-5 space-y-3">
            {moreLinks.map(l => (
              <li key={l.path}>
                <Link to={l.path} className="text-sm text-porcelain-200 transition-colors hover:text-jade-300">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* visit */}
        <div>
          <h4 className="font-sans text-xs uppercase tracking-[0.22em] text-sage-500">Visit the House</h4>
          <ul className="mt-5 space-y-4 text-sm text-sage-300">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-jade-400" />
              <span>{contact.address.line1}<br />{contact.address.line2}</span>
            </li>
            <li>
              <a href={contact.phoneHref} className="flex gap-3 hover:text-jade-300">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-jade-400" /> {contact.phone}
              </a>
            </li>
            <li>
              <a href={contact.emailHref} className="flex gap-3 hover:text-jade-300">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-jade-400" /> {contact.email}
              </a>
            </li>
            <li className="flex gap-3">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-jade-400" />
              <span>{contact.hours[0].day}: {contact.hours[0].time}</span>
            </li>
          </ul>
        </div>
      </div>

      {/* bottom bar */}
      <div className="border-t border-ink-700/60">
        <div className="container-amara flex flex-col items-center justify-between gap-4 py-6 text-xs text-sage-500 sm:flex-row">
          <p>© {new Date().getFullYear()} {site.brandFull}. Steeped in Chennai since {site.established}.</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link to="/privacy-policy" className="hover:text-jade-300">Privacy</Link>
            <Link to="/terms" className="hover:text-jade-300">Terms</Link>
            <Link to="/cookie-policy" className="hover:text-jade-300">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
