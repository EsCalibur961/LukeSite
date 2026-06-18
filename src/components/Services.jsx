import { services } from '../data/siteData.js'
import SectionHeading from './SectionHeading.jsx'

export default function Services() {
  return (
    <section className="section page-section" id="servizi">
      <SectionHeading
        label="Servizi"
        title="Soluzioni digitali complete per costruire, lanciare e far crescere il tuo progetto."
        text="Dalla struttura iniziale fino alla pubblicazione: design, sviluppo, organizzazione e cura dei dettagli."
      />

      <div className="service-grid">
        {services.map((service) => {
          const Icon = service.icon
          return (
            <article className="card service-card" key={service.title}>
              <div className="card-icon"><Icon size={24} /></div>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
            </article>
          )
        })}
      </div>
    </section>
  )
}
