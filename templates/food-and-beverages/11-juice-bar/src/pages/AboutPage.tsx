import { Link } from 'react-router-dom'
import { ArrowRight, Sprout, Snowflake, Hand, Heart } from 'lucide-react'
import SEO from '../components/common/SEO'
import PageHero from '../components/common/PageHero'
import SectionHeader from '../components/common/SectionHeader'
import Reveal from '../components/common/Reveal'
import Marquee from '../components/home/Marquee'
import { images, stats } from '../config/template.config'

const values = [
  { icon: Sprout, title: 'Whole, not concentrate', text: 'If it didn’t grow on a tree, vine or in the ground, it doesn’t go in the bottle.' },
  { icon: Snowflake, title: 'Cold, always', text: 'Every juice is cold-pressed — no heat, no oxidation, no shortcuts.' },
  { icon: Hand, title: 'Made by people', text: 'Hand-prepped, hand-pressed, hand-bottled fresh every single morning.' },
  { icon: Heart, title: 'Honest labels', text: 'What’s on the label is what’s in the bottle. No hidden sugar, ever.' },
]

const timeline = [
  { year: '2018', title: 'One press, one kitchen', text: 'Maya starts pressing juice at home after reading one too many dishonest labels.' },
  { year: '2020', title: 'The first bar', text: 'Vivid opens its doors in Indiranagar with a menu of nine cold-pressed juices.' },
  { year: '2023', title: 'Cleanses & delivery', text: 'We launch our nutritionist-designed cleanses and cold delivery across the city.' },
  { year: '2026', title: '22 blends & counting', text: 'A full rainbow of juices, smoothies and bowls — and the same stubborn standards.' },
]

export default function AboutPage() {
  return (
    <>
      <SEO title="Our Story" description="How Vivid grew from a single cold press in a home kitchen into Bengaluru’s favourite juicery." />
      <PageHero
        eyebrow="Our story"
        title="Real fruit, real people, zero shortcuts."
        subtitle="We’re a cold-pressed juicery on a simple mission: make the honest stuff taste so good you never miss the sugar."
        image={images.founder}
        crumb="Our Story"
      />

      {/* intro */}
      <section className="section">
        <div className="container-viva grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal className="overflow-hidden rounded-[2rem] shadow-card">
            <img src={images.interiorWide} alt="Inside Vivid" className="aspect-[5/4] w-full object-cover" />
          </Reveal>
          <div>
            <SectionHeader
              eyebrow="Why we exist"
              title={<>We got tired of <span className="berry-text">sugar water</span> in disguise.</>}
              intro="Most “healthy” juice on the shelf is reconstituted from concentrate, quietly sweetened, and a long way from fruit. We thought people deserved better — and that better could taste incredible."
            />
            <p className="mt-5 leading-relaxed text-ash-500">
              So we built Vivid around one rule: only whole produce, cold-pressed, with nothing added.
              Every recipe on our menu is designed by our founder and checked by a clinical nutritionist,
              so it’s as good for you as it is to drink.
            </p>
          </div>
        </div>
      </section>

      <Marquee />

      {/* values */}
      <section className="section">
        <div className="container-viva">
          <SectionHeader align="center" eyebrow="What we stand for" title={<>Four rules we <span className="berry-text">never</span> break</>} />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.07} className="rounded-3xl border border-coconut-200 bg-white p-6">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-berry-50 text-berry-500">
                  <v.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-plum-ink">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ash-500">{v.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* timeline */}
      <section className="section bg-coconut-100">
        <div className="container-viva">
          <SectionHeader align="center" eyebrow="The journey" title="From kitchen press to city favourite" />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {timeline.map((t, i) => (
              <Reveal key={t.year} delay={i * 0.08} className="relative rounded-2xl border border-coconut-200 bg-white p-6">
                <span className="font-display text-3xl font-extrabold berry-text">{t.year}</span>
                <h4 className="mt-3 font-display text-lg font-bold text-plum-ink">{t.title}</h4>
                <p className="mt-2 text-sm text-ash-500">{t.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* stats + CTA */}
      <section className="section">
        <div className="container-viva">
          <div className="grid gap-4 sm:grid-cols-4">
            {stats.map(s => (
              <div key={s.label} className="rounded-3xl border border-coconut-200 bg-white p-6 text-center">
                <div className="font-display text-4xl font-extrabold berry-text">{s.value}{s.suffix ?? ''}</div>
                <div className="mt-1 text-sm text-ash-500">{s.label}</div>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link to="/menu" className="btn-primary">See what we press <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>
    </>
  )
}
