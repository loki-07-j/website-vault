import type { FAQItem } from '@/types'

export const faqItems: FAQItem[] = [
  // ── Reservations ──────────────────────────────────────────────────────
  {
    id: 'fq-01',
    category: 'Reservations',
    question: 'How do I make a reservation at Aurum Grill?',
    answer: 'You can book a table directly through our website using the Reservations page, call us at +91 98765 43210, or email us at reservations@aurumgrill.com. We recommend booking at least 48 hours in advance, and 7 days in advance for weekends and public holidays.',
  },
  {
    id: 'fq-02',
    category: 'Reservations',
    question: 'What is your cancellation policy?',
    answer: 'We accept cancellations up to 24 hours before your reservation without any charge. Cancellations made within 24 hours of the booking time may attract a ₹500 per person no-show fee. For large group bookings (8+ guests), 48 hours notice is required.',
  },
  {
    id: 'fq-03',
    category: 'Reservations',
    question: 'Can I request a specific table or seating area?',
    answer: 'Yes, absolutely. You can mention your preference (window seating, private corner, near the open kitchen) in the special requests field when booking online, or let us know when you call. We accommodate seating preferences subject to availability and cannot guarantee specific tables.',
  },
  {
    id: 'fq-04',
    category: 'Reservations',
    question: 'Do you accept walk-in guests?',
    answer: 'We do welcome walk-in guests during lunch service (11 AM – 3 PM) on weekdays and early evening (6 PM – 7:30 PM). However, due to high demand, walk-ins during peak hours and weekends may face a waiting time. We strongly recommend reserving in advance to guarantee your table.',
  },

  // ── Dining & Menu ─────────────────────────────────────────────────────
  {
    id: 'fq-05',
    category: 'Dining & Menu',
    question: 'Does Aurum Grill offer vegetarian options?',
    answer: 'Aurum Grill is a specialist non-vegetarian restaurant. While we take immense pride in our meat, poultry and seafood offerings, we do have a small selection of vegetarian accompaniments including paneer dishes, dal, breads and desserts. Our menu is not designed for vegetarians as a primary audience.',
  },
  {
    id: 'fq-06',
    category: 'Dining & Menu',
    question: 'Can you accommodate dietary restrictions or allergies?',
    answer: 'Yes. Please inform us of any allergies or dietary restrictions when making your reservation or at the start of your visit. Our chefs can modify several dishes to accommodate common allergies (nuts, dairy, gluten) where possible. We cannot guarantee a fully allergen-free environment as our kitchen handles all ingredients.',
  },
  {
    id: 'fq-07',
    category: 'Dining & Menu',
    question: 'Is your Royal Mutton Biryani available every day?',
    answer: 'Our Royal Mutton Biryani is available during both lunch and dinner service every day except Mondays. Due to the 4-hour preparation process, we prepare a limited quantity each day. We recommend ordering in advance when you book, or arriving before 8 PM to ensure availability.',
  },
  {
    id: 'fq-08',
    category: 'Dining & Menu',
    question: 'Do you offer a set menu or tasting menu?',
    answer: 'Yes. Our Chef\'s Table experience (available select Saturday evenings, maximum 8 guests) includes a 9-course degustation menu designed personally by Chef Arjun Mehta. For private dining events, we can create bespoke set menus tailored to your group and budget. Contact us for details.',
  },
  {
    id: 'fq-09',
    category: 'Dining & Menu',
    question: 'What is your price range per person?',
    answer: 'An average à la carte dinner typically ranges from ₹1,200 – ₹2,500 per person, depending on dish selection and beverages. Our premium offerings (lobster, dry-aged steak, biryani for two) are priced higher. The Chef\'s Table experience is ₹4,500 per person.',
  },

  // ── Private Events ────────────────────────────────────────────────────
  {
    id: 'fq-10',
    category: 'Private Events',
    question: 'Can I book Aurum Grill for a private event?',
    answer: 'Yes. We offer several private dining options: the Aurum Chamber (10–20 guests), the Grand Pavilion (up to 80 guests), and full restaurant buyouts for larger gatherings. Contact our events team at events@aurumgrill.com or through the Events page on our website.',
  },
  {
    id: 'fq-11',
    category: 'Private Events',
    question: 'What is the minimum spend for private dining?',
    answer: 'Minimum spend starts from ₹50,000 for the Aurum Chamber on weekdays, ₹75,000 on weekends. The Grand Pavilion has a minimum spend of ₹1,50,000. These amounts are inclusive of food and non-alcoholic beverages. Custom event packages are available.',
  },
  {
    id: 'fq-12',
    category: 'Private Events',
    question: 'Do you provide decoration and entertainment services for events?',
    answer: 'We coordinate décor (florals, lighting, table settings) and entertainment (live music, DJ, audio/visual presentations) through our trusted vendor network. These are arranged as add-ons at an additional cost. Our Events Manager Kavitha Nair will guide you through all options during the planning process.',
  },

  // ── General ───────────────────────────────────────────────────────────
  {
    id: 'fq-13',
    category: 'General',
    question: 'Where is Aurum Grill located and is there parking?',
    answer: 'Aurum Grill is located at 12, Anna Salai, Chennai, Tamil Nadu 600002 — close to the Gemini Flyover. We have dedicated valet parking available from 7 PM onwards. During lunch, street parking and nearby commercial parking is available within a 2-minute walk.',
  },
  {
    id: 'fq-14',
    category: 'General',
    question: 'What are your opening hours?',
    answer: 'Monday to Friday: 11:00 AM – 11:00 PM. Saturday: 10:00 AM – 11:30 PM. Sunday: 10:00 AM – 11:00 PM. We are closed on Pongal and Deepavali. Please check our website or call us during major festivals, as hours may vary.',
  },
  {
    id: 'fq-15',
    category: 'General',
    question: 'Is there a dress code at Aurum Grill?',
    answer: 'We maintain a smart casual to business casual dress code. We request guests to avoid beachwear, sportswear and flip-flops. Smart jeans, formal shirts, kurtas, sarees and business attire are all welcome. The Chef\'s Table experience has a formal dress code.',
  },
  {
    id: 'fq-16',
    category: 'General',
    question: 'Do you offer home delivery or takeaway?',
    answer: 'We do offer a select takeaway menu for pickup during lunch and dinner service. Currently, we do not offer home delivery through third-party platforms as we cannot guarantee our quality standards during transit. Please call ahead to arrange a takeaway order.',
  },
]

export const faqCategories = [...new Set(faqItems.map((f) => f.category))]
