import { FileText } from 'lucide-react'

const sections = [
  {
    title: 'Acceptance of Terms',
    content: `By accessing or using Website Vault ("the Service"), you agree to be bound by these Terms and Conditions. If you do not agree to these terms, please do not use our service.`,
  },
  {
    title: 'License Grant',
    content: `Upon purchase, Website Vault grants you a non-exclusive, non-transferable license to use the purchased templates. This license permits use for personal and commercial projects, including client work, but does not permit resale or redistribution of the original template files.`,
  },
  {
    title: 'Permitted Uses',
    content: `You may: use templates in unlimited personal or commercial projects; modify, adapt and customise templates for your use cases; use templates to build websites for clients; include templates as part of a delivered website product.`,
  },
  {
    title: 'Prohibited Uses',
    content: `You may not: resell, redistribute or sublicense template files; make templates available as part of a template marketplace or collection; remove copyright notices from template files; use templates for illegal or harmful purposes.`,
  },
  {
    title: 'Payment & Refunds',
    content: `All purchases are processed securely. Prices are in USD. We offer a 7-day money-back guarantee for purchases where fewer than 3 templates have been downloaded. Refund requests after this period or after more than 3 downloads are evaluated on a case-by-case basis.`,
  },
  {
    title: 'Intellectual Property',
    content: `All templates, designs, and code remain the intellectual property of Website Vault. Your license grants you the right to use, not own, the templates. By purchasing, you acknowledge these intellectual property rights.`,
  },
  {
    title: 'Disclaimer of Warranties',
    content: `Templates are provided "as is" without warranty of any kind. Website Vault does not warrant that templates will be error-free or meet your specific requirements. We make no guarantees regarding performance, uptime of any preview environment, or ongoing compatibility with third-party tools.`,
  },
  {
    title: 'Limitation of Liability',
    content: `To the maximum extent permitted by law, Website Vault shall not be liable for any indirect, incidental, special, consequential or punitive damages arising from your use of our templates or service.`,
  },
  {
    title: 'Changes to Terms',
    content: `We reserve the right to update these Terms at any time. We will notify you of significant changes via email or a prominent notice on our website. Continued use of the Service after changes constitutes acceptance of the new Terms.`,
  },
  {
    title: 'Contact',
    content: `For questions regarding these Terms, please contact us at legal@websitevault.co.`,
  },
]

export default function TermsConditions() {
  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="flex items-center gap-4 mb-12">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ background: 'rgba(201,168,76,0.1)', border: '1px solid rgba(201,168,76,0.2)' }}
          >
            <FileText size={22} style={{ color: '#c9a84c' }} />
          </div>
          <div>
            <p className="section-label">Legal</p>
            <h1 className="text-4xl font-black">Terms & Conditions</h1>
          </div>
        </div>

        <p className="text-vault-muted text-sm mb-10">
          Last updated: January 1, 2025. Please read these terms carefully before using Website Vault.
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
