function SectionHeading({ eyebrow, title, description, centered = false, light = false }) {
  const className = [
    'section-heading',
    centered ? 'section-heading--center' : '',
    light ? 'section-heading--light' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={className}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  )
}

export default SectionHeading
