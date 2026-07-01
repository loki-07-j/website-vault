import Navbar from './Navbar'
import Footer from './Footer'
import CookieBanner from './CookieBanner'

/** App shell: top bar + announcement + mobile bottom tab, content, footer. */
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-coconut-50">
      <Navbar />
      <main className="pb-tab">{children}</main>
      <Footer />
      <CookieBanner />
    </div>
  )
}
