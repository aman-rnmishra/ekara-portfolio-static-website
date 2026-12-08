import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { CTA } from '../content'

const navLinks = [
  { to: '/business-owners', label: 'Business owners' },
  { to: '/ca-partners', label: 'CA partners' },
  { to: '/investors', label: 'Investors' },
  { to: '/contact', label: 'Contact' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  return (
    <header className={scrolled ? 'header scrolled' : 'header'}>
      <nav className="nav container" aria-label="Primary">
        <Link to="/" className="nav__logo" onClick={() => setMenuOpen(false)}>
          <img src="/company-logo.png" alt="Ekara Financials" className="logo-img" width="400" height="267" />
        </Link>
        <ul className="nav__menu nav__menu--desktop">
          {navLinks.map(({ to, label }) => (
            <li key={to}>
              <NavLink to={to} className="nav__link">
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
        <Link to="/contact#book" className="btn btn--primary nav__cta">
          {CTA.default}
        </Link>
        <button
          type="button"
          className={menuOpen ? 'nav__toggle active' : 'nav__toggle'}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </nav>
      {menuOpen && (
        <button type="button" className="nav__backdrop" aria-label="Close menu" onClick={() => setMenuOpen(false)} />
      )}
      <div className={menuOpen ? 'nav__sheet is-open' : 'nav__sheet'} id="mobile-menu" aria-hidden={!menuOpen}>
        <ul>
          {navLinks.map(({ to, label }) => (
            <li key={to}>
              <NavLink to={to} className="nav__link" onClick={() => setMenuOpen(false)}>
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
        <Link to="/contact#book" className="btn btn--primary" onClick={() => setMenuOpen(false)}>
          {CTA.default}
        </Link>
      </div>
    </header>
  )
}
