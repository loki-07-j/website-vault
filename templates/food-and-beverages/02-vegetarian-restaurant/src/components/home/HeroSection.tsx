import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { ArrowRight, ArrowDown, Sprout } from 'lucide-react'
import { hero, site, stats } from '@/config/template.config'

export default function HeroSection() {
  const { scrollY } = useScroll()
  const reduce = useReducedMotion()
  const yVideo = useTransform(scrollY, [0, 800], ['0%', reduce ? '0%' : '16%'])
  const yContent = useTransform(scrollY, [0, 600], [0, reduce ? 0 : 80])
  const fadeContent = useTransform(scrollY, [0, 480], [1, reduce ? 1 : 0])

  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden bg-forest-900">
      {/* video background */}
      <motion.div className="absolute inset-0 z-0" style={{ y: yVideo }}>
        <video
          className="w-full h-full object-cover"
          autoPlay muted loop playsInline
          poster={hero.videoPoster}
        >
          <source src={hero.video} type="video/mp4" />
        </video>
        {/* legibility overlays */}
        <div className="absolute inset-0 bg-forest-900/45" />
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(to top, rgba(16,39,26,0.92) 0%, rgba(16,39,26,0.25) 45%, rgba(16,39,26,0.45) 100%)' }}
        />
      </motion.div>

      {/* floating produce accents (parallax + sway) */}
      {!reduce && [
        { src: '/assets/images/16.jpg', cls: 'top-28 right-[8%] w-24 h-24', delay: '0s' },
        { src: '/assets/images/33.jpg', cls: 'bottom-40 left-[6%] w-28 h-28', delay: '1.2s' },
      ].map((o, i) => (
        <div
          key={i}
          className={`absolute z-[1] rounded-full overflow-hidden border-2 border-cream-100/20 shadow-lift hidden lg:block animate-sway ${o.cls}`}
          style={{ animationDelay: o.delay }}
          aria-hidden
        >
          <img src={o.src} alt="" className="w-full h-full object-cover" />
        </div>
      ))}

      {/* content */}
      <motion.div
        style={{ y: yContent, opacity: fadeContent }}
        className="relative z-10 flex-1 flex items-center"
      >
        <div className="section-inner py-32 w-full">
          <div className="max-w-3xl">
            <motion.span
              className="inline-flex items-center gap-2 font-sans text-[12px] font-semibold uppercase tracking-[0.22em] text-sage-300 mb-7"
              initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.6 }}
            >
              <Sprout size={15} className="text-sage-500" />
              {hero.eyebrow}
            </motion.span>

            <h1 className="font-display font-semibold text-cream-50 leading-[0.98] tracking-tight text-[clamp(3.25rem,8vw,7rem)]">
              <span className="block overflow-hidden">
                <motion.span className="block"
                  initial={{ y: '110%' }} animate={{ y: 0 }}
                  transition={{ delay: 0.2, duration: 0.85, ease: [0.16, 1, 0.3, 1] }}>
                  {hero.titleTop}
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span className="block italic text-sage-300"
                  initial={{ y: '110%' }} animate={{ y: 0 }}
                  transition={{ delay: 0.34, duration: 0.85, ease: [0.16, 1, 0.3, 1] }}>
                  {hero.titleAccent}
                </motion.span>
              </span>
            </h1>

            <motion.p
              className="font-sans text-base md:text-lg text-cream-200/85 leading-relaxed max-w-xl mt-7"
              initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.7 }}
            >
              {hero.subtitle}
            </motion.p>

            <motion.div
              className="flex flex-col xs:flex-row items-start xs:items-center gap-3.5 mt-10"
              initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.62, duration: 0.6 }}
            >
              <Link to="/reservations" className="btn-clay">
                Reserve a Table <ArrowRight size={17} />
              </Link>
              <Link to="/menu" className="btn-outline border-cream-100/40 text-cream-50 hover:bg-cream-50/10 hover:border-cream-100/70">
                Explore the Menu
              </Link>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* bottom facts strip */}
      <motion.div
        className="relative z-10 border-t border-cream-100/12"
        style={{ background: 'rgba(16,39,26,0.55)', backdropFilter: 'blur(10px)' }}
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9, duration: 0.7 }}
      >
        <div className="section-inner py-5 grid grid-cols-2 sm:grid-cols-4 gap-y-4">
          {stats.map((s, i) => (
            <div key={s.label} className={`flex flex-col items-center text-center ${i < 3 ? 'sm:border-r border-cream-100/12' : ''}`}>
              <span className="font-display text-2xl text-cream-50 font-semibold">{s.value}</span>
              <span className="font-sans text-[11px] uppercase tracking-[0.16em] text-cream-200/60 mt-1">{s.label}</span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* scroll cue */}
      {!reduce && (
        <motion.div
          className="absolute bottom-28 left-1/2 -translate-x-1/2 z-10 text-cream-100/50 hidden lg:block"
          animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          aria-hidden
        >
          <ArrowDown size={18} />
        </motion.div>
      )}

      <span className="sr-only">{site.name} — {site.tagline}</span>
    </section>
  )
}
