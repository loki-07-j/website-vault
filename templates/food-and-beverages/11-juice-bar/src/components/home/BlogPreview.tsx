import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Clock } from 'lucide-react'
import SectionHeader from '../common/SectionHeader'
import { motionEase } from '../../config/theme.config'
import { blogPosts } from '../../data/blog.data'

const posts = blogPosts.slice(0, 3)

export default function BlogPreview() {
  return (
    <section className="section">
      <div className="container-viva">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeader
            eyebrow="The journal"
            title={<>Squeeze out a <span className="berry-text">good read</span></>}
            intro="Honest takes on juice, cleanses and feeling good — no wellness woo, we promise."
          />
          <Link to="/blog" className="btn-outline shrink-0">
            All articles <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {posts.map((p, i) => (
            <motion.article
              key={p.slug}
              initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, ease: motionEase, delay: i * 0.08 }}
            >
              <Link to={`/blog/${p.slug}`} className="card card-hover group block h-full overflow-hidden">
                <div className="aspect-[16/10] overflow-hidden">
                  <img src={p.image} alt={p.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-3 text-xs text-ash-400">
                    <span className="chip bg-berry-50 text-berry-600">{p.category}</span>
                    <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {p.readMins} min</span>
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
  )
}
