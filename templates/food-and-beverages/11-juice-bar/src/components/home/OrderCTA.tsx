import { Link } from 'react-router-dom'
import { ShoppingBag, MapPin } from 'lucide-react'
import { stats, images } from '../../config/template.config'

export default function OrderCTA() {
  return (
    <section className="section">
      <div className="container-viva">
        <div className="relative overflow-hidden rounded-[2.5rem]">
          <img src={images.counter} alt="The Vivid juice bar" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-plum-900/75" />
          <div className="absolute inset-0 bg-gradient-to-tr from-berry-700/50 to-transparent" />

          <div className="relative px-6 py-16 text-center text-coconut-50 sm:px-12 lg:py-24">
            <h2 className="mx-auto max-w-3xl font-display text-4xl font-extrabold leading-[0.95] sm:text-6xl text-balance">
              Thirsty yet? <span className="rainbow-text">Order in a tap.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-white/80 text-pretty">
              Pickup, delivery or a standing subscription — fresh-pressed and waiting for you.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link to="/reservations" className="btn-primary text-base">
                <ShoppingBag className="h-5 w-5" /> Order Now
              </Link>
              <Link to="/contact" className="btn bg-white/10 px-7 py-3.5 text-coconut-50 backdrop-blur-sm hover:bg-white/20">
                <MapPin className="h-5 w-5" /> Find Us
              </Link>
            </div>

            {/* stats */}
            <div className="mx-auto mt-14 grid max-w-3xl grid-cols-2 gap-6 border-t border-white/15 pt-10 sm:grid-cols-4">
              {stats.map(s => (
                <div key={s.label}>
                  <div className="font-display text-4xl font-extrabold text-coconut-50">
                    {s.value}<span className="text-berry-400">{s.suffix ?? ''}</span>
                  </div>
                  <div className="mt-1 text-xs text-white/60">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
