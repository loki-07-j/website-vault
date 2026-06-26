import { useEffect } from 'react'
import { site } from '@/config/template.config'

interface SEOProps {
  title?: string
  description?: string
}

/** Lightweight document-head manager (no external dependency). */
export default function SEO({ title, description }: SEOProps) {
  useEffect(() => {
    document.title = title ? `${title} · ${site.name}` : `${site.name} — ${site.tagline}`
    if (description) {
      let tag = document.querySelector('meta[name="description"]')
      if (!tag) {
        tag = document.createElement('meta')
        tag.setAttribute('name', 'description')
        document.head.appendChild(tag)
      }
      tag.setAttribute('content', description)
    }
  }, [title, description])
  return null
}
