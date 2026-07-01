import LegalLayout from '../components/common/LegalLayout'

export default function CookiePolicyPage() {
  return (
    <LegalLayout
      title="Cookie Policy"
      updated="June 2026"
      image="/assets/images/13.jpg"
      intro="Like most websites, ours uses a few cookies to work properly and to understand how it’s used. Here’s exactly what we steep — and how to opt out."
      sections={[
        {
          heading: 'What cookies are',
          body: [
            'Cookies are small text files stored on your device when you visit a website. They help the site remember your actions and preferences so you don’t have to set them again.',
          ],
        },
        {
          heading: 'How we use cookies',
          body: [
            'Essential cookies keep core features working — such as remembering your cookie choice and keeping the site secure.',
            'Analytics cookies help us understand which pages are useful so we can improve them. These are anonymised and only set with your consent.',
          ],
        },
        {
          heading: 'Types of cookies we set',
          body: [
            'Strictly necessary: required for the site to function and cannot be switched off.',
            'Performance & analytics: measure visits and interactions in aggregate.',
            'Preference: remember choices such as your consent setting.',
          ],
        },
        {
          heading: 'Managing cookies',
          body: [
            'You can accept or decline non-essential cookies using the banner shown on your first visit. You can also clear or block cookies anytime in your browser settings, though some features may then work less smoothly.',
          ],
        },
        {
          heading: 'Questions',
          body: [
            'For anything cookie-related, email hello@amaratea.house and we’ll be glad to help.',
          ],
        },
      ]}
    />
  )
}
