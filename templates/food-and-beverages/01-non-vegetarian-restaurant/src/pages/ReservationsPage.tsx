import { motion } from 'framer-motion'
import { Calendar, Clock, Users, Phone, CheckCircle2 } from 'lucide-react'
import SEO from '@/components/common/SEO'
import { useFormValidation } from '@/hooks/useFormValidation'
import { fadeUp, staggerContainer } from '@/hooks/useScrollReveal'

const policies = [
  'Reservations can be made up to 30 days in advance.',
  'Please arrive within 15 minutes of your booking time.',
  'Cancellations within 24 hours may incur a ₹500/person fee.',
  'For groups of 8+, please call us directly.',
  'Special requests (allergies, celebrations) noted but not guaranteed.',
]

const hours = [
  { day: 'Monday – Friday', time: '11:00 AM – 11:00 PM' },
  { day: 'Saturday',        time: '10:00 AM – 11:30 PM' },
  { day: 'Sunday',          time: '10:00 AM – 11:00 PM' },
]

export default function ReservationsPage() {
  const { values, errors, touched, isSubmitting, submitStatus, handleChange, handleBlur, validateAll, setIsSubmitting, setSubmitStatus } =
    useFormValidation({
      name:    { required: true, minLength: 2, maxLength: 60 },
      email:   { required: true, email: true },
      phone:   { required: true, phone: true },
      date:    { required: true },
      time:    { required: true },
      guests:  { required: true },
      request: { maxLength: 300 },
    })

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!validateAll()) return
    setIsSubmitting(true)
    // Simulate API call — replace with real endpoint
    await new Promise((r) => setTimeout(r, 1500))
    setIsSubmitting(false)
    setSubmitStatus('success')
  }

  return (
    <>
      <SEO
        title="Reserve a Table"
        description="Book your table at Aurum Grill — Chennai's premier non-vegetarian fine dining. Reserve online or call +91 98765 43210. Table reservations for up to 7 guests available online."
      />

      {/* Page Hero */}
      <section className="relative pt-28 pb-20 lg:pt-36 lg:pb-24">
        <div className="absolute inset-0 z-0">
          <img src="/assets/images/28.jpg" alt="Reserve a table" className="w-full h-full object-cover" loading="eager" />
          <div className="absolute inset-0 page-hero-overlay" />
        </div>
        <div className="section-inner relative z-10 text-center">
          <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0, transition: { delay: 0.2 } }}
            className="inline-flex items-center gap-2 text-xs font-sans font-semibold uppercase tracking-[0.25em] text-gold-500 mb-5">
            <span className="w-6 h-px bg-gold-500" /> Table Reservations <span className="w-6 h-px bg-gold-500" />
          </motion.span>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0, transition: { delay: 0.35, duration: 0.8 } }}
            className="font-serif text-5xl sm:text-6xl text-cream-100">
            Reserve Your <span className="text-gold-gradient">Table</span>
          </motion.h1>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-dark-900">
        <div className="section-inner">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid lg:grid-cols-3 gap-10 lg:gap-12"
          >
            {/* Form */}
            <motion.div variants={fadeUp} className="lg:col-span-2">
              <div className="glass-card rounded-2xl p-6 sm:p-8 border-gold-glow">
                {submitStatus === 'success' ? (
                  <div className="text-center py-12">
                    <CheckCircle2 className="w-16 h-16 text-gold-500 mx-auto mb-5" />
                    <h3 className="font-serif text-2xl text-cream-100 mb-3">Reservation Confirmed!</h3>
                    <p className="font-sans text-sm text-muted-400 leading-relaxed max-w-md mx-auto">
                      Thank you for choosing Aurum Grill. You will receive a confirmation email shortly. We look forward to welcoming you.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate>
                    <h2 className="font-serif text-xl text-cream-100 mb-6">Your Details</h2>
                    <div className="grid sm:grid-cols-2 gap-4 mb-4">
                      <div>
                        <label className="block font-sans text-xs text-muted-400 mb-1.5">Full Name *</label>
                        <input name="name" value={values.name ?? ''} onChange={handleChange} onBlur={handleBlur}
                          className="input-luxury" placeholder="Your full name" autoComplete="name" />
                        {touched.name && errors.name && <p className="font-sans text-xs text-crimson-400 mt-1">{errors.name}</p>}
                      </div>
                      <div>
                        <label className="block font-sans text-xs text-muted-400 mb-1.5">Email Address *</label>
                        <input name="email" type="email" value={values.email ?? ''} onChange={handleChange} onBlur={handleBlur}
                          className="input-luxury" placeholder="your@email.com" autoComplete="email" />
                        {touched.email && errors.email && <p className="font-sans text-xs text-crimson-400 mt-1">{errors.email}</p>}
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-3 gap-4 mb-4">
                      <div>
                        <label className="block font-sans text-xs text-muted-400 mb-1.5">Phone Number *</label>
                        <input name="phone" type="tel" value={values.phone ?? ''} onChange={handleChange} onBlur={handleBlur}
                          className="input-luxury" placeholder="+91 98765 43210" autoComplete="tel" />
                        {touched.phone && errors.phone && <p className="font-sans text-xs text-crimson-400 mt-1">{errors.phone}</p>}
                      </div>
                      <div>
                        <label className="block font-sans text-xs text-muted-400 mb-1.5">Date *</label>
                        <input name="date" type="date" value={values.date ?? ''} onChange={handleChange} onBlur={handleBlur}
                          className="input-luxury" min={new Date().toISOString().split('T')[0]} />
                        {touched.date && errors.date && <p className="font-sans text-xs text-crimson-400 mt-1">{errors.date}</p>}
                      </div>
                      <div>
                        <label className="block font-sans text-xs text-muted-400 mb-1.5">Time *</label>
                        <select name="time" value={values.time ?? ''} onChange={handleChange} onBlur={handleBlur} className="input-luxury">
                          <option value="">Select time</option>
                          {['11:30 AM','12:00 PM','12:30 PM','01:00 PM','01:30 PM','07:00 PM','07:30 PM','08:00 PM','08:30 PM','09:00 PM','09:30 PM','10:00 PM'].map((t) => (
                            <option key={t} value={t}>{t}</option>
                          ))}
                        </select>
                        {touched.time && errors.time && <p className="font-sans text-xs text-crimson-400 mt-1">{errors.time}</p>}
                      </div>
                    </div>
                    <div className="mb-4">
                      <label className="block font-sans text-xs text-muted-400 mb-1.5">Number of Guests *</label>
                      <select name="guests" value={values.guests ?? ''} onChange={handleChange} onBlur={handleBlur} className="input-luxury">
                        <option value="">Select guests</option>
                        {[1,2,3,4,5,6,7].map((n) => (
                          <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>
                        ))}
                      </select>
                      {touched.guests && errors.guests && <p className="font-sans text-xs text-crimson-400 mt-1">{errors.guests}</p>}
                    </div>
                    <div className="mb-6">
                      <label className="block font-sans text-xs text-muted-400 mb-1.5">Special Requests (optional)</label>
                      <textarea name="request" value={values.request ?? ''} onChange={handleChange} onBlur={handleBlur}
                        rows={3} className="input-luxury resize-none"
                        placeholder="Dietary restrictions, celebration details, seating preferences..." />
                      {touched.request && errors.request && <p className="font-sans text-xs text-crimson-400 mt-1">{errors.request}</p>}
                    </div>
                    <button type="submit" disabled={isSubmitting} className="btn-gold w-full justify-center text-sm">
                      {isSubmitting ? 'Confirming Reservation…' : 'Confirm Reservation'}
                    </button>
                  </form>
                )}
              </div>
            </motion.div>

            {/* Info sidebar */}
            <motion.div variants={fadeUp} className="space-y-6">
              <div className="glass-card rounded-xl p-5 border-gold-glow">
                <h3 className="font-serif text-base text-cream-100 mb-4 flex items-center gap-2"><Clock className="w-4 h-4 text-gold-500" />Opening Hours</h3>
                <ul className="space-y-2">
                  {hours.map(({ day, time }) => (
                    <li key={day} className="flex justify-between">
                      <span className="font-sans text-xs text-muted-400">{day}</span>
                      <span className="font-sans text-xs text-cream-200">{time}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="glass-card rounded-xl p-5 border-gold-glow">
                <h3 className="font-serif text-base text-cream-100 mb-4 flex items-center gap-2"><Phone className="w-4 h-4 text-gold-500" />Call to Reserve</h3>
                <a href="tel:+919876543210" className="block font-sans text-lg font-semibold text-gold-400 hover:text-gold-300 transition-colors mb-1">+91 98765 43210</a>
                <p className="font-sans text-xs text-muted-500">For groups of 8+ or same-day reservations</p>
              </div>
              <div className="glass-card rounded-xl p-5 border-gold-glow">
                <h3 className="font-serif text-base text-cream-100 mb-3 flex items-center gap-2"><Calendar className="w-4 h-4 text-gold-500" />Reservation Policy</h3>
                <ul className="space-y-2">
                  {policies.map((p) => (
                    <li key={p} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-gold-600 mt-0.5 shrink-0" />
                      <span className="font-sans text-xs text-muted-400 leading-relaxed">{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  )
}
