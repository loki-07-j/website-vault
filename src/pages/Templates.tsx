import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, SlidersHorizontal, X } from 'lucide-react'
import TemplateCard from '../components/ui/TemplateCard'
import type { Template } from '../data/templates'
import { templates, categories } from '../data/templates'

const sortOptions = [
  { value: 'featured', label: 'Featured' },
  { value: 'name', label: 'Name A–Z' },
  { value: 'tier', label: 'Tier' },
]

const tiers = ['all', 'starter', 'creator', 'pro'] as const

export default function Templates() {
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('all')
  const [activeTier, setActiveTier] = useState<typeof tiers[number]>('all')
  const [sort, setSort] = useState('featured')
  const [showFilters, setShowFilters] = useState(false)

  const filtered = useMemo(() => {
    let result: Template[] = [...templates]

    if (search.trim()) {
      const q = search.toLowerCase()
      result = result.filter(t =>
        t.name.toLowerCase().includes(q) ||
        t.industry.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q) ||
        t.tags.some(tag => tag.includes(q)) ||
        t.stack.some(s => s.toLowerCase().includes(q))
      )
    }

    if (activeCategory !== 'all') {
      result = result.filter(t => t.category === activeCategory)
    }

    if (activeTier !== 'all') {
      result = result.filter(t => t.tier === activeTier)
    }

    switch (sort) {
      case 'name':
        result.sort((a, b) => a.name.localeCompare(b.name))
        break
      case 'tier':
        const tierOrder = { pro: 0, creator: 1, starter: 2 }
        result.sort((a, b) => tierOrder[a.tier] - tierOrder[b.tier])
        break
      default:
        result.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0))
    }

    return result
  }, [search, activeCategory, activeTier, sort])

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="mb-12 text-center">
          <p className="section-label mb-3">Template Library</p>
          <h1 className="text-5xl md:text-6xl font-black mb-4">
            Browse <span className="gold-text">Templates</span>
          </h1>
          <p className="text-vault-light text-lg max-w-xl mx-auto">
            {templates.length} premium templates across every industry. Find yours and launch faster.
          </p>
        </div>

        {/* Search + Controls */}
        <div className="flex flex-col sm:flex-row gap-3 mb-8">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-vault-muted" />
            <input
              type="text"
              placeholder="Search templates, industries, or tech stack..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="input-vault pl-10 pr-10"
            />
            {search && (
              <button
                className="absolute right-3 top-1/2 -translate-y-1/2 text-vault-muted hover:text-vault-white"
                onClick={() => setSearch('')}
              >
                <X size={14} />
              </button>
            )}
          </div>

          <div className="flex gap-2">
            <select
              value={sort}
              onChange={e => setSort(e.target.value)}
              className="input-vault w-auto pr-8 cursor-pointer"
            >
              {sortOptions.map(o => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>

            <button
              className={`btn-secondary px-4 flex items-center gap-2 ${showFilters ? 'border-vault-gold text-vault-gold' : ''}`}
              onClick={() => setShowFilters(!showFilters)}
            >
              <SlidersHorizontal size={16} />
              <span className="hidden sm:inline">Filters</span>
            </button>
          </div>
        </div>

        {/* Filters panel */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              className="card-vault p-5 mb-8"
              initial={{ opacity: 0, height: 0, marginBottom: 0 }}
              animate={{ opacity: 1, height: 'auto', marginBottom: 32 }}
              exit={{ opacity: 0, height: 0, marginBottom: 0 }}
              transition={{ duration: 0.25 }}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-vault-muted mb-3">Tier</p>
                  <div className="flex flex-wrap gap-2">
                    {tiers.map(tier => (
                      <button
                        key={tier}
                        onClick={() => setActiveTier(tier)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium border capitalize transition-all ${
                          activeTier === tier
                            ? 'border-vault-gold text-vault-gold bg-vault-gold/10'
                            : 'border-vault-border text-vault-muted hover:border-vault-gold/50'
                        }`}
                      >
                        {tier === 'all' ? 'All Tiers' : tier}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Category pills */}
        <div className="flex gap-2 overflow-x-auto scrollbar-none pb-2 mb-8">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium border transition-all duration-200 ${
                activeCategory === cat.id
                  ? 'border-vault-gold text-vault-gold bg-vault-gold/10'
                  : 'border-vault-border text-vault-muted hover:border-vault-gold/40 hover:text-vault-light'
              }`}
            >
              {cat.label}
              <span className="ml-1.5 text-xs opacity-60">({cat.count})</span>
            </button>
          ))}
        </div>

        {/* Results count */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-vault-muted text-sm">
            {filtered.length} template{filtered.length !== 1 ? 's' : ''} found
          </p>
        </div>

        {/* Grid */}
        {filtered.length > 0 ? (
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
            layout
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((template, i) => (
                <motion.div
                  key={template.id}
                  layout
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.25 }}
                >
                  <TemplateCard template={template} index={i} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="text-center py-24">
            <p className="text-6xl mb-4">🔍</p>
            <h3 className="text-xl font-bold mb-2">No templates found</h3>
            <p className="text-vault-muted text-sm">
              Try a different search term or category.
            </p>
            <button
              className="btn-secondary mt-6"
              onClick={() => { setSearch(''); setActiveCategory('all'); setActiveTier('all') }}
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
