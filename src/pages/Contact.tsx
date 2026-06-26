import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, MessageSquare, Send, MapPin, Clock } from 'lucide-react'

const contactInfo = [
  { icon: Mail,        label: 'Email',         value: 'hello@websitevault.co' },
  { icon: Clock,       label: 'Response Time', value: 'Within 24 hours' },
  { icon: MapPin,      label: 'Based In',      value: 'India 🇮🇳' },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-16">
          <p className="section-label mb-3">Get in Touch</p>
          <h1 className="text-5xl md:text-6xl font-black mb-4">
            Contact <span className="gold-text">Us</span>
          </h1>
          <p className="text-vault-light text-lg max-w-xl mx-auto">
            Have a question, feedback or a custom request? We'd love to hear from you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Info */}
          <div className="lg:col-span-2 space-y-6">
            <div className="card-vault p-6">
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ background: 'rgba(201,168,76,0.1)', border: '1px solid rgba(201,168,76,0.2)' }}
                >
                  <MessageSquare size={18} style={{ color: '#c9a84c' }} />
                </div>
                <h3 className="font-bold">We're Here to Help</h3>
              </div>
              <p className="text-vault-muted text-sm leading-relaxed">
                Whether you need help choosing a template, have a technical question, or want a custom solution — our team is ready.
              </p>
            </div>

            <div className="space-y-3">
              {contactInfo.map(item => {
                const Icon = item.icon
                return (
                  <div key={item.label} className="card-vault p-4 flex items-center gap-4">
                    <div
                      className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ background: 'rgba(201,168,76,0.08)' }}
                    >
                      <Icon size={16} style={{ color: '#c9a84c' }} />
                    </div>
                    <div>
                      <p className="text-xs text-vault-muted">{item.label}</p>
                      <p className="text-sm font-medium text-vault-white">{item.value}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            {sent ? (
              <motion.div
                className="card-vault p-12 text-center h-full flex flex-col items-center justify-center"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center mb-6"
                  style={{ background: 'rgba(201,168,76,0.15)', border: '2px solid rgba(201,168,76,0.3)' }}
                >
                  <Send size={28} style={{ color: '#c9a84c' }} />
                </div>
                <h3 className="text-2xl font-black mb-2">Message Sent!</h3>
                <p className="text-vault-muted text-sm">
                  Thanks for reaching out. We'll respond within 24 hours.
                </p>
                <button
                  className="btn-secondary mt-8 text-sm"
                  onClick={() => { setSent(false); setForm({ name: '', email: '', subject: '', message: '' }) }}
                >
                  Send Another Message
                </button>
              </motion.div>
            ) : (
              <motion.div
                className="card-vault p-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-vault-light mb-1.5 uppercase tracking-wide">
                        Your Name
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
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-vault-light mb-1.5 uppercase tracking-wide">
                      Subject
                    </label>
                    <input
                      type="text"
                      placeholder="How can we help?"
                      value={form.subject}
                      onChange={e => setForm({ ...form, subject: e.target.value })}
                      className="input-vault"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-vault-light mb-1.5 uppercase tracking-wide">
                      Message
                    </label>
                    <textarea
                      placeholder="Tell us more..."
                      value={form.message}
                      onChange={e => setForm({ ...form, message: e.target.value })}
                      className="input-vault resize-none"
                      rows={5}
                      required
                    />
                  </div>

                  <button type="submit" className="btn-primary w-full py-3.5 flex items-center justify-center gap-2">
                    <Send size={16} />
                    Send Message
                  </button>
                </form>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
