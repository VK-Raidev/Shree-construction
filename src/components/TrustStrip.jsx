import { Building2, House, MapPin, Ruler } from 'lucide-react'

const highlights = [
  { Icon: House, title: 'Residential Construction', detail: 'Homes, villas & apartments' },
  { Icon: Building2, title: 'Commercial Construction', detail: 'Offices, shops & showrooms' },
  { Icon: Ruler, title: 'Planning to Finishing', detail: 'Integrated project services' },
  { Icon: MapPin, title: 'Free Site Visit', detail: 'Start with a conversation' },
]

function TrustStrip() {
  return (
    <div className="trust-strip" aria-label="Our construction services">
      <div className="container trust-strip__grid">
        {highlights.map(({ Icon, title, detail }) => (
          <div className="trust-item" key={title}>
            <span className="trust-item__icon"><Icon size={21} aria-hidden="true" /></span>
            <span>
              <strong>{title}</strong>
              <small>{detail}</small>
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default TrustStrip
