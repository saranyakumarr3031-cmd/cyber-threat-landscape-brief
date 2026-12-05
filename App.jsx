import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Threats from './components/Threats'
import Cases from './components/Cases'
import Protection from './components/Protection'
import Poster from './components/Poster'
import References from './components/References'
import About from './components/About'
import Footer from './components/Footer'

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
