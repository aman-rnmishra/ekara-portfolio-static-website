import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { pageFor, normalizePath, OG_IMAGE, jsonLd, faqJsonLd } from '../seo'

function setMeta(attr, key, value) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', value)
}

function upsertJsonLd(id, data, enable) {
  let el = document.getElementById(id)
  if (!enable) {
    el?.remove()
    return
  }
  if (!el) {
    el = document.createElement('script')
    el.type = 'application/ld+json'
    el.id = id
    document.head.appendChild(el)
  }
  el.textContent = JSON.stringify(data)
}

export default function Seo() {
  const { pathname } = useLocation()
  const path = normalizePath(pathname)
  const page = pageFor(path)

  useEffect(() => {
    document.title = page.title
    setMeta('name', 'description', page.description)
    setMeta('name', 'robots', page.robots)
    setMeta('property', 'og:type', 'website')
    setMeta('property', 'og:url', page.canonical)
    setMeta('property', 'og:title', page.title)
    setMeta('property', 'og:description', page.description)
    setMeta('property', 'og:site_name', 'Ekara Financials')
    setMeta('property', 'og:image', OG_IMAGE)
    setMeta('name', 'twitter:card', 'summary_large_image')
    setMeta('name', 'twitter:title', page.title)
    setMeta('name', 'twitter:description', page.description)
    setMeta('name', 'twitter:image', OG_IMAGE)

    let canonical = document.head.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.setAttribute('rel', 'canonical')
      document.head.appendChild(canonical)
    }
    canonical.setAttribute('href', page.canonical)

    const isHome = path === '/'
    upsertJsonLd('ekara-jsonld', jsonLd(), isHome)
    upsertJsonLd('ekara-faq-jsonld', faqJsonLd(), isHome)
  }, [path, page])

  return null
}
