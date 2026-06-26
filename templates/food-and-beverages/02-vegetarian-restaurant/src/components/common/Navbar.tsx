import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence, useScroll, useTransform, useMotionTemplate } from 'framer-motion'
import { Menu, X, Leaf, Clock, Phone } from 'lucide-react'
import { cn } from '@/utils/cn'
import { site, contact, hours, nav } from '@/config/template.config'

function Wordmark() {
  return (
    <Link to="/" className="flex items-center gap-2.5 flex-shrink-0">
      <span className="grid place-items-center w-9 h-9 rounded-full bg-forest-700 text-cream-50">
        <Leaf size={17} strokeWidth={2} />
      </span>
      <span className="font-display text-[1.45rem] font-semibold text-forest-800 leading-none tracking-tight">
        {site.name}
      </span>
    </Link>
  )
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  /* Scroll-linked, continuous merge into the glass state (0 → 90px) */
  const { scrollY } = useScroll()
  const navBg = useTransform(scrollY, [0, 90], ['rgba(250,247,240,0)', 'rgba(250,247,240,0.78)'])
  const navBorder = useTransform(scrollY, [0, 90], ['rgba(30,58,43,0)', 'rgba(30,58,43,0.08)'])
  const navShadow = useTransform(scrollY, [0, 90], ['0 0 0 0 rgba(30,58,43,0)', '0 12px 40px rgba(30,58,43,0.10)'])
  const blurPx = useTransform(scrollY, [0, 90], [0, 18])
  const navBlur = useMotionTemplate`blur(${blurPx}px)`

  useEffect(() => { setOpen(false) }, [pathname])

  return (
    <>
      {/* thin info strip */}
      <div className="hidden md:block bg-forest-800 text-cream-200/90">
        <div className="section-inner h-9 flex items-center justify-between text-[12px] font-sans">
          <span className="inline-flex items-center gap-2">
            <Clock size={13} className="text-sage-500" />
            {hours[0].time} · Pure Vegetarian
          </span>
          <a href={`tel:${contact.phone}`} className="inline-flex items-center gap-2 hover:text-cream-50 transition-colors">
            <Phone size={13} className="text-sage-500" />
            {contact.phone}
          </a>
        </div>
      </div>

      {/* floating pill navbar */}
      <motion.header
        className="sticky top-3 z-40 px-3 sm:px-5"
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      >
        <motion.div
          style={{
            backgroundColor: navBg,
            backdropFilter: navBlur,
            WebkitBackdropFilter: navBlur,
            boxShadow: navShadow,
            borderColor: navBorder,
          }}
          className="max-w-7xl mx-auto rounded-full px-4 sm:px-6 h-16 flex items-center justify-between gap-4 border border-transparent"
        >
          <Wordmark />

          <nav className="hidden lg:flex items-center gap-7">
            {nav.map(link => (
              <NavLink
                key={link.href}
                to={link.href}
                className={({ isActive }) =>
                  cn(
                    'font-sans text-[14px] font-medium link-underline transition-colors',
                    isActive ? 'text-clay-500' : 'text-ink-700 hover:text-forest-600',
                  )
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link to="/reservations" className="hidden sm:inline-flex btn-forest px-5 py-2.5 text-[13px]">
              Reserve a Table
            </Link>
            <button
              className="lg:hidden grid place-items-center w-10 h-10 rounded-full text-forest-800 hover:bg-forest-700/8 transition-colors"
              onClick={() => setOpen(v => !v)}
              aria-label="Toggle menu"
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </motion.div>
      </motion.header>

      {/* mobile overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-30 lg:hidden bg-cream-100/97 backdrop-blur-xl pt-28 px-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <nav className="flex flex-col gap-1">
              {nav.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -18 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <NavLink
                    to={link.href}
                    className={({ isActive }) =>
                      cn(
                        'block py-3.5 font-display text-3xl font-medium border-b border-forest-700/10',
                        isActive ? 'text-clay-500' : 'text-forest-800',
                      )
                    }
                  >
                    {link.label}
                  </NavLink>
                </motion.div>
              ))}
              <Link to="/reservations" className="btn-forest mt-8 w-full">
                Reserve a Table
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
