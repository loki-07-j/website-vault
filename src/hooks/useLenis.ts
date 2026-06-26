import { useEffect } from 'react'
import Lenis from 'lenis'

/* Keep a reference to the active Lenis instance so navigation can reset scroll.
   Lenis hijacks native scrolling, so window.scrollTo alone won't reliably work. */
let activeLenis: Lenis | null = null

export function scrollToTop(immediate = true) {
  if (activeLenis) {
    activeLenis.scrollTo(0, { immediate })
  } else {
    window.scrollTo({ top: 0, behavior: immediate ? 'auto' : 'smooth' })
  }
}

export function useLenis() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })
    activeLenis = lenis

    function raf(time: number) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    const id = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(id)
      lenis.destroy()
      if (activeLenis === lenis) activeLenis = null
    }
  }, [])
}
