import SEO from './SEO'
import PageHero from './PageHero'

interface Section { heading: string; body: string[] }

interface Props {
  title: string
  updated: string
  intro: string
  image: string
  sections: Section[]
}

/** Shared layout for Privacy / Terms / Cookie pages. */
export default function LegalLayout({ title, updated, intro, image, sections }: Props) {
  return (
    <>
      <SEO title={title} description={intro} />
      <PageHero eyebrow="Legal" title={title} image={image} crumb={title} />

      <section className="section">
        <div className="container-viva max-w-3xl">
          <p className="text-sm text-ash-400">Last updated: {updated}</p>
          <p className="mt-4 text-lg leading-relaxed text-ash-600">{intro}</p>

          <div className="mt-12 space-y-10">
            {sections.map((s, i) => (
              <div key={i}>
                <h2 className="font-display text-2xl font-bold text-plum-ink">
                  <span className="berry-text">{String(i + 1).padStart(2, '0')}.</span> {s.heading}
                </h2>
                {s.body.map((p, j) => (
                  <p key={j} className="mt-3 leading-relaxed text-ash-600">{p}</p>
                ))}
              </div>
            ))}
          </div>

          <div className="mt-14 rounded-3xl border border-coconut-200 bg-coconut-100 p-6 text-sm text-ash-600">
            Questions about this policy? Email{' '}
            <a href="mailto:hello@vividjuicery.in" className="font-semibold text-berry-600">hello@vividjuicery.in</a> and
            our team will be happy to help.
          </div>
        </div>
      </section>
    </>
  )
}
