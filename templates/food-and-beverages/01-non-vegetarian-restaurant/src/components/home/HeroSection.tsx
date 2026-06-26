import { useRef } from 'react'
import { Link } from 'react-router-dom'
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from 'framer-motion'
import { ArrowRight, ChevronDown, Star, Award, Flame, Clock, MapPin } from 'lucide-react'

/* ── Rotating seal badge ────────────────────────────────────────────────── */
function RotatingBadge({ still }: { still: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.55, rotate: -30 }}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      transition={{ delay: 0.6, duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
      className="relative flex items-center justify-center w-[5.5rem] h-[5.5rem]"
    >
      {/* glass disc backing */}
      <div className="absolute inset-1 rounded-full glass-dark" />
      {/* static outer ring */}
      <div
        className="absolute inset-0 rounded-full pointer-events-none"
        style={{ border: '1px solid rgba(200,144,42,0.28)' }}
      />

      {/* rotating text */}
      <motion.svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 96 96"
        animate={still ? undefined : { rotate: 360 }}
        transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
      >
        <defs>
          <path id="hero-badge" d="M 48,48 m -37,0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" />
        </defs>
        <text
          fontSize="7.6"
          fontFamily="Inter, system-ui, sans-serif"
          letterSpacing="1.2"
          fill="rgba(232,196,122,0.7)"
        >
          <textPath href="#hero-badge" startOffset="0%">
            AURUM GRILL • FINE DINING • SINCE 2009 •
          </textPath>
        </text>
      </motion.svg>

      {/* centre jewel */}
      <div
        className="relative z-10 w-9 h-9 rounded-full flex items-center justify-center"
        style={{
          background:
            'radial-gradient(circle at 38% 32%, #F5D99A 0%, #C8902A 55%, #7A5015 100%)',
          boxShadow: '0 0 16px rgba(200,144,42,0.55)',
        }}
      >
        <Award className="w-4 h-4 text-dark-900" />
      </div>
    </motion.div>
  )
}

/* ── 3D dish card (primary) ─────────────────────────────────────────────── */
function DishCard({ still }: { still: boolean }) {
  const cardRef = useRef<HTMLDivElement>(null)
  const rotateX = useSpring(useMotionValue(0), { stiffness: 200, damping: 22 })
  const rotateY = useSpring(useMotionValue(0), { stiffness: 200, damping: 22 })

  function onMove(e: React.MouseEvent<HTMLDivElement>) {
    if (still) return
    const r = cardRef.current!.getBoundingClientRect()
    const nx = (e.clientX - r.left) / r.width - 0.5
    const ny = (e.clientY - r.top) / r.height - 0.5
    rotateX.set(ny * -12)
    rotateY.set(nx * 12)
  }
  function onLeave() { rotateX.set(0); rotateY.set(0) }

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX, rotateY, perspective: 900 }}
      className="relative w-full aspect-[4/5] rounded-[1.75rem] overflow-hidden cursor-pointer group shadow-dish"
    >
      {/* border glow */}
      <div
        className="absolute inset-0 z-20 pointer-events-none rounded-[1.75rem]"
        style={{
          boxShadow:
            '0 0 0 1px rgba(200,144,42,0.32), 0 0 60px rgba(200,144,42,0.18), inset 0 1px 0 rgba(232,196,122,0.14)',
        }}
      />

      <img
        src="/assets/images/01.jpg"
        alt="Aurum Grill signature dish"
        className="absolute inset-0 w-full h-full object-cover scale-[1.05] group-hover:scale-110 transition-transform duration-[1.2s] ease-out"
        loading="eager"
      />

      <div
        className="absolute inset-0 z-10"
        style={{
          background:
            'linear-gradient(to top, rgba(4,2,1,0.95) 0%, rgba(4,2,1,0.25) 52%, rgba(4,2,1,0.05) 100%)',
        }}
      />

      {/* card info */}
      <div className="absolute bottom-0 inset-x-0 p-6 z-20">
        <p className="font-sans text-[10px] uppercase tracking-[0.24em] text-gold-400 mb-1.5">
          Chef's Special
        </p>
        <h3 className="font-serif text-2xl text-cream-100 leading-snug mb-2.5">
          Aurum Royal Platter
        </h3>
        <div className="flex items-center gap-2.5">
          <div className="flex">
            {Array(5).fill(0).map((_, i) => (
              <Star key={i} className="w-3.5 h-3.5 fill-gold-500 text-gold-500" />
            ))}
          </div>
          <span className="font-sans text-[11px] text-muted-400">Michelin-Inspired</span>
        </div>
      </div>

      {/* signature badge */}
      <motion.div
        className="absolute top-4 right-4 z-20 glass-dark rounded-full px-3 py-1.5 flex items-center gap-1.5"
        animate={still ? undefined : { y: [0, -5, 0] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <Award className="w-3 h-3 text-gold-400" />
        <span className="font-sans text-[9px] font-semibold text-gold-300 uppercase tracking-wide">
          Signature
        </span>
      </motion.div>
    </motion.div>
  )
}

/* ── Hero ─────────────────────────────────────────────────────────────────── */
export default function HeroSection() {
  const { scrollY } = useScroll()
  const bgY = useTransform(scrollY, [0, 700], ['0%', '14%'])
  const reduce = useReducedMotion()
  const still = !!reduce

  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden">

      {/* ── background: cinematic zoom-out reveal ──────────────────── */}
      <motion.div className="absolute inset-0 z-0" style={{ y: bgY }}>
        <motion.img
          src="/assets/images/27.jpg"
          alt="Aurum Grill dining room"
          className="w-full h-full object-cover"
          initial={{ scale: 1.12, opacity: 0 }}
          animate={{ scale: still ? 1.12 : 1.05, opacity: 1 }}
          transition={{ duration: 1.3, ease: 'easeOut' }}
          loading="eager"
        />
        {/* left-dark vignette (desktop) */}
        <div className="absolute inset-0 bg-gradient-hero hidden lg:block" />
        {/* full-screen vignette (mobile) */}
        <div className="absolute inset-0 bg-gradient-hero-mob lg:hidden" />
        {/* bottom fade */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to bottom, transparent 0%, transparent 55%, rgba(4,2,1,0.9) 100%)',
          }}
        />
      </motion.div>

      {/* candlelight amber glow — bottom-left corner */}
      <div
        className="absolute bottom-0 left-0 w-[44%] h-[52%] z-[1] pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 0% 100%, rgba(160,75,8,0.13) 0%, transparent 65%)',
        }}
      />
      {/* ember glow behind the dish */}
      <div
        className="absolute top-1/4 right-0 w-[40%] h-[55%] z-[1] pointer-events-none hidden lg:block"
        style={{
          background:
            'radial-gradient(ellipse at 80% 40%, rgba(200,144,42,0.12) 0%, transparent 60%)',
        }}
      />

      {/* grain texture */}
      <div className="grain absolute inset-0 z-[1] pointer-events-none" />

      {/* ── main content ─────────────────────────────────────────────── */}
      <div className="relative z-10 flex-1 flex items-center">
        <div className="section-inner py-28 w-full">
          <div className="grid lg:grid-cols-[1.05fr_0.95fr] items-center gap-14 lg:gap-12">

            {/* LEFT: text */}
            <div className="max-w-2xl">

              {/* eyebrow */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05, duration: 0.5, ease: 'easeOut' }}
                className="inline-flex items-center gap-2.5 glass rounded-full pl-2 pr-4 py-2 mb-8"
                style={{ border: '1px solid rgba(200,144,42,0.22)' }}
              >
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-gradient-gold">
                  <Flame className="w-3.5 h-3.5 text-dark-900" />
                </span>
                <span className="font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-gold-300">
                  Premium Non-Veg · Fine Dining · Chennai
                </span>
              </motion.div>

              {/* heading */}
              <h1 className="font-serif leading-none tracking-tight mb-6">

                {/* AURUM — clip reveal from below */}
                <div className="overflow-hidden leading-[1.04]">
                  <motion.span
                    className="text-gold-animated font-black text-[clamp(4rem,10vw,8.5rem)] block"
                    initial={{ y: '108%' }}
                    animate={{ y: '0%' }}
                    transition={{ delay: 0.12, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  >
                    AURUM
                  </motion.span>
                </div>

                {/* GRILL + gold rule row */}
                <div className="flex items-center gap-5 -mt-1">
                  <div className="overflow-hidden leading-[1.04]">
                    <motion.span
                      className="block font-extralight text-[clamp(4rem,10vw,8.5rem)] tracking-[0.06em]"
                      style={{
                        WebkitTextStroke: '1px rgba(245,230,208,0.5)',
                        color: 'transparent',
                      }}
                      initial={{ y: '102%' }}
                      animate={{ y: '0%' }}
                      transition={{ delay: 0.22, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    >
                      GRILL
                    </motion.span>
                  </div>
                  <motion.div
                    className="gold-line flex-1 origin-left hidden sm:block"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: 0.4, duration: 0.6, ease: 'easeOut' }}
                  />
                </div>

                {/* tagline — slides in from left */}
                <motion.span
                  className="block font-light italic text-[clamp(1.05rem,2.2vw,1.5rem)] text-cream-300/50 mt-4 tracking-wide"
                  initial={{ opacity: 0, x: -22 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.45, duration: 0.55, ease: 'easeOut' }}
                >
                  Where Fire Meets Artistry
                </motion.span>
              </h1>

              {/* description */}
              <motion.p
                className="font-sans text-[15px] text-muted-400 leading-relaxed mb-9 max-w-[30rem]"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.52, duration: 0.55 }}
              >
                Michelin-trained chefs. Heritage Chettinad recipes. Premium aged cuts.
                Every plate is a masterpiece — carved by passion, served with ceremony.
              </motion.p>

              {/* CTAs */}
              <motion.div
                className="flex flex-col xs:flex-row items-start xs:items-center gap-3 mb-10"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.5 }}
              >
                <Link to="/reservations" className="btn-gold">
                  Reserve a Table
                  <motion.span
                    animate={still ? undefined : { x: [0, 4, 0] }}
                    transition={{ duration: 1.7, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    <ArrowRight className="w-4 h-4" />
                  </motion.span>
                </Link>
                <Link to="/menu" className="btn-outline">
                  Explore Menu
                </Link>
              </motion.div>

              {/* trust row — rating + meta */}
              <motion.div
                className="flex flex-wrap items-center gap-x-5 gap-y-3"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.68, duration: 0.5 }}
              >
                <div className="flex items-center gap-2">
                  <div className="flex">
                    {Array(5).fill(0).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-gold-500 text-gold-500" />
                    ))}
                  </div>
                  <span className="font-sans text-[13px] text-cream-200">
                    <span className="font-semibold text-gold-300">4.9</span>
                    <span className="text-muted-500"> · 1,200+ reviews</span>
                  </span>
                </div>

                <span className="hidden sm:block w-px h-5 bg-gold-500/20" />

                <div className="flex items-center gap-1.5 text-muted-400">
                  <Clock className="w-3.5 h-3.5 text-gold-500" />
                  <span className="font-sans text-[12px]">Open till 11:30 PM</span>
                </div>

                <div className="flex items-center gap-1.5 text-muted-400">
                  <MapPin className="w-3.5 h-3.5 text-gold-500" />
                  <span className="font-sans text-[12px]">Nungambakkam, Chennai</span>
                </div>
              </motion.div>
            </div>

            {/* RIGHT: layered image composition */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
              className="relative mx-auto w-full max-w-[24rem] lg:max-w-[26rem]"
            >
              {/* glow halo beneath composition */}
              <div
                className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-3/4 h-8 rounded-full blur-3xl pointer-events-none"
                style={{ background: 'rgba(200,144,42,0.28)' }}
              />

              {/* continuous float wrapper */}
              <motion.div
                animate={still ? undefined : { y: [0, -12, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1.2 }}
                className="relative"
              >
                <DishCard still={still} />

                {/* secondary card — chef at work */}
                <motion.div
                  initial={{ opacity: 0, x: -30, rotate: -10 }}
                  animate={{ opacity: 1, x: 0, rotate: -7 }}
                  transition={{ delay: 0.5, duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
                  className="absolute -left-10 -bottom-10 z-30 w-36 sm:w-40 aspect-[4/5] rounded-xl overflow-hidden hidden sm:block"
                  style={{
                    boxShadow:
                      '0 18px 50px rgba(0,0,0,0.7), 0 0 0 1px rgba(200,144,42,0.25), 0 0 0 5px rgba(6,3,2,0.9)',
                  }}
                >
                  <img
                    src="/assets/images/11.jpg"
                    alt="Aurum Grill chef crafting a dish"
                    className="absolute inset-0 w-full h-full object-cover"
                    loading="eager"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(to top, rgba(4,2,1,0.9) 0%, rgba(4,2,1,0.1) 70%)',
                    }}
                  />
                  <div className="absolute bottom-0 inset-x-0 p-3">
                    <p className="font-sans text-[8px] uppercase tracking-[0.2em] text-gold-400 mb-0.5">
                      In Our Kitchen
                    </p>
                    <p className="font-serif text-[13px] text-cream-100 leading-tight">
                      Crafted Fresh, Daily
                    </p>
                  </div>
                </motion.div>

                {/* rotating seal — overlapping top-left */}
                <div className="absolute -top-7 -left-7 z-30 hidden sm:block">
                  <RotatingBadge still={still} />
                </div>

                {/* floating stat chip — right edge */}
                <motion.div
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.7, duration: 0.6 }}
                  className="absolute top-[38%] -right-6 z-30 glass-dark rounded-2xl px-4 py-3 hidden md:block"
                  style={{ boxShadow: '0 12px 40px rgba(0,0,0,0.6)' }}
                >
                  <p className="font-serif text-2xl font-bold text-gold-animated leading-none">15+</p>
                  <p className="font-sans text-[9px] uppercase tracking-[0.16em] text-muted-400 mt-1">
                    Years of<br />Excellence
                  </p>
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* ── marquee ticker ───────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.85, duration: 0.6 }}
        className="relative z-10 border-t border-gold-500/10 overflow-hidden py-3"
        style={{ background: 'rgba(4,2,1,0.7)', backdropFilter: 'blur(20px)' }}
      >
        <div className={still ? 'flex whitespace-nowrap' : 'flex animate-marquee whitespace-nowrap'}>
          {Array(3).fill(null).map((_, gi) => (
            <span
              key={gi}
              className="inline-flex items-center gap-5 mr-5 font-sans text-[10px] text-muted-600 uppercase tracking-[0.2em]"
            >
              {[
                'Heritage Chettinad',
                'Tandoor Grills',
                'Royal Biryani',
                'Artisan Kebabs',
                'Aged Ribeye',
                'Spiced Seafood',
                "Chef's Table",
                'Private Dining',
              ].map((t) => (
                <span key={t} className="inline-flex items-center gap-2">
                  <span className="w-[3px] h-[3px] rounded-full bg-gold-600 inline-block shrink-0" />
                  {t}
                </span>
              ))}
            </span>
          ))}
        </div>
      </motion.div>

      {/* ── scroll cue ───────────────────────────────────────────────── */}
      <motion.div
        className="absolute bottom-14 left-1/2 -translate-x-1/2 z-10 flex-col items-center gap-1.5 pointer-events-none hidden lg:flex"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.6 }}
      >
        <motion.div
          animate={still ? undefined : { y: [0, 7, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="w-5 h-8 rounded-full flex items-start justify-center pt-1.5"
          style={{ border: '1px solid rgba(200,144,42,0.2)' }}
        >
          <div
            className="w-px h-2 rounded-full"
            style={{ background: 'rgba(200,144,42,0.5)' }}
          />
        </motion.div>
        <ChevronDown
          className="w-3.5 h-3.5 -mt-0.5"
          style={{ color: 'rgba(200,144,42,0.28)' }}
        />
      </motion.div>
    </section>
  )
}
