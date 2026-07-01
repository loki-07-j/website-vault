import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import SectionHeader from '../common/SectionHeader'
import PostCard from '../blog/PostCard'
import { blogPosts } from '../../data/blog.data'

export default function BlogPreview() {
  const posts = blogPosts.slice(0, 3)
  return (
    <section className="section">
      <div className="container-amara">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeader
            eyebrow="The Journal"
            title={<>Notes from the <span className="jade-text">tea table</span>.</>}
            intro="Brewing guides, garden dispatches and the occasional quiet thought on drinking better."
          />
          <Link to="/blog" className="btn-outline">All journal entries <ArrowRight className="h-4 w-4" /></Link>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((p, i) => <PostCard key={p.slug} post={p} index={i} />)}
        </div>
      </div>
    </section>
  )
}
