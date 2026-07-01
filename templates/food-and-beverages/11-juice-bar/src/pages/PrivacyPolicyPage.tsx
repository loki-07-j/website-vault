import LegalLayout from '../components/common/LegalLayout'
import { images } from '../config/template.config'

export default function PrivacyPolicyPage() {
  return (
    <LegalLayout
      title="Privacy Policy"
      updated="June 2026"
      image={images.interiorWide}
      intro="Your trust matters as much as your health. This policy explains what information Vivid Juicery collects, why, and how we keep it safe."
      sections={[
        { heading: 'Information we collect', body: [
          'When you order, subscribe or contact us, we collect details such as your name, phone number, email address and delivery address. For deliveries we also store the location data needed to get your juice to you cold and on time.',
          'We collect basic, anonymised analytics about how the site is used so we can keep improving it.',
        ]},
        { heading: 'How we use it', body: [
          'We use your information to fulfil orders and cleanses, confirm bookings, send order updates and — only if you opt in — share news and offers. We never sell your personal data to anyone.',
        ]},
        { heading: 'Cookies', body: [
          'We use cookies to remember your preferences and understand site usage. You can control these any time — see our Cookie Policy for the detail.',
        ]},
        { heading: 'Data security', body: [
          'Your data is stored securely and access is limited to team members who need it to serve you. We retain personal information only as long as necessary for the purposes described here.',
        ]},
        { heading: 'Your rights', body: [
          'You can request access to, correction of, or deletion of your personal data at any time by emailing hello@vividjuicery.in. You may also unsubscribe from marketing with one click.',
        ]},
      ]}
    />
  )
}
