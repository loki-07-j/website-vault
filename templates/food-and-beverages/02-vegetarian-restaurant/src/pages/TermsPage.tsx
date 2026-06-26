import SEO from '@/components/common/SEO'
import { site } from '@/config/template.config'

const sections = [
  { h: 'Reservations', p: 'Reservation requests are confirmed by our team. We hold tables for 15 minutes past the booked time, after which they may be released. Large-party and event bookings may require a deposit.' },
  { h: 'Cancellations', p: 'We kindly ask for at least 4 hours’ notice for cancellations of standard tables, and 48 hours for private events. Deposits for events are refundable within the stated window.' },
  { h: 'Allergies & dietary needs', p: 'While we are a pure-vegetarian kitchen and take allergies seriously, our food is prepared in a shared kitchen. We cannot guarantee the complete absence of any allergen.' },
  { h: 'Pricing', p: 'All prices are in INR and inclusive of applicable taxes unless stated otherwise. Menu and pricing may change with the season.' },
  { h: 'Conduct', p: 'We want every guest to feel welcome. We reserve the right to refuse service to anyone behaving in a manner that disrupts that experience for others or our team.' },
]

export default function TermsPage() {
  return (
    <>
      <SEO title="Terms & Conditions" description={`The terms of service for ${site.name}.`} />
      <section className="section-inner pt-40 pb-24 max-w-3xl">
        <h1 className="font-display text-5xl font-semibold text-forest-800">Terms &amp; Conditions</h1>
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
