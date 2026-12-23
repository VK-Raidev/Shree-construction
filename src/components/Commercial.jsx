import { ArrowUpRight, Check } from 'lucide-react'

const buildingWork = [
  'Residential buildings and apartments',
  'Commercial buildings and offices',
  'Shops and showrooms',
  'Structural, RCC and civil work',
  'Interior and finishing work',
]

const buildingStages = [
  {
    number: '01',
    title: 'Planning & Layout',
    description: 'Architectural planning, building map and 3D elevation discussions for your proposed property.',
  },
  {
    number: '02',
    title: 'Civil & Structural Work',
    description: 'Civil, structural and RCC work as specified for the project and its agreed scope.',
  },
  {
    number: '03',
    title: 'Finishing & Handover Preparation',
    description: 'Interior and finishing activities included within the agreed project scope.',
  },
]

function Commercial() {
  return (
    <section className="section detail-section" id="building-construction">
      <div className="container">
        <div className="detail-grid">
          <img
            className="detail-image"
            src="/images/commercial-building.webp"
            alt="Contemporary commercial building exterior reference image"
            loading="lazy"
          />
          <div className="detail-copy">
            <span className="eyebrow">Residential &amp; Commercial Buildings</span>
            <h2>Building Construction Planned Around Purpose and Use.</h2>
            <p>
              Shree Ji Engineering &amp; Construction undertakes building construction
              requirements for residential and commercial properties in Lucknow and
              nearby cities. The work scope can be discussed around the site, intended
              use, design and project requirements.
            </p>
            <ul className="check-list">
              {buildingWork.map((item) => (
                <li key={item}><Check size={16} aria-hidden="true" />{item}</li>
              ))}
            </ul>
            <a className="button" href="#contact">
              Discuss a Building Project <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="building-stages">
          {buildingStages.map((stage) => (
            <article className="building-stage" key={stage.number}>
              <span>{stage.number}</span>
              <h3>{stage.title}</h3>
              <p>{stage.description}</p>
            </article>
          ))}
        </div>
        <p className="project-note">
          <strong>Project note:</strong> Structural design, drawings, approvals and
          statutory permissions should be handled by appropriately qualified
          professionals and relevant authorities for the specific project. Scope and
          responsibilities should be confirmed before construction begins.
        </p>
      </div>
    </section>
  )
}

export default Commercial
