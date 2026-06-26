import { motion } from 'framer-motion'
import SectionHeader from '@/components/common/SectionHeader'
import { images } from '@/config/template.config'
import { motionEase } from '@/config/theme.config'

const steps = [
  { n: '01', title: 'Marinate', text: 'Meat rests overnight in yoghurt, saffron and our 38-spice masala.' },
  { n: '02', title: 'Layer', text: 'Par-cooked aged basmati is layered over the marinated meat with birista.' },
  { n: '03', title: 'Seal', text: 'A rope of wheat dough locks the handi — no steam, no aroma escapes.' },
  { n: '04', title: 'Dum', text: 'Coal above and fire below. Then, at your table, the seal is broken.' },
]

export default function ProcessSection() {
  return (
    <section className="relative py-24 lg:py-32 overflow-hidden bg-char-900">
      <div className="absolute inset-0 opacity-[0.08]">
        <img src={images.aboutInset} alt="" className="w-full h-full object-cover" aria-hidden />
      </div>
      <div className="absolute inset-0 bg-char-900/70" />

      <div className="section-inner relative">
        <SectionHeader eyebrow="The Method" title={<>From dough <span className="text-saffron-grad">to dum</span></>}
          subtitle="Four steps, no shortcuts — the same way it has been done for generations." />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16 relative">
          {/* connecting line */}
          <div className="hidden lg:block absolute top-9 left-[12%] right-[12%] h-px rule-saffron" aria-hidden />
          {steps.map((s, i) => (
            <motion.div key={s.n} className="relative text-center lg:text-left"
              initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.6, ease: motionEase, delay: i * 0.12 }}>
              <span className="relative inline-grid place-items-center w-[4.5rem] h-[4.5rem] rounded-full bg-char-700 border border-saffron-500/40 mx-auto lg:mx-0">
                <span className="font-display text-2xl text-saffron-400">{s.n}</span>
              </span>
              <h3 className="font-display text-2xl text-cream-100 mt-5">{s.title}</h3>
              <p className="font-sans text-sm text-muted-400 leading-relaxed mt-2.5 max-w-[16rem] mx-auto lg:mx-0">{s.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
