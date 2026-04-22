import { useEffect } from 'react'
import Lenis from '@studio-freight/lenis'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import StatsCounter from '../components/StatsCounter'
import Plans from '../components/Plans'
import JoinForm from '../components/JoinForm'
import Trainers from '../components/Trainers'
import Gallery from '../components/Gallery'
import Testimonials from '../components/Testimonials'
import BMICalculator from '../components/BMICalculator'
import Contact from '../components/Contact'
import Footer from '../components/Footer'
import WhatsAppButton from '../components/WhatsAppButton'
import ScrollProgress from '../components/ScrollProgress'

export default function Home() {
  // ── Lenis buttery smooth scroll ──────────────────────────────────
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.85,
      touchMultiplier: 1.6,
    })

    window.__lenis = lenis

    let rafId
    const raf = (time) => { lenis.raf(time); rafId = requestAnimationFrame(raf) }
    rafId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
      window.__lenis = null
    }
  }, [])

  return (
    <div className="min-h-screen bg-dark">
      <ScrollProgress />
      <Navbar />
      <Hero />
      <StatsCounter />
      <Plans />
      <JoinForm />
      <Trainers />
      <Gallery />
      <Testimonials />
      <BMICalculator />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </div>
  )
}
