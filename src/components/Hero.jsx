import { ArrowUpRight, Check } from 'lucide-react'

function Hero() {
  return (
    <section className="hero" id="home">
      <img
        className="hero__image"
        src="/images/residential-home.webp"
        alt=""
        fetchPriority="high"
      />
      <div className="container hero__container">
        <div className="hero__content">
          <span className="eyebrow">Engineering · Construction · Design</span>
          <h1>
            Building Your Dreams with <em>Quality, Trust &amp; Excellence.</em>
          </h1>
          <p className="hero__lead">
            From a family home to a commercial building, we bring construction planning,
            civil engineering and finishing services together under one roof.
          </p>
          <div className="hero__actions">
            <a className="button" href="#contact">
              Book Free Site Visit <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <a className="button button--outline" href="#services">
              Explore Our Services
            </a>
          </div>
          <ul className="hero__points">
            <li><Check size={16} aria-hidden="true" />Residential &amp; Commercial Projects</li>
            <li><Check size={16} aria-hidden="true" />Complete Turnkey Solutions</li>
            <li><Check size={16} aria-hidden="true" />Lucknow &amp; Nearby Cities</li>
          </ul>
        </div>
      </div>
      <div className="hero__stamp">
        <strong>5+</strong>
        <span>Years of experience</span>
      </div>
    </section>
  )
}

export default Hero
