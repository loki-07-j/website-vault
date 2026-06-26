import { Suspense, lazy } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Flame } from 'lucide-react'
import { hero, stats, site } from '@/config/template.config'

const SpiceScene = lazy(() => import('./SpiceScene'))

export default function HeroSection() {
  const reduce = useReducedMotion()

  return (
    <section className="relative h-[100svh] min-h-[640px] flex flex-col overflow-hidden bg-char-900 pt-24">
      {/* R3F ambient spice layer (lazy, motion-safe) */}
      {!reduce && (
        <div className="absolute inset-0 z-0 opacity-55 pointer-events-none" aria-hidden>
          <Suspense fallback={null}>
            <SpiceScene />
          </Suspense>
        </div>
      )}

      {/* warm depth gradients */}
      <div className="absolute inset-0 z-[1] pointer-events-none" style={{ background: 'radial-gradient(ellipse 55% 45% at 72% 40%, rgba(233,162,59,0.16) 0%, transparent 60%)' }} />
      <div className="absolute inset-0 z-[1] pointer-events-none" style={{ background: 'linear-gradient(to bottom, rgba(12,6,4,0.45) 0%, transparent 28%, rgba(12,6,4,0.8) 100%)' }} />

      {/* content */}
      <div className="relative z-10 flex-1 flex items-center min-h-0">
        <div className="section-inner w-full grid lg:grid-cols-[1.05fr_0.95fr] items-center gap-8 lg:gap-12 py-4">
          {/* LEFT */}
          <div className="text-center lg:text-left">
            <motion.span
              className="eyebrow justify-center lg:justify-start mb-4 sm:mb-5"
              initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.6 }}
            >
              <Flame size={14} className="text-saffron-500" /> {hero.eyebrow}
            </motion.span>

            <h1 className="font-display text-cream-100 leading-[1.02] text-[clamp(2.6rem,5.4vw,5rem)]">
              <span className="block overflow-hidden">
                <motion.span className="block" initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ delay: 0.2, duration: 0.85, ease: [0.16, 1, 0.3, 1] }}>
                  Sealed in <span className="text-saffron-grad">saffron</span>,
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span className="block" initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ delay: 0.34, duration: 0.85, ease: [0.16, 1, 0.3, 1] }}>
                  slow-cooked in fire.
                </motion.span>
              </span>
            </h1>

            <motion.p
              className="font-sans text-sm md:text-base text-muted-400 leading-relaxed max-w-lg mx-auto lg:mx-0 mt-5"
              initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.7 }}
            >
              {hero.subtitle}
            </motion.p>

            <motion.div
              className="flex flex-col xs:flex-row items-center lg:items-start lg:justify-start justify-center gap-3.5 mt-7"
              initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.62, duration: 0.6 }}
            >
              <Link to="/reservations" className="btn-saffron">Order Online <ArrowRight size={17} /></Link>
              <Link to="/menu" className="btn-outline">Explore the Menu</Link>
            </motion.div>

            <motion.div
              className="grid grid-cols-4 gap-3 mt-8 max-w-lg mx-auto lg:mx-0"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8, duration: 0.7 }}
            >
              {stats.map((s, i) => (
                <div key={s.label} className={`text-center lg:text-left ${i < 3 ? 'border-r border-char-500/50' : ''}`}>
                  <span className="block font-display text-xl sm:text-2xl text-saffron-400">{s.value}</span>
                  <span className="block font-sans text-[9px] sm:text-[10px] uppercase tracking-[0.1em] text-muted-500 mt-1 pr-2 leading-tight">{s.label}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* RIGHT — large, fully-visible video with a soft arched top */}
          <motion.div
            className="relative mx-auto w-full max-w-[24rem] hidden md:block"
            initial={{ opacity: 0, scale: 0.94, y: 24 }} animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="absolute -inset-6 rounded-full blur-3xl pointer-events-none" style={{ background: 'radial-gradient(ellipse at 50% 35%, rgba(233,162,59,0.3) 0%, transparent 70%)' }} aria-hidden />
            <div
              className="relative overflow-hidden w-full h-[clamp(340px,56vh,560px)]"
              style={{ borderRadius: '150px 150px 22px 22px', border: '1px solid rgba(233,162,59,0.4)', boxShadow: '0 40px 90px rgba(0,0,0,0.7)' }}
            >
              <video className="w-full h-full object-cover" autoPlay muted loop playsInline poster={hero.videoPoster}>
                <source src={hero.video} type="video/mp4" />
              </video>
              <div className="absolute inset-0 pointer-events-none" style={{ background: 'linear-gradient(to top, rgba(12,6,4,0.4), transparent 40%)' }} />
            </div>
            <motion.div
              className="absolute -bottom-4 -left-3 glass-spice rounded-full w-20 h-20 grid place-items-center text-center border border-saffron-500/40"
              animate={reduce ? undefined : { y: [0, -7, 0] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <div>
                <p className="font-display text-base text-saffron-400 leading-none">Est.</p>
                <p className="font-display text-xl text-cream-100 leading-none mt-0.5">{site.established}</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* spice ticker */}
      <div className="relative z-10 shrink-0 border-t border-char-500/50 overflow-hidden py-2.5" style={{ background: 'rgba(12,6,4,0.6)' }}>
        <div className={reduce ? 'flex whitespace-nowrap' : 'flex whitespace-nowrap animate-marquee'}>
          {Array(3).fill(null).map((_, gi) => (
            <span key={gi} className="inline-flex items-center gap-5 mr-5 font-sans text-[11px] uppercase tracking-[0.22em] text-muted-500">
              {['Kacchi Dum', 'Kashmiri Saffron', 'Hand-Ground Spice', 'Aged Basmati', 'Coal Fire', 'Tableside Reveal', 'Since 1998'].map(t => (
                <span key={t} className="inline-flex items-center gap-2">
                  <span className="w-1 h-1 rounded-full bg-saffron-500 inline-block" /> {t}
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
