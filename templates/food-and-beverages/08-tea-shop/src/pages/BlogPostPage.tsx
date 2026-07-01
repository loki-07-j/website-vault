import { Link, useParams, Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Clock, Calendar, User } from 'lucide-react'
import SEO from '../components/common/SEO'
import PostCard from '../components/blog/PostCard'
import { blogPosts } from '../data/blog.data'
import { motionEase } from '../config/theme.config'

const fmtDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })

export default function BlogPostPage() {
  const { slug } = useParams()
  const post = blogPosts.find(p => p.slug === slug)

  if (!post) return <Navigate to="/blog" replace />

  const related = blogPosts.filter(p => p.slug !== post.slug && p.category === post.category).slice(0, 3)
  const fallback = blogPosts.filter(p => p.slug !== post.slug).slice(0, 3)
  const more = related.length ? related : fallback

  return (
    <>
      <SEO title={post.title} description={post.excerpt} image={post.image} />

      {/* hero */}
      <article>
        <header className="relative flex min-h-[60vh] items-end overflow-hidden pt-20">
          <div className="absolute inset-0">
            <img src={post.image} alt="" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/70 to-ink-900/30" />
          </div>
          <div className="container-amara relative z-10 pb-14">
            <Link to="/blog" className="mb-6 inline-flex items-center gap-2 text-sm text-sage-300 hover:text-jade-300">
              <ArrowLeft className="h-4 w-4" /> Back to the Journal
            </Link>
            <span className="chip">{post.category}</span>
            <h1 className="mt-5 max-w-4xl font-display text-4xl leading-tight sm:text-5xl lg:text-6xl text-balance">{post.title}</h1>
            <div className="mt-6 flex flex-wrap items-center gap-5 text-sm text-sage-400">
              <span className="inline-flex items-center gap-2"><User className="h-4 w-4 text-jade-400" /> {post.author}</span>
              <span className="inline-flex items-center gap-2"><Calendar className="h-4 w-4 text-jade-400" /> {fmtDate(post.date)}</span>
              <span className="inline-flex items-center gap-2"><Clock className="h-4 w-4 text-jade-400" /> {post.readMins} min read</span>
            </div>
          </div>
        </header>

        {/* body */}
        <div className="section">
          <div className="container-amara">
            <motion.div
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: motionEase }}
              className="mx-auto max-w-3xl"
            >
              <p className="font-display text-2xl leading-relaxed text-porcelain-100/90">{post.excerpt}</p>
              <div className="hairline my-9" />
              <div className="space-y-6">
                {post.body.map((para, i) => (
                  <p key={i} className="text-lg leading-relaxed text-sage-300 text-pretty">{para}</p>
                ))}
              </div>

              {/* author note */}
              <div className="mt-12 flex items-center gap-4 rounded-2xl border border-ink-600 bg-ink-800/60 p-6">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-jade-grad font-display text-xl text-ink-950">
                  {post.author.charAt(0)}
                </span>
                <div>
                  <p className="font-display text-lg text-porcelain-100">{post.author}</p>
                  <p className="text-sm text-sage-400">Amara Tea House</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </article>

      {/* related */}
      <section className="pb-24">
        <div className="container-amara">
          <h2 className="font-display text-3xl text-porcelain-100">Keep reading</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {more.map((p, i) => <PostCard key={p.slug} post={p} index={i} />)}
          </div>
        </div>
      </section>
    </>
  )
}
