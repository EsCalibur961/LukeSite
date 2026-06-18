import { useEffect, useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import PortfolioPage from './pages/PortfolioPage.jsx'
import ServicesPage from './pages/ServicesPage.jsx'
import ContactPage from './pages/ContactPage.jsx'

const routes = {
  '#/': Home,
  '#/portfolio': PortfolioPage,
  '#/servizi': ServicesPage,
  '#/contatti': ContactPage,
}

export default function App() {
  const [route, setRoute] = useState(window.location.hash || '#/')

  useEffect(() => {
    if (!window.location.hash) {
      window.location.hash = '#/'
    }

    const handleHashChange = () => {
      setRoute(window.location.hash || '#/')
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  const Page = routes[route] || Home

  return (
    <main>
      <div className="background" />
      <Navbar />
      <Page />
      <Footer />
    </main>
  )
}
