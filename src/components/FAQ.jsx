import { projectFaqs } from '../data/siteData.js'
import SectionHeading from './SectionHeading.jsx'

function FAQ() {
  return (
    <section className="section faq-section" id="faqs">
      <div className="container faq-container">
        <SectionHeading
          eyebrow="Helpful Information"
          title="Frequently Asked Questions"
          description="Quick answers about services, coverage and getting started."
          centered
        />
        <div className="faq-list">
          {projectFaqs.map((faq) => (
            <details className="faq-item" key={faq.question}>
              <summary>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FAQ
