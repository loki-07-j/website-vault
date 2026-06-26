import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from 'framer-motion'
import { Menu, X, Phone } from 'lucide-react'
import { cn } from '@/utils/cn'

const navLinks = [
  { label: 'About',    href: '/about' },
  { label: 'Menu',     href: '/menu' },
  { label: 'Gallery',  href: '/gallery' },
  { label: 'Events',   href: '/events' },
  { label: 'Team',     href: '/team' },
  { label: 'Blog',     href: '/blog' },
  { label: 'Contact',  href: '/contact' },
]

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()
  const { scrollY } = useScroll()

  // Smooth, continuous scroll-driven background — no boolean snap
  const rawBg      = useTransform(scrollY, [0, 80],  [0, 1])
  const rawPad     = useTransform(scrollY, [0, 80],  [20, 12])
  const bgOpacity  = useSpring(rawBg,  { stiffness: 200, damping: 30, mass: 0.6 })
  const padY       = useSpring(rawPad, { stiffness: 200, damping: 30, mass: 0.6 })

  useEffect(() => { setMobileOpen(false) }, [location])

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.65, ease: [0.25, 0.1, 0.25, 1] }}
        style={{ paddingTop: padY, paddingBottom: padY }}
        className="fixed top-0 left-0 right-0 z-40"
      >
        {/* scroll-driven background layer */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{
            opacity: bgOpacity,
            background: 'rgba(10, 5, 2, 0.82)',
            backdropFilter: 'blur(24px)',
            WebkitBackdropFilter: 'blur(24px)',
            borderBottom: '1px solid rgba(200,144,42,0.1)',
          }}
        />

        <div className="relative section-inner flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex flex-col leading-none group" aria-label="Aurum Grill Home">
            <span className="font-serif text-xl font-bold text-gold-gradient group-hover:opacity-90 transition-opacity tracking-wider">
              AURUM
            </span>
            <span className="font-sans text-[10px] font-light tracking-[0.35em] text-cream-300 uppercase -mt-0.5">
              GRILL
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Main navigation">
            {navLinks.map((link) => (
              <NavLink
                key={link.href}
                to={link.href}
                className={({ isActive }) =>
                  cn(
                    'font-sans text-sm font-medium tracking-wide transition-colors duration-200 relative group',
                    isActive ? 'text-gold-400' : 'text-cream-200 hover:text-gold-400',
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    <span
                      className={cn(
                        'absolute -bottom-0.5 left-0 h-px bg-gold-500 transition-all duration-300',
                        isActive ? 'w-full' : 'w-0 group-hover:w-full',
                      )}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="tel:+919876543210"
              className="flex items-center gap-1.5 text-xs font-sans text-muted-400 hover:text-gold-400 transition-colors"
            >
              <Phone className="w-3.5 h-3.5" />
              +91 98765 43210
            </a>
            <Link to="/reservations" className="btn-gold text-sm px-5 py-2.5">
              Reserve a Table
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileOpen((o) => !o)}
            className="lg:hidden p-2 text-cream-200 hover:text-gold-400 transition-colors"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
            className="fixed inset-0 z-30 glass-dark flex flex-col pt-24 pb-8 px-6"
          >
            <nav className="flex flex-col gap-1">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.055 }}
                >
                  <NavLink
                    to={link.href}
                    className={({ isActive }) =>
                      cn(
                        'block py-4 font-serif text-2xl border-b border-dark-600 transition-colors',
                        isActive ? 'text-gold-400' : 'text-cream-100 hover:text-gold-400',
                      )
                    }
                  >
                    {link.label}
                  </NavLink>
                </motion.div>
              ))}
            </nav>

            <div className="mt-8 flex flex-col gap-3">
              <Link to="/reservations" className="btn-gold text-center justify-center">
                Reserve a Table
              </Link>
              <a href="tel:+919876543210" className="btn-outline text-center justify-center">
                <Phone className="w-4 h-4" />
                Call Now
              </a>
            </div>

            <p className="mt-auto text-center text-xs text-muted-600 font-sans">
              © {new Date().getFullYear()} Aurum Grill. All rights reserved.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
