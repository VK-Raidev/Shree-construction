import {
  BadgeCheck,
  Building2,
  ClipboardCheck,
  MapPin,
  Ruler,
  Sparkles,
} from 'lucide-react'
import SectionHeading from './SectionHeading.jsx'

const reasons = [
  {
    Icon: BadgeCheck,
    title: '5 Years of Experience',
    description: 'Experience in construction and related project services.',
  },
  {
    Icon: Building2,
    title: 'Residential & Commercial',
    description: 'Support for homes, apartments, offices, shops and showrooms.',
  },
  {
    Icon: Ruler,
    title: 'Services Under One Roof',
    description: 'Planning, civil work, RCC, renovation and finishing services.',
  },
  {
    Icon: MapPin,
    title: 'Local Service Area',
    description: 'Based in Lucknow and serving nearby cities.',
  },
  {
    Icon: ClipboardCheck,
    title: 'Clear Project Scope',
    description: 'Discuss work items, inclusions and responsibilities before proceeding.',
  },
  {
    Icon: Sparkles,
    title: 'Free Site Visit & Estimate',
    description: 'Start with a site visit and discuss the estimate for your project.',
  },
]

function WhyChooseUs() {
  return (
    <section className="section why-section" id="why-us">
      <div className="container">
        <SectionHeading
          eyebrow="Why Shree Ji"
          title="A Clear, Considered Approach to Construction"
          description="We bring connected services and practical project coordination to your construction journey."
          centered
          light
        />
        <div className="why-grid">
          {reasons.map(({ Icon, title, description }) => (
            <article className="why-card" key={title}>
              <span className="icon-tile icon-tile--dark"><Icon size={22} aria-hidden="true" /></span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default WhyChooseUs
