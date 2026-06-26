import SEO from '@/components/common/SEO'
import { site, contact } from '@/config/template.config'

const sections = [
  { h: 'Information we collect', p: 'When you order, reserve a table, or contact us, we collect the details you provide — name, phone, email and delivery address. We also collect anonymous analytics about site usage.' },
  { h: 'How we use it', p: 'Only to fulfil your order or reservation, respond to you, and — with consent — share occasional updates. We never sell your data.' },
  { h: 'Cookies', p: 'We use essential and analytics cookies. See our Cookie Policy and control them via your browser at any time.' },
  { h: 'Data retention', p: 'We keep records only as long as needed to serve you and meet legal obligations, then delete them securely.' },
  { h: 'Your rights', p: 'You may request access to, correction of, or deletion of your personal data at any time.' },
]

export default function PrivacyPolicyPage() {
  return (
    <>
      <SEO title="Privacy Policy" description={`How ${site.name} handles your information.`} />
      <section className="section-inner pt-44 pb-24 max-w-3xl">
        <h1 className="font-display text-5xl text-cream-100">Privacy Policy</h1>
        <p className="font-sans text-sm text-muted-500 mt-3">Last updated: January 2026</p>
        <div className="mt-10 space-y-9">
          {sections.map(s => (
            <div key={s.h}>
              <h2 className="font-display text-2xl text-cream-100 mb-2">{s.h}</h2>
              <p className="font-sans text-muted-400 leading-relaxed">{s.p}</p>
            </div>
          ))}
          <div>
            <h2 className="font-display text-2xl text-cream-100 mb-2">Contact</h2>
            <p className="font-sans text-muted-400 leading-relaxed">Questions? Email <a href={`mailto:${contact.email}`} className="text-saffron-400 underline">{contact.email}</a>.</p>
          </div>
        </div>
      </section>
    </>
  )
}
