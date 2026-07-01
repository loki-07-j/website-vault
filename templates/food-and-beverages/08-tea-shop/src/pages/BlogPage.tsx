import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Clock } from 'lucide-react'
import SEO from '../components/common/SEO'
import PageHero from '../components/common/PageHero'
import PostCard from '../components/blog/PostCard'
import Reveal from '../components/common/Reveal'
import { blogPosts } from '../data/blog.data'

const fmtDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })

export default function BlogPage() {
  const categories = useMemo(() => ['All', ...Array.from(new Set(blogPosts.map(p => p.category)))], [])
  const [cat, setCat] = useState('All')
  const featured = blogPosts.find(p => p.featured) ?? blogPosts[0]
  const rest = useMemo(
    () => blogPosts.filter(p => p.slug !== featured.slug && (cat === 'All' || p.category === cat)),
    [cat, featured.slug],
  )

  return (
    <>
      <SEO title="Journal" description="Brewing guides, garden dispatches and notes on drinking tea better — from the Amara tea table." image={featured.image} />
      <PageHero
        eyebrow="Words on tea"
        title="The Journal"
        subtitle="Brewing guides, garden dispatches and the occasional quiet thought on drinking better."
        image="/assets/images/18.jpg"
        crumb="Journal"
      />

      <section className="section">
        <div className="container-amara">
          {/* featured */}
          <Reveal>
            <Link to={`/blog/${featured.slug}`} className="group grid gap-8 overflow-hidden rounded-[2rem] border border-ink-600 bg-ink-800/50 lg:grid-cols-2">
              <div className="relative h-72 overflow-hidden lg:h-auto">
                <img src={featured.image} alt={featured.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <span className="absolute left-4 top-4 chip bg-honey-500/20 text-honey-300 border-honey-500/30">Featured · {featured.category}</span>
              </div>
              <div className="flex flex-col justify-center p-8 sm:p-10">
                <div className="flex items-center gap-3 text-xs text-sage-500">
                  <span>{fmtDate(featured.date)}</span>
                  <span className="inline-flex items-center gap-1"><Clock className="h-3 w-3" /> {featured.readMins} min</span>
                </div>
                <h2 className="mt-4 font-display text-3xl leading-tight text-porcelain-100 sm:text-4xl group-hover:text-jade-300">{featured.title}</h2>
                <p className="mt-4 text-base leading-relaxed text-sage-400">{featured.excerpt}</p>
                <span className="mt-6 inline-flex items-center gap-1.5 font-medium text-jade-300">
                  Read the entry <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </Link>
          </Reveal>

          {/* filter */}
          <div className="mt-14 flex flex-wrap gap-2.5">
            {categories.map(c => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={`rounded-full border px-5 py-2.5 font-sans text-sm transition-all ${
                  cat === c ? 'border-jade-400 bg-jade-500/15 text-jade-200' : 'border-ink-600 text-sage-400 hover:border-jade-500/40 hover:text-porcelain-200'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((p, i) => <PostCard key={p.slug} post={p} index={i} />)}
          </div>
        </div>
      </section>
    </>
  )
}
