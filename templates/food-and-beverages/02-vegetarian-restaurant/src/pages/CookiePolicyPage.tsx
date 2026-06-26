import SEO from '@/components/common/SEO'
import { site } from '@/config/template.config'

const sections = [
  { h: 'What are cookies?', p: 'Cookies are small text files stored on your device that help a website remember your preferences and understand how it is used.' },
  { h: 'How we use them', p: 'We use essential cookies to keep the site working, and anonymous analytics cookies to learn which pages are useful so we can improve them. We do not use advertising trackers.' },
  { h: 'Managing cookies', p: 'You can accept or dismiss non-essential cookies via the banner on your first visit, and you can clear or block cookies any time through your browser settings.' },
]

export default function CookiePolicyPage() {
  return (
    <>
      <SEO title="Cookie Policy" description={`How ${site.name} uses cookies.`} />
      <section className="section-inner pt-40 pb-24 max-w-3xl">
        <h1 className="font-display text-5xl font-semibold text-forest-800">Cookie Policy</h1>
        <p className="font-sans text-sm text-muted-400 mt-3">Last updated: January 2026</p>
        <div className="mt-10 space-y-9">
          {sections.map(s => (
            <div key={s.h}>
              <h2 className="font-display text-2xl font-semibold text-forest-800 mb-2">{s.h}</h2>
              <p className="font-sans text-ink-500 leading-relaxed">{s.p}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
