import { ArrowUpRight, MessageCircle } from 'lucide-react'
import { business, navigationLinks } from '../data/siteData.js'

const footerLinks = [
  { label: 'House Construction', href: '#house-construction' },
  { label: 'Building Construction', href: '#building-construction' },
  { label: 'Project Gallery', href: '#projects' },
  { label: 'Before & After', href: '#before-after' },
  { label: 'Why Choose Us', href: '#why-us' },
  { label: 'FAQs', href: '#faqs' },
]

function Footer() {
  const whatsappMessage = encodeURIComponent(
    'Hello Shree Ji Engineering & Construction, I would like to discuss a project.',
  )

  return (
    <>
      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-about">
              <a className="footer-brand" href="#home">
                <img src="/images/shree-ji-logo.webp" alt="" loading="lazy" />
                <span>
                  <strong>SHREE JI</strong>
                  <small>ENGINEERING &amp; CONSTRUCTION</small>
                </span>
              </a>
              <p>
                Residential and commercial construction services in Lucknow and nearby
                cities. Building your dreams with quality, trust and excellence.
              </p>
            </div>
            <div className="footer-column">
              <h2>Explore</h2>
              <div className="footer-links">
                {navigationLinks.map((link) => (
                  <a key={link.href} href={link.href}>{link.label}</a>
                ))}
                {footerLinks.map((link) => (
                  <a key={link.href} href={link.href}>{link.label}</a>
                ))}
              </div>
            </div>
            <div className="footer-column">
              <h2>Contact</h2>
              <div className="footer-links">
                <a href={`tel:${business.phone}`}>{business.phoneDisplay}</a>
                <span>{business.address}</span>
                <a
                  href={`https://wa.me/${business.whatsappNumber}?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  WhatsApp Us <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} {business.name}. All rights reserved.</span>
            <span>Lucknow, Uttar Pradesh, India</span>
          </div>
        </div>
      </footer>

      <div className="mobile-quick-links">
        <a href={`tel:${business.phone}`}>Call Now</a>
        <a
          href={`https://wa.me/${business.whatsappNumber}`}
          target="_blank"
          rel="noreferrer"
        >
          <MessageCircle size={17} aria-hidden="true" /> WhatsApp
        </a>
      </div>
      <a
        className="whatsapp-float"
        href={`https://wa.me/${business.whatsappNumber}?text=${whatsappMessage}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with Shree Ji on WhatsApp"
      >
        <MessageCircle size={25} aria-hidden="true" />
      </a>
    </>
  )
}

export default Footer
