import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { company, navLinks } from '../data/site'
import Icon from './Icon'

export default function Header() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    document.body.classList.toggle('menu-open', open)
    return () => document.body.classList.remove('menu-open')
  }, [open])

  return (
    <>
      <div className="topbar">
        <div className="container topbar__inner">
          <div className="topbar__contacts">
            <a href={company.phoneHref} className="topbar__link">
              <Icon name="phone" size={14} />
              <span>{company.phone}</span>
            </a>
            <a href={company.emailHref} className="topbar__link">
              <Icon name="mail" size={15} />
              <span>{company.email}</span>
            </a>
          </div>
          <div className="topbar__tagline">{company.tagline}</div>
        </div>
      </div>

      <header className="site-header">
        <div className="container site-header__inner">
          <Link to="/" className="brand" aria-label="3A Lazer - Elartek İştirakidir - Anasayfa">
            <img className="brand__icon" src="/brand/3a-lazer-icon.png" alt="" />
            <span className="brand__stack">
              <img className="brand__wordmark" src="/brand/3a-lazer-wordmark.png" alt="3A Lazer" />
              <span className="brand__sub">
                <img className="brand__elartek" src="/assets/logo.png" alt="Elartek" />
                <span className="brand__affiliation">İştirakidir</span>
              </span>
            </span>
          </Link>

          <nav className="main-nav" aria-label="Ana menü">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) => `main-nav__link${isActive ? ' is-active' : ''}`}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <a className="btn btn--accent header-cta" href={company.phoneHref}>
            <Icon name="phone" size={14} />
            <span>Teklif</span>
          </a>

          <button
            type="button"
            className="menu-toggle"
            aria-label={open ? 'Menüyü kapat' : 'Menüyü aç'}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            <Icon name={open ? 'close' : 'menu'} size={24} />
          </button>
        </div>

        <div className={`mobile-nav${open ? ' is-open' : ''}`}>
          <div className="container mobile-nav__inner">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) => `mobile-nav__link${isActive ? ' is-active' : ''}`}
              >
                {link.label}
              </NavLink>
            ))}
            <a className="btn btn--accent mobile-nav__cta" href={company.phoneHref}>
              <Icon name="phone" size={14} />
              <span>Teklif</span>
            </a>
          </div>
        </div>
      </header>
    </>
  )
}
