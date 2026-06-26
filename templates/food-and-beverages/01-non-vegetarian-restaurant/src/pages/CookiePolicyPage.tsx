import { motion } from 'framer-motion'
import SEO from '@/components/common/SEO'
import { fadeUp } from '@/hooks/useScrollReveal'

const cookies = [
  {
    name: 'Essential Cookies',
    examples: 'Session cookies, security tokens, CSRF tokens',
    purpose: 'These cookies are necessary for the website to function properly. They enable core features like navigation, form submissions and page security. These cookies cannot be disabled.',
    duration: 'Session (deleted when browser is closed)',
    canDisable: false,
  },
  {
    name: 'Preference Cookies',
    examples: 'aurum-cookies (consent status), language preference',
    purpose: 'These cookies remember your preferences and settings — such as your cookie consent choice — to improve your future visits.',
    duration: 'Up to 12 months',
    canDisable: true,
  },
  {
    name: 'Analytics Cookies',
    examples: '_ga (Google Analytics), _gid',
    purpose: 'These cookies help us understand how visitors use our website. We use aggregated, anonymised data to improve the website experience. No personally identifiable information is collected.',
    duration: 'Up to 24 months',
    canDisable: true,
  },
  {
    name: 'Marketing Cookies',
    examples: 'Facebook Pixel, Google Ads cookies',
    purpose: 'These cookies are used to deliver relevant advertisements across the web. They may be set by our advertising partners and track your browsing activity across different websites.',
    duration: 'Up to 12 months',
    canDisable: true,
  },
]

export default function CookiePolicyPage() {
  return (
    <>
      <SEO title="Cookie Policy" description="How Aurum Grill uses cookies on its website — types, purposes and how to manage your cookie preferences." />

      <section className="relative pt-28 pb-16 lg:pt-36 bg-dark-950">
        <div className="section-inner text-center">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0, transition: { delay: 0.2 } }}
            className="font-serif text-4xl sm:text-5xl text-cream-100 mb-3">
            Cookie <span className="text-gold-gradient">Policy</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { delay: 0.4 } }}
            className="font-sans text-sm text-muted-500">Last updated: 20 June 2026</motion.p>
        </div>
      </section>

      <section className="py-12 pb-20 bg-dark-900">
        <div className="section-inner max-w-3xl">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-10">
            <p className="font-sans text-sm text-muted-400 leading-relaxed mb-4">
              This Cookie Policy explains how Aurum Grill ("we", "our", "us") uses cookies and similar technologies on our website (aurumgrill.com). By using our website, you consent to the use of cookies as described in this policy.
            </p>
            <h2 className="font-serif text-lg text-cream-100 mb-3">What Are Cookies?</h2>
            <div className="gold-line w-10 mb-3" />
            <p className="font-sans text-sm text-muted-400 leading-relaxed">
              Cookies are small text files placed on your device when you visit a website. They are widely used to make websites work efficiently and to provide information to website owners. Cookies help websites remember your preferences, keep you logged in, and deliver a personalised experience.
            </p>
          </motion.div>

          <h2 className="font-serif text-xl text-cream-100 mb-6">Types of Cookies We Use</h2>
          <div className="space-y-5 mb-10">
            {cookies.map(({ name, examples, purpose, duration, canDisable }) => (
              <motion.div key={name} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
                className="glass-card rounded-xl p-5 border-gold-glow">
                <div className="flex items-start justify-between gap-3 mb-3">
                  <h3 className="font-serif text-base text-cream-100">{name}</h3>
                  <span className={`tag-pill text-[10px] ${canDisable ? 'tag-gold' : 'bg-muted-600/20 border border-muted-600/30 text-muted-400'}`}>
                    {canDisable ? 'Optional' : 'Required'}
                  </span>
                </div>
                <p className="font-sans text-xs text-muted-400 leading-relaxed mb-3">{purpose}</p>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <p className="font-sans text-[10px] text-muted-600 uppercase tracking-wider mb-1">Examples</p>
                    <p className="font-sans text-xs text-muted-400 font-mono">{examples}</p>
                  </div>
                  <div>
                    <p className="font-sans text-[10px] text-muted-600 uppercase tracking-wider mb-1">Duration</p>
                    <p className="font-sans text-xs text-muted-400">{duration}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="space-y-6">
            <div>
              <h2 className="font-serif text-lg text-cream-100 mb-3">How to Manage Cookies</h2>
              <div className="gold-line w-10 mb-3" />
              <p className="font-sans text-sm text-muted-400 leading-relaxed">
                You can control cookies through our cookie consent banner, which appears on your first visit to the website. You can also manage cookies directly through your browser settings — most browsers allow you to block or delete cookies. Note that disabling certain cookies may affect the functionality of our website.
              </p>
            </div>
            <div>
              <h2 className="font-serif text-lg text-cream-100 mb-3">Updates to This Policy</h2>
              <div className="gold-line w-10 mb-3" />
              <p className="font-sans text-sm text-muted-400 leading-relaxed">
                We may update this Cookie Policy from time to time to reflect changes in technology or legal requirements. Any updates will be posted on this page with a revised date. Your continued use of our website after such changes constitutes acceptance of the updated policy.
              </p>
            </div>
            <div>
              <h2 className="font-serif text-lg text-cream-100 mb-3">Contact</h2>
              <div className="gold-line w-10 mb-3" />
              <p className="font-sans text-sm text-muted-400 leading-relaxed">
                For questions about our use of cookies, please contact: privacy@aurumgrill.com
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}
