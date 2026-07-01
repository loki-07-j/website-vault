import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Check } from 'lucide-react'
import { motionEase } from '../../config/theme.config'
import { cleanses } from '../../data/events.data'

const popular = cleanses.find(c => c.popular) ?? cleanses[1]
const perks = ['Delivered cold to your door', 'Balanced, never starving', 'Nutritionist-designed']

export default function CleanseCTA() {
  return (
    <section className="section">
      <div className="container-viva">
        <div className="overflow-hidden rounded-[2.5rem] bg-berry-grad">
          <div className="grid items-center gap-8 lg:grid-cols-2">
            {/* copy */}
            <div className="p-8 sm:p-12 lg:p-14 text-white">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em]">
                Most popular cleanse
              </span>
              <h2 className="mt-5 font-display text-4xl font-extrabold leading-[0.95] sm:text-5xl text-coconut-50">
                {popular.title}
              </h2>
              <p className="mt-4 max-w-md text-white/85 text-pretty">{popular.blurb}</p>

              <ul className="mt-6 space-y-2.5">
                {perks.map(p => (
                  <li key={p} className="flex items-center gap-3 text-white/90">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/20">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    {p}
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link to="/events" className="btn bg-white px-7 py-3.5 text-berry-600 hover:-translate-y-0.5">
                  Explore cleanses <ArrowRight className="h-4 w-4" />
                </Link>
                <span className="font-display text-2xl font-bold text-coconut-50">{popular.price}</span>
              </div>
            </div>

            {/* image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }} transition={{ duration: 0.7, ease: motionEase }}
              className="relative h-full min-h-[300px]"
            >
              <img src={popular.image} alt={popular.title} className="absolute inset-0 h-full w-full object-cover" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
