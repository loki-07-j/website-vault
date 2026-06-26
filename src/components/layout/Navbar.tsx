import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Vault, ChevronDown, LockKeyhole } from 'lucide-react'
import { useVault } from '../../context/VaultContext'

const navLinks = [
  { label: 'Templates', href: '/templates' },
  { label: 'Categories', href: '/categories' },
  { label: 'Pricing', href: '/pricing' },
]

const moreLinks = [
  { label: 'Contact', href: '/contact' },
  { label: 'FAQ', href: '/faq' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [moreOpen, setMoreOpen] = useState(false)
  const location = useLocation()
  const { reset } = useVault()

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setMoreOpen(false)
  }, [location.pathname])

  return (
    <>
      <motion.header
        className="fixed top-0 left-0 right-0 z-40 transition-all duration-300"
        style={{
          background: scrolled ? 'rgba(8,8,10,0.92)' : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(38,38,46,0.8)' : '1px solid transparent',
        }}
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 flex-shrink-0">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{
                background: 'linear-gradient(135deg, #1a1508, #2a2010)',
                border: '1.5px solid #c9a84c',
                boxShadow: '0 0 12px rgba(201,168,76,0.2)',
              }}
            >
              <Vault size={16} style={{ color: '#c9a84c' }} />
            </div>
            <span className="font-black text-lg tracking-tight">
              Website <span className="gold-text">Vault</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map(link => (
              <NavLink
                key={link.href}
                to={link.href}
                className={({ isActive }) =>
                  `px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'text-vault-gold bg-vault-gold/10'
                      : 'text-vault-light hover:text-vault-white hover:bg-white/5'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}

            {/* More dropdown */}
            <div className="relative">
              <button
                className="btn-ghost text-sm flex items-center gap-1"
                onMouseEnter={() => setMoreOpen(true)}
                onMouseLeave={() => setMoreOpen(false)}
              >
                More <ChevronDown size={14} />
              </button>
              <AnimatePresence>
                {moreOpen && (
                  <motion.div
                    className="absolute top-full left-0 mt-1 w-40 glass-panel rounded-xl py-1 shadow-card"
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.15 }}
                    onMouseEnter={() => setMoreOpen(true)}
                    onMouseLeave={() => setMoreOpen(false)}
                  >
                    {moreLinks.map(link => (
                      <NavLink
                        key={link.href}
                        to={link.href}
                        className={({ isActive }) =>
                          `block px-4 py-2.5 text-sm transition-colors ${
                            isActive ? 'text-vault-gold' : 'text-vault-light hover:text-vault-white'
                          }`
                        }
                      >
                        {link.label}
                      </NavLink>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden md:flex items-center gap-2">
            {/* Auth links hidden — secret-key access only
            <Link to="/login" className="btn-ghost text-sm">Sign In</Link>
            <Link to="/templates" className="btn-primary text-sm px-5 py-2.5">Browse Templates</Link>
            */}
            <button
              onClick={reset}
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold border border-vault-border text-vault-muted hover:border-vault-gold/60 hover:text-vault-gold transition-all duration-200 group"
            >
              <LockKeyhole size={14} className="group-hover:rotate-12 transition-transform duration-200" />
              Seal the Vault
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden btn-ghost p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-30 flex flex-col pt-16"
            style={{ background: 'rgba(8,8,10,0.97)', backdropFilter: 'blur(20px)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <nav className="flex flex-col p-6 gap-2">
              {[...navLinks, ...moreLinks].map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                >
                  <NavLink
                    to={link.href}
                    className={({ isActive }) =>
                      `block px-4 py-3 rounded-xl text-lg font-semibold transition-all ${
                        isActive
                          ? 'text-vault-gold bg-vault-gold/10'
                          : 'text-vault-light hover:text-vault-white hover:bg-white/5'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                </motion.div>
              ))}

              <div className="flex flex-col gap-3 mt-6 pt-6 border-t border-vault-border">
                {/* Auth links hidden — secret-key access only
                <Link to="/login" className="btn-secondary text-center">Sign In</Link>
                <Link to="/templates" className="btn-primary text-center">Browse Templates</Link>
                */}
                <button
                  onClick={() => { setMobileOpen(false); reset() }}
                  className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-base font-semibold border border-vault-border text-vault-muted hover:border-vault-gold/60 hover:text-vault-gold transition-all duration-200"
                >
                  <LockKeyhole size={16} />
                  Seal the Vault
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
