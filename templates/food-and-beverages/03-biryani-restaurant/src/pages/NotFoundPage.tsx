import { Link } from 'react-router-dom'
import { Flame } from 'lucide-react'
import SEO from '@/components/common/SEO'

export default function NotFoundPage() {
  return (
    <>
      <SEO title="Page not found" />
      <section className="min-h-screen grid place-items-center text-center px-6 pt-24">
        <div>
          <span className="grid place-items-center w-16 h-16 rounded-full bg-saffron-500/12 text-saffron-400 mx-auto mb-6"><Flame size={28} /></span>
          <p className="font-display text-7xl text-cream-100">404</p>
          <h1 className="font-display text-2xl text-saffron-400 mt-3">This handi is empty</h1>
          <p className="font-sans text-muted-400 mt-3 max-w-sm mx-auto">The page you’re looking for has been served. Let’s get you back to the feast.</p>
          <div className="flex flex-col xs:flex-row items-center justify-center gap-3 mt-8">
            <Link to="/" className="btn-saffron">Back to Home</Link>
            <Link to="/menu" className="btn-outline">View the Menu</Link>
          </div>
        </div>
      </section>
    </>
  )
}
