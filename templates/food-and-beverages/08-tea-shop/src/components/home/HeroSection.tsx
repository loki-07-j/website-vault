import { lazy, Suspense, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, ArrowDown } from 'lucide-react'
import { hero, stats, site, images } from '../../config/template.config'
import { motionEase } from '../../config/theme.config'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

// three.js stays out of the initial bundle
const TeaLeavesScene = lazy(() => import('./TeaLeavesScene'))

export default function HeroSection() {
  const reduced = usePrefersReducedMotion()
  const [mounted, setMounted] = useState(false)
  const [isWide, setIsWide] = useState(false)

  useEffect(() => {
    setMounted(true)
    const mq = window.matchMedia('(min-width: 768px)')
    const update = () => setIsWide(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  // Only render the canvas on capable, motion-allowing sessions.
  const show3D = mounted && !reduced
  const leafCount = isWide ? 48 : 26

  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden">
      {/* ambient intro video background — still image is the poster + the
          reduced-motion fallback so nothing autoplays when motion is reduced */}
      <div className="absolute inset-0">
        {reduced ? (
          <img
            src={site.heroPoster}
            alt="Masala chai poured from an ornate kettle into a clay kulhad"
            className="h-full w-full object-cover opacity-45"
          />
        ) : (
          <video
            className="h-full w-full object-cover opacity-45"
            src={images.ritualVideo}
            poster={site.heroPoster}
            autoPlay
            muted
            loop
            playsInline
            aria-hidden="true"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-950/80 to-ink-900/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-transparent to-ink-900/60" />
      </div>

      {/* 3D leaf field */}
      {show3D && (
        <div className="absolute inset-0">
          <Suspense fallback={null}>
            <TeaLeavesScene count={leafCount} />
          </Suspense>
        </div>
      )}

      {/* content */}
      <div className="container-amara relative z-10 grid w-full gap-12 py-28 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
        <div>
          <motion.span
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: motionEase }}
            className="eyebrow"
          >
            {hero.kicker}
          </motion.span>

          <h1 className="mt-6 font-display text-6xl leading-[0.96] sm:text-7xl lg:text-[6.8rem] text-balance">
            {hero.headline.map((word, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: motionEase, delay: 0.15 + i * 0.12 }}
                className="block"
              >
                {i === hero.headline.length - 1 ? <span className="jade-text">{word}</span> : word}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: motionEase, delay: 0.5 }}
            className="mt-7 max-w-xl text-base leading-relaxed text-sage-300 sm:text-lg text-pretty"
          >
            {hero.sub}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: motionEase, delay: 0.62 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Link to={hero.ctaPrimary.path} className="btn-primary">
              {hero.ctaPrimary.label} <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to={hero.ctaSecondary.path} className="btn-outline">
              {hero.ctaSecondary.label}
            </Link>
          </motion.div>
        </div>

        {/* stat strip */}
        <motion.div
          initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: motionEase, delay: 0.75 }}
          className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-ink-600/70 bg-ink-600/40 backdrop-blur-sm"
        >
          {stats.map(s => (
            <div key={s.label} className="bg-ink-900/70 p-5">
              <div className="flex items-baseline gap-1">
                <span className="font-display text-4xl jade-text">{s.value}</span>
                {s.suffix && <span className="text-xs uppercase tracking-wider text-honey-400">{s.suffix}</span>}
              </div>
              <p className="mt-1.5 text-xs leading-snug text-sage-400">{s.label}</p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* scroll hint */}
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.8 }}
        className="absolute bottom-7 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-sage-500 lg:flex"
      >
        <span className="font-sans text-[0.62rem] uppercase tracking-[0.3em]">Scroll to steep</span>
        <ArrowDown className="h-4 w-4 animate-bounce text-jade-400" />
      </motion.div>
    </section>
  )
}
