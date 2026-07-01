import { Link } from 'react-router-dom'
import { Clock, Users, Tag, ArrowRight } from 'lucide-react'
import SEO from '../components/common/SEO'
import PageHero from '../components/common/PageHero'
import SectionHeader from '../components/common/SectionHeader'
import Reveal from '../components/common/Reveal'
import { events } from '../data/events.data'

const typeColor: Record<string, string> = {
  Tasting: 'text-jade-200 border-jade-500/30 bg-jade-500/10',
  Workshop: 'text-honey-300 border-honey-500/30 bg-honey-500/10',
  Private: 'text-clay-400 border-clay-500/30 bg-clay-500/10',
  Seasonal: 'text-porcelain-200 border-ink-500 bg-ink-700/60',
}

export default function EventsPage() {
  return (
    <>
      <SEO title="Tastings & Events" description="Guided tea tastings, gongfu flights, chai workshops and private bookings at Amara Tea House." image="/assets/images/16.jpg" />
      <PageHero
        eyebrow="Come curious, leave fluent"
        title="Tastings & Experiences"
        subtitle="Sit at the tasting table and let a sommelier pour you through a garden — or book the private room for something of your own."
        image="/assets/images/16.jpg"
        crumb="Tastings"
      />

      <section className="section">
        <div className="container-amara">
          <SectionHeader eyebrow="What’s pouring" title={<>Experiences for every <span className="jade-text">level of leaf</span>.</>} />

          <div className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {events.map((ev, i) => (
              <Reveal key={ev.id} delay={(i % 3) * 0.08}>
                <article className="card card-hover group flex h-full flex-col overflow-hidden">
                  <div className="relative h-52 overflow-hidden">
                    <img src={ev.image} alt={ev.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink-800 to-transparent" />
                    <span className={`absolute left-3 top-3 rounded-full border px-3 py-1 text-xs ${typeColor[ev.type]}`}>{ev.type}</span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-2xl text-porcelain-100">{ev.title}</h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-sage-400">{ev.blurb}</p>
                    <dl className="mt-5 grid grid-cols-2 gap-3 border-t border-ink-600/60 pt-4 text-sm">
                      <div className="flex items-center gap-2 text-sage-300"><Clock className="h-4 w-4 text-jade-400" /> {ev.duration}</div>
                      <div className="flex items-center gap-2 text-sage-300"><Users className="h-4 w-4 text-jade-400" /> {ev.capacity}</div>
                      <div className="col-span-2 flex items-center gap-2 text-honey-300"><Tag className="h-4 w-4" /> {ev.price}</div>
                    </dl>
                    {ev.schedule && <p className="mt-3 text-xs uppercase tracking-wider text-sage-500">{ev.schedule}</p>}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {/* private booking band */}
          <div className="mt-16 grid items-center gap-8 overflow-hidden rounded-[2rem] border border-ink-600 bg-ink-800/60 lg:grid-cols-2">
            <img src="/assets/images/28.jpg" alt="Private tasting room" className="h-full min-h-[280px] w-full object-cover" loading="lazy" />
            <div className="p-8 sm:p-10">
              <span className="eyebrow">Private &amp; corporate</span>
              <h3 className="mt-4 text-3xl sm:text-4xl leading-tight text-balance">Make the room your own.</h3>
              <p className="mt-4 text-sm leading-relaxed text-sage-400">
                Birthdays, client evenings, brand launches and quiet celebrations — we design a bespoke
                flight and menu around your guests, in our private room or at your office.
              </p>
              <Link to="/contact" className="btn-primary mt-7">Enquire about a booking <ArrowRight className="h-4 w-4" /></Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
