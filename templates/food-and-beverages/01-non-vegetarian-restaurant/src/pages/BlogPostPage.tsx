import { useParams, Link, Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Calendar, Clock, ArrowLeft, Tag, ArrowRight } from 'lucide-react'
import SEO from '@/components/common/SEO'
import { blogPosts } from '@/data/blog.data'
import { formatDate } from '@/utils/sanitize'
import { fadeUp, staggerContainer } from '@/hooks/useScrollReveal'

export default function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>()
  const post  = blogPosts.find((p) => p.slug === slug)
  const related = blogPosts.filter((p) => p.slug !== slug).slice(0, 3)

  if (!post) return <Navigate to="/blog" replace />

  // Render markdown-style content
  const renderContent = (content: string) =>
    content.trim().split('\n').map((line, i) => {
      if (line.startsWith('## '))
        return <h2 key={i} className="font-serif text-2xl text-cream-100 mt-8 mb-4">{line.slice(3)}</h2>
      if (line.startsWith('# '))
        return <h1 key={i} className="font-serif text-3xl text-cream-100 mt-8 mb-4">{line.slice(2)}</h1>
      if (!line.trim())
        return <div key={i} className="h-2" />
      return <p key={i} className="font-sans text-base text-muted-400 leading-relaxed mb-3">{line}</p>
    })

  return (
    <>
      <SEO
        title={post.title}
        description={post.excerpt}
        image={post.image}
        type="article"
      />

      {/* Hero */}
      <section className="relative pt-28 pb-12 lg:pt-36 lg:pb-16">
        <div className="absolute inset-0 z-0">
          <img src={post.image} alt={post.title} className="w-full h-full object-cover" loading="eager" />
          <div className="absolute inset-0 bg-dark-950/85" />
        </div>
        <div className="section-inner relative z-10 max-w-3xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0, transition: { delay: 0.2 } }}>
            <Link to="/blog" className="inline-flex items-center gap-2 text-xs font-sans text-muted-400 hover:text-gold-400 transition-colors mb-6">
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Blog
            </Link>
            <span className="block tag-gold mb-4">{post.category}</span>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-cream-100 leading-tight mb-5">{post.title}</h1>
            <div className="flex flex-wrap items-center gap-4">
              <span className="flex items-center gap-1.5 font-sans text-xs text-muted-400"><Calendar className="w-3.5 h-3.5 text-gold-500" />{formatDate(post.date)}</span>
              <span className="flex items-center gap-1.5 font-sans text-xs text-muted-400"><Clock className="w-3.5 h-3.5 text-gold-500" />{post.readTime}</span>
              <span className="font-sans text-xs text-gold-500">By {post.author}</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="py-14 bg-dark-900">
        <div className="section-inner max-w-3xl">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="prose-custom"
          >
            {renderContent(post.content)}
          </motion.div>

          {/* Tags */}
          <div className="mt-10 pt-6 border-t border-dark-600 flex flex-wrap gap-2">
            {post.tags.map((t) => (
              <span key={t} className="flex items-center gap-1 tag-pill bg-dark-700 border border-dark-500 text-muted-400">
                <Tag className="w-3 h-3" />{t}
              </span>
            ))}
          </div>

          {/* Author bio */}
          <div className="mt-8 glass-card rounded-xl p-5 border-gold-glow">
            <p className="font-sans text-xs text-muted-500 uppercase tracking-widest mb-1">Written by</p>
            <p className="font-serif text-lg text-cream-100 mb-1">{post.author}</p>
            <p className="font-sans text-xs text-muted-400">Culinary Expert at Aurum Grill, Chennai</p>
          </div>
        </div>
      </section>

      {/* Related Posts */}
      <section className="py-14 bg-dark-800">
        <div className="section-inner">
          <h2 className="font-serif text-2xl text-cream-100 mb-8">More Stories</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {related.map((p) => (
              <Link key={p.id} to={`/blog/${p.slug}`} className="group glass-card rounded-xl overflow-hidden border-gold-glow hover:shadow-card-hover transition-shadow duration-300">
                <div className="relative h-40 overflow-hidden">
                  <img src={p.image} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-950/70 to-transparent" />
                </div>
                <div className="p-4">
                  <h3 className="font-serif text-sm text-cream-100 mb-2 group-hover:text-gold-400 transition-colors line-clamp-2">{p.title}</h3>
                  <span className="flex items-center gap-1 font-sans text-xs text-gold-500">Read <ArrowRight className="w-3 h-3" /></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
