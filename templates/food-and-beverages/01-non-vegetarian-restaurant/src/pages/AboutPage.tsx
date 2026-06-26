import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle2, Trophy, Users, Flame, Heart } from 'lucide-react'
import SEO from '@/components/common/SEO'
import SectionHeader from '@/components/common/SectionHeader'
import { fadeUp, fadeLeft, fadeRight, scaleIn, staggerContainer } from '@/hooks/useScrollReveal'

const coreValues = [
  { icon: Trophy, title: 'Excellence', description: 'Every dish must earn its place on our menu through rigorous tasting, refinement and chef consensus.' },
  { icon: Flame,  title: 'Passion',    description: 'We hire people who cook with heart. Passion is not optional at Aurum Grill — it\'s the foundation.' },
  { icon: Users,  title: 'Respect',    description: 'Respect for our guests, our team, our ingredients and the culinary traditions that inspire us.' },
  { icon: Heart,  title: 'Hospitality',description: 'True hospitality is making every guest feel like the most important person in the room.' },
]

const milestones = [
  { year: '2010', event: 'Aurum Grill opens its doors at Anna Salai, Chennai' },
  { year: '2013', event: 'Chef Arjun Mehta joins as Executive Head Chef' },
  { year: '2015', event: 'Named "Best Non-Vegetarian Restaurant in Chennai" by The Hindu Food Awards' },
  { year: '2017', event: 'Private dining expansion — Aurum Chamber and Grand Pavilion unveiled' },
  { year: '2019', event: 'Chef\'s Table introduced — acclaimed by food critics nationwide' },
  { year: '2021', event: 'Recipient of TripAdvisor Certificate of Excellence for 5th consecutive year' },
  { year: '2023', event: 'Chef Priya Sundaram joins as Chettinad Cuisine Specialist' },
  { year: '2025', event: 'Celebrated 15 years of culinary excellence with 50,000+ happy guests' },
]

export default function AboutPage() {
  return (
    <>
      <SEO
        title="About Aurum Grill"
        description="The story behind Aurum Grill — Chennai's premier non-vegetarian fine dining. Meet our Michelin-trained chefs, discover our heritage recipes and learn our uncompromising quality philosophy."
        image="/assets/images/02.jpg"
      />

      {/* Page Hero */}
      <section className="relative pt-28 pb-20 lg:pt-36 lg:pb-24 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="/assets/images/28.jpg" alt="Aurum Grill ambience" className="w-full h-full object-cover" loading="eager" />
          <div className="absolute inset-0 page-hero-overlay" />
        </div>
        <div className="section-inner relative z-10 text-center">
          <motion.span
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0, transition: { delay: 0.2 } }}
            className="inline-flex items-center gap-2 text-xs font-sans font-semibold uppercase tracking-[0.25em] text-gold-500 mb-5"
          >
            <span className="w-6 h-px bg-gold-500" /> Our Story <span className="w-6 h-px bg-gold-500" />
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0, transition: { delay: 0.35, duration: 0.8 } }}
            className="font-serif text-5xl sm:text-6xl lg:text-7xl text-cream-100 leading-tight"
          >
            A Legacy <span className="text-gold-gradient">Forged in Fire</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0, transition: { delay: 0.5 } }}
            className="font-sans text-base text-muted-400 max-w-2xl mx-auto mt-5"
          >
            Fifteen years of passion, precision and premium non-vegetarian cuisine — served to over 50,000 guests who became our family.
          </motion.p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 lg:py-28 bg-dark-900">
        <div className="section-inner">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center"
          >
            <motion.div variants={fadeLeft} className="relative">
              <div className="rounded-2xl overflow-hidden aspect-[4/3] shadow-card-hover border border-gold-500/10">
                <img src="/assets/images/02.jpg" alt="Aurum Grill interior" className="w-full h-full object-cover" loading="lazy" />
              </div>
              <div className="absolute -bottom-6 -right-6 w-44 h-32 rounded-xl overflow-hidden border-2 border-dark-700 shadow-dish">
                <img src="/assets/images/07.jpg" alt="Aurum Grill professional kitchen" className="w-full h-full object-cover" loading="lazy" />
              </div>
            </motion.div>
            <motion.div variants={fadeRight}>
              <SectionHeader eyebrow="Our Founding" title="Where It All Began" align="left" titleClass="text-3xl sm:text-4xl" />
              <div className="mt-6 space-y-4 font-sans text-base text-muted-400 leading-relaxed">
                <p>Aurum Grill was born from a simple but radical conviction: that non-vegetarian cuisine in India deserved the same level of craftsmanship, artistry and reverence as the world's finest kitchens.</p>
                <p>Our founder, a second-generation restaurateur from Chennai, spent two decades visiting great restaurants across London, Paris, Tokyo and Singapore. He returned with a mission: to build something that would make Chennai — and India — proud on the world's culinary stage.</p>
                <p>We opened our doors in 2010 on Anna Salai with a kitchen led by passionate young chefs, a menu rooted in South Indian heritage and a commitment to using only the finest ingredients. Fifteen years later, that commitment has never wavered.</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Chef Team Feature */}
      <section className="py-20 lg:py-28 bg-dark-800">
        <div className="section-inner">
          <div className="mb-12">
            <SectionHeader
              eyebrow="The Craft"
              title="Our Kitchen Philosophy"
              subtitle="Every technique we apply at Aurum Grill is rooted in one belief: the best ingredients deserve the best execution."
            />
          </div>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-6"
          >
            {[
              { img: '/assets/images/06.jpg', caption: 'Plating with Precision' },
              { img: '/assets/images/03.jpg', caption: 'Our Kitchen Team' },
              { img: '/assets/images/17.jpg', caption: 'Craft in Every Dish' },
            ].map(({ img, caption }) => (
              <motion.div key={img} variants={scaleIn} className="group rounded-xl overflow-hidden shadow-card border border-gold-500/10 relative">
                <img src={img} alt={caption} className="w-full aspect-[4/3] object-cover group-hover:scale-105 transition-transform duration-700" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-950/70 to-transparent" />
                <p className="absolute bottom-3 left-3 font-sans text-xs text-cream-200">{caption}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 lg:py-28 bg-dark-900">
        <div className="section-inner">
          <div className="mb-12">
            <SectionHeader eyebrow="Our Values" title="What We Stand For" subtitle="The principles that guide every decision we make — in the kitchen and beyond." />
          </div>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {coreValues.map(({ icon: Icon, title, description }) => (
              <motion.div key={title} variants={fadeUp} className="glass-card rounded-xl p-6 border-gold-glow hover:shadow-gold transition-all duration-300 text-center">
                <div className="w-12 h-12 rounded-xl bg-gold-500/10 border border-gold-500/20 flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-6 h-6 text-gold-500" />
                </div>
                <h3 className="font-serif text-lg text-cream-100 mb-2">{title}</h3>
                <p className="font-sans text-sm text-muted-400 leading-relaxed">{description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Milestones Timeline */}
      <section className="py-20 lg:py-28 bg-dark-800">
        <div className="section-inner">
          <div className="mb-12">
            <SectionHeader eyebrow="Our Journey" title="15 Years of Excellence" subtitle="Key milestones that shaped what Aurum Grill is today." />
          </div>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            className="relative max-w-3xl mx-auto"
          >
            <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-gold-500/40 via-gold-500/20 to-transparent" />
            {milestones.map((m, i) => (
              <motion.div
                key={m.year}
                variants={fadeUp}
                className={`relative flex items-start gap-4 sm:gap-8 mb-8 ${i % 2 === 0 ? 'sm:flex-row' : 'sm:flex-row-reverse'} pl-12 sm:pl-0`}
              >
                <div className={`hidden sm:block w-1/2 ${i % 2 === 0 ? 'text-right pr-8' : 'pl-8'}`}>
                  <span className="font-serif text-2xl text-gold-500 font-bold">{m.year}</span>
                  <p className="font-sans text-sm text-muted-400 leading-relaxed mt-1">{m.event}</p>
                </div>
                <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-gold-500 border-2 border-dark-800 top-1" />
                <div className="sm:hidden">
                  <span className="font-serif text-xl text-gold-500 font-bold">{m.year}</span>
                  <p className="font-sans text-sm text-muted-400 leading-relaxed mt-1">{m.event}</p>
                </div>
                <div className="hidden sm:block w-1/2" />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-dark-950 border-t border-dark-600">
        <div className="section-inner text-center">
          <h2 className="font-serif text-3xl sm:text-4xl text-cream-100 mb-4">
            Ready to Experience <span className="text-gold-gradient">Aurum Grill?</span>
          </h2>
          <p className="font-sans text-base text-muted-400 mb-8 max-w-xl mx-auto">
            Reserve your table and let us craft an evening you will remember long after the last course.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/reservations" className="btn-gold">Reserve a Table <ArrowRight className="w-4 h-4" /></Link>
            <Link to="/menu" className="btn-outline">Explore Our Menu</Link>
          </div>
        </div>
      </section>
    </>
  )
}
