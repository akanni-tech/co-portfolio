import { useState, useEffect } from 'react'
import { AnimatePresence } from 'motion/react'
import Navbar from './components/Navbar'
import PageLoader from './components/PageLoader'
import HeroSection from './components/HeroSection'
import Services from './components/Services'
import WhiteLabelShowcase from './components/WhiteLabelShowcase'
import Process from './components/Process'
import WhyAkanni from './components/WhyAkanni'
import Testimonials from './components/Testimonials'
import TechStack from './components/TechStack'
import CTASection from './components/CTASection'
import Contact from './components/Contact'
import { Footer } from './components/Footer'
import { ScrollProgress } from './components/ScrollAnimations'
import CaseStudies from './components/CaseStudies'


function App() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2400)
    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      <AnimatePresence>
        {isLoading && <PageLoader />}
      </AnimatePresence>
    <div className='min-h-screen bg-[#FEFAE0] relative'>
      {/* Global Scroll Progress Bar */}
      <ScrollProgress />
      
      {/* Navbar */}
      <Navbar />
      
      {/* Main Content */}
      <main>
        <HeroSection />
        <Services />
        <WhiteLabelShowcase />
        <Process />
        <WhyAkanni />
        <CaseStudies />
        <Testimonials />
        <TechStack />
        <CTASection />
        <Contact />
      </main>
      
      {/* Footer */}
      <Footer />
    </div>
    </>
  )
}

export default App
