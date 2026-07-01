import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X, Instagram, Facebook, Youtube, Share2, ArrowUpRight, Phone } from 'lucide-react'
import Logo from './Logo'
import { nav, social, contact, site } from '../../config/template.config'
import { motionEase } from '../../config/theme.config'
import { cn } from '../../utils/cn'

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  instagram: Instagram,
  facebook: Facebook,
  youtube: Youtube,
}
const SocialIcon = ({ name }: { name: string }) => {
  const I = iconMap[name] ?? Share2
  return <I className="h-4 w-4" />
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  // close overlay on route change
  useEffect(() => { setOpen(false) }, [pathname])

  // lock body scroll while overlay open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  // close on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <>
      {/* ---------- DESKTOP LEFT RAIL ---------- */}
      <aside className="fixed left-0 top-0 z-40 hidden h-screen w-[var(--rail)] flex-col items-center justify-between border-r border-ink-600/70 bg-ink-950/80 py-7 backdrop-blur-md shadow-rail lg:flex">
        <Link to="/" aria-label={site.brandFull} className="group">
          <Logo withText={false} markClassName="h-9 w-9 transition-transform duration-500 group-hover:rotate-[8deg]" />
        </Link>

        <button
          onClick={() => setOpen(true)}
          className="group flex flex-col items-center gap-3"
          aria-label="Open menu"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-full border border-ink-500 text-porcelain-100 transition-all duration-300 group-hover:border-jade-400 group-hover:bg-jade-500/10 group-hover:text-jade-300">
            <Menu className="h-5 w-5" />
          </span>
          <span className="font-sans text-[0.62rem] uppercase tracking-[0.3em] text-sage-400 [writing-mode:vertical-rl] group-hover:text-jade-300">
            Menu
          </span>
        </button>

        <div className="flex flex-col items-center gap-4">
          {social.slice(0, 3).map(s => (
            <a key={s.label} href={s.href} target="_blank" rel="noreferrer"
               aria-label={s.label}
               className="text-sage-500 transition-colors hover:text-jade-300">
              <SocialIcon name={s.icon} />
            </a>
          ))}
        </div>
      </aside>

      {/* ---------- MOBILE TOP BAR ---------- */}
      <header className="fixed inset-x-0 top-0 z-40 flex items-center justify-between border-b border-ink-600/60 bg-ink-950/85 px-5 py-3.5 backdrop-blur-md lg:hidden">
        <Link to="/" aria-label={site.brandFull}>
          <Logo />
        </Link>
        <button
          onClick={() => setOpen(true)}
          aria-label="Open menu"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-ink-500 text-porcelain-100"
        >
          <Menu className="h-5 w-5" />
        </button>
      </header>

      {/* ---------- FLOATING RESERVE PILL ---------- */}
      <Link
        to="/reservations"
        className={cn(
          'fixed right-5 top-5 z-40 hidden items-center gap-2 rounded-full border border-jade-500/40 bg-ink-900/70 px-5 py-2.5 font-sans text-xs uppercase tracking-[0.18em] text-porcelain-100 backdrop-blur-md transition-all hover:border-jade-400 hover:bg-jade-500/15 lg:inline-flex',
        )}
      >
        Reserve a Table
        <ArrowUpRight className="h-4 w-4 text-jade-300" />
      </Link>

      {/* ---------- FULL-SCREEN OVERLAY MENU ---------- */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: motionEase }}
            className="fixed inset-0 z-50 overflow-y-auto bg-ink-950/95 backdrop-blur-xl"
          >
            {/* close */}
            <button
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="absolute right-5 top-5 z-10 flex h-12 w-12 items-center justify-center rounded-full border border-ink-500 text-porcelain-100 transition-colors hover:border-jade-400 hover:text-jade-300"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="mx-auto grid min-h-screen w-full max-w-[1320px] grid-cols-1 gap-10 px-6 py-24 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:px-16">
              {/* links */}
              <nav className="flex flex-col">
                <span className="eyebrow mb-8">Where to next</span>
                <ul>
                  {nav.map((item, i) => {
                    const active = pathname === item.path
                    return (
                      <motion.li
                        key={item.path}
                        initial={{ opacity: 0, x: -28 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, ease: motionEase, delay: 0.08 + i * 0.045 }}
                        className="overflow-hidden border-b border-ink-700/60"
                      >
                        <Link
                          to={item.path}
                          className="group flex items-baseline gap-4 py-3"
                        >
                          <span className="font-sans text-xs tabular-nums text-sage-600">
                            0{i + 1}
                          </span>
                          <span
                            className={cn(
                              'font-display text-3xl leading-tight transition-colors duration-300 sm:text-4xl lg:text-5xl',
                              active ? 'jade-text' : 'text-porcelain-100 group-hover:text-jade-300',
                            )}
                          >
                            {item.label}
                          </span>
                          <ArrowUpRight className="ml-auto h-5 w-5 -translate-x-2 text-jade-400 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
                        </Link>
                      </motion.li>
                    )
                  })}
                </ul>
              </nav>

              {/* featured panel */}
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, ease: motionEase, delay: 0.2 }}
                className="hidden lg:block"
              >
                <div className="relative overflow-hidden rounded-3xl border border-ink-600">
                  <img
                    src={site.heroPoster}
                    alt="Steaming chai poured at Amara"
                    className="h-[440px] w-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/30 to-transparent" />
                  <div className="absolute bottom-0 p-7">
                    <p className="font-display text-2xl text-porcelain-100">{site.tagline}</p>
                    <p className="mt-2 max-w-xs text-sm text-sage-300">{site.description}</p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                  <a href={contact.phoneHref} className="inline-flex items-center gap-2 text-sm text-porcelain-200 hover:text-jade-300">
                    <Phone className="h-4 w-4 text-jade-400" /> {contact.phone}
                  </a>
                  <div className="flex items-center gap-4">
                    {social.map(s => (
                      <a key={s.label} href={s.href} target="_blank" rel="noreferrer"
                         aria-label={s.label}
                         className="text-sage-500 transition-colors hover:text-jade-300">
                        <SocialIcon name={s.icon} />
                      </a>
                    ))}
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
