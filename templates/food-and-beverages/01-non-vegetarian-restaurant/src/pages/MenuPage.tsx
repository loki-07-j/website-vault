import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, Flame, ArrowRight } from 'lucide-react'
import SEO from '@/components/common/SEO'
import SectionHeader from '@/components/common/SectionHeader'
import { menuItems, menuCategories } from '@/data/menu.data'
import { formatPrice } from '@/utils/sanitize'
import { fadeUp, staggerContainer } from '@/hooks/useScrollReveal'
import type { MenuCategory } from '@/types'

export default function MenuPage() {
  const [active, setActive] = useState<MenuCategory | 'all'>('all')

  const filtered = active === 'all' ? menuItems : menuItems.filter((i) => i.category === active)

  return (
    <>
      <SEO
        title="Our Menu"
        description="Explore Aurum Grill's full menu — signature kebabs, royal biryani, Chettinad curries, premium grills, fresh seafood and artisan desserts. Crafted by Michelin-trained chefs in Chennai."
        image="/assets/images/04.jpg"
      />

      {/* Page Hero */}
      <section className="relative pt-28 pb-20 lg:pt-36 lg:pb-24 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="/assets/images/29.jpg" alt="Aurum Grill menu" className="w-full h-full object-cover" loading="eager" />
          <div className="absolute inset-0 page-hero-overlay" />
        </div>
        <div className="section-inner relative z-10 text-center">
          <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0, transition: { delay: 0.2 } }}
            className="inline-flex items-center gap-2 text-xs font-sans font-semibold uppercase tracking-[0.25em] text-gold-500 mb-5">
            <span className="w-6 h-px bg-gold-500" /> Full Menu <span className="w-6 h-px bg-gold-500" />
          </motion.span>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0, transition: { delay: 0.35, duration: 0.8 } }}
            className="font-serif text-5xl sm:text-6xl lg:text-7xl text-cream-100">
            The Art on Our <span className="text-gold-gradient">Menu</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0, transition: { delay: 0.5 } }}
            className="font-sans text-base text-muted-400 max-w-xl mx-auto mt-4">
            Every dish crafted with premium ingredients, heritage recipes and Michelin-trained technique.
          </motion.p>
        </div>
      </section>

      {/* Menu Section */}
      <section className="py-16 lg:py-20 bg-dark-900">
        <div className="section-inner">
          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            <button
              onClick={() => setActive('all')}
              className={`px-4 py-2 rounded-sm font-sans text-sm font-medium transition-all duration-200 ${
                active === 'all' ? 'bg-gold-500 text-dark-900' : 'border border-dark-500 text-muted-400 hover:border-gold-600 hover:text-gold-400'
              }`}
            >
              All Dishes
            </button>
            {menuCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActive(cat.id)}
                className={`px-4 py-2 rounded-sm font-sans text-sm font-medium transition-all duration-200 flex items-center gap-1.5 ${
                  active === cat.id ? 'bg-gold-500 text-dark-900' : 'border border-dark-500 text-muted-400 hover:border-gold-600 hover:text-gold-400'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Menu Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0, transition: { duration: 0.2 } }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filtered.map((item) => (
                <motion.article
                  key={item.id}
                  variants={fadeUp}
                  className="glass-card rounded-xl overflow-hidden border-gold-glow hover:shadow-card-hover transition-shadow duration-300 group"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-900/70 to-transparent" />
                    <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                      {item.isChefSpecial && <span className="tag-gold"><Star className="w-3 h-3" />Chef's Special</span>}
                      {item.isSpicy      && <span className="tag-crimson"><Flame className="w-3 h-3" />Spicy</span>}
                      {item.isNew        && <span className="tag-pill bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">New</span>}
                    </div>
                  </div>
                  <div className="p-5">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h3 className="font-serif text-base text-cream-100 leading-tight">{item.name}</h3>
                      <span className="font-serif text-base text-gold-400 shrink-0">{formatPrice(item.price)}</span>
                    </div>
                    <p className="font-sans text-xs text-muted-400 leading-relaxed line-clamp-3">{item.description}</p>
                  </div>
                </motion.article>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Reserve CTA */}
          <div className="mt-14 text-center">
            <p className="font-sans text-sm text-muted-400 mb-4">Ready to order? Reserve your table or call ahead.</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link to="/reservations" className="btn-gold">Reserve a Table <ArrowRight className="w-4 h-4" /></Link>
              <a href="tel:+919876543210" className="btn-outline">Call to Order</a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
