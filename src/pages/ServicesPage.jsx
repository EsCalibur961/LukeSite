import { ArrowLeft } from 'lucide-react'
import { services } from '../data/siteData.js'
import Button from '../components/Button.jsx'
import SectionHeading from '../components/SectionHeading.jsx'

export default function ServicesPage() {
  return (
    <section className="section page-section page-detail" id="servizi-page">
      <a className="back-link" href="#/">
        <ArrowLeft size={18} /> Torna alla Home
      </a>

      <SectionHeading
        label="Servizi"
        title="Soluzioni digitali complete, dalla strategia alla pubblicazione."
        text="Ogni servizio è pensato per costruire un prodotto ordinato, professionale e realmente utile."
      />

      <div className="service-grid">
        {services.map((service) => {
          const Icon = service.icon
          return (
            <article className="card service-card" key={service.title}>
              <div className="card-icon"><Icon size={24} /></div>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
              <p>
                Analizzo il flusso, progetto l'interfaccia e sviluppo una soluzione pensata
                per essere chiara, veloce e pronta all'utilizzo.
              </p>
            </article>
          )
        })}
      </div>

      <div className="page-cta">
        <h2>Hai bisogno di una soluzione su misura?</h2>
        <p>Raccontami cosa vuoi creare e costruiamo la struttura giusta.</p>
        <Button href="#/contatti">Richiedi informazioni</Button>
      </div>
    </section>
  )
}
