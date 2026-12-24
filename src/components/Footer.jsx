import {
  ArrowUpRight,
  Facebook,
  Instagram,
  Mail,
  MessageCircle,
} from 'lucide-react'
import { business, navigationLinks } from '../data/siteData.js'

function XIcon({ size = 25, ...props }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3L12 14.7 5.6 22H2.5l7.3-8.4L1 2h6.5l4.4 6.7L18.9 2Zm-1.1 18h1.7L6.5 3.9H4.7L17.8 20Z" />
    </svg>
  )
}

const contactChannels = [
  { label: 'WhatsApp', key: 'whatsapp', Icon: MessageCircle, opensNewTab: true },
  { label: 'Instagram', key: 'instagram', Icon: Instagram, opensNewTab: true },
  { label: 'Twitter', key: 'twitter', Icon: XIcon, opensNewTab: true },
  { label: 'Facebook', key: 'facebook', Icon: Facebook, opensNewTab: true },
  { label: 'Gmail', key: 'gmail', Icon: Mail, opensNewTab: false },
]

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
                {business.gmail && <span>{business.gmail}</span>}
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
      <div className="social-float" role="group" aria-label="Contact us">
        {contactChannels.map(({ label, key, Icon, opensNewTab }) => {
          const href = key === 'gmail'
            ? '#enquiry'
            : business.contactLinks[key]
              || (key === 'whatsapp'
              ? `https://wa.me/${business.whatsappNumber}?text=${whatsappMessage}`
              : undefined)
          const className = `social-float__link social-float__link--${key}${href ? '' : ' social-float__link--unconfigured'}`

          return href ? (
            <a
              key={key}
              className={className}
              href={href}
              target={opensNewTab ? '_blank' : undefined}
              rel={opensNewTab ? 'noreferrer' : undefined}
              aria-label={label}
            >
              <Icon size={25} aria-hidden="true" />
            </a>
          ) : (
            <span key={key} className={className} aria-label={`${label} link not configured`}>
              <Icon size={25} aria-hidden="true" />
            </span>
          )
        })}
      </div>
    </>
  )
}

export default Footer
