import SEO from '@/components/common/SEO'
import { site } from '@/config/template.config'

const sections = [
  { h: 'Orders & delivery', p: 'Online orders are confirmed once payment is received. Delivery times are estimates and may vary with distance and demand. Biryani is packed in sealed handis for freshness.' },
  { h: 'Reservations', p: 'We hold tables for 15 minutes past the booked time. Large-party and event bookings may require a deposit.' },
  { h: 'Cancellations', p: 'Standard tables: 4 hours’ notice. Events: 48 hours. Event deposits are refundable within the stated window.' },
  { h: 'Allergies', p: 'Our kitchen is halal and we take allergies seriously, but dishes are prepared in a shared kitchen and we cannot guarantee the complete absence of any allergen.' },
  { h: 'Pricing', p: 'All prices are in INR and inclusive of applicable taxes unless stated otherwise, and may change with availability.' },
]

export default function TermsPage() {
  return (
    <>
      <SEO title="Terms & Conditions" description={`Terms of service for ${site.name}.`} />
      <section className="section-inner pt-44 pb-24 max-w-3xl">
        <h1 className="font-display text-5xl text-cream-100">Terms &amp; Conditions</h1>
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
