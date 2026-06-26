import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Clock, Calendar, ArrowRight, Tag } from 'lucide-react'
import SEO from '@/components/common/SEO'
import SectionHeader from '@/components/common/SectionHeader'
import { blogPosts, featuredPost } from '@/data/blog.data'
import { formatDate } from '@/utils/sanitize'
import { fadeUp, staggerContainer } from '@/hooks/useScrollReveal'

export default function BlogPage() {
  return (
    <>
      <SEO
        title="Blog & Stories"
        description="Behind-the-scenes culinary stories, chef insights, recipe philosophy and dining guides from the team at Aurum Grill, Chennai."
        image="/assets/images/03.jpg"
      />

      {/* Page Hero */}
      <section className="relative pt-28 pb-20 lg:pt-36 lg:pb-24">
        <div className="absolute inset-0 z-0">
          <img src="/assets/images/29.jpg" alt="Aurum Grill blog" className="w-full h-full object-cover" loading="eager" />
          <div className="absolute inset-0 page-hero-overlay" />
        </div>
        <div className="section-inner relative z-10 text-center">
          <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0, transition: { delay: 0.2 } }}
            className="inline-flex items-center gap-2 text-xs font-sans font-semibold uppercase tracking-[0.25em] text-gold-500 mb-5">
            <span className="w-6 h-px bg-gold-500" /> Stories & Insights <span className="w-6 h-px bg-gold-500" />
          </motion.span>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0, transition: { delay: 0.35, duration: 0.8 } }}
            className="font-serif text-5xl sm:text-6xl lg:text-7xl text-cream-100">
            From Our <span className="text-gold-gradient">Kitchen</span>
          </motion.h1>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-16 bg-dark-900">
        <div className="section-inner">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <Link to={`/blog/${featuredPost.slug}`} className="group grid lg:grid-cols-2 gap-0 rounded-2xl overflow-hidden border border-gold-500/15 shadow-card-hover">
              <div className="relative h-72 lg:h-auto overflow-hidden">
                <img src={featuredPost.image} alt={featuredPost.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-dark-950/40" />
                <span className="absolute top-4 left-4 tag-gold">{featuredPost.category}</span>
                <span className="absolute top-4 right-4 glass rounded-lg px-2.5 py-1 font-sans text-[10px] text-cream-200">Featured</span>
              </div>
              <div className="glass-card p-8 flex flex-col justify-center">
                <div className="flex items-center gap-4 mb-4">
                  <span className="flex items-center gap-1 font-sans text-[10px] text-muted-500"><Calendar className="w-3 h-3" />{formatDate(featuredPost.date)}</span>
                  <span className="flex items-center gap-1 font-sans text-[10px] text-muted-500"><Clock className="w-3 h-3" />{featuredPost.readTime}</span>
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl text-cream-100 mb-3 group-hover:text-gold-400 transition-colors">{featuredPost.title}</h2>
                <p className="font-sans text-sm text-muted-400 leading-relaxed mb-6">{featuredPost.excerpt}</p>
                <div className="flex items-center justify-between">
                  <p className="font-sans text-xs text-muted-500">{featuredPost.author}</p>
                  <span className="flex items-center gap-1 font-sans text-sm text-gold-500 group-hover:text-gold-400">
                    Read Article <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* All Posts */}
      <section className="py-10 pb-20 bg-dark-900">
        <div className="section-inner">
          <div className="mb-10">
            <SectionHeader eyebrow="All Articles" title="More Stories" align="left" titleClass="text-2xl sm:text-3xl" />
          </div>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {blogPosts.slice(1).map((post) => (
              <motion.article key={post.id} variants={fadeUp} className="group glass-card rounded-xl overflow-hidden border-gold-glow hover:shadow-card-hover transition-shadow duration-300">
                <Link to={`/blog/${post.slug}`}>
                  <div className="relative h-48 overflow-hidden">
                    <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" loading="lazy" />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-950/70 to-transparent" />
                    <span className="absolute bottom-3 left-3 tag-gold">{post.category}</span>
                  </div>
                  <div className="p-5">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="flex items-center gap-1 font-sans text-[10px] text-muted-500"><Calendar className="w-3 h-3" />{formatDate(post.date)}</span>
                      <span className="flex items-center gap-1 font-sans text-[10px] text-muted-500"><Clock className="w-3 h-3" />{post.readTime}</span>
                    </div>
                    <h3 className="font-serif text-base text-cream-100 mb-2 group-hover:text-gold-400 transition-colors line-clamp-2">{post.title}</h3>
                    <p className="font-sans text-xs text-muted-400 leading-relaxed line-clamp-2 mb-4">{post.excerpt}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {post.tags.slice(0, 2).map((t) => (
                        <span key={t} className="flex items-center gap-1 tag-pill bg-dark-700 border border-dark-500 text-muted-500">
                          <Tag className="w-2.5 h-2.5" />{t}
                        </span>
                      ))}
                    </div>
                  </div>
                </Link>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  )
}
