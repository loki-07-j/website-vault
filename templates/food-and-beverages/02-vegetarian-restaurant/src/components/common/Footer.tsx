import { Link } from 'react-router-dom'
import { Leaf, Instagram, Facebook, MapPin, Phone, Mail, ArrowRight } from 'lucide-react'
import { site, contact, hours, social, nav } from '@/config/template.config'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="bg-forest-900 text-cream-200/80">
      {/* newsletter strip */}
      <div className="section-inner py-14 border-b border-cream-100/10">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="max-w-md">
            <h3 className="font-display text-3xl text-cream-50 font-medium">Join our table</h3>
            <p className="font-sans text-sm mt-2 text-cream-200/70">
              Seasonal menus, harvest dinners and a little kitchen wisdom — once a month, never more.
            </p>
          </div>
          <form className="flex w-full max-w-md gap-2" onSubmit={e => e.preventDefault()}>
            <input
              type="email"
              required
              placeholder="you@email.com"
              className="flex-1 bg-cream-50/5 border border-cream-100/15 rounded-full px-5 py-3 text-sm text-cream-50 placeholder:text-cream-200/40 focus:outline-none focus:border-sage-500"
            />
            <button className="btn-clay px-5 shrink-0">
              Subscribe <ArrowRight size={16} />
            </button>
          </form>
        </div>
      </div>

      {/* main */}
      <div className="section-inner py-14 grid grid-cols-2 md:grid-cols-4 gap-10">
        <div className="col-span-2 md:col-span-1">
          <div className="flex items-center gap-2.5 mb-4">
            <span className="grid place-items-center w-9 h-9 rounded-full bg-leaf-500 text-cream-50">
              <Leaf size={17} />
            </span>
            <span className="font-display text-2xl text-cream-50 font-semibold">{site.name}</span>
          </div>
          <p className="font-sans text-sm leading-relaxed text-cream-200/70 max-w-xs">
            {site.shortDesc} Proudly pure-vegetarian since {site.established}.
          </p>
          <div className="flex gap-3 mt-5">
            {[{ Icon: Instagram, href: social.instagram }, { Icon: Facebook, href: social.facebook }].map(({ Icon, href }, i) => (
              <a key={i} href={href} target="_blank" rel="noreferrer"
                className="grid place-items-center w-9 h-9 rounded-full border border-cream-100/15 text-cream-200/80 hover:bg-leaf-500 hover:text-cream-50 hover:border-leaf-500 transition-colors">
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-sans text-xs uppercase tracking-[0.18em] text-sage-500 mb-4">Explore</h4>
          <ul className="space-y-2.5 font-sans text-sm">
            {nav.map(l => (
              <li key={l.href}>
                <Link to={l.href} className="hover:text-cream-50 transition-colors">{l.label}</Link>
              </li>
            ))}
            <li><Link to="/reservations" className="hover:text-cream-50 transition-colors">Reservations</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-sans text-xs uppercase tracking-[0.18em] text-sage-500 mb-4">Hours</h4>
          <ul className="space-y-2.5 font-sans text-sm">
            {hours.map(h => (
              <li key={h.day}>
                <span className="block text-cream-50">{h.day}</span>
                <span className="text-cream-200/60">{h.time}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-sans text-xs uppercase tracking-[0.18em] text-sage-500 mb-4">Visit</h4>
          <ul className="space-y-3 font-sans text-sm">
            <li className="flex gap-2.5"><MapPin size={16} className="text-sage-500 shrink-0 mt-0.5" />{contact.address.full}</li>
            <li className="flex gap-2.5"><Phone size={16} className="text-sage-500 shrink-0" /><a href={`tel:${contact.phone}`} className="hover:text-cream-50">{contact.phone}</a></li>
            <li className="flex gap-2.5"><Mail size={16} className="text-sage-500 shrink-0" /><a href={`mailto:${contact.email}`} className="hover:text-cream-50">{contact.email}</a></li>
          </ul>
        </div>
      </div>

      {/* bottom */}
      <div className="border-t border-cream-100/10">
        <div className="section-inner py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-cream-200/55">
          <p>© {year} {site.name}. All rights reserved.</p>
          <div className="flex gap-5">
            <Link to="/privacy-policy" className="hover:text-cream-50">Privacy</Link>
            <Link to="/terms" className="hover:text-cream-50">Terms</Link>
            <Link to="/cookie-policy" className="hover:text-cream-50">Cookies</Link>
            <Link to="/faq" className="hover:text-cream-50">FAQ</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
