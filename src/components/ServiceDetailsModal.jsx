import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react'

function ServiceDetailsModal({ service, closing, onClose, onNavigate }) {
  const [visible, setVisible] = useState(false)
  const dialogRef = useRef(null)
  const closeButtonRef = useRef(null)

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setVisible(true))
    closeButtonRef.current?.focus()

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }

      if (event.key === 'ArrowLeft') {
        event.preventDefault()
        onNavigate(-1)
        return
      }

      if (event.key === 'ArrowRight') {
        event.preventDefault()
        onNavigate(1)
        return
      }

      if (event.key !== 'Tab') return

      const focusableElements = dialogRef.current?.querySelectorAll(
        'button:not(:disabled), a[href], [tabindex]:not([tabindex="-1"])',
      )
      if (!focusableElements?.length) return

      const firstElement = focusableElements[0]
      const lastElement = focusableElements[focusableElements.length - 1]

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault()
        lastElement.focus()
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault()
        firstElement.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      window.cancelAnimationFrame(frame)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [onClose])

  const overlayClassName = [
    'service-modal-overlay',
    visible ? 'service-modal-overlay--visible' : '',
    closing ? 'service-modal-overlay--closing' : '',
  ]
    .filter(Boolean)
    .join(' ')

  const dialogClassName = [
    'service-modal',
    visible ? 'service-modal--visible' : '',
    closing ? 'service-modal--closing' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div
      className={overlayClassName}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <section
        className={dialogClassName}
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="service-dialog-title"
        aria-describedby="service-dialog-description"
      >
        <div className="service-modal__photo">
          <img key={service.number} src={service.image} alt={service.imageAlt} />
          <button
            className="service-modal__close"
            type="button"
            aria-label="Close service details and return to the page"
            ref={closeButtonRef}
            onClick={onClose}
          >
            <X size={20} aria-hidden="true" />
          </button>
          <button
            className="service-modal__nav service-modal__nav--previous"
            type="button"
            aria-label="View previous service"
            onClick={() => onNavigate(-1)}
          >
            <ArrowLeft size={22} aria-hidden="true" />
          </button>
          <button
            className="service-modal__nav service-modal__nav--next"
            type="button"
            aria-label="View next service"
            onClick={() => onNavigate(1)}
          >
            <ArrowRight size={22} aria-hidden="true" />
          </button>
        </div>
        <div className="service-modal__content">
          <span className="service-modal__eyebrow">Service {service.number}</span>
          <h2 id="service-dialog-title">{service.title}</h2>
          <p id="service-dialog-description">{service.description}</p>
          <a
            className="button service-modal__cta"
            href="#contact"
            onClick={(event) => {
              event.preventDefault()
              onClose({ scrollTo: 'contact' })
            }}
          >
            Discuss Your Project <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </section>
    </div>
  )
}

export default ServiceDetailsModal
