import { useEffect } from 'react'
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom'
import Layout from './components/Layout'
import ScrollToTop from './components/ScrollToTop'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import MachinePark from './pages/MachinePark'
import ServicePage from './pages/ServicePage'
import { servicePages } from './data/site'
import { SITE_URL, getPageMeta } from './seo'

function setMeta(selector, attr, value) {
  const el = document.querySelector(selector)
  if (el) el.setAttribute(attr, value)
}

function PageMeta() {
  const { pathname } = useLocation()

  useEffect(() => {
    const meta = getPageMeta(pathname)
    const image = `${SITE_URL}${meta.image}`

    document.title = meta.title
    setMeta('meta[name="description"]', 'content', meta.description)
    setMeta('meta[property="og:title"]', 'content', meta.title)
    setMeta('meta[property="og:description"]', 'content', meta.description)
    setMeta('meta[property="og:image"]', 'content', image)
    setMeta('meta[name="twitter:title"]', 'content', meta.title)
    setMeta('meta[name="twitter:description"]', 'content', meta.description)
    setMeta('meta[name="twitter:image"]', 'content', image)
    setMeta('meta[name="robots"]', 'content', meta.noindex ? 'noindex, follow' : 'index, follow')

    // A missing page has no canonical address; every real page points at itself.
    const canonicalEl = document.querySelector('link[rel="canonical"]')
    if (meta.canonical) {
      if (canonicalEl) canonicalEl.setAttribute('href', meta.canonical)
      else {
        const link = document.createElement('link')
        link.rel = 'canonical'
        link.href = meta.canonical
        document.head.appendChild(link)
      }
    } else if (canonicalEl) {
      canonicalEl.remove()
    }
    setMeta('meta[property="og:url"]', 'content', meta.canonical ?? `${SITE_URL}${pathname}`)
  }, [pathname])

  return null
}

function NotFound() {
  return (
    <div className="page-banner" style={{ minHeight: '50vh', flexDirection: 'column' }}>
      <h1>Sayfa Bulunamadı</h1>
      <Link to="/" className="btn btn--light" style={{ marginTop: 20 }}>
        Anasayfa
      </Link>
    </div>
  )
}

export function AppRoutes() {
  return (
    <>
      <ScrollToTop />
      <PageMeta />
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="hakkimizda" element={<About />} />
          <Route path="iletisim" element={<Contact />} />
          <Route path="makina-parkurumuz" element={<MachinePark />} />
          {Object.values(servicePages).map((page) => (
            <Route key={page.path} path={page.path.slice(1)} element={<ServicePage page={page} />} />
          ))}
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}
