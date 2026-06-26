import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Vault, Eye, EyeOff, ArrowRight, Check } from 'lucide-react'

const perks = [
  'Access to 100+ premium templates',
  'Instant download after purchase',
  'Commercial license included',
  'Future updates & new templates',
]

export default function Register() {
  const [showPassword, setShowPassword] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', password: '' })

  return (
    <div className="min-h-screen flex items-center justify-center px-4 pt-16 pb-20">
      <div className="w-full max-w-4xl grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

        {/* Left: value prop */}
        <motion.div
          className="hidden lg:block"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-label mb-4">Join Website Vault</p>
          <h2 className="text-4xl font-black mb-4">
            Start building<br />
            <span className="gold-text">faster today</span>
          </h2>
          <p className="text-vault-light text-base mb-8 leading-relaxed">
            12,000+ creators already use Website Vault to launch beautiful websites in hours, not weeks.
          </p>

          <ul className="space-y-3">
            {perks.map(perk => (
              <li key={perk} className="flex items-center gap-3 text-sm text-vault-light">
                <span
                  className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ background: 'rgba(201,168,76,0.15)', border: '1px solid rgba(201,168,76,0.3)' }}
                >
                  <Check size={11} style={{ color: '#c9a84c' }} />
                </span>
                {perk}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Right: form */}
        <div>
          <motion.div
            className="text-center mb-8 lg:text-left"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Link to="/" className="inline-flex items-center gap-2.5 mb-6 lg:justify-start">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, #1a1508, #2a2010)', border: '1.5px solid #c9a84c' }}
              >
                <Vault size={18} style={{ color: '#c9a84c' }} />
              </div>
              <span className="font-black text-lg">Website <span className="gold-text">Vault</span></span>
            </Link>
          </motion.div>

          <motion.div
            className="card-vault p-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
          >
            <div className="mb-8">
              <h1 className="text-2xl font-black mb-1">Create your account</h1>
              <p className="text-vault-muted text-sm">Free to join. Start downloading templates today.</p>
            </div>

            <form className="space-y-4" onSubmit={e => e.preventDefault()}>
              <div>
                <label className="block text-xs font-semibold text-vault-light mb-1.5 uppercase tracking-wide">
                  Full Name
                </label>
                <input
                  type="text"
                  placeholder="John Doe"
                  value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })}
                  className="input-vault"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-vault-light mb-1.5 uppercase tracking-wide">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })}
                  className="input-vault"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-vault-light mb-1.5 uppercase tracking-wide">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Min. 8 characters"
                    value={form.password}
                    onChange={e => setForm({ ...form, password: e.target.value })}
                    className="input-vault pr-10"
                    required
                    minLength={8}
                  />
                  <button
                    type="button"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-vault-muted hover:text-vault-white"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              <button type="submit" className="btn-primary w-full py-3.5 mt-2 flex items-center justify-center gap-2">
                Create Account
                <ArrowRight size={16} />
              </button>
            </form>

            <div className="mt-6 pt-6 border-t border-vault-border text-center">
              <p className="text-vault-muted text-sm">
                Already have an account?{' '}
                <Link to="/login" className="font-semibold hover:opacity-80" style={{ color: '#c9a84c' }}>
                  Sign in
                </Link>
              </p>
            </div>
          </motion.div>

          <p className="text-center text-xs text-vault-muted mt-4">
            By creating an account you agree to our{' '}
            <Link to="/terms" className="underline hover:text-vault-white">Terms</Link>
            {' '}and{' '}
            <Link to="/privacy" className="underline hover:text-vault-white">Privacy Policy</Link>.
          </p>
        </div>
      </div>
    </div>
  )
}
