import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  MapPin, Phone, Mail, Clock,
  Instagram, Facebook, Youtube,
  ArrowUpRight,
} from 'lucide-react'
import { fadeUp, staggerContainer } from '@/hooks/useScrollReveal'

const quickLinks = [
  { label: 'About Us',        href: '/about' },
  { label: 'Our Menu',        href: '/menu' },
  { label: 'Gallery',         href: '/gallery' },
  { label: 'Private Events',  href: '/events' },
  { label: 'Meet Our Team',   href: '/team' },
  { label: 'Careers',         href: '/careers' },
  { label: 'Blog',            href: '/blog' },
  { label: 'Contact',         href: '/contact' },
]

const policyLinks = [
  { label: 'Privacy Policy',    href: '/privacy-policy' },
  { label: 'Terms & Conditions',href: '/terms' },
  { label: 'Cookie Policy',     href: '/cookie-policy' },
]

const hours = [
  { day: 'Mon – Fri', time: '11:00 AM – 11:00 PM' },
  { day: 'Saturday',  time: '10:00 AM – 11:30 PM' },
  { day: 'Sunday',    time: '10:00 AM – 11:00 PM' },
]

export default function Footer() {
  return (
    <footer className="relative bg-dark-950 border-t border-dark-600">
      {/* Gold accent top bar */}
      <div className="gold-line" />

      <div className="section-inner py-16 lg:py-20">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8"
        >
          {/* Brand */}
          <motion.div variants={fadeUp} className="lg:col-span-1">
            <Link to="/" className="inline-flex flex-col leading-none mb-5">
              <span className="font-serif text-2xl font-bold text-gold-gradient tracking-widest">AURUM</span>
              <span className="font-sans text-[10px] tracking-[0.4em] text-cream-300 uppercase -mt-0.5">GRILL</span>
            </Link>
            <p className="font-accent text-lg italic text-gold-400 mb-4">
              "Where Fire Meets Finesse"
            </p>
            <p className="font-sans text-sm text-muted-400 leading-relaxed mb-6">
              Premium non-vegetarian fine dining in the heart of Chennai. Crafted with passion, served with grace.
            </p>
            <div className="flex items-center gap-3">
              {[
                { icon: Instagram, href: 'https://instagram.com', label: 'Instagram' },
                { icon: Facebook,  href: 'https://facebook.com',  label: 'Facebook' },
                { icon: Youtube,   href: 'https://youtube.com',   label: 'YouTube' },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-sm border border-dark-500 flex items-center justify-center text-muted-400 hover:text-gold-400 hover:border-gold-600 transition-all duration-200"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={fadeUp}>
            <h4 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-gold-500 mb-5">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="font-sans text-sm text-muted-400 hover:text-gold-400 transition-colors flex items-center gap-1.5 group"
                  >
                    <span className="w-0 overflow-hidden group-hover:w-3 h-px bg-gold-500 transition-all duration-200 shrink-0" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Hours */}
          <motion.div variants={fadeUp}>
            <h4 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-gold-500 mb-5">
              Opening Hours
            </h4>
            <ul className="space-y-3">
              {hours.map(({ day, time }) => (
                <li key={day} className="flex items-start gap-2">
                  <Clock className="w-3.5 h-3.5 text-gold-600 mt-0.5 shrink-0" />
                  <div>
                    <p className="font-sans text-xs font-medium text-cream-200">{day}</p>
                    <p className="font-sans text-xs text-muted-400">{time}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-5 p-3 rounded-sm bg-dark-700 border border-dark-500">
              <p className="font-sans text-xs text-muted-400">
                <span className="text-gold-500 font-medium">Note:</span> Closed on Pongal & Deepavali. Hours may vary on public holidays.
              </p>
            </div>
          </motion.div>

          {/* Contact */}
          <motion.div variants={fadeUp}>
            <h4 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-gold-500 mb-5">
              Contact Us
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-gold-500 mt-0.5 shrink-0" />
                <p className="font-sans text-sm text-muted-400 leading-relaxed">
                  12, Anna Salai<br />Chennai, Tamil Nadu 600002
                </p>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-gold-500 shrink-0" />
                <a href="tel:+919876543210" className="font-sans text-sm text-muted-400 hover:text-gold-400 transition-colors">
                  +91 98765 43210
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-gold-500 shrink-0" />
                <a href="mailto:reservations@aurumgrill.com" className="font-sans text-sm text-muted-400 hover:text-gold-400 transition-colors">
                  reservations@aurumgrill.com
                </a>
              </li>
            </ul>
            <Link
              to="/reservations"
              className="inline-flex items-center gap-2 mt-6 text-sm font-sans font-medium text-gold-400 hover:text-gold-300 transition-colors group"
            >
              Reserve a Table
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-dark-700">
        <div className="section-inner py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-sans text-xs text-muted-600 text-center sm:text-left">
            © {new Date().getFullYear()} Aurum Grill. All rights reserved. Premium Non-Vegetarian Fine Dining, Chennai.
          </p>
          <div className="flex items-center gap-4">
            {policyLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className="font-sans text-xs text-muted-600 hover:text-muted-400 transition-colors whitespace-nowrap"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
