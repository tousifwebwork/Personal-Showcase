import React, { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import Landing from './pages/Landing'
import Navbar from './components/Navbar'
import HomeSection from './pages/HomeSection'
import AboutSection from './pages/AboutSection'
import ExperienceSection from './pages/ExperienceSection'
import Footer from './components/Footer'
import Services from './pages/Services'

gsap.registerPlugin(ScrollTrigger)

const App = () => {
  useEffect(() => {
    const lenis = new Lenis({
      smoothWheel: true,
      smoothTouch: false,
      duration: 1.1,
      lerp: 0.08,
    })

    const onScroll = () => ScrollTrigger.update()
    lenis.on('scroll', onScroll)

    const raf = (time) => {
      lenis.raf(time * 1000)
    }

    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(raf)
      lenis.off('scroll', onScroll)
      lenis.destroy()
    }
  }, [])

  const handleOpenContact = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="min-h-screen bg-white text-black">
      <Navbar onOpenContact={handleOpenContact} />
      <Landing>
        <HomeSection onOpenContact={handleOpenContact} />
        <Services />
        <AboutSection onOpenContact={handleOpenContact} />
        <ExperienceSection />
        <Footer />
      </Landing>
    </div>
  )
}

export default App