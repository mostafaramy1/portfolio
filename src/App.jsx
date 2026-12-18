import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Work from './components/Work.jsx'
import Path from './components/Path.jsx'
import Skills from './components/Skills.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import { useReveal } from './hooks.js'

export default function App() {
  useReveal()
  return (
    <>
      <a className="skip" href="#work">Skip to content</a>
      <Nav />
      <main>
        <Hero />
        <Work />
        <Path />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
