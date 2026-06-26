import { Shield } from 'lucide-react'

const sections = [
  {
    title: 'Information We Collect',
    content: `We collect information you provide directly to us when you create an account, make a purchase, or contact us for support. This includes your name, email address, and payment information (processed securely via our payment provider — we never store card details).

We also automatically collect certain technical information when you visit our website, including your IP address, browser type, pages viewed, and time spent on pages.`,
  },
  {
    title: 'How We Use Your Information',
    content: `We use the information we collect to: provide, maintain and improve our services; process transactions and send related information including purchase confirmations; send technical notices, updates, security alerts and support messages; respond to your comments and questions; and send marketing communications (you can opt out at any time).`,
  },
  {
    title: 'Information Sharing',
    content: `We do not sell, trade or otherwise transfer your personal information to third parties without your consent, except as described in this policy. We may share your information with service providers who assist us in operating our website and conducting our business, subject to strict confidentiality obligations.`,
  },
  {
    title: 'Data Security',
    content: `We implement industry-standard security measures to protect your personal information. All data is transmitted via SSL/TLS encryption. Payment information is processed through PCI DSS-compliant payment processors and is never stored on our servers.`,
  },
  {
    title: 'Cookies',
    content: `We use cookies and similar tracking technologies to track activity on our website and hold certain information. You can instruct your browser to refuse all cookies or indicate when a cookie is being sent. See our Cookie Policy for more details.`,
  },
  {
    title: 'Your Rights',
    content: `You have the right to access, update or delete your personal information. You may also object to processing, request restriction of processing, or request portability of your data. To exercise these rights, please contact us at privacy@websitevault.co.`,
  },
  {
    title: 'Contact Us',
    content: `If you have any questions about this Privacy Policy, please contact us at privacy@websitevault.co or through our Contact page.`,
  },
]

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="flex items-center gap-4 mb-12">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ background: 'rgba(201,168,76,0.1)', border: '1px solid rgba(201,168,76,0.2)' }}
          >
            <Shield size={22} style={{ color: '#c9a84c' }} />
          </div>
          <div>
            <p className="section-label">Legal</p>
            <h1 className="text-4xl font-black">Privacy Policy</h1>
          </div>
        </div>

        <p className="text-vault-muted text-sm mb-10">
          Last updated: January 1, 2025. This policy explains how Website Vault collects, uses, and protects your personal information.
        </p>

        <div className="space-y-8">
          {sections.map((section, i) => (
            <div key={i} className="card-vault p-6">
              <h2 className="font-bold text-vault-white text-lg mb-3">
                {i + 1}. {section.title}
              </h2>
              <p className="text-vault-muted text-sm leading-relaxed whitespace-pre-line">{section.content}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
