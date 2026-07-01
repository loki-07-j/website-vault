import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import SectionHeader from '../common/SectionHeader'
import TeaCard from '../menu/TeaCard'
import { signatureTeas } from '../../data/menu.data'

export default function SignatureTeas() {
  return (
    <section className="section">
      <div className="container-amara">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeader
            eyebrow="The Signature Pours"
            title={<>Six teas worth <span className="jade-text">slowing down</span> for.</>}
            intro="A rotating shortlist of the cups our hosts reach for first — from a saffron-laced chai to a six-steep rock oolong."
          />
          <Link to="/menu" className="btn-outline">
            Full tea menu <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {signatureTeas.map((tea, i) => (
            <TeaCard key={tea.id} tea={tea} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
