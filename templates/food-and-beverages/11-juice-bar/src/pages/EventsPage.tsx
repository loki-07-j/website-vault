import { Link } from 'react-router-dom'
import { ArrowRight, Check } from 'lucide-react'
import SEO from '../components/common/SEO'
import PageHero from '../components/common/PageHero'
import SectionHeader from '../components/common/SectionHeader'
import Reveal from '../components/common/Reveal'
import { cleanses } from '../data/events.data'
import { images } from '../config/template.config'
import { cn } from '../utils/cn'

const how = [
  { step: 'Choose', text: 'Pick a 1, 3 or 5-day cleanse — or talk to us for something custom.' },
  { step: 'We press', text: 'Your bottles are cold-pressed fresh and labelled in drinking order.' },
  { step: 'We deliver', text: 'Delivered cold to your door the evening before each day begins.' },
  { step: 'You glow', text: 'Follow the order, drink plenty of water, feel lighter by day two.' },
]

export default function EventsPage() {
  return (
    <>
      <SEO title="Cleanses & Programs" description="Cold-pressed juice cleanses, subscriptions and event juice bars — designed by nutritionists, delivered cold." />
      <PageHero
        eyebrow="Cleanses & programs"
        title="Press reset, the right way"
        subtitle="Nutritionist-designed cleanses, daily subscriptions and live juice bars for events — all built on the same honest, whole-fruit juice."
        image={images.process}
        crumb="Cleanses"
      />

      {/* cleanse cards */}
      <section className="section">
        <div className="container-viva">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {cleanses.map((c, i) => (
              <Reveal key={c.id} delay={(i % 3) * 0.07}>
                <div className={cn(
                  'card card-hover flex h-full flex-col overflow-hidden',
                  c.popular && 'ring-2 ring-berry-500',
                )}>
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img src={c.image} alt={c.title} loading="lazy" className="h-full w-full object-cover" />
                    {c.popular && <span className="absolute left-3 top-3 chip bg-berry-500 text-white">Most popular</span>}
                    {c.days > 0 && (
                      <span className="absolute right-3 top-3 flex h-12 w-12 flex-col items-center justify-center rounded-full bg-white font-display text-plum-ink shadow-soft">
                        <span className="text-base font-extrabold leading-none">{c.days}</span>
                        <span className="text-[0.55rem] uppercase">day{c.days > 1 ? 's' : ''}</span>
                      </span>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-xl font-bold text-plum-ink">{c.title}</h3>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-ash-400">{c.bottles} · {c.forWho}</p>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-ash-500">{c.blurb}</p>
                    <div className="mt-5 flex items-center justify-between border-t border-coconut-200 pt-4">
                      <span className="font-display text-xl font-bold berry-text">{c.price}</span>
                      <Link to="/contact" className="btn-outline px-4 py-2 text-sm">Enquire <ArrowRight className="h-4 w-4" /></Link>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* how it works */}
      <section className="section bg-plum-800 text-coconut-50">
        <div className="container-viva">
          <SectionHeader align="center" title={<span className="text-coconut-50">How a cleanse <span className="rainbow-text">works</span></span>} intro={<span className="text-white/60">No starving, no guesswork — we make it genuinely easy.</span>} />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {how.map((h, i) => (
              <Reveal key={h.step} delay={i * 0.08} className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-berry-grad font-display text-sm font-bold text-white">{i + 1}</span>
                <h4 className="mt-4 font-display text-lg font-bold text-coconut-50">{h.step}</h4>
                <p className="mt-2 text-sm text-white/60">{h.text}</p>
              </Reveal>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link to="/contact" className="btn-primary">Plan my cleanse <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>

      {/* reassurance */}
      <section className="section">
        <div className="container-viva grid gap-4 sm:grid-cols-3">
          {['Designed by a clinical nutritionist', 'Balanced — never crash dieting', 'Free delivery on 3-Day & above'].map(t => (
            <div key={t} className="flex items-center gap-3 rounded-2xl border border-coconut-200 bg-white p-5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-lime-300/40 text-lime-600"><Check className="h-5 w-5" /></span>
              <span className="text-sm font-medium text-plum-ink">{t}</span>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
