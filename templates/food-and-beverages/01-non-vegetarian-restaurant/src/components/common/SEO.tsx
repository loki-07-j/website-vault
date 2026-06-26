import { useEffect } from 'react'

interface SEOProps {
  title:       string
  description: string
  image?:      string
  url?:        string
  type?:       string
}

export default function SEO({
  title,
  description,
  image = '/assets/images/01.jpg',
  url   = 'https://www.aurumgrill.com',
  type  = 'website',
}: SEOProps) {
  useEffect(() => {
    document.title = `${title} | AURUM GRILL`

    const setMeta = (selector: string, content: string) => {
      let el = document.querySelector<HTMLMetaElement>(selector)
      if (!el) {
        el = document.createElement('meta')
        const attr = selector.includes('property=') ? 'property' : 'name'
        const val  = selector.match(/["']([^"']+)["']/)?.[1] ?? ''
        el.setAttribute(attr, val)
        document.head.appendChild(el)
      }
      el.content = content
    }

    setMeta('meta[name="description"]',        description)
    setMeta('meta[property="og:title"]',        `${title} | AURUM GRILL`)
    setMeta('meta[property="og:description"]',  description)
    setMeta('meta[property="og:image"]',        image)
    setMeta('meta[property="og:url"]',          url)
    setMeta('meta[property="og:type"]',         type)
    setMeta('meta[name="twitter:title"]',       `${title} | AURUM GRILL`)
    setMeta('meta[name="twitter:description"]', description)
    setMeta('meta[name="twitter:image"]',       image)
  }, [title, description, image, url, type])

  return null
}
