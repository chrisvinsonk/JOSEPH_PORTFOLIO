import './App.css'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Impact from './components/Impact'
import About from './components/About'
import Career from './components/Career'
import Ecosystem from './components/Ecosystem'
import Pharma from './components/Pharma'
import GlobalDelivery from './components/GlobalDelivery'
import Education from './components/Education'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="app">
      <Nav />
      <Hero />
      <Impact />
      <About />
      <Career />
      <Ecosystem />
      <Pharma />
      <GlobalDelivery />
      <Education />
      <Contact />
      <Footer />
    </div>
  )
}
