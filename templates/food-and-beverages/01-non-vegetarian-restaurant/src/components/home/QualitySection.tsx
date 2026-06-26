import { motion } from 'framer-motion'
import { Leaf, Shield, Truck, Award } from 'lucide-react'
import { fadeUp, fadeLeft, fadeRight, staggerContainer } from '@/hooks/useScrollReveal'
import SectionHeader from '@/components/common/SectionHeader'

const pillars = [
  {
    icon: Leaf,
    title: 'Farm-to-Table Sourcing',
    description: 'Every ingredient is hand-selected from partner farms — free-range poultry, heritage breed lamb and wild-caught seafood. No frozen proteins, ever.',
  },
  {
    icon: Shield,
    title: 'Zero Compromise Quality',
    description: 'Our Executive Chef personally approves every batch of meat before morning prep. If it doesn\'t meet our standards, it doesn\'t enter our kitchen.',
  },
  {
    icon: Truck,
    title: 'Daily Fresh Deliveries',
    description: 'Meats, seafood, and produce arrive fresh every morning at 5 AM. We prepare only what we receive that day — no previous-day carry-overs.',
  },
  {
    icon: Award,
    title: 'Michelin Standards',
    description: 'Chef Arjun Mehta trained in Michelin-starred kitchens across Europe. Every technique applied at Aurum Grill meets international fine dining standards.',
  },
]

export default function QualitySection() {
  return (
    <section className="py-20 lg:py-28 bg-dark-900 overflow-hidden">
      <div className="section-inner">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
          {/* Images */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            className="relative"
          >
            {/* Main image */}
            <motion.div variants={fadeLeft} className="relative z-10 rounded-2xl overflow-hidden shadow-card-hover border border-gold-500/10 aspect-[4/3]">
              <img
                src="/assets/images/20.jpg"
                alt="Premium aged steak at Aurum Grill"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-950/60 to-transparent" />
            </motion.div>
            {/* Second image — top right */}
            <motion.div
              variants={fadeUp}
              className="absolute -top-6 -right-4 w-40 sm:w-48 h-28 sm:h-36 rounded-xl overflow-hidden border-2 border-dark-700 shadow-dish z-20"
            >
              <img
                src="/assets/images/19.jpg"
                alt="Premium meat selection"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </motion.div>
            {/* Third image — bottom left */}
            <motion.div
              variants={fadeUp}
              className="absolute -bottom-6 left-6 w-36 sm:w-44 h-24 sm:h-32 rounded-xl overflow-hidden border-2 border-dark-700 shadow-dish z-20"
            >
              <img
                src="/assets/images/21.jpg"
                alt="Fresh premium ingredients"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </motion.div>
            {/* Quality badge */}
            <motion.div
              variants={fadeUp}
              className="absolute bottom-4 right-4 z-30 glass rounded-xl p-4 shadow-gold"
            >
              <p className="font-sans text-xs font-bold text-gold-400">100% Fresh</p>
              <p className="font-sans text-[10px] text-muted-400">Daily sourced proteins</p>
            </motion.div>
          </motion.div>

          {/* Text */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
          >
            <SectionHeader
              eyebrow="Our Promise"
              title="Premium Ingredients. Unmatched Quality."
              subtitle="We believe great cooking begins long before the flame is lit. Our sourcing philosophy is non-negotiable."
              align="left"
              titleClass="text-3xl sm:text-4xl"
            />

            <motion.div
              variants={staggerContainer}
              className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-5"
            >
              {pillars.map(({ icon: Icon, title, description }) => (
                <motion.div key={title} variants={fadeUp} className="group">
                  <div className="glass-card rounded-xl p-5 border-gold-glow transition-all duration-300 hover:shadow-gold h-full">
                    <div className="w-10 h-10 rounded-lg bg-gold-500/10 border border-gold-500/20 flex items-center justify-center mb-3 group-hover:bg-gold-500/15 transition-colors">
                      <Icon className="w-5 h-5 text-gold-500" />
                    </div>
                    <h3 className="font-serif text-sm text-cream-100 mb-2">{title}</h3>
                    <p className="font-sans text-xs text-muted-400 leading-relaxed">{description}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
