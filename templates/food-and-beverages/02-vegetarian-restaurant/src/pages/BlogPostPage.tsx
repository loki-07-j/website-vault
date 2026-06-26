import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Calendar, Clock, User } from 'lucide-react'
import SEO from '@/components/common/SEO'
import { blog } from '@/data/blog.data'

export default function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>()
  const post = blog.find(p => p.slug === slug)

  if (!post) {
    return (
      <div className="min-h-screen grid place-items-center text-center px-6">
        <div>
          <h1 className="font-display text-4xl font-semibold text-forest-800 mb-4">Article not found</h1>
          <Link to="/blog" className="btn-forest">Back to Journal</Link>
        </div>
      </div>
    )
  }

  const related = blog.filter(p => p.slug !== post.slug).slice(0, 3)

  return (
    <>
      <SEO title={post.title} description={post.excerpt} />

      {/* hero */}
      <section className="relative pt-40 pb-16 bg-forest-900">
        <div className="absolute inset-0">
          <img src={post.image} alt="" className="w-full h-full object-cover opacity-35" aria-hidden />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(16,39,26,0.96), rgba(16,39,26,0.55))' }} />
        </div>
        <div className="section-inner relative max-w-3xl">
          <Link to="/blog" className="inline-flex items-center gap-1.5 font-sans text-sm text-cream-200/80 hover:text-cream-50 mb-6">
            <ArrowLeft size={15} /> Back to Journal
          </Link>
          <span className="tag bg-sage-500/20 text-sage-300 border-transparent mb-4">{post.category}</span>
          <h1 className="font-display text-4xl md:text-5xl font-semibold text-cream-50 leading-[1.1]">{post.title}</h1>
          <div className="flex flex-wrap gap-5 mt-6 text-sm font-sans text-cream-200/70">
            <span className="inline-flex items-center gap-1.5"><User size={14} className="text-sage-500" />{post.author}</span>
            <span className="inline-flex items-center gap-1.5"><Calendar size={14} className="text-sage-500" />{post.date}</span>
            <span className="inline-flex items-center gap-1.5"><Clock size={14} className="text-sage-500" />{post.readTime}</span>
          </div>
        </div>
      </section>

      {/* body */}
      <article className="section-inner py-16 max-w-3xl">
        <div className="prose-veg space-y-6">
          {post.body.map((para, i) => (
            <motion.p key={i}
              initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.04 }}
              className="font-sans text-lg text-ink-500 leading-relaxed">
              {para}
            </motion.p>
          ))}
        </div>
      </article>

      {/* related */}
      <section className="bg-cream-200/60 py-20">
        <div className="section-inner">
          <h2 className="font-display text-3xl font-semibold text-forest-800 mb-10">Keep reading</h2>
          <div className="grid md:grid-cols-3 gap-7">
            {related.map(p => (
              <Link key={p.slug} to={`/blog/${p.slug}`} className="group block card-organic overflow-hidden h-full flex flex-col">
                <div className="aspect-[16/10] overflow-hidden">
                  <img src={p.image} alt={p.title} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <span className="text-[11px] font-sans uppercase tracking-wider text-leaf-500 font-semibold">{p.category}</span>
                  <h3 className="font-display text-lg font-semibold text-forest-800 leading-snug mt-2 group-hover:text-clay-500 transition-colors flex-1">{p.title}</h3>
                  <span className="font-sans text-sm font-semibold text-forest-700 mt-3 inline-flex items-center gap-1.5">
                    Read <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
