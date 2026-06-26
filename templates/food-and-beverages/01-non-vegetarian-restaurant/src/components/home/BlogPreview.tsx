import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Clock, Calendar } from 'lucide-react'
import { fadeUp, staggerContainer } from '@/hooks/useScrollReveal'
import { recentPosts } from '@/data/blog.data'
import { formatDate } from '@/utils/sanitize'
import SectionHeader from '@/components/common/SectionHeader'

export default function BlogPreview() {
  return (
    <section className="py-20 lg:py-28 bg-dark-800">
      <div className="section-inner">
        <div className="mb-12">
          <SectionHeader
            eyebrow="Stories & Insights"
            title="From Our Kitchen"
            subtitle="Behind-the-scenes stories, culinary philosophy and recipes from the chefs of Aurum Grill."
          />
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {recentPosts.map((post, i) => (
            <motion.article
              key={post.id}
              variants={fadeUp}
              custom={i}
              className="group glass-card rounded-xl overflow-hidden border-gold-glow hover:shadow-card-hover transition-shadow duration-300"
            >
              <Link to={`/blog/${post.slug}`} className="block" aria-label={post.title}>
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-950/70 to-transparent" />
                  {/* Category */}
                  <span className="absolute bottom-3 left-3 tag-gold">{post.category}</span>
                </div>

                <div className="p-5">
                  <div className="flex items-center gap-4 mb-3">
                    <span className="flex items-center gap-1 font-sans text-[10px] text-muted-500">
                      <Calendar className="w-3 h-3" />
                      {formatDate(post.date)}
                    </span>
                    <span className="flex items-center gap-1 font-sans text-[10px] text-muted-500">
                      <Clock className="w-3 h-3" />
                      {post.readTime}
                    </span>
                  </div>

                  <h3 className="font-serif text-base text-cream-100 leading-snug mb-2 group-hover:text-gold-400 transition-colors">
                    {post.title}
                  </h3>
                  <p className="font-sans text-xs text-muted-400 leading-relaxed line-clamp-2 mb-4">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center justify-between pt-3 border-t border-dark-500">
                    <p className="font-sans text-xs text-muted-500">{post.author}</p>
                    <span className="flex items-center gap-1 font-sans text-xs text-gold-500 group-hover:text-gold-400 transition-colors">
                      Read More <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-10 text-center"
        >
          <Link to="/blog" className="btn-outline">
            View All Articles
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
