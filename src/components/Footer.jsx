import { Link } from 'react-router-dom'
import { company, footerMenu, footerServices } from '../data/site'
import Icon from './Icon'

const socialLinks = [
  {
    id: 'instagram',
    label: 'Instagram',
    href: 'https://www.instagram.com/elartekmuhendislik/',
    path: 'M12 2.163c3.204 0 3.584.012 4.85.07 1.366.062 2.633.336 3.608 1.311.975.975 1.249 2.242 1.311 3.608.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.062 1.366-.336 2.633-1.311 3.608-.975.975-2.242 1.249-3.608 1.311-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.366-.062-2.633-.336-3.608-1.311-.975-.975-1.249-2.242-1.311-3.608C2.175 15.584 2.163 15.204 2.163 12s.012-3.584.07-4.85c.062-1.366.336-2.633 1.311-3.608C4.519 2.569 5.786 2.295 7.152 2.233 8.418 2.175 8.798 2.163 12 2.163zm0 1.802c-3.15 0-3.508.012-4.75.069-1.077.049-1.79.225-2.34.775-.55.55-.726 1.263-.775 2.34-.057 1.242-.069 1.6-.069 4.75s.012 3.508.069 4.75c.049 1.077.225 1.79.775 2.34.55.55 1.263.726 2.34.775 1.242.057 1.6.069 4.75.069s3.508-.012 4.75-.069c1.077-.049 1.79-.225 2.34-.775.55-.55.726-1.263.775-2.34.057-1.242.069-1.6.069-4.75s-.012-3.508-.069-4.75c-.049-1.077-.225-1.79-.775-2.34-.55-.55-1.263-.726-2.34-.775-1.242-.057-1.6-.069-4.75-.069zM12 7.135a4.865 4.865 0 110 9.73 4.865 4.865 0 010-9.73zm0 1.802a3.063 3.063 0 100 6.126 3.063 3.063 0 000-6.126zm5.2-2.99a1.14 1.14 0 110 2.28 1.14 1.14 0 010-2.28z',
  },
  {
    id: 'youtube',
    label: 'YouTube',
    href: 'https://www.youtube.com/@elartek_muhendislik',
    path: 'M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/company/elartek-muhendislik/',
    path: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z',
  },
]

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-col footer-col--about">
          <div className="footer-col__title">Elartek Metal Hakkında</div>
          <p>
            Firmamız, lazer kesim ve abkant büküm alanında yüksek hassasiyet ve kaliteyi ön planda tutarak,
            müşterilerine en iyi çözümleri sunmayı hedeflemektedir. Uzman ekibimiz ve modern teknolojik
            altyapımızla, projelerinizi zamanında ve beklentilerinizin üzerinde tamamlamak için çalışıyoruz.
          </p>
          <a
            href="https://elartek.com"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-brand"
            aria-label="Elartek Metal - elartek.com"
          >
            <img className="footer-brand__logo" src="/brand/elartek-logo-white.png" alt="Elartek" />
            <span className="footer-brand__metal">Metal</span>
          </a>
        </div>

        <div className="footer-col footer-col--contact">
          <div className="footer-col__title">Hızlı İletişim</div>
          <ul className="footer-contact">
            <li>
              <Icon name="phone" size={14} />
              <a href={company.phoneHref}>{company.phone}</a>
            </li>
            <li>
              <Icon name="mail" size={14} />
              <a href={company.emailHref}>{company.email}</a>
            </li>
            <li>
              <Icon name="map-pin" size={15} />
              <span>{company.address}</span>
            </li>
          </ul>

          <div className="footer-social">
            <div className="footer-social__title">Bizi Takip Edin</div>
            <ul className="footer-social__list">
              {socialLinks.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-social__link"
                    aria-label={`Elartek ${item.label}`}
                    title={`Elartek ${item.label}`}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
                      <path d={item.path} />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer-col footer-col--links">
          <div className="footer-col__title">Hizmetlerimiz</div>
          <ul>
            {footerServices.map((link) => (
              <li key={link.label}>
                <Link to={link.to}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col footer-col--links">
          <div className="footer-col__title">Menü</div>
          <ul>
            {footerMenu.map((link) => (
              <li key={link.label}>
                <Link to={link.to}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>Copyright © {new Date().getFullYear()} Elartek Metal. Tüm Hakları Saklıdır.</p>
      </div>
    </footer>
  )
}
