import { ArrowUpRight, Check } from 'lucide-react'

const residentialWork = [
  'Independent houses and family homes',
  'Duplex homes and villas',
  'Residential floors and apartments',
  'Renovation, extension and finishing work',
]

function Residential() {
  return (
    <section className="section detail-section detail-section--soft" id="house-construction">
      <div className="container detail-grid">
        <div className="detail-copy">
          <span className="eyebrow">Residential Projects</span>
          <h2>Build a Home Around the Way You Want to Live.</h2>
          <p>
            Planning a new home is a major decision. Shree Ji Engineering &amp; Construction
            supports residential construction requirements in Lucknow and nearby cities,
            with services that can be discussed from planning and civil work through
            structural work, RCC, interiors and finishing.
          </p>
          <p>
            Every site and family requirement is different. The project scope, design
            inputs and estimate should be discussed around the specific property before
            work begins.
          </p>
          <ul className="check-list">
            {residentialWork.map((item) => (
              <li key={item}><Check size={16} aria-hidden="true" />{item}</li>
            ))}
          </ul>
          <a className="button" href="#contact">
            Request a Free Site Visit <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
        <img
          className="detail-image"
          src="/images/residential-home.webp"
          alt="Modern residential home exterior reference image"
          loading="lazy"
        />
      </div>
    </section>
  )
}

export default Residential
