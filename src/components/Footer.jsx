import { Link } from 'react-router-dom'
import { company, footerMenu, footerServices, socialLinks } from '../data/site'
import Icon from './Icon'
import SocialIcon from './SocialIcon'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-col footer-col--about">
          <h2>Elartek Metal Hakkında</h2>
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

          <div className="footer-social">
            <h3 className="footer-social__title">Bizi Takip Edin</h3>
            <ul className="footer-social__list">
              {socialLinks.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-social__link"
                    aria-label={`Elartek Mühendislik ${item.label}`}
                    title={item.label}
                  >
                    <SocialIcon name={item.name} size={16} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer-col footer-col--contact">
          <h2>Hızlı İletişim</h2>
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
          <h2>Hizmetlerimiz</h2>
          <ul>
            {footerServices.map((link) => (
              <li key={link.label}>
                <Link to={link.to}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col footer-col--links">
          <h2>Menü</h2>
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
