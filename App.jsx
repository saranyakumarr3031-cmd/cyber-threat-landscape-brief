import Navbar from './Navbar'
import Hero from './Hero'
import Threats from './Threats'
import Cases from './Cases'
import Protection from './Protection'
import Poster from './Poster'
import References from './References'
import About from './About'
import Footer from './Footer'

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Threats />
        <Cases />
        <Protection />
        <Poster />
        <References />
        <About />
      </main>
      <Footer />
    </div>
  )
}
