import LegalLayout from '../components/common/LegalLayout'
import { images } from '../config/template.config'

export default function CookiePolicyPage() {
  return (
    <LegalLayout
      title="Cookie Policy"
      updated="June 2026"
      image={images.hero}
      intro="This policy explains how Vivid Juicery uses cookies and similar technologies on our website, and how you can control them."
      sections={[
        { heading: 'What cookies are', body: [
          'Cookies are small text files stored on your device when you visit a website. They help the site remember your actions and preferences so you don’t have to set them again on every visit.',
        ]},
        { heading: 'How we use cookies', body: [
          'Essential cookies keep the site working — remembering items as you browse and your cookie choices. Analytics cookies help us understand which juices and pages are popular so we can improve. Preference cookies remember small things like your chosen location.',
        ]},
        { heading: 'Managing cookies', body: [
          'You can accept or decline non-essential cookies using the banner shown on your first visit, and change your mind any time by clearing cookies in your browser. Most browsers also let you block cookies entirely, though some features may then not work as smoothly.',
        ]},
        { heading: 'Third parties', body: [
          'Some cookies may be set by trusted third parties, such as our analytics provider or an embedded map. We do not control these cookies; please review the relevant provider’s policy for details.',
        ]},
      ]}
    />
  )
}
