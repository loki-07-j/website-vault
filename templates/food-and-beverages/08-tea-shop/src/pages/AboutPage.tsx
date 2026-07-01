import { Link } from 'react-router-dom'
import { Leaf, HandHeart, Mountain, ArrowRight } from 'lucide-react'
import SEO from '../components/common/SEO'
import PageHero from '../components/common/PageHero'
import SectionHeader from '../components/common/SectionHeader'
import Reveal from '../components/common/Reveal'
import { stats } from '../config/template.config'

const values = [
  { icon: Mountain, title: 'Single-origin first', text: 'We buy by the lot from named gardens — never anonymous, blended commodity tea.' },
  { icon: HandHeart, title: 'Direct & fair', text: 'Six family estates, paid above auction, visited every season. Relationships, not transactions.' },
  { icon: Leaf, title: 'Brewed with care', text: 'Right leaf, right water, right time. Every cup is made to a standard, not a shortcut.' },
]

const timeline = [
  { year: '2014', title: 'A small counter', text: 'Amara opens with nine teas and one stubborn idea: tea should be tasted, not gulped.' },
  { year: '2017', title: 'To the gardens', text: 'Our first direct-trade season in Darjeeling and Assam. We never went back to brokers.' },
  { year: '2020', title: 'The tasting room', text: 'We add a dedicated room for gongfu flights, workshops and private bookings.' },
  { year: '2024', title: 'Forty-one teas', text: 'A decade in: forty-one single origins, twelve house blends, one unchanged philosophy.' },
]

export default function AboutPage() {
  return (
    <>
      <SEO title="Our Story" description="The story of Amara Tea House — direct-trade, single-origin tea brewed with care in Chennai since 2014." image="/assets/images/03.jpg" />
      <PageHero
        eyebrow="Since 2014"
        title="A house for the unhurried cup"
        subtitle="How a small Chennai counter became a home for single-origin tea, slow chai and the people who love them."
        image="/assets/images/30.jpg"
        crumb="Our Story"
      />

      {/* intro */}
      <section className="section">
        <div className="container-amara grid gap-14 lg:grid-cols-2 lg:items-center">
          <Reveal className="order-2 lg:order-1">
            <span className="eyebrow">The beginning</span>
            <h2 className="mt-5 text-4xl sm:text-5xl leading-[1.06] text-balance">
              We were tired of tea that <span className="honey-text">tasted of nothing</span>.
            </h2>
            <p className="mt-6 text-base leading-relaxed text-sage-300 text-pretty">
              Founder Arvind Menon left a decade in finance to chase a feeling — the one good cup of
              Darjeeling can give you on the right morning. He walked the gardens, learned the leaf,
              and opened a nine-tea counter in Alwarpet with no business plan and a great deal of conviction.
            </p>
            <p className="mt-4 text-base leading-relaxed text-sage-400 text-pretty">
              Amara is what that conviction grew into: a quiet room where the kettle is never rushed,
              the leaf comes from somewhere real, and an afternoon can be spent rather than spent up.
            </p>
            <Link to="/team" className="btn-primary mt-8">Meet the tea masters <ArrowRight className="h-4 w-4" /></Link>
          </Reveal>

          <Reveal delay={0.1} className="order-1 lg:order-2">
            <div className="grid grid-cols-2 gap-4">
              <img src="/assets/images/03.jpg" alt="Founder Arvind Menon" className="col-span-2 h-72 w-full rounded-3xl border border-ink-600 object-cover" loading="lazy" />
              <img src="/assets/images/25.jpg" alt="Loose-leaf teas" className="h-44 w-full rounded-3xl border border-ink-600 object-cover" loading="lazy" />
              <img src="/assets/images/05.jpg" alt="Wall of tea tins" className="h-44 w-full rounded-3xl border border-ink-600 object-cover" loading="lazy" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* values */}
      <section className="section bg-ink-950/40">
        <div className="container-amara">
          <SectionHeader align="center" eyebrow="What we stand for" title={<>Three quiet <span className="jade-text">non-negotiables</span>.</>} className="mx-auto" />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.08}>
                <div className="card h-full p-8">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-jade-500/12 text-jade-300">
                    <v.icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 font-display text-2xl text-porcelain-100">{v.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-sage-400">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* timeline */}
      <section className="section">
        <div className="container-amara">
          <SectionHeader eyebrow="Ten years, one philosophy" title={<>The slow road, <span className="honey-text">year by year</span>.</>} />
          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {timeline.map((t, i) => (
              <Reveal key={t.year} delay={i * 0.08}>
                <div className="relative border-t-2 border-ink-600 pt-6">
                  <span className="absolute -top-[9px] left-0 h-4 w-4 rounded-full bg-jade-500 shadow-glow" />
                  <span className="font-display text-4xl jade-text">{t.year}</span>
                  <h3 className="mt-3 font-display text-xl text-porcelain-100">{t.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-sage-400">{t.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* stats band */}
      <section className="py-16 bg-ink-950/50 border-y border-ink-600/70">
        <div className="container-amara grid grid-cols-2 gap-8 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.07} className="text-center">
              <div className="flex items-baseline justify-center gap-1">
                <span className="font-display text-5xl jade-text">{s.value}</span>
                {s.suffix && <span className="text-sm uppercase tracking-wider text-honey-400">{s.suffix}</span>}
              </div>
              <p className="mt-2 text-sm text-sage-400">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  )
}
