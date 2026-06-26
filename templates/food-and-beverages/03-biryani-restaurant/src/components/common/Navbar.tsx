import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence, useScroll, useTransform, useMotionTemplate } from 'framer-motion'
import { Menu, X, Flame } from 'lucide-react'
import { cn } from '@/utils/cn'
import { site, nav } from '@/config/template.config'

const leftLinks = nav.slice(0, 3)
const rightLinks = nav.slice(3)

function Emblem() {
  return (
    <Link to="/" className="flex flex-col items-center leading-none group">
      <span className="flex items-center gap-2">
        <Flame size={16} className="text-saffron-500 group-hover:text-saffron-300 transition-colors" />
        <span className="font-display text-2xl text-cream-100 tracking-wide">{site.name}</span>
        <Flame size={16} className="text-saffron-500 group-hover:text-saffron-300 transition-colors scale-x-[-1]" />
      </span>
      <span className="font-sans text-[9px] uppercase tracking-[0.35em] text-saffron-500/80 mt-1">
        Dum Biryani · Est {site.established}
      </span>
    </Link>
  )
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const { scrollY } = useScroll()

  const bg = useTransform(scrollY, [0, 80], ['rgba(21,11,7,0)', 'rgba(21,11,7,0.82)'])
  const border = useTransform(scrollY, [0, 80], ['rgba(233,162,59,0)', 'rgba(233,162,59,0.16)'])
  const pad = useTransform(scrollY, [0, 80], [22, 12])
  const blurPx = useTransform(scrollY, [0, 80], [0, 16])
  const blur = useMotionTemplate`blur(${blurPx}px)`

  useEffect(() => { setOpen(false) }, [pathname])

  const linkCls = ({ isActive }: { isActive: boolean }) =>
    cn(
      'font-sans text-[13px] font-semibold uppercase tracking-[0.12em] transition-colors',
      isActive ? 'text-saffron-400' : 'text-cream-200/80 hover:text-saffron-300',
    )

  return (
    <>
      <motion.header
        className="fixed top-0 inset-x-0 z-40"
        style={{ backgroundColor: bg, borderBottom: '1px solid', borderColor: border, backdropFilter: blur, WebkitBackdropFilter: blur, paddingTop: pad, paddingBottom: pad }}
      >
        <div className="section-inner grid grid-cols-[1fr_auto_1fr] items-center gap-4">
          {/* left links */}
          <nav className="hidden lg:flex items-center gap-7 justify-start">
            {leftLinks.map(l => <NavLink key={l.href} to={l.href} className={linkCls}>{l.label}</NavLink>)}
          </nav>

          {/* center emblem */}
          <div className="justify-self-start lg:justify-self-center"><Emblem /></div>

          {/* right links + cta */}
          <div className="hidden lg:flex items-center gap-7 justify-end">
            {rightLinks.map(l => <NavLink key={l.href} to={l.href} className={linkCls}>{l.label}</NavLink>)}
            <Link to="/reservations" className="btn-saffron px-5 py-2.5 text-[12px]">Order Online</Link>
          </div>

          {/* mobile toggle */}
          <button
            className="lg:hidden justify-self-end grid place-items-center w-10 h-10 rounded-full text-cream-100 hover:bg-cream-100/8 transition-colors"
            onClick={() => setOpen(v => !v)}
            aria-label="Toggle menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </motion.header>

      {/* mobile overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-30 lg:hidden bg-char-900/97 backdrop-blur-xl pt-28 px-6"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}
          >
            <nav className="flex flex-col gap-1">
              {nav.map((l, i) => (
                <motion.div key={l.href} initial={{ opacity: 0, x: -18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}>
                  <NavLink to={l.href} className={({ isActive }) => cn('block py-3.5 font-display text-3xl border-b border-char-500/50', isActive ? 'text-saffron-400' : 'text-cream-100')}>
                    {l.label}
                  </NavLink>
                </motion.div>
              ))}
              <Link to="/reservations" className="btn-saffron mt-8 w-full">Order Online</Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
