import { useRef, useEffect, useState } from 'react'
import { motion, useInView, useMotionValue, useSpring } from 'framer-motion'
import { fadeUp, staggerContainer } from '@/hooks/useScrollReveal'

interface StatItem {
  value: number
  suffix: string
  prefix?: string
  label: string
  description: string
}

const stats: StatItem[] = [
  { value: 15, suffix: '+', label: 'Years of Excellence',  description: 'Crafting memorable non-veg dining since 2010' },
  { value: 200, suffix: '+', label: 'Signature Dishes', description: 'From tandoor grills to Chettinad masterpieces' },
  { value: 50, suffix: 'K+', label: 'Happy Guests',     description: 'Guests who have dined and returned for more' },
  { value: 15, suffix: '',   label: 'Industry Awards',  description: 'Recognition from India\'s top food critics' },
]

function AnimatedCounter({ value, suffix, prefix }: { value: number; suffix: string; prefix?: string }) {
  const ref     = useRef<HTMLSpanElement>(null)
  const inView  = useInView(ref, { once: true })
  const count   = useMotionValue(0)
  const spring  = useSpring(count, { stiffness: 60, damping: 20 })
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (inView) count.set(value)
  }, [inView, count, value])

  useEffect(() => {
    return spring.on('change', (v) => setDisplay(Math.round(v)))
  }, [spring])

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}{display}{suffix}
    </span>
  )
}

export default function StatsSection() {
  return (
    <section className="relative py-16 bg-dark-950 border-y border-dark-600 overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-40 bg-gold-500/5 blur-3xl rounded-full pointer-events-none" />

      <div className="section-inner">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              variants={fadeUp}
              className={`text-center px-4 ${i < stats.length - 1 ? 'lg:border-r border-dark-600' : ''}`}
            >
              <p className="font-serif text-4xl sm:text-5xl font-bold text-gold-animated mb-2">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} prefix={stat.prefix} />
              </p>
              <p className="font-serif text-sm text-cream-100 mb-1">{stat.label}</p>
              <p className="font-sans text-xs text-muted-500 leading-relaxed hidden sm:block">{stat.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
