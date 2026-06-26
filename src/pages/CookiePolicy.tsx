import { Cookie } from 'lucide-react'

const cookieTypes = [
  {
    name: 'Strictly Necessary Cookies',
    description: 'These cookies are essential for the website to function properly. They enable core functionality such as security, network management, and account access. You cannot opt out of these cookies.',
    examples: ['Session authentication tokens', 'Security and fraud prevention cookies', 'Load balancing cookies'],
  },
  {
    name: 'Performance Cookies',
    description: 'These cookies collect anonymised information about how visitors use our website, such as which pages are visited most often and whether visitors encounter error messages. This helps us improve how our website works.',
    examples: ['Page view analytics', 'Error tracking', 'Performance monitoring'],
  },
  {
    name: 'Functionality Cookies',
    description: 'These cookies allow our website to remember choices you make (such as your preferred language or region) and provide enhanced, more personalised features.',
    examples: ['Language preference cookies', 'Theme preference (dark/light mode)', 'Previously viewed templates'],
  },
  {
    name: 'Marketing Cookies',
    description: 'These cookies track your online activity to help us deliver more relevant advertising and limit how many times you see an ad. We only set these with your explicit consent.',
    examples: ['Retargeting cookies', 'Conversion tracking', 'Social media integration'],
  },
]

export default function CookiePolicy() {
  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="flex items-center gap-4 mb-12">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ background: 'rgba(201,168,76,0.1)', border: '1px solid rgba(201,168,76,0.2)' }}
          >
            <Cookie size={22} style={{ color: '#c9a84c' }} />
          </div>
          <div>
            <p className="section-label">Legal</p>
            <h1 className="text-4xl font-black">Cookie Policy</h1>
          </div>
        </div>

        <p className="text-vault-muted text-sm mb-10">
          Last updated: January 1, 2025. This policy explains how Website Vault uses cookies and similar technologies.
        </p>

        <div className="card-vault p-6 mb-8">
          <h2 className="font-bold text-vault-white text-lg mb-3">What Are Cookies?</h2>
          <p className="text-vault-muted text-sm leading-relaxed">
            Cookies are small text files placed on your device when you visit a website. They are widely used to make websites work more efficiently, as well as to provide information to website owners. Cookies help us remember your preferences, understand how you use our site, and improve your overall experience.
          </p>
        </div>

        <div className="space-y-6 mb-10">
          {cookieTypes.map((type, i) => (
            <div key={i} className="card-vault p-6">
              <h2 className="font-bold text-vault-white text-base mb-2">
                {i + 1}. {type.name}
              </h2>
              <p className="text-vault-muted text-sm leading-relaxed mb-4">{type.description}</p>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide mb-2" style={{ color: '#c9a84c' }}>Examples</p>
                <ul className="space-y-1">
                  {type.examples.map(ex => (
                    <li key={ex} className="flex items-center gap-2 text-xs text-vault-muted">
                      <span className="w-1 h-1 rounded-full bg-vault-muted flex-shrink-0" />
                      {ex}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="card-vault p-6 mb-6">
          <h2 className="font-bold text-vault-white text-lg mb-3">Managing Cookies</h2>
          <p className="text-vault-muted text-sm leading-relaxed">
            You can control and manage cookies in your browser settings. Note that removing or blocking cookies may impact your experience on our website. Most browsers allow you to: view cookies stored on your computer; allow, block or delete cookies; and set cookie preferences for specific websites.
          </p>
        </div>

        <div className="card-vault p-6">
          <h2 className="font-bold text-vault-white text-lg mb-3">Contact Us</h2>
          <p className="text-vault-muted text-sm leading-relaxed">
            If you have questions about our use of cookies, please contact us at privacy@websitevault.co.
          </p>
        </div>
      </div>
    </div>
  )
}
