import LegalLayout from '../components/common/LegalLayout'
import { images } from '../config/template.config'

export default function TermsPage() {
  return (
    <LegalLayout
      title="Terms & Conditions"
      updated="June 2026"
      image={images.counter}
      intro="These terms cover your use of the Vivid Juicery website, orders, subscriptions and cleanses. By ordering from us, you agree to them."
      sections={[
        { heading: 'Orders & payment', body: [
          'All orders are subject to availability and confirmation. Prices are shown in Indian Rupees and include applicable taxes. We may update prices and the menu at any time.',
          'Online orders are requests; your order is confirmed once we contact you. Payment is taken at pickup, on delivery, or as agreed for subscriptions and cleanses.',
        ]},
        { heading: 'Freshness & perishability', body: [
          'Our juices are unpasteurised, preservative-free and highly perishable. Cold-pressed juices are best consumed within three days and kept refrigerated. Smoothies and bowls are made to order for immediate enjoyment.',
        ]},
        { heading: 'Cleanses & health', body: [
          'Our cleanses are designed to support a healthy lifestyle, not to replace medical advice. If you are pregnant, nursing, diabetic or have a medical condition, please consult your doctor before starting a cleanse.',
        ]},
        { heading: 'Cancellations & refunds', body: [
          'Pickup and delivery orders can be amended or cancelled up to two hours before the scheduled time. Subscriptions can be paused or cancelled any time from your account. Because our products are perishable, refunds are handled case by case — talk to us and we’ll make it right.',
        ]},
        { heading: 'Liability', body: [
          'We always list ingredients and allergens, but if you have a severe allergy please confirm with our team before ordering. To the extent permitted by law, our liability is limited to the value of your order.',
        ]},
      ]}
    />
  )
}
