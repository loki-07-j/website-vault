import { Link } from 'react-router-dom'
import { Home, Citrus } from 'lucide-react'
import SEO from '../components/common/SEO'

export default function NotFoundPage() {
  return (
    <>
      <SEO title="404 — Page not found" />
      <section className="relative flex min-h-[80vh] items-center justify-center overflow-hidden px-5">
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="absolute left-10 top-20 h-64 w-64 rounded-full bg-berry-100 blur-3xl opacity-60 animate-float-slow" />
          <div className="absolute bottom-10 right-10 h-72 w-72 rounded-full bg-tangerine-300/40 blur-3xl animate-float" />
        </div>

        <div className="relative text-center">
          <p className="font-display text-[7rem] font-extrabold leading-none rainbow-text sm:text-[10rem]">404</p>
          <h1 className="mt-2 font-display text-3xl font-bold text-plum-ink sm:text-4xl">This page got squeezed out</h1>
          <p className="mx-auto mt-4 max-w-md text-ash-500">
            The juice you’re looking for isn’t here — but there’s a whole rainbow waiting back home.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link to="/" className="btn-primary"><Home className="h-5 w-5" /> Back home</Link>
            <Link to="/menu" className="btn-outline"><Citrus className="h-5 w-5" /> See the menu</Link>
          </div>
        </div>
      </section>
    </>
  )
}
