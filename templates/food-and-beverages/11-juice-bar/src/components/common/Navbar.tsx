import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Menu, X, ShoppingBag, Home, Citrus, Leaf, MapPin,
  Instagram, Facebook, Youtube, Music2, ArrowUpRight,
} from 'lucide-react'
import Logo from './Logo'
import { nav, social, site, contact } from '../../config/template.config'
import { motionEase } from '../../config/theme.config'
import { cn } from '../../utils/cn'

const socialIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  instagram: Instagram, facebook: Facebook, youtube: Youtube, tiktok: Music2,
}

/* primary links shown inline on desktop (rest live in the overlay) */
const primary = nav.filter(n => ['/about', '/menu', '/events', '/gallery', '/blog'].includes(n.path))

/* mobile bottom-tab destinations */
const tabs = [
  { label: 'Home', path: '/', icon: Home },
  { label: 'Menu', path: '/menu', icon: Citrus },
  { label: 'Cleanses', path: '/events', icon: Leaf },
  { label: 'Visit', path: '/contact', icon: MapPin },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => { setOpen(false) }, [pathname])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <>
      {/* ---------- ANNOUNCEMENT MARQUEE ---------- */}
      <AnimatePresence>
        {!scrolled && (
          <motion.div
            initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }}
            className="overflow-hidden bg-berry-grad text-white"
          >
            <div className="flex whitespace-nowrap py-2 text-xs font-semibold tracking-wide">
              <div className="flex shrink-0 animate-marquee items-center gap-8 pr-8">
                {Array.from({ length: 2 }).map((_, r) => (
                  <span key={r} className="flex items-center gap-8">
                    <span>🍓 Free delivery on the 3-Day Glow & above</span>
                    <span>•</span>
                    <span>🥤 Pressed fresh at 6am, every day</span>
                    <span>•</span>
                    <span>🌈 100% whole fruit · no concentrate · no added sugar</span>
                    <span>•</span>
                    <span>🍊 Order ahead &amp; skip the queue</span>
                    <span>•</span>
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ---------- TOP BAR ---------- */}
      <header
        className={cn(
          'sticky top-0 z-40 transition-all duration-300',
          scrolled ? 'bg-coconut-50/90 shadow-soft backdrop-blur-md' : 'bg-coconut-50/0',
        )}
      >
        <div className="container-viva flex items-center justify-between py-3.5">
          <Link to="/" aria-label={site.brandFull}>
            <Logo />
          </Link>

          {/* desktop inline nav */}
          <nav className="hidden items-center gap-1 lg:flex">
            {primary.map(item => {
              const active = pathname === item.path
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={cn(
                    'rounded-full px-4 py-2 font-sans text-sm font-medium transition-colors',
                    active ? 'text-berry-600' : 'text-plum-ink/70 hover:text-berry-600',
                  )}
                >
                  {item.label}
                </Link>
              )
            })}
          </nav>

          {/* right actions */}
          <div className="flex items-center gap-2">
            <Link to="/reservations" className="btn-primary px-5 py-2.5 text-sm">
              <ShoppingBag className="h-4 w-4" /> Order
            </Link>
            <button
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-coconut-200 text-plum-ink transition-colors hover:border-berry-400 hover:text-berry-600"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* ---------- MOBILE BOTTOM TAB BAR (app-style) ---------- */}
      <nav className="fixed inset-x-0 bottom-0 z-40 lg:hidden">
        <div className="mx-3 mb-3 flex items-center justify-around rounded-full border border-coconut-200 bg-white/95 px-2 py-2 shadow-pop backdrop-blur-md">
          {tabs.slice(0, 2).map(t => <Tab key={t.path} {...t} active={pathname === t.path} />)}
          {/* center raised Order FAB */}
          <Link
            to="/reservations"
            aria-label="Order"
            className="-mt-7 flex h-14 w-14 flex-col items-center justify-center rounded-full bg-berry-grad text-white shadow-juicy"
          >
            <ShoppingBag className="h-5 w-5" />
            <span className="text-[0.55rem] font-bold">ORDER</span>
          </Link>
          {tabs.slice(2).map(t => <Tab key={t.path} {...t} active={pathname === t.path} />)}
        </div>
      </nav>

      {/* ---------- FULL-SCREEN OVERLAY MENU ---------- */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 overflow-y-auto bg-plum-900/95 backdrop-blur-xl"
          >
            <div className="absolute inset-0 opacity-30" style={{ background: 'radial-gradient(70% 50% at 80% 0%, rgba(236,28,100,0.4), transparent), radial-gradient(60% 50% at 0% 100%, rgba(255,122,24,0.3), transparent)' }} />
            <button
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="absolute right-5 top-5 z-10 flex h-12 w-12 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-berry-400 hover:text-berry-300"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative mx-auto grid min-h-screen w-full max-w-[1280px] grid-cols-1 gap-10 px-6 py-24 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:px-12">
              <nav className="flex flex-col">
                <span className="mb-6 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-berry-300">Menu</span>
                <ul className="space-y-1">
                  {nav.map((item, i) => {
                    const active = pathname === item.path
                    return (
                      <motion.li
                        key={item.path}
                        initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.45, ease: motionEase, delay: 0.06 + i * 0.04 }}
                      >
                        <Link to={item.path} className="group flex items-center gap-4 py-1.5">
                          <span className="font-sans text-xs tabular-nums text-white/30">0{i + 1}</span>
                          <span className={cn(
                            'font-display text-3xl font-bold transition-colors sm:text-4xl',
                            active ? 'rainbow-text' : 'text-white group-hover:text-berry-300',
                          )}>
                            {item.label}
                          </span>
                          <ArrowUpRight className="ml-auto h-5 w-5 -translate-x-2 text-berry-300 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                        </Link>
                      </motion.li>
                    )
                  })}
                </ul>
              </nav>

              <motion.div
                initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, ease: motionEase, delay: 0.2 }}
                className="hidden lg:block"
              >
                <div className="relative overflow-hidden rounded-4xl">
                  <img src={site.heroPoster} alt="Fresh-pressed juices" className="h-[420px] w-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-plum-900 via-transparent to-transparent" />
                  <div className="absolute bottom-0 p-7 text-white">
                    <p className="font-display text-3xl font-bold">{site.tagline}</p>
                    <p className="mt-2 max-w-xs text-sm text-white/70">{site.description}</p>
                  </div>
                </div>
                <div className="mt-6 flex items-center justify-between">
                  <a href={contact.phoneHref} className="text-sm text-white/70 hover:text-berry-300">{contact.phone}</a>
                  <div className="flex gap-3">
                    {social.map(s => {
                      const I = socialIcons[s.icon] ?? Music2
                      return (
                        <a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label}
                           className="text-white/60 transition-colors hover:text-berry-300">
                          <I className="h-5 w-5" />
                        </a>
                      )
                    })}
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

function Tab({ label, path, icon: Icon, active }: { label: string; path: string; icon: React.ComponentType<{ className?: string }>; active: boolean }) {
  return (
    <Link to={path} className="flex flex-1 flex-col items-center gap-0.5 py-1">
      <Icon className={cn('h-5 w-5 transition-colors', active ? 'text-berry-600' : 'text-plum-ink/50')} />
      <span className={cn('text-[0.6rem] font-semibold', active ? 'text-berry-600' : 'text-plum-ink/50')}>{label}</span>
    </Link>
  )
}
