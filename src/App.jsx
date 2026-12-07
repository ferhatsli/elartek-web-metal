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

const SITE_URL = 'https://elartekmetal.com'

const pageMeta = {
  '/': {
    title: '3A Lazer Metal – Lazer Kesim, Abkant Büküm',
    description:
      "3A Lazer Metal – Esenyurt / İstanbul'da yüksek hassasiyetli fiber lazer kesim, CNC abkant büküm, sac kesim, kaynak ve giyotin kesim hizmetleri. Bir Elartek iştirakidir.",
  },
  '/hakkimizda': {
    title: 'Hakkımızda – 3A Lazer Metal',
    description:
      '3A Lazer Metal hakkında: lazer kesim, abkant büküm, sac işleme ve kaynak alanındaki üretim tesisimiz ve kalite yaklaşımımız.',
  },
  '/iletisim': {
    title: 'İletişim – 3A Lazer Metal',
    description:
      '3A Lazer Metal iletişim bilgileri: 0531 940 60 65, metal@elartek.com, Akçaburgaz Mah. Esenyurt / İstanbul adres ve harita konumu.',
  },
  '/makina-parkurumuz': {
    title: 'Makina Parkurumuz – 3A Lazer Metal',
    description:
      '6 kW FLY Lazer kesim, DURMAZLAR abkant büküm, punta, gaz altı ve argon kaynak ile montaj atölyelerimiz.',
  },
  ...Object.fromEntries(
    Object.values(servicePages).map((page) => [
      page.path,
      {
        title: `${page.heroTitle} – 3A Lazer Metal`,
        description: page.intro.slice(0, 160),
      },
    ]),
  ),
}

function PageMeta() {
  const { pathname } = useLocation()

  useEffect(() => {
    const meta = pageMeta[pathname] ?? {
      title: 'Sayfa Bulunamadı – 3A Lazer Metal',
      description: 'Aradığınız sayfa bulunamadı. 3A Lazer Metal anasayfasına dönebilirsiniz.',
    }

    document.title = meta.title

    const descEl = document.querySelector('meta[name="description"]')
    if (descEl) descEl.setAttribute('content', meta.description)

    const ogTitle = document.querySelector('meta[property="og:title"]')
    if (ogTitle) ogTitle.setAttribute('content', meta.title)

    const ogDesc = document.querySelector('meta[property="og:description"]')
    if (ogDesc) ogDesc.setAttribute('content', meta.description)

    const canonicalUrl = `${SITE_URL}${pathname === '/' ? '/' : pathname}`
    const canonicalEl = document.querySelector('link[rel="canonical"]')
    if (canonicalEl) canonicalEl.setAttribute('href', canonicalUrl)

    const ogUrl = document.querySelector('meta[property="og:url"]')
    if (ogUrl) ogUrl.setAttribute('content', canonicalUrl)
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

export default function App() {
  return (
    <BrowserRouter>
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
    </BrowserRouter>
  )
}
