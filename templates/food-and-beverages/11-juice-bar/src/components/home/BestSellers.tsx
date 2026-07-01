import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import SectionHeader from '../common/SectionHeader'
import JuiceCard from '../menu/JuiceCard'
import Reveal from '../common/Reveal'
import { bestSellers } from '../../data/menu.data'

export default function BestSellers() {
  return (
    <section className="section">
      <div className="container-viva">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeader
            eyebrow="Fan favourites"
            title={<>The ones <span className="berry-text">everyone</span> orders</>}
            intro="Our most-loved blends, pressed and blended fresh to order. Start here if it's your first time."
          />
          <Link to="/menu" className="btn-outline shrink-0">
            Full menu <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {bestSellers.slice(0, 6).map((d, i) => (
            <JuiceCard key={d.id} drink={d} index={i} />
          ))}
        </div>

        <Reveal className="mt-10 lg:hidden">
          <Link to="/menu" className="btn-primary w-full justify-center">
            See all 22 blends <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
