import { Link, NavLink } from 'react-router-dom'
import Icon from '../components/Icon'
import { footerServices, imageSizes, servicePages } from '../data/site'

export default function ServicePage({ page }) {
  return (
    <div className="page service-page">
      <div className="container service-layout">
        <article className="service-content">
          <nav className="breadcrumb" aria-label="Sayfa konumu">
            <Link to="/">Anasayfa</Link>
            <Icon name="chevron-right" size={13} />
            <span aria-current="page">{page.heroTitle}</span>
          </nav>

          <div className="service-hero">
            <img
              src={page.image}
              alt={page.imageAlt ?? page.heroTitle}
              width={imageSizes[page.image]?.[0]}
              height={imageSizes[page.image]?.[1]}
              fetchPriority="high"
            />
            <div className="service-hero__shade" />
            <h1>{page.heroTitle}</h1>
          </div>

          {page.heading && <h2 className="service-content__heading">{page.heading}</h2>}
          <p className="service-content__intro">{page.intro}</p>

          {page.specs && (
            <section className="service-content__section">
              <h3>Teknik Bilgiler</h3>
              <table className="spec-table">
                <tbody>
                  {page.specs.map(([label, value]) => (
                    <tr key={label}>
                      <th scope="row">{label}</th>
                      <td>{value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          )}

          {page.sections.map((section) => (
            <section key={section.title} className="service-content__section">
              <h3>{section.title}</h3>
              {section.text && <p>{section.text}</p>}
              {section.items && (
                <ul className={`service-list${section.tight ? ' service-list--tight' : ''}`}>
                  {section.items.map((item) => (
                    <li key={item.lead}>
                      <strong>{item.lead}</strong> {item.text}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <p className="service-content__closing">{page.closing}</p>
          <Link to="/iletisim" className="btn btn--primary service-content__cta">
            <span>Teklif Alın</span>
            <Icon name="arrow-right" size={15} />
          </Link>

          <section className="service-content__section related-services">
            <h3>Diğer Hizmetlerimiz</h3>
            <ul>
              {Object.values(servicePages)
                .filter((other) => other.path !== page.path)
                .map((other) => (
                  <li key={other.path}>
                    <Link to={other.path}>{other.heroTitle}</Link>
                  </li>
                ))}
              <li>
                <Link to="/makina-parkurumuz">Makine Parkurumuz</Link>
              </li>
            </ul>
          </section>
        </article>

        <aside className="service-sidebar">
          <div className="service-sidebar__inner">
            <div className="service-sidebar__title">{page.sidebarTitle}</div>
            <nav className="sidebar-menu" aria-label="Sayfa menüsü">
              {footerServices.map((link) => (
                <NavLink
                  key={link.label}
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) => (isActive ? 'is-active' : undefined)}
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>
            <div className="sidebar-actions">
              <Link to="/hakkimizda" className="btn btn--accent btn--block">
                Hakkımızda
              </Link>
              <Link to="/iletisim" className="btn btn--accent btn--block">
                İletişim
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}
