import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, MapPin } from 'lucide-react'
import { contact } from '../../config/template.config'
import { motionEase } from '../../config/theme.config'

export default function VisitCTA() {
  return (
    <section className="section">
      <div className="container-amara">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: motionEase }}
          className="relative overflow-hidden rounded-[2.5rem] border border-ink-600"
        >
          <img src="/assets/images/31.jpg" alt="The Amara tea counter" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
          <div className="absolute inset-0 bg-ink-950/75" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-950/60 to-transparent" />

          <div className="relative z-10 px-7 py-16 sm:px-14 sm:py-24">
            <span className="eyebrow">Pay us a visit</span>
            <h2 className="mt-5 max-w-2xl text-4xl sm:text-5xl lg:text-6xl leading-[1.03] text-balance">
              Your table is steeping. Come find your cup.
            </h2>
            <p className="mt-5 flex items-center gap-2 text-sage-300">
              <MapPin className="h-4 w-4 text-jade-400" /> {contact.address.line1}, {contact.address.line2}
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link to="/reservations" className="btn-primary">Reserve a table <ArrowRight className="h-4 w-4" /></Link>
              <Link to="/contact" className="btn-outline">Find us &amp; hours</Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
