import { projectSteps } from '../data/siteData.js'
import SectionHeading from './SectionHeading.jsx'

function Process() {
  return (
    <section className="section process-section" id="process">
      <div className="container">
        <SectionHeading
          eyebrow="How We Work"
          title="Your Project, Step by Step"
          description="A straightforward process to understand your needs and plan the next steps."
          centered
        />
        <div className="process-grid">
          {projectSteps.map((step, index) => (
            <article className="process-card" key={step.title}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Process
