import { Link, useParams } from 'react-router-dom'
import { Clock, ArrowLeft, ArrowRight } from 'lucide-react'
import SEO from '../components/common/SEO'
import PageHero from '../components/common/PageHero'
import { blogPosts } from '../data/blog.data'

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })

export default function BlogPostPage() {
  const { slug } = useParams()
  const post = blogPosts.find(p => p.slug === slug)

  if (!post) {
    return (
      <div className="container-viva flex min-h-[60vh] flex-col items-center justify-center text-center">
        <h1 className="font-display text-4xl font-bold text-plum-ink">Article not found</h1>
        <Link to="/blog" className="btn-primary mt-6">Back to the journal</Link>
      </div>
    )
  }

  const related = blogPosts.filter(p => p.slug !== post.slug && p.category === post.category).slice(0, 2)
  const others = (related.length ? related : blogPosts.filter(p => p.slug !== post.slug)).slice(0, 2)

  return (
    <>
      <SEO title={post.title} description={post.excerpt} image={post.image} />
      <PageHero eyebrow={post.category} title={post.title} image={post.image} crumb="Journal" />

      <article className="section">
        <div className="container-viva max-w-3xl">
          <div className="flex flex-wrap items-center gap-4 border-b border-coconut-200 pb-6 text-sm text-ash-500">
            <span className="font-semibold text-plum-ink">{post.author}</span>
            <span>{formatDate(post.date)}</span>
            <span className="inline-flex items-center gap-1"><Clock className="h-4 w-4" /> {post.readMins} min read</span>
          </div>

          <div className="mt-8 space-y-5">
            <p className="text-xl leading-relaxed text-plum-ink/90">{post.excerpt}</p>
            {post.body.map((para, i) => (
              <p key={i} className="leading-relaxed text-ash-600">{para}</p>
            ))}
          </div>

          <div className="mt-10 flex items-center justify-between border-t border-coconut-200 pt-6">
            <Link to="/blog" className="inline-flex items-center gap-2 font-semibold text-berry-600"><ArrowLeft className="h-4 w-4" /> All articles</Link>
            <Link to="/reservations" className="btn-primary px-5 py-2.5 text-sm">Order a juice <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>

        {/* related */}
        {others.length > 0 && (
          <div className="container-viva mt-16 max-w-5xl">
            <h2 className="font-display text-2xl font-bold text-plum-ink">Keep reading</h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              {others.map(p => (
                <Link key={p.slug} to={`/blog/${p.slug}`} className="card card-hover group flex overflow-hidden">
                  <img src={p.image} alt={p.title} className="h-28 w-28 shrink-0 object-cover" />
                  <div className="p-4">
                    <span className="chip bg-berry-50 text-berry-600">{p.category}</span>
                    <h3 className="mt-2 font-display text-base font-bold leading-snug text-plum-ink transition-colors group-hover:text-berry-600">{p.title}</h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </article>
    </>
  )
}
