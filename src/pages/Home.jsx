import Hero from '../components/Hero.jsx'
import Services from '../components/Services.jsx'
import Portfolio from '../components/Portfolio.jsx'
import Process from '../components/Process.jsx'
import Contact from '../components/Contact.jsx'
import About from '../components/About.jsx'

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <Portfolio />
      <About />
      <Process />
      <Contact />
    </>
  )
}
