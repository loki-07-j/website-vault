import Navbar from './Navbar'
import Footer from './Footer'
import CookieBanner from './CookieBanner'

/** App shell: left rail / top bar nav, offset content area, footer. */
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-ink-900">
      <Navbar />
      {/* content is offset past the desktop rail and below the mobile top bar */}
      <main className="pl-rail pt-16 lg:pt-0">{children}</main>
      <div className="pl-rail">
        <Footer />
      </div>
      <CookieBanner />
    </div>
  )
}
