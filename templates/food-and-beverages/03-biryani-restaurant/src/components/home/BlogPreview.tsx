import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import SectionHeader from '@/components/common/SectionHeader'
import { blog } from '@/data/blog.data'
import { motionEase } from '@/config/theme.config'

export default function BlogPreview() {
  const posts = blog.slice(0, 3)
  return (
    <section className="bg-char-900 py-24 lg:py-32 border-t border-char-500/40">
      <div className="section-inner">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
          <SectionHeader align="left" eyebrow="From the Journal" title={<>Stories from <span className="text-saffron-grad">the kitchen</span></>} />
          <Link to="/blog" className="btn-ghost text-base group shrink-0">
            All stories <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-7">
          {posts.map((p, i) => (
            <motion.article key={p.slug}
              initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }} transition={{ duration: 0.6, ease: motionEase, delay: i * 0.08 }}>
              <Link to={`/blog/${p.slug}`} className="group block card-ember overflow-hidden h-full flex flex-col">
                <div className="aspect-[16/10] overflow-hidden">
                  <img src={p.image} alt={p.title} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center gap-3 text-[11px] font-sans uppercase tracking-wider text-muted-500">
                    <span className="text-saffron-400 font-bold">{p.category}</span><span>·</span><span>{p.readTime}</span>
                  </div>
                  <h3 className="font-display text-xl text-cream-100 leading-snug mt-3 group-hover:text-saffron-400 transition-colors">{p.title}</h3>
                  <p className="font-sans text-sm text-muted-400 leading-relaxed mt-2.5 flex-1">{p.excerpt}</p>
                  <span className="font-sans text-sm font-semibold text-saffron-400 mt-4 inline-flex items-center gap-1.5">
                    Read <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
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
