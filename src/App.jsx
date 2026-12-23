import { useCallback, useEffect, useRef, useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import TrustStrip from './components/TrustStrip.jsx'
import About from './components/About.jsx'
import Services from './components/Services.jsx'
import Expertise from './components/Expertise.jsx'
import Residential from './components/Residential.jsx'
import Commercial from './components/Commercial.jsx'
import ProjectGallery from './components/ProjectGallery.jsx'
import BeforeAfter from './components/BeforeAfter.jsx'
import WhyChooseUs from './components/WhyChooseUs.jsx'
import Process from './components/Process.jsx'
import FAQ from './components/FAQ.jsx'
import CTA from './components/CTA.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import ServiceDetailsModal from './components/ServiceDetailsModal.jsx'
import { serviceItems } from './data/siteData.js'
import './App.css'

function App() {
  const [activeService, setActiveService] = useState(null)
  const [isClosing, setIsClosing] = useState(false)
  const isClosingRef = useRef(false)
  const closeTimerRef = useRef(null)
  const serviceOpenerRef = useRef(null)

  const handleOpenService = useCallback((service, opener) => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current)
      closeTimerRef.current = null
    }
    isClosingRef.current = false
    setIsClosing(false)
    serviceOpenerRef.current = opener
    setActiveService(service)
  }, [])

  const handleNavigateService = useCallback((direction) => {
    setActiveService((currentService) => {
      if (!currentService) return currentService

      const currentIndex = Number(currentService.number) - 1
      const nextIndex = (currentIndex + direction + serviceItems.length) % serviceItems.length
      return {
        ...serviceItems[nextIndex],
        number: String(nextIndex + 1).padStart(2, '0'),
      }
    })
  }, [])

  const handleCloseService = useCallback((options = {}) => {
    if (isClosingRef.current) return

    isClosingRef.current = true
    setIsClosing(true)

    function finishClosing() {
      setActiveService(null)
      setIsClosing(false)
      isClosingRef.current = false
      closeTimerRef.current = null
      window.requestAnimationFrame(() => {
        if (options.scrollTo) {
          const target = document.getElementById(options.scrollTo)
          if (!target) return

          window.history.pushState(null, '', `#${options.scrollTo}`)
          const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
          target.scrollIntoView({
            behavior: prefersReducedMotion ? 'auto' : 'smooth',
          })
          return
        }

        serviceOpenerRef.current?.focus()
      })
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      finishClosing()
      return
    }

    closeTimerRef.current = window.setTimeout(finishClosing, 620)
  }, [])

  useEffect(() => {
    if (!activeService) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [activeService])

  useEffect(() => () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current)
    }
  }, [])

  return (
    <>
      <div
        className={`site-content${activeService ? ' site-content--blurred' : ''}`}
        aria-hidden={activeService ? 'true' : undefined}
        inert={Boolean(activeService)}
      >
        <Navbar />
        <main>
          <Hero />
          <TrustStrip />
          <About />
          <Services onServiceSelect={handleOpenService} />
          <Expertise />
          <Residential />
          <Commercial />
          <ProjectGallery />
          <BeforeAfter />
          <WhyChooseUs />
          <Process />
          <FAQ />
          <CTA />
          <Contact />
        </main>
        <Footer />
      </div>
      {activeService && (
        <ServiceDetailsModal
          service={activeService}
          closing={isClosing}
          onClose={handleCloseService}
          onNavigate={handleNavigateService}
        />
      )}
    </>
  )
}

export default App
