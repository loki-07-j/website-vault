import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import SEO from '../components/common/SEO'
import PageHero from '../components/common/PageHero'
import SectionHeader from '../components/common/SectionHeader'
import Reveal from '../components/common/Reveal'
import { teamMasters } from '../data/team.data'

export default function TeamPage() {
  return (
    <>
      <SEO title="Tea Masters" description="Meet the sommeliers, blenders and hosts behind Amara Tea House." image="/assets/images/09.jpg" />
      <PageHero
        eyebrow="The people behind the pour"
        title="Our Tea Masters"
        subtitle="Sommeliers, blenders and hosts who have spent years learning the leaf — and love nothing more than sharing it."
        image="/assets/images/09.jpg"
        crumb="Tea Masters"
      />

      <section className="section">
        <div className="container-amara">
          <SectionHeader eyebrow="Meet the team" title={<>Hands that know the <span className="jade-text">leaf</span>.</>} />

          <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {teamMasters.map((m, i) => (
              <Reveal key={m.id} delay={(i % 4) * 0.08}>
                <article className="card card-hover group h-full overflow-hidden">
                  <div className="relative h-72 overflow-hidden">
                    <img src={m.image} alt={m.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink-800 via-transparent to-transparent" />
                    <span className="absolute bottom-3 left-3 chip">{m.specialty}</span>
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-xl text-porcelain-100">{m.name}</h3>
                    <p className="text-sm text-jade-300">{m.role}</p>
                    <p className="mt-3 text-sm leading-relaxed text-sage-400">{m.bio}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {/* join band */}
          <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-3xl border border-ink-600 bg-ink-800/60 p-8 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-display text-2xl text-porcelain-100">Want to learn the leaf with us?</h3>
              <p className="mt-2 text-sm text-sage-400">We’re always looking for curious people who love tea and people in equal measure.</p>
            </div>
            <Link to="/careers" className="btn-primary shrink-0">See open roles <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>
    </>
  )
}
