import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { PRERENDER_ROUTES } from '../src/data/seo.js'

const ROOT_DIR = process.cwd()
const DIST_DIR = path.join(ROOT_DIR, 'dist')
const SSR_DIR = path.join(ROOT_DIR, 'dist-ssr')

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

function applySeoToHtml(template, seo, bodyHtml) {
  let out = template

  out = out.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(seo.title)}</title>`)
  out = out.replace(
    /<meta\s+name="description"[\s\S]*?\/>/,
    `<meta name="description" content="${escapeHtml(seo.description)}" />`
  )
  out = out.replace(
    /<link\s+rel="canonical"[\s\S]*?\/>/,
    `<link rel="canonical" href="${escapeHtml(seo.canonical)}" />`
  )
  out = out.replace(
    /<meta\s+name="robots"[\s\S]*?\/>/,
    `<meta name="robots" content="${escapeHtml(seo.robots)}" />`
  )
  out = out.replace(
    /<meta\s+property="og:title"[\s\S]*?\/>/,
    `<meta property="og:title" content="${escapeHtml(seo.title)}" />`
  )
  out = out.replace(
    /<meta\s+property="og:description"[\s\S]*?\/>/,
    `<meta property="og:description" content="${escapeHtml(seo.ogDescription || seo.description)}" />`
  )
  out = out.replace(
    /<meta\s+property="og:url"[\s\S]*?\/>/,
    `<meta property="og:url" content="${escapeHtml(seo.ogUrl)}" />`
  )
  out = out.replace(
    /<meta\s+name="twitter:title"[\s\S]*?\/>/,
    `<meta name="twitter:title" content="${escapeHtml(seo.title)}" />`
  )
  out = out.replace(
    /<meta\s+name="twitter:description"[\s\S]*?\/>/,
    `<meta name="twitter:description" content="${escapeHtml(seo.ogDescription || seo.description)}" />`
  )

  const jsonLdTag = seo.jsonLd
    ? `<script id="nq-jsonld" type="application/ld+json">${JSON.stringify(seo.jsonLd)}</script>`
    : ''
  out = out.replace('<!--app-head-->', jsonLdTag)
  out = out.replace('<!--app-html-->', bodyHtml)

  return out
}

async function run() {
  const template = fs.readFileSync(path.join(DIST_DIR, 'index.html'), 'utf-8')
  const serverEntryUrl = pathToFileURL(path.join(SSR_DIR, 'entry-server.js')).href
  const { render } = await import(serverEntryUrl)

  const routes = [...PRERENDER_ROUTES, '/404']

  for (const route of routes) {
    const { html, seo } = render(route)
    const finalHtml = applySeoToHtml(template, seo, html)

    if (route === '/') {
      fs.writeFileSync(path.join(DIST_DIR, 'index.html'), finalHtml, 'utf-8')
    } else if (route === '/404') {
      fs.writeFileSync(path.join(DIST_DIR, '404.html'), finalHtml, 'utf-8')
    } else {
      const targetDir = path.join(DIST_DIR, route.slice(1))
      fs.mkdirSync(targetDir, { recursive: true })
      fs.writeFileSync(path.join(targetDir, 'index.html'), finalHtml, 'utf-8')
    }
  }

  fs.rmSync(SSR_DIR, { recursive: true, force: true })
  console.log(`Prerendered ${routes.length} routes into dist/.`)
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})
