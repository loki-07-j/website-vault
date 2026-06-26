import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Vault, Eye, EyeOff, ArrowRight } from 'lucide-react'

export default function Login() {
  const [showPassword, setShowPassword] = useState(false)
  const [form, setForm] = useState({ email: '', password: '' })

  return (
    <div className="min-h-screen flex items-center justify-center px-4 pt-16 pb-20">
      <div className="w-full max-w-md">
        {/* Logo */}
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Link to="/" className="inline-flex flex-col items-center gap-3">
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center"
              style={{
                background: 'linear-gradient(135deg, #1a1508, #2a2010)',
                border: '2px solid #c9a84c',
                boxShadow: '0 0 30px rgba(201,168,76,0.2)',
              }}
            >
              <Vault size={26} style={{ color: '#c9a84c' }} />
            </div>
            <span className="font-black text-xl">Website <span className="gold-text">Vault</span></span>
          </Link>
        </motion.div>

        <motion.div
          className="card-vault p-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.5 }}
        >
          <div className="mb-8">
            <h1 className="text-2xl font-black mb-1">Welcome back</h1>
            <p className="text-vault-muted text-sm">Sign in to access your vault</p>
          </div>

          <form className="space-y-4" onSubmit={e => e.preventDefault()}>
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
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-semibold text-vault-light uppercase tracking-wide">
                  Password
                </label>
                <a href="#" className="text-xs" style={{ color: '#c9a84c' }}>
                  Forgot password?
                </a>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={form.password}
                  onChange={e => setForm({ ...form, password: e.target.value })}
                  className="input-vault pr-10"
                  required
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
              Sign In
              <ArrowRight size={16} />
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-vault-border text-center">
            <p className="text-vault-muted text-sm">
              Don't have an account?{' '}
              <Link to="/register" className="font-semibold transition-colors hover:opacity-80" style={{ color: '#c9a84c' }}>
                Create account
              </Link>
            </p>
          </div>
        </motion.div>

        <motion.p
          className="text-center text-xs text-vault-muted mt-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          By signing in you agree to our{' '}
          <Link to="/terms" className="underline hover:text-vault-white">Terms</Link>
          {' '}and{' '}
          <Link to="/privacy" className="underline hover:text-vault-white">Privacy Policy</Link>.
        </motion.p>
      </div>
    </div>
  )
}
