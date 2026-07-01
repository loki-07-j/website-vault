import { motion } from 'framer-motion'
import { Flame, Thermometer, Timer } from 'lucide-react'
import type { TeaItem } from '../../types'
import { motionEase } from '../../config/theme.config'

const caffeineDots = (level: TeaItem['caffeine']) => {
  const map = { None: 0, Low: 1, Medium: 2, High: 3 } as const
  return map[level]
}

export default function TeaCard({ tea, index = 0 }: { tea: TeaItem; index?: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, ease: motionEase, delay: (index % 3) * 0.08 }}
      className="card card-hover group flex flex-col overflow-hidden"
    >
      <div className="relative h-52 overflow-hidden">
        <img
          src={tea.image}
          alt={tea.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-800 via-transparent to-transparent" />
        {tea.signature && (
          <span className="absolute left-3 top-3 chip bg-honey-500/20 text-honey-300 border-honey-500/30">
            <Flame className="h-3 w-3" /> Signature
          </span>
        )}
        <span className="absolute right-3 top-3 rounded-full bg-ink-950/70 px-2.5 py-1 text-xs text-sage-300 backdrop-blur">
          {tea.origin}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-2xl leading-tight text-porcelain-100">{tea.name}</h3>
          <div className="text-right">
            <span className="font-display text-xl text-jade-300">₹{tea.price}</span>
            <span className="block text-[0.65rem] uppercase tracking-wider text-sage-500">/ {tea.priceUnit}</span>
          </div>
        </div>

        <p className="mt-1 font-sans text-xs uppercase tracking-[0.16em] text-honey-400">{tea.notes}</p>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-sage-400">{tea.description}</p>

        <div className="mt-5 flex items-center gap-4 border-t border-ink-600/60 pt-4 text-xs text-sage-400">
          <span className="inline-flex items-center gap-1.5" title="Brew temperature">
            <Thermometer className="h-3.5 w-3.5 text-jade-400" /> {tea.brewTemp}
          </span>
          <span className="inline-flex items-center gap-1.5" title="Steep time">
            <Timer className="h-3.5 w-3.5 text-jade-400" /> {tea.brewTime}
          </span>
          <span className="ml-auto inline-flex items-center gap-1" title={`Caffeine: ${tea.caffeine}`}>
            {[0, 1, 2].map(i => (
              <span
                key={i}
                className={`h-1.5 w-1.5 rounded-full ${i < caffeineDots(tea.caffeine) ? 'bg-honey-400' : 'bg-ink-500'}`}
              />
            ))}
          </span>
        </div>
      </div>
    </motion.article>
  )
}
