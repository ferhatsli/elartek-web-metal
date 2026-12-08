import { Link, NavLink } from 'react-router-dom'
import Icon from '../components/Icon'
import { footerServices } from '../data/site'

export default function ServicePage({ page }) {
  return (
    <div className="page service-page">
      <div className="container service-layout">
        <article className="service-content">
          <div className="service-hero">
            <img src={page.image} alt={page.imageAlt ?? page.heroTitle} />
            <div className="service-hero__shade" />
            <h1>{page.heroTitle}</h1>
          </div>

          {page.heading && <h2 className="service-content__heading">{page.heading}</h2>}
          <p className="service-content__intro">{page.intro}</p>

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
