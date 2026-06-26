import { motion } from 'framer-motion'
import SEO from '@/components/common/SEO'
import { fadeUp } from '@/hooks/useScrollReveal'

const sections = [
  {
    title: '1. Acceptance of Terms',
    content: `By accessing and using the Aurum Grill website (aurumgrill.com), you accept and agree to be bound by these Terms & Conditions. If you do not agree to these terms, please do not use our website or services.`,
  },
  {
    title: '2. Reservations & Bookings',
    content: `Reservations made through our website are subject to availability. A confirmed reservation constitutes a binding agreement between you and Aurum Grill. We reserve the right to cancel any reservation that appears to be made fraudulently or in bad faith. We require at least 24 hours notice for cancellations. Cancellations within 24 hours of the booking time may incur a ₹500 per person fee. No-shows may be charged a cancellation fee at our discretion.`,
  },
  {
    title: '3. Pricing & Payments',
    content: `All prices on our menu are displayed in Indian Rupees (₹) inclusive of GST at the prevailing rate. Menu prices are subject to change without prior notice. Payment is due at the conclusion of your dining experience. We accept all major credit/debit cards, UPI and cash. A service charge of 10% is applied to all orders.`,
  },
  {
    title: '4. Private Events & Deposits',
    content: `Private event bookings require a non-refundable deposit of 25% of the agreed minimum spend. The deposit is payable upon signing the event agreement. The balance is due 7 days before the event date. Cancellations made less than 14 days before the event date will forfeit the full deposit. All event arrangements are subject to a separate Event Agreement document provided at the time of booking.`,
  },
  {
    title: '5. Intellectual Property',
    content: `All content on the Aurum Grill website — including text, photographs, logos, graphics, and design — is the exclusive intellectual property of Aurum Grill or its licensors. You may not reproduce, distribute, modify or use any content from this website without prior written permission from Aurum Grill.`,
  },
  {
    title: '6. Limitation of Liability',
    content: `Aurum Grill shall not be liable for any indirect, incidental, special or consequential damages arising from your use of our website or services. Our total liability for any claim shall not exceed the amount paid by you for the specific service giving rise to the claim. Nothing in these terms shall limit liability for death or personal injury caused by negligence.`,
  },
  {
    title: '7. Governing Law',
    content: `These Terms & Conditions are governed by and construed in accordance with the laws of India. Any disputes arising from these terms shall be subject to the exclusive jurisdiction of the courts in Chennai, Tamil Nadu.`,
  },
  {
    title: '8. Changes to These Terms',
    content: `We reserve the right to update these Terms & Conditions at any time. Changes will be effective immediately upon posting on this page. Your continued use of our website after changes have been posted constitutes your acceptance of the updated terms.`,
  },
  {
    title: '9. Contact',
    content: `For any queries regarding these Terms & Conditions, please contact us at:\n\nAurum Grill\n12, Anna Salai, Chennai, Tamil Nadu 600002\nEmail: info@aurumgrill.com\nPhone: +91 98765 43210`,
  },
]

export default function TermsPage() {
  return (
    <>
      <SEO title="Terms & Conditions" description="Terms and Conditions for using Aurum Grill's website and dining services." />

      <section className="relative pt-28 pb-16 lg:pt-36 bg-dark-950">
        <div className="section-inner text-center">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0, transition: { delay: 0.2 } }}
            className="font-serif text-4xl sm:text-5xl text-cream-100 mb-3">
            Terms & <span className="text-gold-gradient">Conditions</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { delay: 0.4 } }}
            className="font-sans text-sm text-muted-500">Last updated: 20 June 2026</motion.p>
        </div>
      </section>

      <section className="py-12 pb-20 bg-dark-900">
        <div className="section-inner max-w-3xl">
          <p className="font-sans text-sm text-muted-400 leading-relaxed mb-10">
            Please read these Terms & Conditions carefully before using the Aurum Grill website or making a reservation. These terms govern your use of our website and services.
          </p>
          <div className="space-y-8">
            {sections.map(({ title, content }) => (
              <motion.div key={title} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                <h2 className="font-serif text-lg text-cream-100 mb-3">{title}</h2>
                <div className="gold-line w-10 mb-3" />
                {content.split('\n').map((line, i) => line.trim() ? (
                  <p key={i} className="font-sans text-sm text-muted-400 leading-relaxed mb-2">{line}</p>
                ) : <div key={i} className="h-1" />)}
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
