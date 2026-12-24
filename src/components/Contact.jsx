import { useState } from 'react'
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { business, projectTypes } from '../data/siteData.js'
import SectionHeading from './SectionHeading.jsx'

function Contact() {
  const [feedback, setFeedback] = useState('')
  const mapUrl = `https://www.google.com/maps?q=${encodeURIComponent(business.address)}&output=embed`

  function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const formData = new FormData(form)
    const message = [
      `Hello ${business.name},`,
      'I would like to request a Free Site Visit & Construction Estimate.',
      '',
      `Name: ${formData.get('name')}`,
      `Phone: ${formData.get('phone')}`,
      `Project Type: ${formData.get('project')}`,
      `Project Location: ${formData.get('location') || 'Not specified'}`,
      `Project Details: ${formData.get('details') || 'Not specified'}`,
    ].join('\n')
    const whatsappUrl = `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(message)}`
    const whatsappWindow = window.open(whatsappUrl, '_blank')

    if (!whatsappWindow) {
      setFeedback('Your browser blocked the WhatsApp window. Allow pop-ups or use the WhatsApp link below.')
      return
    }

    whatsappWindow.opener = null
    setFeedback('Your enquiry is ready in WhatsApp. Review it there and tap Send.')
  }

  return (
    <section className="section contact-section" id="contact">
      <div className="container">
        <div className="contact-grid">
          <div className="contact-intro">
            <SectionHeading eyebrow="Get in Touch" title="Let's Talk About Your Project" />
            <p>
              Share a few details and our team can connect with you to discuss your
              construction requirements.
            </p>
            <div className="contact-detail">
              <span className="icon-tile"><Phone size={20} aria-hidden="true" /></span>
              <div>
                <strong>Call Us</strong>
                <a href={`tel:${business.phone}`}>{business.phoneDisplay}</a>
              </div>
            </div>
            {business.gmail && (
              <div className="contact-detail">
                <span className="icon-tile"><Mail size={20} aria-hidden="true" /></span>
                <div>
                  <strong>Gmail</strong>
                  <span>{business.gmail}</span>
                </div>
              </div>
            )}
            <div className="contact-detail">
              <span className="icon-tile"><MapPin size={20} aria-hidden="true" /></span>
              <div>
                <strong>Visit Our Office</strong>
                <span>{business.address}</span>
              </div>
            </div>
            <div className="contact-detail">
              <span className="icon-tile"><MessageCircle size={20} aria-hidden="true" /></span>
              <div>
                <strong>WhatsApp</strong>
                <a
                  href={`https://wa.me/${business.whatsappNumber}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  Chat directly with us
                </a>
              </div>
            </div>
          </div>

          <div className="contact-form-wrap" id="enquiry">
            <h3>Request a Free Site Visit</h3>
            <p>Complete this form to send your enquiry directly through WhatsApp.</p>
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-grid">
                <div className="form-field">
                  <label htmlFor="name">Your Name *</label>
                  <input id="name" name="name" type="text" placeholder="Enter your name" autoComplete="name" required />
                </div>
                <div className="form-field">
                  <label htmlFor="phone">Phone Number *</label>
                  <input id="phone" name="phone" type="tel" inputMode="tel" placeholder="Enter phone number" autoComplete="tel" required />
                </div>
                <div className="form-field form-field--full">
                  <label htmlFor="project">Project Type *</label>
                  <select id="project" name="project" defaultValue="" required>
                    <option value="" disabled>Select project type</option>
                    {projectTypes.map((projectType) => (
                      <option key={projectType} value={projectType}>{projectType}</option>
                    ))}
                  </select>
                </div>
                <div className="form-field form-field--full">
                  <label htmlFor="location">Project Location</label>
                  <input id="location" name="location" type="text" placeholder="Area / City" autoComplete="address-level2" />
                </div>
                <div className="form-field form-field--full">
                  <label htmlFor="details">Project Details</label>
                  <textarea id="details" name="details" placeholder="Briefly describe your requirements" rows="4" />
                </div>
              </div>
              <button className="button form-submit" type="submit">
                Send Enquiry on WhatsApp <ArrowUpRight size={16} aria-hidden="true" />
              </button>
              <p className="form-hint">
                By submitting, WhatsApp will open with your enquiry message ready to send.
              </p>
              {feedback && <p className="form-feedback" role="status">{feedback}</p>}
            </form>
          </div>
        </div>

        <iframe
          className="map-frame"
          title="Map showing Shree Ji Engineering & Construction office location"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          src={mapUrl}
        />
      </div>
    </section>
  )
}

export default Contact
