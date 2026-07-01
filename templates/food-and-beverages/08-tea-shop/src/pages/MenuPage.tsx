import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import SEO from '../components/common/SEO'
import PageHero from '../components/common/PageHero'
import TeaCard from '../components/menu/TeaCard'
import { teas, teaCategories } from '../data/menu.data'
import { motionEase } from '../config/theme.config'

type Filter = 'All' | (typeof teaCategories)[number]['key']

export default function MenuPage() {
  const [filter, setFilter] = useState<Filter>('All')

  const filtered = useMemo(
    () => (filter === 'All' ? teas : teas.filter(t => t.category === filter)),
    [filter],
  )

  const activeBlurb = filter !== 'All' ? teaCategories.find(c => c.key === filter)?.blurb : null

  return (
    <>
      <SEO title="Tea Menu" description="Forty-one single-origin teas and house chai blends — masala chai, black, green, oolong, white, herbal and cold brew." image="/assets/images/22.jpg" />
      <PageHero
        eyebrow="Forty-one teas, brewed by the cup"
        title="The Tea Menu"
        subtitle="From a stovetop masala chai to a six-steep rock oolong — every leaf chosen from a named garden, every cup made to a standard."
        image="/assets/images/22.jpg"
        crumb="Tea Menu"
      />

      <section className="section">
        <div className="container-amara">
          {/* filter tabs */}
          <div className="flex flex-wrap items-center gap-2.5">
            {(['All', ...teaCategories.map(c => c.key)] as Filter[]).map(key => (
              <button
                key={key}
                onClick={() => setFilter(key)}
                className={`rounded-full border px-5 py-2.5 font-sans text-sm tracking-wide transition-all ${
                  filter === key
                    ? 'border-jade-400 bg-jade-500/15 text-jade-200'
                    : 'border-ink-600 text-sage-400 hover:border-jade-500/40 hover:text-porcelain-200'
                }`}
              >
                {key === 'All' ? 'All Teas' : key}
              </button>
            ))}
          </div>

          {activeBlurb && (
            <motion.p
              key={filter}
              initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: motionEase }}
              className="mt-6 font-display text-xl italic text-sage-300"
            >
              {activeBlurb}
            </motion.p>
          )}

          {/* grid */}
          <motion.div layout className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((tea, i) => (
              <TeaCard key={tea.id} tea={tea} index={i} />
            ))}
          </motion.div>

          {/* note */}
          <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-3xl border border-ink-600 bg-ink-800/60 p-8 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-display text-2xl text-porcelain-100">Take the leaf home</h3>
              <p className="mt-2 max-w-xl text-sm text-sage-400">
                Almost every tea we pour is available by the tin from our retail wall, freshly weighed
                and sealed — with brewing notes for home. Ask any host.
              </p>
            </div>
            <Link to="/contact" className="btn-primary shrink-0">Order &amp; gifting <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>
    </>
  )
}
