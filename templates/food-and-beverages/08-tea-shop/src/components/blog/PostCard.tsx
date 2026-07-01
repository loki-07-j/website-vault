import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight, Clock } from 'lucide-react'
import type { BlogPost } from '../../types'
import { motionEase } from '../../config/theme.config'

const fmtDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })

export default function PostCard({ post, index = 0 }: { post: BlogPost; index?: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, ease: motionEase, delay: (index % 3) * 0.08 }}
      className="group"
    >
      <Link to={`/blog/${post.slug}`} className="card card-hover block overflow-hidden">
        <div className="relative h-56 overflow-hidden">
          <img
            src={post.image}
            alt={post.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-800/90 to-transparent" />
          <span className="absolute left-4 top-4 chip">{post.category}</span>
        </div>
        <div className="p-6">
          <div className="flex items-center gap-3 text-xs text-sage-500">
            <span>{fmtDate(post.date)}</span>
            <span className="inline-flex items-center gap-1"><Clock className="h-3 w-3" /> {post.readMins} min</span>
          </div>
          <h3 className="mt-3 font-display text-2xl leading-snug text-porcelain-100 transition-colors group-hover:text-jade-300">
            {post.title}
          </h3>
          <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-sage-400">{post.excerpt}</p>
          <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-jade-300">
            Read the journal <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </Link>
    </motion.article>
  )
}
