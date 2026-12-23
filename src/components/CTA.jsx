import { ArrowUpRight } from 'lucide-react'

function CTA() {
  return (
    <section className="cta-band" aria-label="Request a site visit">
      <div className="container cta-band__inner">
        <div>
          <h2>Planning to Build Your Dream Property?</h2>
          <p>Get a Free Site Visit &amp; Construction Estimate!</p>
        </div>
        <a className="button button--dark" href="#contact">
          Book Free Site Visit <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>
    </section>
  )
}

export default CTA
