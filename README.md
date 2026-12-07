# 3A Lazer Metal – React Web Sitesi

Bu proje, klasördeki 3A Lazer Metal referans sayfalarının içerik ve tasarımı korunarak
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
- `/makina-parkurumuz` – Makina Parkurumuz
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

Projede `404.html` olmadığı için Cloudflare Pages tüm bilinmeyen yolları `index.html`
dosyasına yönlendirir (SPA modu); ayrıca rewrite kuralı gerekmez.

Cloudflare Pages tek dosya için 25 MiB sınırı uygular. `public/` altına eklenen video ve
görseller bu sınırın altında tutulmalıdır (videolar 1920 px genişlik, H.264, `faststart`).

## Not

Tüm metinler, sayfa yapısı ve görseller referans klasördeki 3A Lazer Metal sitesinden
alınmıştır. Referans WordPress dosyaları, proje React uygulamasına dönüştürüldükten sonra
temizlenmiştir.
