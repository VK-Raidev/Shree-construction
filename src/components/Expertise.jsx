import { ArrowUpRight } from 'lucide-react'
import SectionHeading from './SectionHeading.jsx'

const constructionTypes = [
  {
    number: '01 / Residential',
    title: 'Homes Made for Living',
    description: 'Individual houses, villas, duplex homes, apartments and residential buildings.',
    link: 'Explore house construction',
    href: '#house-construction',
    image: '/images/residential-home.webp',
    alt: 'Modern residential home exterior reference image',
  },
  {
    number: '02 / Commercial',
    title: 'Spaces Built for Business',
    description: 'Offices, shops, showrooms and other commercial building projects.',
    link: 'Explore building construction',
    href: '#building-construction',
    image: '/images/commercial-building.webp',
    alt: 'Modern commercial building exterior reference image',
  },
]

function Expertise() {
  return (
    <section className="section expertise-section" id="construction-types">
      <div className="container">
        <SectionHeading
          eyebrow="Our Expertise"
          title="Construction for Every Kind of Space"
          description="Whether you are building for living or business, we can discuss the scope and requirements for your property."
        />
        <div className="expertise-grid">
          {constructionTypes.map((type) => (
            <article className="expertise-card" key={type.number}>
              <img src={type.image} alt={type.alt} loading="lazy" />
              <div className="expertise-card__content">
                <span>{type.number}</span>
                <h3>{type.title}</h3>
                <p>{type.description}</p>
                <a href={type.href}>
                  {type.link} <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Expertise
