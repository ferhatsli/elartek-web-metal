import { Link } from 'react-router-dom'
import { company, footerMenu, footerServices } from '../data/site'
import Icon from './Icon'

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
