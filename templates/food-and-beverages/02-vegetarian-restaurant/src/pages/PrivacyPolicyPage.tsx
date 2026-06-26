import SEO from '@/components/common/SEO'
import { site, contact } from '@/config/template.config'

const sections = [
  { h: 'Information we collect', p: 'When you make a reservation, submit a form or subscribe to our newsletter, we collect the details you provide — typically your name, phone number and email address. We also collect basic, anonymous analytics about how our site is used.' },
  { h: 'How we use it', p: 'We use your information solely to manage your reservation or enquiry, to respond to you, and — only with your consent — to send occasional updates about our menus and events. We never sell your data.' },
  { h: 'Cookies', p: 'Our site uses essential and analytics cookies. You can read more on our Cookie Policy page and control cookies through your browser settings at any time.' },
  { h: 'Data retention', p: 'We keep reservation and enquiry records only as long as needed to serve you well and to meet legal obligations, after which they are securely deleted.' },
  { h: 'Your rights', p: 'You may request access to, correction of, or deletion of your personal data at any time by writing to us.' },
]

export default function PrivacyPolicyPage() {
  return (
    <>
      <SEO title="Privacy Policy" description={`How ${site.name} collects and protects your information.`} />
      <section className="section-inner pt-40 pb-24 max-w-3xl">
        <h1 className="font-display text-5xl font-semibold text-forest-800">Privacy Policy</h1>
        <p className="font-sans text-sm text-muted-400 mt-3">Last updated: January 2026</p>
        <div className="mt-10 space-y-9">
          {sections.map(s => (
            <div key={s.h}>
              <h2 className="font-display text-2xl font-semibold text-forest-800 mb-2">{s.h}</h2>
              <p className="font-sans text-ink-500 leading-relaxed">{s.p}</p>
            </div>
          ))}
          <div>
            <h2 className="font-display text-2xl font-semibold text-forest-800 mb-2">Contact</h2>
            <p className="font-sans text-ink-500 leading-relaxed">Questions about your privacy? Email us at <a href={`mailto:${contact.email}`} className="text-forest-600 underline">{contact.email}</a>.</p>
          </div>
        </div>
      </section>
    </>
  )
}
