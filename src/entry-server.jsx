import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import { AppRoutes } from './App.jsx'
import { getRouteSeo } from './data/seo.js'

export function render(url) {
  const base = import.meta.env.BASE_URL || '/'
  const normalizedBase = base.endsWith('/') ? base : `${base}/`
  const cleanPath = url === '/' ? '' : url.replace(/^\//, '')
  const location = `${normalizedBase}${cleanPath}`

  const html = renderToString(
    <StaticRouter basename={normalizedBase} location={location}>
      <AppRoutes />
    </StaticRouter>
  )
  const seo = getRouteSeo(url)
  return { html, seo }
}
