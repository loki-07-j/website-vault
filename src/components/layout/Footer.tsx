import { Link } from 'react-router-dom'
import { Vault, MessageCircle, Code2, Camera, Mail } from 'lucide-react'

const links = {
  product: [
    { label: 'Templates', href: '/templates' },
    { label: 'Categories', href: '/categories' },
    { label: 'Pricing', href: '/pricing' },
  ],
  company: [
    { label: 'Contact', href: '/contact' },
    { label: 'FAQ', href: '/faq' },
  ],
  legal: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms & Conditions', href: '/terms' },
    { label: 'Cookie Policy', href: '/cookies' },
  ],
}

export default function Footer() {
  return (
    <footer className="border-t border-vault-border bg-vault-dark relative overflow-hidden">
      {/* Subtle glow */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-32 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse, rgba(201,168,76,0.08) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-12">
          {/* Brand col */}
          <div className="md:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-2.5">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{
                  background: 'linear-gradient(135deg, #1a1508, #2a2010)',
                  border: '1.5px solid #c9a84c',
                  boxShadow: '0 0 15px rgba(201,168,76,0.2)',
                }}
              >
                <Vault size={18} style={{ color: '#c9a84c' }} />
              </div>
              <span className="font-black text-lg tracking-tight">
                Website <span className="gold-text">Vault</span>
              </span>
            </Link>

            <p className="text-vault-muted text-sm leading-relaxed max-w-xs">
              The premium template marketplace for creators, freelancers, agencies, and businesses ready to launch faster.
            </p>

            <p className="text-xs font-mono" style={{ color: '#c9a84c', opacity: 0.6 }}>
              "1947 gave a nation freedom. Website Vault gives creators freedom."
            </p>

            {/* Social */}
            <div className="flex items-center gap-3 pt-2">
              {[MessageCircle, Code2, Camera, Mail].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-lg flex items-center justify-center border border-vault-border text-vault-muted hover:border-vault-gold hover:text-vault-gold transition-all duration-200"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h5 className="font-semibold text-vault-white text-sm mb-4">Product</h5>
            <ul className="space-y-3">
              {links.product.map(link => (
                <li key={link.href}>
                  <Link to={link.href} className="text-vault-muted text-sm hover:text-vault-gold transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h5 className="font-semibold text-vault-white text-sm mb-4">Company</h5>
            <ul className="space-y-3">
              {links.company.map(link => (
                <li key={link.href}>
                  <Link to={link.href} className="text-vault-muted text-sm hover:text-vault-gold transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h5 className="font-semibold text-vault-white text-sm mb-4">Legal</h5>
            <ul className="space-y-3">
              {links.legal.map(link => (
                <li key={link.href}>
                  <Link to={link.href} className="text-vault-muted text-sm hover:text-vault-gold transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-vault-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-vault-muted text-xs">
            &copy; {new Date().getFullYear()} Website Vault. All rights reserved.
          </p>
          <div className="flex items-center gap-1 text-xs text-vault-muted">
            <span>Made with</span>
            <span style={{ color: '#c9a84c' }}>♦</span>
            <span>for creators worldwide</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
