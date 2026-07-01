import SEO from './SEO'
import PageHero from './PageHero'

export interface LegalSection {
  heading: string
  body: string[]
}

interface Props {
  title: string
  updated: string
  intro: string
  image: string
  sections: LegalSection[]
}

export default function LegalLayout({ title, updated, intro, image, sections }: Props) {
  return (
    <>
      <SEO title={title} description={intro} />
      <PageHero eyebrow={`Last updated ${updated}`} title={title} image={image} crumb={title} />
      <section className="section">
        <div className="container-amara">
          <div className="mx-auto max-w-3xl">
            <p className="font-display text-xl leading-relaxed text-porcelain-100/90">{intro}</p>
            <div className="hairline my-9" />
            <div className="space-y-10">
              {sections.map((s, i) => (
                <div key={s.heading}>
                  <h2 className="font-display text-2xl text-porcelain-100">
                    <span className="mr-3 text-jade-500/50">{String(i + 1).padStart(2, '0')}</span>{s.heading}
                  </h2>
                  <div className="mt-4 space-y-4">
                    {s.body.map((p, j) => (
                      <p key={j} className="text-base leading-relaxed text-sage-300 text-pretty">{p}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
