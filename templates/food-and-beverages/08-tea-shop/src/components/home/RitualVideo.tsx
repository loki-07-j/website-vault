import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Play, Pause } from 'lucide-react'
import Reveal from '../common/Reveal'
import { images } from '../../config/template.config'
import { motionEase } from '../../config/theme.config'

const moments = [
  { t: '01', label: 'Measure', text: 'Leaf weighed to the gram' },
  { t: '02', label: 'Heat', text: 'Water to the exact degree' },
  { t: '03', label: 'Steep', text: 'Timed, never guessed' },
  { t: '04', label: 'Pour', text: 'Served the moment it’s ready' },
]

export default function RitualVideo() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(true)

  const toggle = () => {
    const v = videoRef.current
    if (!v) return
    if (v.paused) { v.play(); setPlaying(true) }
    else { v.pause(); setPlaying(false) }
  }

  return (
    <section className="section relative overflow-hidden">
      <div className="container-amara">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow justify-center">The Ritual</span>
          <Reveal delay={0.05}>
            <h2 className="mt-5 text-4xl sm:text-5xl leading-[1.06] text-balance">
              Everything good in tea happens <span className="honey-text">slowly</span>.
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-5 text-base leading-relaxed text-sage-400 text-pretty">
              Watch a single cup come together — the quiet choreography of leaf, water, time and pour
              that turns a hot drink into a small ceremony.
            </p>
          </Reveal>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: motionEase }}
          className="relative mt-12 overflow-hidden rounded-[2rem] border border-ink-600 shadow-steep"
        >
          <video
            ref={videoRef}
            className="aspect-video w-full object-cover"
            src={images.ritualVideo}
            poster={images.hero}
            autoPlay
            muted
            loop
            playsInline
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/70 via-transparent to-transparent" />

          <button
            onClick={toggle}
            aria-label={playing ? 'Pause video' : 'Play video'}
            className="group absolute bottom-5 left-5 flex h-14 w-14 items-center justify-center rounded-full border border-porcelain-100/30 bg-ink-950/50 text-porcelain-100 backdrop-blur transition-all hover:border-jade-400 hover:bg-jade-500/20"
          >
            {playing ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5 translate-x-0.5" />}
          </button>

          <p className="absolute bottom-7 right-6 font-display text-xl text-porcelain-100/90">
            A cup, start to finish
          </p>
        </motion.div>

        {/* 4 moments */}
        <div className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-ink-600/70 bg-ink-600/40 sm:grid-cols-2 lg:grid-cols-4">
          {moments.map((m, i) => (
            <Reveal key={m.t} delay={i * 0.08} className="bg-ink-900/70 p-6">
              <span className="font-display text-3xl text-jade-500/40">{m.t}</span>
              <h3 className="mt-2 font-display text-xl text-porcelain-100">{m.label}</h3>
              <p className="mt-1 text-sm text-sage-400">{m.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
