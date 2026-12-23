import { ArrowUpRight, Check } from 'lucide-react'
import SectionHeading from './SectionHeading.jsx'

const strengths = [
  'Residential & commercial work',
  'Turnkey construction solutions',
  'Planning, maps & 3D elevation',
  'Renovation & interior finishing',
]

function About() {
  return (
    <section className="section about-section" id="about">
      <div className="container about-grid">
        <div className="about-visual">
          <img
            className="about-visual__main"
            src="/images/construction-site.webp"
            alt="Construction team working on a building site"
            loading="lazy"
          />
          <img
            className="about-visual__detail"
            src="/images/architectural-plans.webp"
            alt="Residential floor plan and architectural design"
            loading="lazy"
          />
          <div className="about-visual__badge">
            <strong>5+</strong>
            <span>Years in construction</span>
          </div>
        </div>

        <div className="about-copy">
          <SectionHeading eyebrow="About Shree Ji" title="Building with purpose. Creating with care." />
          <p>
            Shree Ji Engineering &amp; Construction is a Lucknow-based construction company
            serving residential and commercial clients across Lucknow and nearby cities.
            With 5 years of experience, we support projects from planning and structural
            work to interiors and finishing.
          </p>
          <p>
            Our approach is centred on understanding each client&apos;s requirements,
            defining the scope clearly and coordinating the work with care at every stage.
          </p>
          <ul className="check-list">
            {strengths.map((strength) => (
              <li key={strength}><Check size={16} aria-hidden="true" />{strength}</li>
            ))}
          </ul>
          <a className="button" href="#contact">
            Discuss Your Project <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}

export default About
