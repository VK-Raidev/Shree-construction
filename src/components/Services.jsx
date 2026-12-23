import {
  Blocks,
  Building2,
  DraftingCompass,
  Hammer,
  House,
  Layers3,
  Paintbrush,
  RefreshCw,
  ArrowUpRight,
} from 'lucide-react'
import { serviceItems } from '../data/siteData.js'
import SectionHeading from './SectionHeading.jsx'

const serviceIcons = [
  DraftingCompass,
  Paintbrush,
  Layers3,
  House,
  Hammer,
  Building2,
  Blocks,
  RefreshCw,
]

function Services({ onServiceSelect }) {
  return (
    <section className="section services-section" id="services">
      <div className="container">
        <SectionHeading
          eyebrow="What We Do"
          title="Complete Construction Services"
          description="Practical support for every stage of your project, from the first drawing to the final finish."
          centered
        />
        <div className="service-grid">
          {serviceItems.map((service, index) => {
            const Icon = serviceIcons[index]
            return (
              <button
                className="service-card"
                key={service.title}
                type="button"
                aria-haspopup="dialog"
                aria-label={`View details for ${service.title}`}
                onClick={(event) => onServiceSelect(
                  { ...service, number: String(index + 1).padStart(2, '0') },
                  event.currentTarget,
                )}
              >
                <span className="service-card__number">{String(index + 1).padStart(2, '0')}</span>
                <span className="icon-tile"><Icon size={23} aria-hidden="true" /></span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <span className="service-card__action">
                  View Details <ArrowUpRight size={15} aria-hidden="true" />
                </span>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Services
