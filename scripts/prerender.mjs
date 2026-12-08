// Runs after `vite build`: renders every page to static HTML so crawlers and link previews get the
// page's own content, title, description and canonical address without running JavaScript.
// Output: dist/index.html, dist/<page>.html (served by Cloudflare Pages at /<page>) and dist/404.html.
import { readFile, rm, writeFile } from 'node:fs/promises'
import { fileURLToPath, pathToFileURL } from 'node:url'
import path from 'node:path'

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const dist = path.join(root, 'dist')
const ssrDir = path.join(root, 'dist-ssr')

const { render, pageMeta, getPageMeta, SITE_URL } = await import(
  pathToFileURL(path.join(ssrDir, 'entry-server.js')).href
)
const template = await readFile(path.join(dist, 'index.html'), 'utf8')

const escapeAttr = (value) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const escapeText = (value) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

function setAttr(html, tagPattern, attr, value) {
  const re = new RegExp(`(<${tagPattern.replace(/ /g, '\\s+')}[^>]*?\\s${attr}=")[^"]*(")`)
  if (!re.test(html)) throw new Error(`prerender: no tag matching ${tagPattern}`)
  return html.replace(re, (_, start, end) => `${start}${escapeAttr(value)}${end}`)
}

function breadcrumbJsonLd(url, name) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Anasayfa', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name, item: url },
    ],
  }
  return `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`
}

function serviceJsonLd(meta) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: meta.breadcrumb,
    serviceType: meta.serviceType,
    description: meta.description,
    url: meta.canonical,
    image: `${SITE_URL}${meta.image}`,
    areaServed: { '@type': 'City', name: 'İstanbul' },
    provider: { '@id': `${SITE_URL}/#business` },
  }
  return `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`
}

function buildPage(url) {
  const meta = getPageMeta(url)
  const image = `${SITE_URL}${meta.image}`
  let html = template

  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeText(meta.title)}</title>`)
  html = setAttr(html, 'meta name="description"', 'content', meta.description)
  html = setAttr(html, 'meta name="robots"', 'content', meta.noindex ? 'noindex, follow' : 'index, follow')
  html = setAttr(html, 'meta property="og:title"', 'content', meta.title)
  html = setAttr(html, 'meta property="og:description"', 'content', meta.description)
  html = setAttr(html, 'meta property="og:image"', 'content', image)
  html = setAttr(html, 'meta name="twitter:title"', 'content', meta.title)
  html = setAttr(html, 'meta name="twitter:description"', 'content', meta.description)
  html = setAttr(html, 'meta name="twitter:image"', 'content', image)

  if (meta.canonical) {
    html = setAttr(html, 'link rel="canonical"', 'href', meta.canonical)
    html = setAttr(html, 'meta property="og:url"', 'content', meta.canonical)
  } else {
    html = html.replace(/\s*<link rel="canonical"[^>]*>/, '').replace(/\s*<meta property="og:url"[^>]*>/, '')
  }

  if (meta.breadcrumb && meta.canonical) {
    html = html.replace('</head>', `  ${breadcrumbJsonLd(meta.canonical, meta.breadcrumb)}\n  </head>`)
  }
  if (meta.serviceType && meta.canonical) {
    html = html.replace('</head>', `  ${serviceJsonLd(meta)}\n  </head>`)
  }

  // The home page's first slide (video poster) is the largest element on load: fetch it first.
  if (url === '/') {
    html = html.replace(
      '</head>',
      '  <link rel="preload" as="image" href="/assets/images/hero-laser-poster.webp" fetchpriority="high" />\n  </head>',
    )
  }

  const appHtml = render(url)
  if (!html.includes('<div id="root"></div>')) throw new Error('prerender: root element not found')
  return html.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`)
}

const pages = Object.keys(pageMeta).map((url) => ({
  url,
  file: url === '/' ? 'index.html' : `${url.slice(1)}.html`,
}))
pages.push({ url: '/404', file: '404.html' })

for (const { url, file } of pages) {
  await writeFile(path.join(dist, file), buildPage(url))
  console.log(`prerender: ${url} -> dist/${file}`)
}

await rm(ssrDir, { recursive: true, force: true })
