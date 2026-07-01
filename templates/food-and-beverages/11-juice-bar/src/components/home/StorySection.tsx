import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Sprout, Hand, Snowflake } from 'lucide-react'
import SectionHeader from '../common/SectionHeader'
import { motionEase } from '../../config/theme.config'
import { images } from '../../config/template.config'

const points = [
  { icon: Sprout, title: 'Whole produce', text: 'Real fruit & veg, never from concentrate.' },
  { icon: Snowflake, title: 'Cold-pressed', text: 'No heat, no oxidation, all the goodness.' },
  { icon: Hand, title: 'Bottled by hand', text: 'Pressed and sealed fresh every morning.' },
]

export default function StorySection() {
  return (
    <section className="section">
      <div className="container-viva grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        {/* images */}
        <div className="relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }} transition={{ duration: 0.7, ease: motionEase }}
            className="overflow-hidden rounded-[2rem] shadow-card"
          >
            <img src={images.interiorWide} alt="Inside the Vivid juicery" className="aspect-[5/4] w-full object-cover" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.7, ease: motionEase, delay: 0.15 }}
            className="absolute -bottom-8 -right-4 hidden w-44 overflow-hidden rounded-2xl border-4 border-white shadow-pop sm:block"
          >
            <img src={images.founder} alt="Founder at the counter" className="aspect-square w-full object-cover" />
          </motion.div>
          {/* sticker */}
          <div className="absolute -left-4 -top-6 flex h-24 w-24 rotate-[-8deg] items-center justify-center rounded-full bg-lime-400 text-center font-display text-sm font-extrabold leading-tight text-plum-ink shadow-pop animate-wiggle">
            Est.<br />2018
          </div>
        </div>

        {/* copy */}
        <div>
          <SectionHeader
            eyebrow="Our story"
            title={<>Started in a kitchen with <span className="berry-text">one press</span> and a stubborn idea.</>}
            intro="Vivid began when our founder Maya got tired of juices that promised the world and delivered sugar water. So she bought a cold press, read every label, and started making the real thing — one honest bottle at a time."
          />

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {points.map(p => (
              <div key={p.title} className="rounded-2xl border border-coconut-200 bg-white p-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-berry-50 text-berry-500">
                  <p.icon className="h-5 w-5" />
                </span>
                <h4 className="mt-3 font-display text-base font-bold text-plum-ink">{p.title}</h4>
                <p className="mt-1 text-sm text-ash-500">{p.text}</p>
              </div>
            ))}
          </div>

          <Link to="/about" className="btn-dark mt-8">
            Read our story <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
