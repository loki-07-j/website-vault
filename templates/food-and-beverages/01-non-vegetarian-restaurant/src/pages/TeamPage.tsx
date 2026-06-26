import { motion } from 'framer-motion'
import { Instagram, Linkedin, Star } from 'lucide-react'
import SEO from '@/components/common/SEO'
import SectionHeader from '@/components/common/SectionHeader'
import { teamMembers, headChef } from '@/data/team.data'
import { fadeUp, fadeLeft, fadeRight, staggerContainer } from '@/hooks/useScrollReveal'

export default function TeamPage() {
  return (
    <>
      <SEO
        title="Our Team"
        description="Meet the culinary team behind Aurum Grill — Michelin-trained chefs, seasoned hospitality professionals and passionate artisans who craft every dining experience."
        image="/assets/images/10.jpg"
      />

      {/* Page Hero */}
      <section className="relative pt-28 pb-20 lg:pt-36 lg:pb-24">
        <div className="absolute inset-0 z-0">
          <img src="/assets/images/27.jpg" alt="Aurum Grill team" className="w-full h-full object-cover" loading="eager" />
          <div className="absolute inset-0 page-hero-overlay" />
        </div>
        <div className="section-inner relative z-10 text-center">
          <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0, transition: { delay: 0.2 } }}
            className="inline-flex items-center gap-2 text-xs font-sans font-semibold uppercase tracking-[0.25em] text-gold-500 mb-5">
            <span className="w-6 h-px bg-gold-500" /> The People Behind the Fire <span className="w-6 h-px bg-gold-500" />
          </motion.span>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0, transition: { delay: 0.35, duration: 0.8 } }}
            className="font-serif text-5xl sm:text-6xl lg:text-7xl text-cream-100">
            Meet Our <span className="text-gold-gradient">Team</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0, transition: { delay: 0.5 } }}
            className="font-sans text-base text-muted-400 max-w-xl mx-auto mt-4">
            Passionate professionals who pour their heart into every dish, every service and every guest experience.
          </motion.p>
        </div>
      </section>

      {/* Head Chef Feature */}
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
              <div className="rounded-2xl overflow-hidden aspect-[3/4] shadow-card-hover border border-gold-500/15 max-w-md mx-auto">
                <img src={headChef.image} alt={headChef.name} className="w-full h-full object-cover object-top" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-950/80 via-transparent to-transparent" />
              </div>
              {/* Stars badge */}
              <div className="absolute bottom-6 left-6 glass rounded-xl p-4">
                <div className="flex gap-0.5 mb-1">{Array(5).fill(0).map((_,i)=><Star key={i} className="w-3.5 h-3.5 fill-gold-500 text-gold-500" />)}</div>
                <p className="font-sans text-xs text-cream-200">{headChef.experience} Experience</p>
              </div>
            </motion.div>

            <motion.div variants={fadeRight}>
              <span className="inline-flex items-center gap-2 text-xs font-sans font-semibold uppercase tracking-[0.25em] text-gold-500 mb-5">
                <span className="w-6 h-px bg-gold-500" /> Head Chef & Co-Founder
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl text-cream-100 mb-2">{headChef.name}</h2>
              <p className="font-accent text-xl italic text-gold-400 mb-5">{headChef.specialty}</p>
              <p className="font-sans text-base text-muted-400 leading-relaxed mb-6">{headChef.bio}</p>
              {headChef.social && (
                <div className="flex gap-3">
                  {headChef.social.instagram && (
                    <a href={headChef.social.instagram} target="_blank" rel="noopener noreferrer"
                      className="w-10 h-10 rounded-sm border border-dark-500 flex items-center justify-center text-muted-400 hover:text-gold-400 hover:border-gold-600 transition-all">
                      <Instagram className="w-4 h-4" />
                    </a>
                  )}
                  {headChef.social.linkedin && (
                    <a href={headChef.social.linkedin} target="_blank" rel="noopener noreferrer"
                      className="w-10 h-10 rounded-sm border border-dark-500 flex items-center justify-center text-muted-400 hover:text-gold-400 hover:border-gold-600 transition-all">
                      <Linkedin className="w-4 h-4" />
                    </a>
                  )}
                </div>
              )}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Full Team Grid */}
      <section className="py-16 bg-dark-800">
        <div className="section-inner">
          <div className="mb-12">
            <SectionHeader eyebrow="Full Team" title="The Complete Brigade" subtitle="Each member of our team is a specialist — hand-picked for passion, expertise and shared values." />
          </div>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {teamMembers.slice(1).map((member) => (
              <motion.article key={member.id} variants={fadeUp} className="glass-card rounded-xl overflow-hidden border-gold-glow group hover:shadow-card-hover transition-shadow duration-300">
                <div className="relative h-64 overflow-hidden">
                  <img src={member.image} alt={member.name} className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-950/80 via-transparent to-transparent" />
                  {member.experience && (
                    <div className="absolute top-3 right-3 glass rounded-lg px-2.5 py-1">
                      <p className="font-sans text-xs text-gold-400">{member.experience}</p>
                    </div>
                  )}
                </div>
                <div className="p-5">
                  <h3 className="font-serif text-lg text-cream-100 mb-0.5">{member.name}</h3>
                  <p className="font-sans text-xs text-gold-500 mb-1">{member.role}</p>
                  {member.specialty && <p className="font-sans text-xs text-muted-500 italic mb-3">{member.specialty}</p>}
                  <p className="font-sans text-xs text-muted-400 leading-relaxed line-clamp-3">{member.bio}</p>
                  {member.social && (
                    <div className="flex gap-2 mt-3 pt-3 border-t border-dark-500">
                      {member.social.instagram && (
                        <a href={member.social.instagram} target="_blank" rel="noopener noreferrer"
                          className="w-7 h-7 border border-dark-500 rounded-sm flex items-center justify-center text-muted-500 hover:text-gold-400 transition-colors">
                          <Instagram className="w-3.5 h-3.5" />
                        </a>
                      )}
                      {member.social.linkedin && (
                        <a href={member.social.linkedin} target="_blank" rel="noopener noreferrer"
                          className="w-7 h-7 border border-dark-500 rounded-sm flex items-center justify-center text-muted-500 hover:text-gold-400 transition-colors">
                          <Linkedin className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  )
}
