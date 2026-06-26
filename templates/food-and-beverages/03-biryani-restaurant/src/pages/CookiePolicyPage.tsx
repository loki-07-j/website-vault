import SEO from '@/components/common/SEO'
import { site } from '@/config/template.config'

const sections = [
  { h: 'What are cookies?', p: 'Small text files stored on your device that help a website remember preferences and understand how it is used.' },
  { h: 'How we use them', p: 'Essential cookies keep the site working; anonymous analytics cookies tell us which pages help guests. We do not use advertising trackers.' },
  { h: 'Managing cookies', p: 'Accept or dismiss non-essential cookies via the banner on your first visit, and clear or block them any time through your browser settings.' },
]

export default function CookiePolicyPage() {
  return (
    <>
      <SEO title="Cookie Policy" description={`How ${site.name} uses cookies.`} />
      <section className="section-inner pt-44 pb-24 max-w-3xl">
        <h1 className="font-display text-5xl text-cream-100">Cookie Policy</h1>
        <p className="font-sans text-sm text-muted-500 mt-3">Last updated: January 2026</p>
        <div className="mt-10 space-y-9">
          {sections.map(s => (
            <div key={s.h}>
              <h2 className="font-display text-2xl text-cream-100 mb-2">{s.h}</h2>
              <p className="font-sans text-muted-400 leading-relaxed">{s.p}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
