import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import SectionHeader from '@/components/common/SectionHeader'
import { blog } from '@/data/blog.data'
import { motionEase } from '@/config/theme.config'

export default function BlogPreview() {
  const posts = blog.slice(0, 3)
  return (
    <section className="bg-cream-200/60 py-24 lg:py-32">
      <div className="section-inner">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
          <SectionHeader
            align="left"
            eyebrow="From the Journal"
            title={<>Notes from <span className="italic text-clay-500">the kitchen</span></>}
          />
          <Link to="/blog" className="btn-ghost text-base group shrink-0">
            All articles <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-7">
          {posts.map((p, i) => (
            <motion.article
              key={p.slug}
              initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, ease: motionEase, delay: i * 0.08 }}
            >
              <Link to={`/blog/${p.slug}`} className="group block card-organic overflow-hidden h-full flex flex-col">
                <div className="aspect-[16/10] overflow-hidden">
                  <img src={p.image} alt={p.title} loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center gap-3 text-[11px] font-sans text-muted-500 uppercase tracking-wider">
                    <span className="text-leaf-500 font-semibold">{p.category}</span>
                    <span>·</span><span>{p.readTime}</span>
                  </div>
                  <h3 className="font-display text-xl font-semibold text-forest-800 leading-snug mt-3 group-hover:text-clay-500 transition-colors">
                    {p.title}
                  </h3>
                  <p className="font-sans text-sm text-muted-500 leading-relaxed mt-2.5 flex-1">{p.excerpt}</p>
                  <span className="font-sans text-sm font-semibold text-forest-700 mt-4 inline-flex items-center gap-1.5">
                    Read more <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
