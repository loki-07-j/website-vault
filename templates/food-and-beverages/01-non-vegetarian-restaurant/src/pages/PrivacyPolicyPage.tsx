import { motion } from 'framer-motion'
import SEO from '@/components/common/SEO'
import { fadeUp } from '@/hooks/useScrollReveal'

const sections = [
  {
    title: '1. Information We Collect',
    content: `We collect information you provide when making reservations or sending enquiries — including your name, email address, phone number, and any special requests. We may also collect information automatically, such as your browser type, device type, and IP address when you visit our website.`,
  },
  {
    title: '2. How We Use Your Information',
    content: `We use your information to: process table reservations and event bookings; communicate confirmation and updates about your booking; respond to enquiries and customer service requests; send marketing communications if you have opted in; and improve our website and services. We do not sell your personal data to any third parties.`,
  },
  {
    title: '3. Data Retention',
    content: `We retain your personal data only for as long as necessary to fulfil the purposes for which it was collected. Reservation records are retained for up to 3 years for accounting and legal compliance purposes. You may request deletion of your data at any time by contacting us at privacy@aurumgrill.com.`,
  },
  {
    title: '4. Cookies',
    content: `Our website uses cookies to enhance your browsing experience, analyse site traffic and remember your preferences. Please refer to our Cookie Policy for full details. You can manage cookie preferences through your browser settings or our cookie consent banner.`,
  },
  {
    title: '5. Data Security',
    content: `We implement industry-standard security measures to protect your personal data from unauthorized access, disclosure, alteration or destruction. All data transmitted to our website is encrypted using TLS. However, no method of transmission over the internet is 100% secure, and we cannot guarantee absolute security.`,
  },
  {
    title: '6. Your Rights',
    content: `Under applicable data protection laws, you have the right to: access the personal data we hold about you; request correction of inaccurate data; request deletion of your data; withdraw consent at any time; and lodge a complaint with a supervisory authority. To exercise any of these rights, contact us at privacy@aurumgrill.com.`,
  },
  {
    title: '7. Third-Party Links',
    content: `Our website may contain links to third-party websites (such as Google Maps, social media platforms or review sites). We are not responsible for the privacy practices or content of those websites and encourage you to review their privacy policies.`,
  },
  {
    title: '8. Changes to This Policy',
    content: `We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated "Last revised" date. We encourage you to review this policy periodically. Continued use of our website after changes constitutes acceptance of the updated policy.`,
  },
  {
    title: '9. Contact Us',
    content: `For any privacy-related questions, concerns or requests, please contact us at:\n\nAurum Grill Privacy Team\n12, Anna Salai, Chennai, Tamil Nadu 600002\nEmail: privacy@aurumgrill.com\nPhone: +91 98765 43210`,
  },
]

export default function PrivacyPolicyPage() {
  return (
    <>
      <SEO title="Privacy Policy" description="Aurum Grill's Privacy Policy — how we collect, use and protect your personal information." />

      <section className="relative pt-28 pb-16 lg:pt-36">
        <div className="absolute inset-0 z-0 bg-dark-950" />
        <div className="section-inner relative z-10 text-center">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0, transition: { delay: 0.2 } }}
            className="font-serif text-4xl sm:text-5xl text-cream-100 mb-3">
            Privacy <span className="text-gold-gradient">Policy</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { delay: 0.4 } }}
            className="font-sans text-sm text-muted-500">
            Last revised: 20 June 2026
          </motion.p>
        </div>
      </section>

      <section className="py-12 pb-20 bg-dark-900">
        <div className="section-inner max-w-3xl">
          <p className="font-sans text-sm text-muted-400 leading-relaxed mb-10">
            This Privacy Policy explains how Aurum Grill ("we", "our", "us") collects, uses and protects your personal information when you use our website (aurumgrill.com) or interact with our services. By using our website, you agree to the practices described in this policy.
          </p>
          <div className="space-y-8">
            {sections.map(({ title, content }) => (
              <motion.div key={title} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                <h2 className="font-serif text-lg text-cream-100 mb-3">{title}</h2>
                <div className="gold-line w-10 mb-3" />
                {content.split('\n').map((line, i) => line.trim() ? (
                  <p key={i} className="font-sans text-sm text-muted-400 leading-relaxed mb-2">{line}</p>
                ) : <div key={i} className="h-1" />)}
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
