import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { ArrowRight, Zap, Shield, Layers, Star, Download, Users, TrendingUp } from 'lucide-react'
import TemplateCard from '../components/ui/TemplateCard'
import { templates } from '../data/templates'

const featured = templates.filter(t => t.featured).slice(0, 6)

const stats = [
  { value: '100+', label: 'Premium Templates', icon: Layers },
  { value: '50K+', label: 'Downloads', icon: Download },
  { value: '12K+', label: 'Creators', icon: Users },
  { value: '4.9', label: 'Avg Rating', icon: Star },
]

const features = [
  {
    icon: Zap,
    title: 'Launch in Hours, Not Weeks',
    description: 'Every template is production-ready, fully responsive, and packed with components you need.',
  },
  {
    icon: Shield,
    title: 'Professional Quality',
    description: 'Crafted by senior designers with attention to typography, spacing, and visual hierarchy.',
  },
  {
    icon: Layers,
    title: 'Modern Tech Stack',
    description: 'Built with React, TypeScript, Tailwind CSS and Framer Motion for silky-smooth experiences.',
  },
  {
    icon: TrendingUp,
    title: 'Conversion Optimised',
    description: 'Every section is strategically designed to guide visitors toward your primary goal.',
  },
]

const testimonials = [
  {
    quote: "I launched my agency website in a weekend using Website Vault. The quality is unmatched.",
    author: "Priya Sharma",
    role: "Brand Designer, Mumbai",
    rating: 5,
  },
  {
    quote: "We saved 3 weeks of development time. The templates are genuinely premium and well-coded.",
    author: "Arjun Mehta",
    role: "CTO, TechFlow Startups",
    rating: 5,
  },
  {
    quote: "My clients always ask who built my portfolio. Website Vault is my secret weapon.",
    author: "Rohan Kapoor",
    role: "Freelance Developer",
    rating: 5,
  },
]

function AnimatedSection({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  )
}

export default function Home() {
  const reduce = useReducedMotion()
  const still = !!reduce

  return (
    <div className="min-h-screen">

      {/* ── HERO — minimal, Apple-clean ── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* one soft glow — the only background element */}
        <div
          aria-hidden
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 55% 50% at 50% 30%, rgba(201,168,76,0.10) 0%, transparent 70%)' }}
        />

        <div className="relative z-10 w-full max-w-3xl mx-auto px-6 text-center pt-16">
          {/* eyebrow */}
          <motion.div
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel mb-10"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="w-1.5 h-1.5 rounded-full" style={{ background: '#c9a84c' }} />
            <span className="text-xs font-medium tracking-wide text-vault-light">100+ premium templates</span>
          </motion.div>

          {/* headline — clean, tight, restrained */}
          <motion.h1
            className="font-semibold tracking-[-0.035em] leading-[1.03] text-[clamp(2.75rem,7.5vw,6rem)] mb-7"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.06, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            Your website,
            <br />
            <span className="gold-text">unlocked.</span>
          </motion.h1>

          {/* subhead */}
          <motion.p
            className="text-vault-light text-lg md:text-xl leading-relaxed max-w-xl mx-auto mb-11"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.18, duration: 0.6 }}
          >
            Premium, production-ready templates that look custom-built.
            Launch in hours — not weeks.
          </motion.p>

          {/* CTAs — pill buttons */}
          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-3.5"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <Link to="/templates" className="btn-primary text-base px-7 py-3.5 rounded-full">
              Browse Templates
              <ArrowRight size={18} />
            </Link>
            <Link to="/pricing" className="btn-secondary text-base px-7 py-3.5 rounded-full">
              View Pricing
            </Link>
          </motion.div>

          {/* quiet trust line */}
          <motion.div
            className="flex items-center justify-center gap-5 mt-12 text-sm text-vault-muted"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.48 }}
          >
            <span className="flex items-center gap-1.5">
              <span className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={13} fill="#c9a84c" style={{ color: '#c9a84c' }} />
                ))}
              </span>
              4.9
            </span>
            <span className="w-px h-3.5 bg-vault-border" />
            <span>50K+ downloads</span>
            <span className="w-px h-3.5 bg-vault-border hidden sm:inline-block" />
            <span className="hidden sm:inline">No subscription</span>
          </motion.div>
        </div>

        {/* minimal scroll cue */}
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
          animate={still ? undefined : { y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-px h-12 rounded-full" style={{ background: 'linear-gradient(to bottom, #c9a84c, transparent)' }} />
        </motion.div>
      </section>

      {/* ── STATS ── */}
      <section className="py-16 border-y border-vault-border bg-vault-dark/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <AnimatedSection key={stat.label}>
                <motion.div
                  className="text-center"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <p className="text-4xl md:text-5xl font-black gold-text mb-1">{stat.value}</p>
                  <p className="text-vault-muted text-sm">{stat.label}</p>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED TEMPLATES ── */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="text-center mb-14">
            <p className="section-label mb-3">Template Library</p>
            <h2 className="font-serif text-4xl md:text-5xl font-black mb-4">
              Featured <span className="gold-text">Templates</span>
            </h2>
            <p className="text-vault-light text-lg max-w-xl mx-auto">
              Hand-picked templates from our premium collection. Every one is production-ready and fully customisable.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.map((template, i) => (
              <TemplateCard key={template.id} template={template} index={i} />
            ))}
          </div>

          <AnimatedSection className="text-center mt-12">
            <Link to="/templates" className="btn-secondary px-8 py-3.5 text-base inline-flex items-center gap-2">
              View All Templates
              <ArrowRight size={18} />
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-vault-dark/40">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="text-center mb-16">
            <p className="section-label mb-3">Why Website Vault</p>
            <h2 className="font-serif text-4xl md:text-5xl font-black">
              Built for <span className="gold-text">Professionals</span>
            </h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, i) => {
              const Icon = feature.icon
              return (
                <AnimatedSection key={feature.title}>
                  <motion.div
                    className="card-vault p-6 h-full"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                      style={{
                        background: 'rgba(201,168,76,0.1)',
                        border: '1px solid rgba(201,168,76,0.2)',
                      }}
                    >
                      <Icon size={22} style={{ color: '#c9a84c' }} />
                    </div>
                    <h3 className="text-lg font-bold mb-2">{feature.title}</h3>
                    <p className="text-vault-muted text-sm leading-relaxed">{feature.description}</p>
                  </motion.div>
                </AnimatedSection>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── HISTORICAL MOMENT ── */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 60% 80% at 50% 50%, rgba(201,168,76,0.06) 0%, transparent 70%)' }}
        />
        <div className="max-w-4xl mx-auto text-center relative">
          <AnimatedSection>
            <div
              className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-8 mx-auto"
              style={{
                background: 'linear-gradient(135deg, #1a1508, #2a2010)',
                border: '2px solid rgba(201,168,76,0.4)',
                boxShadow: '0 0 40px rgba(201,168,76,0.15)',
              }}
            >
              <span className="text-2xl font-black font-mono" style={{ color: '#c9a84c' }}>47</span>
            </div>
            <p className="section-label mb-6">The Story Behind the Vault</p>
            <blockquote className="font-serif text-3xl md:text-4xl font-black leading-snug mb-6">
              "1947 gave a nation freedom.
              <br />
              <span className="gold-text">Website Vault gives creators freedom."</span>
            </blockquote>
            <p className="text-vault-light text-lg max-w-2xl mx-auto leading-relaxed">
              In 1947, India broke free from dependency. Today, we help creators break free from the dependency of building every website from scratch. Your time, your creativity, your freedom.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-vault-dark/40">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="text-center mb-14">
            <p className="section-label mb-3">Creator Stories</p>
            <h2 className="font-serif text-4xl md:text-5xl font-black">
              Loved by <span className="gold-text">Creators</span>
            </h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <AnimatedSection key={t.author}>
                <div className="card-vault p-6 h-full flex flex-col">
                  <div className="flex mb-4">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} size={14} fill="#c9a84c" style={{ color: '#c9a84c' }} />
                    ))}
                  </div>
                  <p className="text-vault-light text-sm leading-relaxed flex-1 mb-6">"{t.quote}"</p>
                  <div>
                    <p className="font-semibold text-vault-white text-sm">{t.author}</p>
                    <p className="text-vault-muted text-xs mt-0.5">{t.role}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div
            className="max-w-4xl mx-auto rounded-3xl p-12 text-center relative overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, #1a1508 0%, #2a2010 50%, #1a1508 100%)',
              border: '1px solid rgba(201,168,76,0.3)',
              boxShadow: '0 0 60px rgba(201,168,76,0.1)',
            }}
          >
            {/* Corner glow */}
            <div
              className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-32 pointer-events-none"
              style={{ background: 'radial-gradient(ellipse, rgba(201,168,76,0.2) 0%, transparent 70%)' }}
            />

            <p className="section-label mb-4">Get Started Today</p>
            <h2 className="font-serif text-4xl md:text-5xl font-black mb-4">
              Ready to <span className="gold-text">Unlock</span> Your Vault?
            </h2>
            <p className="text-vault-light text-lg max-w-lg mx-auto mb-10">
              Join 12,000+ creators who've already launched beautiful websites using Website Vault.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/pricing" className="btn-primary text-base px-8 py-4 rounded-xl">
                View Pricing Plans
                <ArrowRight size={18} />
              </Link>
              <Link to="/templates" className="btn-secondary text-base px-8 py-4 rounded-xl">
                Browse Free Templates
              </Link>
            </div>
          </div>
        </AnimatedSection>
      </section>
    </div>
  )
}
