import LegalLayout from '../components/common/LegalLayout'

export default function TermsPage() {
  return (
    <LegalLayout
      title="Terms & Conditions"
      updated="June 2026"
      image="/assets/images/31.jpg"
      intro="These terms cover your use of the Amara Tea House website and the bookings, orders and experiences you make through it. By using our site, you agree to them."
      sections={[
        {
          heading: 'Using our website',
          body: [
            'You may browse, book and order for personal, non-commercial use. You agree not to misuse the site, attempt to disrupt it, or use its content without our permission.',
            'All text, imagery, branding and design on this site belong to Amara Tea House unless stated otherwise.',
          ],
        },
        {
          heading: 'Reservations',
          body: [
            'Reservation requests are confirmed by our team and are not guaranteed until you receive confirmation. We hold reserved tables for 15 minutes past the booked time before releasing them.',
            'For private-room and event bookings, a deposit may be required to secure the date, as advised at the time of booking.',
          ],
        },
        {
          heading: 'Orders, pricing & payment',
          body: [
            'Menu and retail prices are listed in Indian Rupees and may change. We take care to keep pricing accurate, but errors can occur; where they do, we will let you know before processing your order.',
            'Retail and gifting orders are confirmed once payment is received. Title to goods passes to you on full payment.',
          ],
        },
        {
          heading: 'Cancellations & refunds',
          body: [
            'Tasting and workshop bookings may be rescheduled or cancelled up to 24 hours before the session for a full credit. Perishable retail items are non-refundable unless faulty.',
            'If something is not right with your order, contact us within 48 hours and we will make it right.',
          ],
        },
        {
          heading: 'Liability',
          body: [
            'We list allergens to the best of our knowledge, but our kitchen handles nuts, dairy and other allergens — please tell your host about any allergies before ordering.',
            'To the extent permitted by law, Amara Tea House is not liable for indirect or incidental losses arising from use of the site or our services.',
          ],
        },
        {
          heading: 'Changes to these terms',
          body: [
            'We may update these terms from time to time. The version published on this page is the one that applies to your use of the site.',
          ],
        },
      ]}
    />
  )
}
