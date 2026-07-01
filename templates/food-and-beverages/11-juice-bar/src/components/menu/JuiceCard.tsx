import { motion } from 'framer-motion'
import { Plus, Flame } from 'lucide-react'
import type { Drink } from '../../types'
import { motionEase } from '../../config/theme.config'

export default function JuiceCard({ drink, index = 0 }: { drink: Drink; index?: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, ease: motionEase, delay: (index % 3) * 0.06 }}
      className="card card-hover group flex flex-col overflow-hidden"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={drink.image}
          alt={drink.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {drink.bestseller && (
          <span className="absolute left-3 top-3 chip bg-berry-500 text-white shadow-soft">★ Bestseller</span>
        )}
        <span
          className="absolute right-3 top-3 chip text-white shadow-soft"
          style={{ background: drink.color }}
        >
          {drink.benefit}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="font-sans text-xs font-semibold uppercase tracking-wide text-ash-400">{drink.category}</p>
        <h3 className="mt-1 font-display text-xl font-bold text-plum-ink">{drink.name}</h3>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {drink.ingredients.slice(0, 4).map(ing => (
            <span key={ing} className="chip bg-coconut-100 text-ash-600">
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: drink.color }} />
              {ing}
            </span>
          ))}
        </div>

        <p className="mt-3 text-sm leading-relaxed text-ash-500 line-clamp-2">{drink.description}</p>

        <div className="mt-4 flex items-center justify-between border-t border-coconut-200 pt-4">
          <div>
            <span className="font-display text-2xl font-bold text-plum-ink">₹{drink.price}</span>
            <span className="ml-1.5 text-xs text-ash-400">/ {drink.priceUnit}</span>
            <span className="ml-3 inline-flex items-center gap-1 text-xs text-ash-400">
              <Flame className="h-3.5 w-3.5 text-tangerine-500" /> {drink.kcal} kcal
            </span>
          </div>
          <button
            aria-label={`Add ${drink.name}`}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-plum-ink text-white transition-all hover:bg-berry-500 hover:rotate-90"
          >
            <Plus className="h-5 w-5" />
          </button>
        </div>
      </div>
    </motion.article>
  )
}
