import LegalLayout from '../components/common/LegalLayout'

export default function PrivacyPolicyPage() {
  return (
    <LegalLayout
      title="Privacy Policy"
      updated="June 2026"
      image="/assets/images/32.jpg"
      intro="Your trust matters as much as your tea. This policy explains what we collect when you visit, book or order with Amara Tea House, and how we look after it."
      sections={[
        {
          heading: 'Information we collect',
          body: [
            'When you make a reservation, place an order, apply for a role or contact us, we collect the details you give us — typically your name, email, phone number and any message or preferences you share.',
            'We also collect limited, anonymised analytics about how our website is used, so we can keep improving it. This never identifies you personally.',
          ],
        },
        {
          heading: 'How we use it',
          body: [
            'We use your information solely to serve you: to confirm bookings, fulfil and ship orders, respond to enquiries, process job applications, and — only with your consent — to send the occasional Leaf Letter.',
            'We will never sell your personal information to anyone. Full stop.',
          ],
        },
        {
          heading: 'Sharing & third parties',
          body: [
            'We share data only with the trusted services that help us operate — for example payment processors and delivery partners — and only to the extent needed to complete your request.',
            'These partners are bound to protect your information and may not use it for their own purposes.',
          ],
        },
        {
          heading: 'Your rights',
          body: [
            'You may ask us at any time to access, correct or delete the personal information we hold about you, or to unsubscribe from our mailing list. Each newsletter also carries a one-click unsubscribe link.',
            'To make a request, email us at hello@amaratea.house and we will respond within 30 days.',
          ],
        },
        {
          heading: 'Data security & retention',
          body: [
            'We apply reasonable technical and organisational measures to protect your data, and we keep it only as long as necessary for the purpose it was collected or as required by law.',
          ],
        },
        {
          heading: 'Contact us',
          body: [
            'Questions about this policy? Write to hello@amaratea.house or visit us at 14 Cardamom Lane, Alwarpet, Chennai 600018.',
          ],
        },
      ]}
    />
  )
}
