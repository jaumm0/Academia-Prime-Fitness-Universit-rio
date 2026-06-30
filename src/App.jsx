import useReveal from './useReveal'
import Hero from './components/Hero'
import InfoRapida from './components/InfoRapida'
import About from './components/About'
import Benefits from './components/Benefits'
import Plans from './components/Plans'
import Testimonials from './components/Testimonials'
import Gallery from './components/Gallery'
import CTA from './components/CTA'
import Footer from './components/Footer'

export default function App() {
  useReveal()

  return (
    <div className="min-h-screen bg-offwhite text-escuro font-corpo">
      <Hero />
      <InfoRapida />
      <About />
      <Benefits />
      <Plans />
      <Testimonials />
      <Gallery />
      <CTA />
      <Footer />
    </div>
  )
}