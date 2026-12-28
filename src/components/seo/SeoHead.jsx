import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { getRouteSeo, SITE_NAME } from '../../data/seo'

function upsertMeta(attrName, attrValue, content) {
  let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attrName, attrValue)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function upsertLink(rel, href) {
  let el = document.head.querySelector(`link[rel="${rel}"]`)
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', rel)
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

export function SeoHead() {
  const { pathname } = useLocation()

  useEffect(() => {
    const seo = getRouteSeo(pathname)

    document.title = seo.title
    upsertMeta('name', 'description', seo.description)
    upsertMeta('name', 'robots', seo.robots)
    upsertLink('canonical', seo.canonical)

    upsertMeta('property', 'og:site_name', SITE_NAME)
    upsertMeta('property', 'og:type', 'website')
    upsertMeta('property', 'og:title', seo.title)
    upsertMeta('property', 'og:description', seo.ogDescription || seo.description)
    upsertMeta('property', 'og:url', seo.ogUrl)
    upsertMeta('property', 'og:image', seo.ogImage)

    upsertMeta('name', 'twitter:card', 'summary_large_image')
    upsertMeta('name', 'twitter:title', seo.title)
    upsertMeta('name', 'twitter:description', seo.ogDescription || seo.description)
    upsertMeta('name', 'twitter:image', seo.ogImage)

    const scriptId = 'nq-jsonld'
    let ldScript = document.getElementById(scriptId)
    if (seo.jsonLd) {
      if (!ldScript) {
        ldScript = document.createElement('script')
        ldScript.id = scriptId
        ldScript.type = 'application/ld+json'
        document.head.appendChild(ldScript)
      }
      ldScript.textContent = JSON.stringify(seo.jsonLd)
    } else if (ldScript) {
      ldScript.remove()
    }
  }, [pathname])

  return null
}
