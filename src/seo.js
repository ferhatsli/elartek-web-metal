// Page titles, descriptions and share images. Used in the browser (PageMeta in App.jsx) and at
// build time by scripts/prerender.mjs, which writes them into each page's static HTML.

export const SITE_URL = 'https://elartekmetal.com'
export const SITE_NAME = 'Elartek Metal'
export const DEFAULT_IMAGE = '/assets/images/lazer-kesim.jpg'

export const pageMeta = {
  '/': {
    title: 'Lazer Kesim ve Abkant Büküm İstanbul | Elartek Metal',
    description:
      "Esenyurt / İstanbul'da fiber lazer kesim, CNC abkant büküm, sac kesim, kaynak ve giyotin kesim hizmetleri. Hızlı teslimat ve uygun fiyat için teklif alın.",
    image: '/assets/images/lazer-kesim.jpg',
  },
  '/lazer-kesim': {
    serviceType: 'Lazer Kesim',
    title: 'Fiber Lazer Kesim Hizmeti Esenyurt, İstanbul | Elartek Metal',
    description:
      "Esenyurt / İstanbul'da 6 kW fiber lazer ile çelik, paslanmaz ve alüminyumda hassas lazer kesim. Tekil parçadan seri üretime hızlı teslimat için teklif alın.",
    image: '/assets/images/lazer-kesim.jpg',
    breadcrumb: 'Lazer Kesim',
  },
  '/sac-kesim-bukum': {
    serviceType: 'CNC Sac Kesim ve Abkant Büküm',
    title: 'CNC Sac Kesim ve Abkant Büküm İstanbul | Elartek Metal',
    description:
      "İstanbul Esenyurt'ta CNC sac kesim ve DURMAZLAR abkant büküm. Çelik, paslanmaz ve alüminyum saclarda ölçüye uygun, hassas büküm için hemen teklif alın.",
    image: '/assets/images/sac-kesim-bukum.jpg',
    breadcrumb: 'CNC Sac Kesim ve Büküm',
  },
  '/kaynak': {
    serviceType: 'Kaynak',
    title: 'MIG, TIG ve Gaz Altı Kaynak Hizmeti İstanbul | Elartek Metal',
    description:
      "Esenyurt / İstanbul'da MIG, TIG, gaz altı, argon ve punta kaynak hizmeti. Çelik, paslanmaz ve alüminyumda teknik resme uygun, dayanıklı kaynak işçiliği.",
    image: '/assets/images/kaynak-isleri.jpg',
    breadcrumb: 'Kaynak İşleri',
  },
  '/giyotin': {
    serviceType: 'Giyotin Kesim',
    title: 'Giyotin Sac Kesim Hizmeti İstanbul | Elartek Metal',
    description:
      "İstanbul Esenyurt'ta giyotin makas ile farklı kalınlık ve ölçülerde düzgün, çapaksız sac kesimi. Seri üretim ve küçük partiler için hızlı teklif alın.",
    image: '/assets/images/giyotin-kesim.jpg',
    breadcrumb: 'Giyotin Kesim',
  },
  '/makina-parkurumuz': {
    title: 'Makine Parkurumuz: Fiber Lazer ve Abkant | Elartek Metal',
    description:
      '6 kW FLY fiber lazer ile 30 mm’ye kadar kesim, DURMAZLAR abkant büküm, punta, gaz altı ve argon kaynak ile montaj atölyelerimizi tanıyın. Esenyurt, İstanbul.',
    image: '/assets/images/fiber-lazer-kesim-makinesi.jpg',
    breadcrumb: 'Makine Parkurumuz',
  },
  '/hakkimizda': {
    title: 'Hakkımızda – Esenyurt Metal İşleme Atölyesi | Elartek Metal',
    description:
      'Elartek Metal, Esenyurt / İstanbul’da lazer kesim, abkant büküm, sac işleme ve kaynak hizmeti veren bir Elartek iştirakidir. Tesisimizi tanıyın.',
    image: '/assets/images/lazer-kesim.jpg',
    breadcrumb: 'Hakkımızda',
  },
  '/iletisim': {
    title: 'İletişim ve Teklif – Esenyurt, İstanbul | Elartek Metal',
    description:
      'Lazer kesim, büküm ve kaynak teklifi için Elartek Metal’e ulaşın: 0532 300 34 22, metal@elartek.com. Akçaburgaz Mah. Esenyurt / İstanbul adresi ve harita.',
    image: '/assets/images/lazer-kesim.jpg',
    breadcrumb: 'İletişim',
  },
}

export const notFoundMeta = {
  title: 'Sayfa Bulunamadı | Elartek Metal',
  description: 'Aradığınız sayfa bulunamadı. Elartek Metal anasayfasına dönerek hizmetlerimizi inceleyebilirsiniz.',
  image: DEFAULT_IMAGE,
  noindex: true,
}

// "/iletisim/" and "/iletisim" are the same page (old WordPress links end with a slash).
export function normalizePath(pathname) {
  return pathname.length > 1 ? pathname.replace(/\/+$/, '') || '/' : pathname
}

export function getPageMeta(rawPathname) {
  const pathname = normalizePath(rawPathname)
  const meta = pageMeta[pathname]
  if (!meta) return { ...notFoundMeta, canonical: null }
  return { ...meta, canonical: `${SITE_URL}${pathname}` }
}
