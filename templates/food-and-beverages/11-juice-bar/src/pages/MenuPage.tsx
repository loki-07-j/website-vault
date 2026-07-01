import { useState } from 'react'
import { motion } from 'framer-motion'
import SEO from '../components/common/SEO'
import PageHero from '../components/common/PageHero'
import JuiceCard from '../components/menu/JuiceCard'
import { drinks, drinkCategories } from '../data/menu.data'
import { images } from '../config/template.config'
import { cn } from '../utils/cn'
import type { DrinkCategory } from '../types'

type Filter = 'All' | DrinkCategory

export default function MenuPage() {
  const [filter, setFilter] = useState<Filter>('All')
  const filtered = filter === 'All' ? drinks : drinks.filter(d => d.category === filter)
  const activeCat = drinkCategories.find(c => c.key === filter)

  return (
    <>
      <SEO title="Menu" description="Twenty-two cold-pressed juices, smoothies, bowls, shots and functional blends — all whole fruit, no concentrate." />
      <PageHero
        eyebrow="The menu"
        title="22 ways to drink the rainbow"
        subtitle="Cold-pressed juices, thick smoothies, spoonable bowls, wellness shots and functional blends — pressed and blended fresh to order."
        image={images.hero}
        crumb="Menu"
      />

      <section className="section">
        <div className="container-viva">
          {/* filter bar */}
          <div className="flex flex-wrap justify-center gap-2.5">
            {(['All', ...drinkCategories.map(c => c.key)] as Filter[]).map(key => (
              <button
                key={key}
                onClick={() => setFilter(key)}
                className={cn(
                  'rounded-full px-5 py-2.5 font-sans text-sm font-semibold transition-all',
                  filter === key
                    ? 'bg-berry-500 text-white shadow-juicy'
                    : 'border-2 border-coconut-200 text-plum-ink/70 hover:border-berry-300 hover:text-berry-600',
                )}
              >
                {key === 'All' ? 'Everything' : drinkCategories.find(c => c.key === key)?.label}
              </button>
            ))}
          </div>

          {activeCat && (
            <p className="mt-6 text-center text-ash-500">{activeCat.blurb}</p>
          )}

          {/* grid */}
          <motion.div layout className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((d, i) => (
              <JuiceCard key={d.id} drink={d} index={i} />
            ))}
          </motion.div>

          <p className="mt-12 text-center text-sm text-ash-400">
            Allergen info on every bottle. Most juices are 100% vegan — ask our crew for guidance.
          </p>
        </div>
      </section>
    </>
  )
}
