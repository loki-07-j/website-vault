import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import SEO from '@/components/common/SEO'
import PageHero from '@/components/common/PageHero'
import { blog } from '@/data/blog.data'
import { motionEase } from '@/config/theme.config'

export default function BlogPage() {
  const [lead, ...rest] = blog
  return (
    <>
      <SEO title="Journal" description="Stories from the Verdant kitchen — sourcing, seasons, fermentation and farm life." />
      <PageHero eyebrow="The Journal" title="Notes from the kitchen" subtitle="On soil, seasons and the slow craft of cooking vegetables well." image={lead.image} />

      <section className="section-inner py-20">
        {/* featured */}
        <Link to={`/blog/${lead.slug}`} className="group grid lg:grid-cols-2 gap-8 lg:gap-12 items-center card-organic overflow-hidden mb-14">
          <div className="aspect-[16/11] overflow-hidden">
            <img src={lead.image} alt={lead.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
          </div>
          <div className="p-8 lg:pr-12">
            <div className="flex items-center gap-3 text-[11px] font-sans uppercase tracking-wider text-muted-500">
              <span className="text-leaf-500 font-semibold">{lead.category}</span><span>·</span><span>{lead.readTime}</span>
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-forest-800 leading-tight mt-3 group-hover:text-clay-500 transition-colors">{lead.title}</h2>
            <p className="font-sans text-muted-500 leading-relaxed mt-4">{lead.excerpt}</p>
            <span className="font-sans text-sm font-semibold text-forest-700 mt-5 inline-flex items-center gap-1.5">
              Read article <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
            </span>
          </div>
        </Link>

        {/* grid */}
        <div className="grid md:grid-cols-3 gap-7">
          {rest.map((p, i) => (
            <motion.article key={p.slug}
              initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.5, ease: motionEase, delay: i * 0.06 }}>
              <Link to={`/blog/${p.slug}`} className="group block card-organic overflow-hidden h-full flex flex-col">
                <div className="aspect-[16/10] overflow-hidden">
                  <img src={p.image} alt={p.title} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center gap-2.5 text-[11px] font-sans uppercase tracking-wider text-muted-500">
                    <span className="text-leaf-500 font-semibold">{p.category}</span><span>·</span><span>{p.readTime}</span>
                  </div>
                  <h3 className="font-display text-xl font-semibold text-forest-800 leading-snug mt-3 group-hover:text-clay-500 transition-colors">{p.title}</h3>
                  <p className="font-sans text-sm text-muted-500 leading-relaxed mt-2.5 flex-1">{p.excerpt}</p>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </section>
    </>
  )
}
