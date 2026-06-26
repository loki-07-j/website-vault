import { Link } from 'react-router-dom'
import { Leaf } from 'lucide-react'
import SEO from '@/components/common/SEO'

export default function NotFoundPage() {
  return (
    <>
      <SEO title="Page not found" />
      <section className="min-h-screen grid place-items-center text-center px-6 pt-20">
        <div>
          <span className="grid place-items-center w-16 h-16 rounded-full bg-leaf-500/12 text-forest-600 mx-auto mb-6">
            <Leaf size={28} />
          </span>
          <p className="font-display text-7xl font-semibold text-forest-800">404</p>
          <h1 className="font-display text-2xl font-semibold text-forest-700 mt-3">This page has gone to seed</h1>
          <p className="font-sans text-muted-500 mt-3 max-w-sm mx-auto">
            The page you’re looking for isn’t on the menu. Let’s get you back to the table.
          </p>
          <div className="flex flex-col xs:flex-row items-center justify-center gap-3 mt-8">
            <Link to="/" className="btn-forest">Back to Home</Link>
            <Link to="/menu" className="btn-outline">View the Menu</Link>
          </div>
        </div>
      </section>
    </>
  )
}
