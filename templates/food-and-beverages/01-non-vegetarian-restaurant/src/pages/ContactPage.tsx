import { motion } from 'framer-motion'
import { MapPin, Phone, Mail, Clock, CheckCircle2 } from 'lucide-react'
import SEO from '@/components/common/SEO'
import SectionHeader from '@/components/common/SectionHeader'
import { useFormValidation } from '@/hooks/useFormValidation'
import { fadeUp, fadeLeft, fadeRight, staggerContainer } from '@/hooks/useScrollReveal'

const contactInfo = [
  { icon: MapPin, label: 'Address',  value: '12, Anna Salai, Chennai, Tamil Nadu 600002' },
  { icon: Phone,  label: 'Phone',    value: '+91 98765 43210', href: 'tel:+919876543210' },
  { icon: Mail,   label: 'Email',    value: 'reservations@aurumgrill.com', href: 'mailto:reservations@aurumgrill.com' },
  { icon: Clock,  label: 'Hours',    value: 'Mon–Fri: 11AM–11PM · Sat: 10AM–11:30PM · Sun: 10AM–11PM' },
]

export default function ContactPage() {
  const { values, errors, touched, isSubmitting, submitStatus, handleChange, handleBlur, validateAll, setIsSubmitting, setSubmitStatus } =
    useFormValidation({
      name:    { required: true, minLength: 2 },
      email:   { required: true, email: true },
      phone:   { phone: true },
      subject: { required: true, minLength: 3 },
      message: { required: true, minLength: 20, maxLength: 1000 },
    })

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!validateAll()) return
    setIsSubmitting(true)
    await new Promise((r) => setTimeout(r, 1500))
    setIsSubmitting(false)
    setSubmitStatus('success')
  }

  return (
    <>
      <SEO
        title="Contact Us"
        description="Get in touch with Aurum Grill — for reservations, event enquiries or general questions. Call +91 98765 43210 or email reservations@aurumgrill.com."
      />

      {/* Page Hero */}
      <section className="relative pt-28 pb-20 lg:pt-36 lg:pb-24">
        <div className="absolute inset-0 z-0">
          <img src="/assets/images/29.jpg" alt="Contact Aurum Grill" className="w-full h-full object-cover" loading="eager" />
          <div className="absolute inset-0 page-hero-overlay" />
        </div>
        <div className="section-inner relative z-10 text-center">
          <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0, transition: { delay: 0.2 } }}
            className="inline-flex items-center gap-2 text-xs font-sans font-semibold uppercase tracking-[0.25em] text-gold-500 mb-5">
            <span className="w-6 h-px bg-gold-500" /> Get In Touch <span className="w-6 h-px bg-gold-500" />
          </motion.span>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0, transition: { delay: 0.35, duration: 0.8 } }}
            className="font-serif text-5xl sm:text-6xl lg:text-7xl text-cream-100">
            We'd Love to <span className="text-gold-gradient">Hear From You</span>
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
            className="grid lg:grid-cols-2 gap-12 lg:gap-16"
          >
            {/* Info */}
            <motion.div variants={fadeLeft} className="space-y-6">
              <SectionHeader eyebrow="Contact Details" title="Reach Us Anytime" align="left" titleClass="text-3xl" />
              <ul className="space-y-5 mt-6">
                {contactInfo.map(({ icon: Icon, label, value, href }) => (
                  <li key={label} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-gold-500/10 border border-gold-500/20 flex items-center justify-center shrink-0">
                      <Icon className="w-4.5 h-4.5 text-gold-500" />
                    </div>
                    <div>
                      <p className="font-sans text-xs text-muted-500 uppercase tracking-wider mb-1">{label}</p>
                      {href ? (
                        <a href={href} className="font-sans text-sm text-cream-200 hover:text-gold-400 transition-colors">{value}</a>
                      ) : (
                        <p className="font-sans text-sm text-cream-200 leading-relaxed">{value}</p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
              {/* Map placeholder */}
              <div className="rounded-xl overflow-hidden aspect-video border border-gold-500/10 bg-dark-700 flex items-center justify-center">
                <p className="font-sans text-sm text-muted-500 text-center px-4">
                  Replace with Google Maps embed<br />
                  <span className="text-xs text-muted-600">Paste iframe src in template.config.ts → mapEmbedUrl</span>
                </p>
              </div>
            </motion.div>

            {/* Form */}
            <motion.div variants={fadeRight}>
              <div className="glass-card rounded-2xl p-6 sm:p-8 border-gold-glow">
                {submitStatus === 'success' ? (
                  <div className="text-center py-12">
                    <CheckCircle2 className="w-16 h-16 text-gold-500 mx-auto mb-5" />
                    <h3 className="font-serif text-2xl text-cream-100 mb-3">Message Sent!</h3>
                    <p className="font-sans text-sm text-muted-400 max-w-sm mx-auto leading-relaxed">
                      Thank you for reaching out. Our team will respond within 24 hours.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate>
                    <h2 className="font-serif text-xl text-cream-100 mb-6">Send Us a Message</h2>
                    <div className="grid sm:grid-cols-2 gap-4 mb-4">
                      <div>
                        <label className="block font-sans text-xs text-muted-400 mb-1.5">Full Name *</label>
                        <input name="name" value={values.name ?? ''} onChange={handleChange} onBlur={handleBlur} className="input-luxury" placeholder="Your name" />
                        {touched.name && errors.name && <p className="font-sans text-xs text-crimson-400 mt-1">{errors.name}</p>}
                      </div>
                      <div>
                        <label className="block font-sans text-xs text-muted-400 mb-1.5">Email *</label>
                        <input name="email" type="email" value={values.email ?? ''} onChange={handleChange} onBlur={handleBlur} className="input-luxury" placeholder="your@email.com" />
                        {touched.email && errors.email && <p className="font-sans text-xs text-crimson-400 mt-1">{errors.email}</p>}
                      </div>
                    </div>
                    <div className="mb-4">
                      <label className="block font-sans text-xs text-muted-400 mb-1.5">Phone (optional)</label>
                      <input name="phone" type="tel" value={values.phone ?? ''} onChange={handleChange} onBlur={handleBlur} className="input-luxury" placeholder="+91 98765 43210" />
                      {touched.phone && errors.phone && <p className="font-sans text-xs text-crimson-400 mt-1">{errors.phone}</p>}
                    </div>
                    <div className="mb-4">
                      <label className="block font-sans text-xs text-muted-400 mb-1.5">Subject *</label>
                      <select name="subject" value={values.subject ?? ''} onChange={handleChange} onBlur={handleBlur} className="input-luxury">
                        <option value="">Select a subject</option>
                        {['General Inquiry','Table Reservation','Private Event Enquiry','Feedback','Careers','Press & Media','Other'].map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                      {touched.subject && errors.subject && <p className="font-sans text-xs text-crimson-400 mt-1">{errors.subject}</p>}
                    </div>
                    <div className="mb-6">
                      <label className="block font-sans text-xs text-muted-400 mb-1.5">Message *</label>
                      <textarea name="message" value={values.message ?? ''} onChange={handleChange} onBlur={handleBlur}
                        rows={5} className="input-luxury resize-none" placeholder="How can we help you?" />
                      {touched.message && errors.message && <p className="font-sans text-xs text-crimson-400 mt-1">{errors.message}</p>}
                    </div>
                    <button type="submit" disabled={isSubmitting} className="btn-gold w-full justify-center">
                      {isSubmitting ? 'Sending…' : 'Send Message'}
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  )
}
