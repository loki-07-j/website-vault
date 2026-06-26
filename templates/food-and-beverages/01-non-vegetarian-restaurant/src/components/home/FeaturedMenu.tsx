import { Link } from 'react-router-dom'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ArrowRight, Flame, Star } from 'lucide-react'
import { fadeUp, staggerContainer } from '@/hooks/useScrollReveal'
import { signatureDishes } from '@/data/menu.data'
import { formatPrice } from '@/utils/sanitize'
import SectionHeader from '@/components/common/SectionHeader'

function DishCard({ dish, index }: { dish: typeof signatureDishes[0]; index: number }) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const spring = { stiffness: 250, damping: 30 }
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), spring)
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), spring)

  return (
    <motion.div
      variants={fadeUp}
      custom={index}
      className="perspective-1000 group"
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        x.set((e.clientX - r.left) / r.width - 0.5)
        y.set((e.clientY - r.top)  / r.height - 0.5)
      }}
      onMouseLeave={() => { x.set(0); y.set(0) }}
    >
      <motion.article
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="glass-card rounded-xl overflow-hidden border-gold-glow cursor-pointer transition-shadow duration-300 hover:shadow-card-hover"
      >
        {/* Image */}
        <div className="relative h-52 overflow-hidden">
          <img
            src={dish.image}
            alt={dish.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-900/70 via-transparent to-transparent" />

          {/* Tags */}
          <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
            {dish.isChefSpecial && (
              <span className="tag-gold">
                <Star className="w-3 h-3" />
                Chef's Special
              </span>
            )}
            {dish.isSpicy && (
              <span className="tag-crimson">
                <Flame className="w-3 h-3" />
                Spicy
              </span>
            )}
            {dish.isNew && (
              <span className="tag-pill bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                New
              </span>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="p-4" style={{ transform: 'translateZ(20px)' }}>
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="font-serif text-base text-cream-100 leading-tight">{dish.name}</h3>
            <span className="font-serif text-base text-gold-400 whitespace-nowrap shrink-0">
              {formatPrice(dish.price)}
            </span>
          </div>
          <p className="font-sans text-xs text-muted-400 leading-relaxed line-clamp-2">{dish.description}</p>

          {/* Category badge */}
          <div className="mt-3 pt-3 border-t border-dark-500 flex items-center justify-between">
            <span className="font-sans text-[10px] uppercase tracking-widest text-muted-600 capitalize">
              {dish.category}
            </span>
            <Link
              to="/menu"
              className="font-sans text-xs text-gold-500 hover:text-gold-400 flex items-center gap-1 transition-colors"
            >
              Order Now <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
        </div>
      </motion.article>
    </motion.div>
  )
}

export default function FeaturedMenu() {
  return (
    <section className="py-20 lg:py-28 bg-dark-800 overflow-hidden">
      {/* Ambient */}
      <div className="absolute left-0 w-96 h-96 bg-gold-500/3 blur-3xl rounded-full pointer-events-none" />

      <div className="section-inner">
        <div className="mb-12">
          <SectionHeader
            eyebrow="Signature Creations"
            title="The Art on Our Menu"
            subtitle="Six masterpieces that define the Aurum Grill experience — each dish a story of fire, heritage and craft."
          />
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {signatureDishes.map((dish, i) => (
            <DishCard key={dish.id} dish={dish} index={i} />
          ))}
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-10 text-center"
        >
          <Link to="/menu" className="btn-outline">
            View Full Menu
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
