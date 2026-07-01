import { lazy, Suspense, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ShoppingBag, ArrowRight, Star } from 'lucide-react'
import { hero, stats, images } from '../../config/template.config'
import { motionEase } from '../../config/theme.config'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

// three.js stays out of the initial bundle
const JuiceBlobScene = lazy(() => import('./JuiceBlobScene'))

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

  const show3D = mounted && !reduced && isWide

  return (
    <section className="relative overflow-hidden pt-10 pb-16 sm:pt-14 lg:pt-20 lg:pb-24">
      {/* soft decorative colour washes */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-berry-100 blur-3xl opacity-60 animate-float-slow" />
        <div className="absolute right-0 top-40 h-80 w-80 rounded-full bg-tangerine-300/40 blur-3xl animate-float" />
        <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-lime-300/40 blur-3xl animate-float-slow" />
      </div>

      <div className="container-viva relative grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        {/* ---- copy ---- */}
        <div>
          <motion.span
            initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: motionEase }}
            className="eyebrow"
          >
            {hero.kicker}
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: motionEase, delay: 0.06 }}
            className="mt-5 font-display text-6xl font-extrabold leading-[0.9] tracking-tightest sm:text-7xl lg:text-8xl"
          >
            {hero.headlineTop}<br />
            <span className="rainbow-text">{hero.headlinePop}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: motionEase, delay: 0.14 }}
            className="mt-6 max-w-lg text-lg leading-relaxed text-ash-500 text-pretty"
          >
            {hero.sub}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: motionEase, delay: 0.2 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <Link to={hero.ctaPrimary.path} className="btn-primary text-base">
              <ShoppingBag className="h-5 w-5" /> {hero.ctaPrimary.label}
            </Link>
            <Link to={hero.ctaSecondary.path} className="btn-outline text-base">
              {hero.ctaSecondary.label} <ArrowRight className="h-5 w-5" />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-7 flex items-center gap-3 text-sm text-ash-500"
          >
            <span className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-sunny-500 text-sunny-500" />
              ))}
            </span>
            <span><strong className="text-plum-ink">4.9</strong> from 2,300+ thirsty regulars</span>
          </motion.div>
        </div>

        {/* ---- media: landscape intro video, bubbles drifting around it ---- */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: motionEase, delay: 0.1 }}
          className="relative mx-auto w-full max-w-[600px]"
        >
          {/* ambient 3D bubbles — sit BEHIND the frame and drift around its edges */}
          {show3D && (
            <div className="pointer-events-none absolute -inset-12 -z-0">
              <Suspense fallback={null}>
                <JuiceBlobScene />
              </Suspense>
            </div>
          )}

          <div className="relative z-10 aspect-[4/3] overflow-hidden rounded-[2rem] border-4 border-white shadow-juicy">
            {reduced ? (
              <img src={images.hero} alt="A rainbow of fresh-pressed juices" className="h-full w-full object-cover" />
            ) : (
              <video
                className="h-full w-full object-cover"
                src={images.introVideo}
                poster={images.hero}
                autoPlay muted loop playsInline
                aria-hidden="true"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-plum-900/25 to-transparent" />
          </div>

          {/* floating stat chip */}
          <motion.div
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="absolute -bottom-5 -left-4 z-20 rounded-2xl border border-coconut-200 bg-white px-4 py-3 shadow-pop"
          >
            <p className="text-xs font-semibold uppercase tracking-wide text-ash-400">Pressed today</p>
            <p className="font-display text-lg font-bold text-plum-ink">22 fresh blends</p>
          </motion.div>
        </motion.div>
      </div>

      {/* quick stat band */}
      <div className="container-viva relative mt-14 lg:mt-20">
        <div className="grid grid-cols-2 gap-4 rounded-3xl border border-coconut-200 bg-white/70 p-6 backdrop-blur-sm sm:grid-cols-4">
          {stats.map(s => (
            <div key={s.label} className="text-center">
              <div className="font-display text-3xl font-extrabold berry-text sm:text-4xl">{s.value}{s.suffix ?? ''}</div>
              <div className="mt-1 text-xs text-ash-500">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
