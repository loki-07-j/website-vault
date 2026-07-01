import { useEffect } from 'react'
import { site } from '../../config/template.config'

interface SEOProps {
  title?: string
  description?: string
  image?: string
}

/** Lightweight document-head manager (no extra deps). */
export default function SEO({ title, description, image }: SEOProps) {
  useEffect(() => {
    const fullTitle = title ? `${title} · ${site.brandFull}` : `${site.brandFull} — ${site.tagline}`
    document.title = fullTitle

    const setMeta = (key: string, value: string, attr: 'name' | 'property' = 'name') => {
      if (!value) return
      let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
      if (!el) {
        el = document.createElement('meta')
        el.setAttribute(attr, key)
        document.head.appendChild(el)
      }
      el.setAttribute('content', value)
    }

    const desc = description || site.description
    const img = image || site.ogImage

    setMeta('description', desc)
    setMeta('og:title', fullTitle, 'property')
    setMeta('og:description', desc, 'property')
    setMeta('og:image', img, 'property')
    setMeta('twitter:title', fullTitle)
    setMeta('twitter:description', desc)
    setMeta('twitter:image', img)
  }, [title, description, image])

  return null
}
