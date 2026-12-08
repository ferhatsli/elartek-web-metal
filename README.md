# Elartek Metal – React Web Sitesi

Bu proje, klasördeki referans sayfaların içerik ve tasarımı korunarak
**Node.js + React (Vite)** ile yeniden oluşturulmuş halidir. Yalnızca renk paleti ve logo,
**Elartek (elartek.com)** markasına göre uyarlanmıştır.

## Kullanılan marka öğeleri

- Logo: `public/assets/logo.png`
- Ana renk: `#0E3167`
- Koyu renk: `#0A2347`
- Açık renk: `#1A4A99`
- Vurgu (accent): `#00BCFE`

## Sayfalar

- `/` – Anasayfa
- `/hakkimizda` – Hakkımızda
- `/lazer-kesim` – Lazer Kesim
- `/sac-kesim-bukum` – CNC Sac Kesim ve Büküm
- `/kaynak` – Kaynak İşleri
- `/giyotin` – Giyotin Kesim
- `/makina-parkurumuz` – Makine Parkurumuz
- `/iletisim` – İletişim

## Çalıştırma

```bash
npm install
npm run dev
```

Geliştirme sunucusu varsayılan olarak `http://localhost:5173` adresinde açılır.

## Üretim derlemesi

```bash
npm run build
npm run preview
```

Derleme çıktısı `dist/` klasörüne yazılır.

## Yayın (Cloudflare Pages)

Site Cloudflare Pages üzerinde `https://elartekmetal.com` adresinde yayınlanır.

- Build komutu: `npm run build`
- Çıktı klasörü: `dist`
- Node sürümü: `.node-version` dosyasından okunur (22)

`npm run build`, Vite derlemesinden sonra `scripts/prerender.mjs` ile her sayfayı statik HTML
olarak üretir (`dist/index.html`, `dist/lazer-kesim.html` ...). Böylece arama motorları ve link
önizlemeleri her sayfanın kendi başlığını, açıklamasını, canonical adresini ve içeriğini JavaScript
çalıştırmadan görür; tarayıcıda React aynı HTML'i devralır (hydrate). Cloudflare Pages
`/lazer-kesim` adresini `lazer-kesim.html` dosyasından sunar. Bilinmeyen adresler `404.html`
(noindex) sayfasını 404 durum koduyla döndürür.

`public/_redirects` eski adresleri (sonu `/` ile biten WordPress adresleri, eski görsel adları) 301 ile
yönlendirir. `public/_headers` önbellek ve güvenlik başlıklarını ayarlar: içerik hash'li derleme
dosyaları `/static` altında 1 yıl, `public/assets` altındaki görsel ve videolar 30 gün önbellekte
tutulur. Bu yüzden bir görseli değiştirirken dosya adını da değiştirin.

Sayfa başlıkları ve açıklamaları `src/seo.js` dosyasındadır. Yeni bir sayfa eklerken oraya ve
`public/sitemap.xml` dosyasına da ekleyin.

Cloudflare Pages tek dosya için 25 MiB sınırı uygular. `public/` altına eklenen video ve
görseller bu sınırın altında tutulmalıdır (videolar 1920 px genişlik, H.264, `faststart`).

## Not

Tüm metinler, sayfa yapısı ve görseller referans klasördeki eski siteden
alınmıştır. Referans WordPress dosyaları, proje React uygulamasına dönüştürüldükten sonra
temizlenmiştir.
