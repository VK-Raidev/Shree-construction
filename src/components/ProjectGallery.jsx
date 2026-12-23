import SectionHeading from './SectionHeading.jsx'

const galleryImages = [
  {
    category: 'Residential',
    title: 'Modern Family Home',
    description: 'A residential home exterior reference image.',
    image: '/images/residential-home.webp',
    alt: 'Modern family home exterior reference photograph',
  },
  {
    category: 'Commercial',
    title: 'Commercial Building',
    description: 'A multi-storey commercial building reference image.',
    image: '/images/commercial-building.webp',
    alt: 'Modern multi-storey commercial building reference photograph',
  },
  {
    category: 'Construction',
    title: 'Building Construction',
    description: 'A building construction site reference image.',
    image: '/images/construction-site.webp',
    alt: 'Building construction site reference image',
  },
  {
    category: 'Interior',
    title: 'Interior Finishing',
    description: 'An interior finishing reference image.',
    image: '/images/interior-finishing.webp',
    alt: 'Modern interior finishing reference image',
  },
]

function ProjectGallery() {
  return (
    <section className="section gallery-section" id="projects">
      <div className="container">
        <SectionHeading
          eyebrow="Project Gallery"
          title="Ideas, Spaces & Possibilities"
          description="A visual introduction to the kinds of spaces and construction work we can help you plan."
          centered
        />
        <div className="gallery-grid">
          {galleryImages.map((item) => (
            <article className="gallery-card" key={item.title}>
              <div className="gallery-card__image">
                <img src={item.image} alt={item.alt} loading="lazy" />
                <span>{item.category}</span>
              </div>
              <div className="gallery-card__body">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
        <p className="project-note">
          <strong>Gallery note:</strong> These are representative stock/reference images,
          not photographs of completed Shree Ji projects. Your actual project
          photographs can replace or supplement them later.
        </p>
      </div>
    </section>
  )
}

export default ProjectGallery
