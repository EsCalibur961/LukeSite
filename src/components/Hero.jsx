import { ArrowRight, Code2, Sparkles } from 'lucide-react'
import { brand, highlights } from '../data/siteData.js'
import Button from './Button.jsx'

export default function Hero() {
  return (
    <section className="hero page-section" id="home">
      <div className="hero-content">
        <div className="section-kicker">
          <Sparkles size={16} />
          App • Web • Software Solutions
        </div>

        <h1>{brand.claim}</h1>
        <p>
          Sviluppo app mobile, siti web e software gestionali con un design premium, ottimizzati per smartphone e pensati per generare risultati concreti.
        </p>

        <div className="hero-actions">
          <Button href="#portfolio">
            Guarda il portfolio <ArrowRight size={18} />
          </Button>
          <Button href="#contatti" variant="secondary">
            Parliamo del progetto
          </Button>
        </div>

        <div className="highlight-row">
          {highlights.map((item) => (
            <div className="highlight-card" key={item.value}>
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="hero-visual" aria-hidden="true">
        <div className="hero-glow hero-glow-orange" />
        <div className="hero-glow hero-glow-silver" />
        <div className="logo-panel">
          <img src="/luke-logo-card.jpg" alt="" />
        </div>
        <div className="floating-badge badge-code">
          <Code2 size={19} />
          <span>App • Web • Admin</span>
        </div>
        <div className="floating-badge badge-brand">
          <Sparkles size={19} />
          <span>Premium identity</span>
        </div>
      </div>
    </section>
  )
}
