import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Leaf } from 'lucide-react'
import Reveal from '../common/Reveal'
import { motionEase } from '../../config/theme.config'

export default function StorySection() {
  return (
    <section className="section relative grain">
      <div className="container-amara grid gap-14 lg:grid-cols-2 lg:items-center">
        {/* image collage */}
        <div className="relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease: motionEase }}
            className="overflow-hidden rounded-[2rem] border border-ink-600"
          >
            <img src="/assets/images/30.jpg" alt="Amara tea house interior" className="aspect-[4/5] w-full object-cover" loading="lazy" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease: motionEase, delay: 0.15 }}
            className="absolute -bottom-10 -right-4 hidden w-56 overflow-hidden rounded-2xl border border-ink-500 shadow-steep sm:block lg:-right-10 lg:w-64"
          >
            <img src="/assets/images/03.jpg" alt="Founder Arvind Menon" className="aspect-square w-full object-cover" loading="lazy" />
          </motion.div>

          {/* floating leaf badge */}
          <div className="absolute -left-4 top-8 hidden rounded-2xl border border-jade-500/30 bg-ink-900/85 px-5 py-4 backdrop-blur md:block">
            <Leaf className="h-5 w-5 text-jade-400" />
            <p className="mt-2 font-display text-2xl jade-text">Est. 2014</p>
            <p className="text-[0.7rem] uppercase tracking-wider text-sage-500">Direct-trade tea</p>
          </div>
        </div>

        {/* text */}
        <div>
          <span className="eyebrow">Our Story</span>
          <Reveal delay={0.05}>
            <h2 className="mt-5 text-4xl sm:text-5xl leading-[1.06] text-balance">
              A room built for the <span className="honey-text">unhurried</span> cup.
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-6 text-base leading-relaxed text-sage-300 text-pretty">
              Amara began with a simple discontent: tea had become a thing we gulped, not a thing we
              tasted. So we built a house where the kettle is never rushed — where a Darjeeling is
              poured from a single named garden, and a masala chai is simmered the long way, by hand.
            </p>
          </Reveal>
          <Reveal delay={0.18}>
            <p className="mt-4 text-base leading-relaxed text-sage-400 text-pretty">
              Ten years on, we pour forty-one single-origin teas and twelve house blends, sourced
              direct from six family gardens across India, Japan and China.
            </p>
          </Reveal>

          <Reveal delay={0.24}>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <Link to="/about" className="btn-primary">
                Read our story <ArrowRight className="h-4 w-4" />
              </Link>
              <div className="font-display text-2xl text-porcelain-100/80">
                <span className="italic">Arvind Menon</span>
                <span className="block text-xs font-sans uppercase tracking-[0.2em] text-sage-500">Founder &amp; Head Sommelier</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
