import { Outlet } from 'react-router-dom'
import Navbar      from './Navbar'
import Footer      from './Footer'
import ScrollToTop from './ScrollToTop'
import CookieBanner from './CookieBanner'

export default function Layout() {
  return (
    <div className="grain min-h-screen bg-dark-900">
      <ScrollToTop />
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
      <CookieBanner />
    </div>
  )
}
