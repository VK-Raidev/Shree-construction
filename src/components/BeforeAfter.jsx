import { Camera, ImagePlus } from 'lucide-react'
import SectionHeading from './SectionHeading.jsx'

function BeforeAfter() {
  return (
    <section className="section before-after-section" id="before-after">
      <div className="container">
        <SectionHeading
          eyebrow="Real Project Stories"
          title="Before & After Project Gallery"
          description="This section is reserved for original Shree Ji project photographs. Genuine transformations will be added when you share your site photos."
          centered
        />
        <div className="before-after-grid">
          <div className="photo-placeholder">
            <Camera size={30} aria-hidden="true" />
            <strong>Before – Original Site Photo</strong>
            <span>Your genuine project photograph will be placed here.</span>
          </div>
          <div className="photo-placeholder">
            <ImagePlus size={30} aria-hidden="true" />
            <strong>After – Completed Work Photo</strong>
            <span>The matching completed-project photo will be placed here.</span>
          </div>
        </div>
        <p className="project-note">
          <strong>Photo policy:</strong> No stock image is presented as proof of
          completed company work. Only your original project photographs will be used
          in this Before &amp; After gallery.
        </p>
      </div>
    </section>
  )
}

export default BeforeAfter
