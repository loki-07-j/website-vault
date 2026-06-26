import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { templates } from '../data/templates'

const categoryDefs = [
  { id: 'Food & Beverages',       label: 'Food & Beverages',       emoji: '🍽️', description: 'Restaurants, cafes, bakeries, juice bars and food delivery brands.' },
  { id: 'Fashion & Apparel',      label: 'Fashion & Apparel',      emoji: '👗', description: 'Clothing stores, fashion brands, tailoring and sportswear.' },
  { id: 'Beauty & Personal Care', label: 'Beauty & Personal Care', emoji: '💄', description: 'Salons, spas, skincare brands and cosmetics companies.' },
  { id: 'Automotive',             label: 'Automotive',             emoji: '🚗', description: 'Car dealerships, bike stores, auto repair and rental companies.' },
  { id: 'Home & Construction',    label: 'Home & Construction',    emoji: '🏗️', description: 'Builders, architects, interior designers and home service providers.' },
  { id: 'Technology & Startups',  label: 'Technology & Startups',  emoji: '💻', description: 'Software companies, SaaS products, AI startups and tech agencies.' },
  { id: 'Marketing & Business',   label: 'Marketing & Business',   emoji: '📈', description: 'Agencies, consultancies, law firms and financial advisors.' },
  { id: 'E-Commerce & Retail',    label: 'E-Commerce & Retail',    emoji: '🛒', description: 'Online stores, jewelry, electronics, furniture and retail brands.' },
  { id: 'Healthcare',             label: 'Healthcare',             emoji: '🏥', description: 'Clinics, hospitals, dental, diagnostic and physiotherapy centers.' },
  { id: 'Education',              label: 'Education',              emoji: '📚', description: 'Coaching institutes, schools, colleges and online course platforms.' },
  { id: 'Phase 2',                label: 'Phase 2',                emoji: '🚀', description: 'Logistics, manufacturing, hospitality, wellness, portfolios and more.' },
]

export default function Categories() {
  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-16">
          <p className="section-label mb-3">Browse by Industry</p>
          <h1 className="text-5xl md:text-6xl font-black mb-4">
            Template <span className="gold-text">Categories</span>
          </h1>
          <p className="text-vault-light text-lg max-w-xl mx-auto">
            Every category curated with premium templates built for that specific industry.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {categoryDefs.map((cat, i) => {
            const count = templates.filter(t => t.category === cat.id).length

            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05, duration: 0.4 }}
              >
                <Link
                  to={`/templates?category=${cat.id}`}
                  className="card-vault group p-6 flex items-start gap-4 hover:shadow-card-hover block"
                >
                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl flex-shrink-0 transition-transform group-hover:scale-110 duration-300"
                    style={{ background: 'rgba(201,168,76,0.1)', border: '1px solid rgba(201,168,76,0.2)' }}
                  >
                    {cat.emoji}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-bold text-vault-white text-base group-hover:text-vault-gold transition-colors">
                        {cat.label}
                      </h3>
                      <ArrowRight
                        size={16}
                        className="text-vault-muted group-hover:text-vault-gold transition-all group-hover:translate-x-1 flex-shrink-0 mt-0.5"
                      />
                    </div>
                    <p className="text-vault-muted text-sm mt-1 leading-relaxed">{cat.description}</p>
                    <p className="text-xs font-medium mt-2.5" style={{ color: '#c9a84c' }}>
                      {count > 0 ? `${count} template${count !== 1 ? 's' : ''}` : 'Coming soon'}
                    </p>
                  </div>
                </Link>
              </motion.div>
            )
          })}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <p className="text-vault-muted text-sm mb-4">Don't see your industry?</p>
          <Link to="/contact" className="btn-secondary">
            Request a Category
          </Link>
        </div>
      </div>
    </div>
  )
}
