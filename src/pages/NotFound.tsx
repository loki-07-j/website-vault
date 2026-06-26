import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Vault } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center max-w-lg">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-8"
        >
          {/* Vault with closed door */}
          <div
            className="w-32 h-32 rounded-3xl flex items-center justify-center mx-auto mb-6 relative"
            style={{
              background: 'linear-gradient(135deg, #1a1508, #2a2010)',
              border: '2px solid rgba(201,168,76,0.3)',
              boxShadow: '0 0 40px rgba(201,168,76,0.1)',
            }}
          >
            <Vault size={52} style={{ color: 'rgba(201,168,76,0.6)' }} />
            {/* Lock indicator */}
            <div
              className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full flex items-center justify-center"
              style={{ background: '#ef4444', border: '2px solid #08080a' }}
            >
              <span className="text-white text-xs font-black">!</span>
            </div>
          </div>

          <p className="text-8xl font-black gold-text mb-2">404</p>
          <h1 className="text-3xl font-black mb-3">This vault doesn't exist</h1>
          <p className="text-vault-muted text-base leading-relaxed">
            The page you're looking for has been moved, deleted, or never existed. Let's get you back on track.
          </p>
        </motion.div>

        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <Link to="/" className="btn-primary px-8 py-3 flex items-center gap-2">
            <ArrowLeft size={16} />
            Back to Home
          </Link>
          <Link to="/templates" className="btn-secondary px-8 py-3">
            Browse Templates
          </Link>
        </motion.div>

        <motion.div
          className="mt-12 grid grid-cols-3 gap-4 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          {[
            { href: '/templates', label: 'Templates' },
            { href: '/pricing',   label: 'Pricing' },
            { href: '/contact',   label: 'Contact' },
          ].map(link => (
            <Link
              key={link.href}
              to={link.href}
              className="card-vault p-3 text-sm text-vault-muted hover:text-vault-gold transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </motion.div>
      </div>
    </div>
  )
}
