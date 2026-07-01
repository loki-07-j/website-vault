import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Clock, ArrowRight } from 'lucide-react'
import SEO from '../components/common/SEO'
import PageHero from '../components/common/PageHero'
import { blogPosts } from '../data/blog.data'
import { motionEase } from '../config/theme.config'
import { images } from '../config/template.config'

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })

export default function BlogPage() {
  const [lead, ...rest] = blogPosts

  return (
    <>
      <SEO title="Journal" description="Honest writing on juice, cleanses and feeling good — from the Vivid crew." />
      <PageHero eyebrow="The journal" title="Good reads, freshly squeezed" subtitle="No wellness woo. Just straight talk on juice, nutrition and the occasional recipe." image={images.hero} crumb="Journal" />

      <section className="section">
        <div className="container-viva">
          {/* featured lead */}
          <Link to={`/blog/${lead.slug}`} className="group grid overflow-hidden rounded-[2rem] border border-coconut-200 bg-white shadow-card lg:grid-cols-2">
            <div className="aspect-[16/10] overflow-hidden lg:aspect-auto">
              <img src={lead.image} alt={lead.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
            </div>
            <div className="flex flex-col justify-center p-8 lg:p-12">
              <div className="flex items-center gap-3 text-xs text-ash-400">
                <span className="chip bg-berry-50 text-berry-600">{lead.category}</span>
                <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {lead.readMins} min</span>
              </div>
              <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-plum-ink transition-colors group-hover:text-berry-600 sm:text-4xl">{lead.title}</h2>
              <p className="mt-3 leading-relaxed text-ash-500">{lead.excerpt}</p>
              <span className="mt-6 inline-flex items-center gap-2 font-semibold text-berry-600">Read article <ArrowRight className="h-4 w-4" /></span>
            </div>
          </Link>

          {/* grid */}
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((p, i) => (
              <motion.article
                key={p.slug}
                initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, ease: motionEase, delay: (i % 3) * 0.06 }}
              >
                <Link to={`/blog/${p.slug}`} className="card card-hover group block h-full overflow-hidden">
                  <div className="aspect-[16/10] overflow-hidden">
                    <img src={p.image} alt={p.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  </div>
                  <div className="p-5">
                    <div className="flex items-center gap-3 text-xs text-ash-400">
                      <span className="chip bg-coconut-100 text-ash-600">{p.category}</span>
                      <span>{formatDate(p.date)}</span>
                    </div>
                    <h3 className="mt-3 font-display text-lg font-bold leading-snug text-plum-ink transition-colors group-hover:text-berry-600">{p.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ash-500 line-clamp-2">{p.excerpt}</p>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
