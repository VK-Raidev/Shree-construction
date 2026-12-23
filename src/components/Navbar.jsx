import { useState } from 'react'
import { ArrowUpRight, Menu, Phone, X } from 'lucide-react'
import { business, navigationLinks } from '../data/siteData.js'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <>
      <div className="topbar">
        <div className="container topbar__inner">
          <div className="topbar__location">
            <span>{business.city}</span>
            <span>Serving {business.serviceArea}</span>
          </div>
          <a className="topbar__phone" href={`tel:${business.phone}`}>
            <Phone size={14} aria-hidden="true" />
            <span>Call us: {business.phoneDisplay}</span>
          </a>
        </div>
      </div>

      <header className="site-header">
        <div className="container navbar">
          <a className="brand" href="#home" onClick={closeMenu} aria-label={`${business.name} home`}>
            <img className="brand__logo" src="/images/shree-ji-logo.webp" alt="" />
            <span className="brand__copy">
              <strong>SHREE JI</strong>
              <span>ENGINEERING &amp; CONSTRUCTION</span>
            </span>
          </a>

          <nav
            className={`nav-links${menuOpen ? ' nav-links--open' : ''}`}
            id="primary-navigation"
            aria-label="Main navigation"
          >
            {navigationLinks.map((link) => (
              <a key={link.href} href={link.href} onClick={closeMenu}>
                {link.label}
              </a>
            ))}
          </nav>

          <a className="button nav-cta" href="#contact">
            Get Free Estimate <ArrowUpRight size={16} aria-hidden="true" />
          </a>

          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
            <span className="visually-hidden">{menuOpen ? 'Close menu' : 'Open menu'}</span>
          </button>
        </div>
      </header>
    </>
  )
}

export default Navbar
