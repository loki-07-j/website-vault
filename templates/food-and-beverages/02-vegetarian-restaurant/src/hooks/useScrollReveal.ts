import { useRef } from 'react'
import { useInView } from 'framer-motion'

/** Reveal-on-scroll helper. Returns a ref + whether it has entered the viewport. */
export function useScrollReveal(margin: string = '-80px') {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: margin as `${number}px` })
  return { ref, inView }
}
