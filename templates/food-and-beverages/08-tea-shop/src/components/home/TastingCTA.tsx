import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Users, Clock3, Sparkles } from 'lucide-react'
import Reveal from '../common/Reveal'
import { motionEase } from '../../config/theme.config'

const highlights = [
  { icon: Sparkles, title: 'Gongfu flights', text: 'One leaf, six steeps, tableside.' },
  { icon: Users, title: 'Private tastings', text: 'Book the room for 8–24 guests.' },
  { icon: Clock3, title: 'Daily at 3 PM', text: 'A sommelier-led origins flight.' },
]

export default function TastingCTA() {
  return (
    <section className="section">
      <div className="container-amara">
        <div className="grid items-stretch gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          {/* image side */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease: motionEase }}
            className="relative overflow-hidden rounded-[2rem] border border-ink-600"
          >
            <img src="/assets/images/16.jpg" alt="A guided tea flight at Amara" className="h-full min-h-[360px] w-full object-cover" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink-950/80 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <span className="chip bg-honey-500/20 text-honey-300 border-honey-500/30">Tasting Room</span>
              <p className="mt-3 font-display text-3xl text-porcelain-100">Taste the difference a hill makes.</p>
            </div>
          </motion.div>

          {/* text side */}
          <div className="flex flex-col justify-center rounded-[2rem] border border-ink-600 bg-ink-800/60 p-8 sm:p-10">
            <span className="eyebrow">Tastings &amp; Experiences</span>
            <Reveal delay={0.05}>
              <h2 className="mt-5 text-3xl sm:text-4xl leading-[1.08] text-balance">
                Sit at the table. Let us pour you through a garden.
              </h2>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-5 text-base leading-relaxed text-sage-400 text-pretty">
                Our hosts run guided flights every day — from beginner-friendly origin tastings to deep
                gongfu sessions and hands-on chai workshops. Come curious; leave fluent.
              </p>
            </Reveal>

            <div className="mt-8 space-y-4">
              {highlights.map((h, i) => (
                <Reveal key={h.title} delay={0.16 + i * 0.07}>
                  <div className="flex items-center gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-jade-500/12 text-jade-300">
                      <h.icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-display text-lg text-porcelain-100">{h.title}</p>
                      <p className="text-sm text-sage-400">{h.text}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.4}>
              <div className="mt-9 flex flex-wrap gap-4">
                <Link to="/events" className="btn-primary">Explore tastings <ArrowRight className="h-4 w-4" /></Link>
                <Link to="/reservations" className="btn-ghost">Reserve a table</Link>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
