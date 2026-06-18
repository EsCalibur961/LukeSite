import { steps } from '../data/siteData.js'
import SectionHeading from './SectionHeading.jsx'

export default function Process() {
  return (
    <section className="process page-section" id="metodo">
      <SectionHeading
        label="Metodo"
        title="Un processo chiaro, ordinato e orientato al risultato."
        text="Ogni fase viene gestita con metodo: prima la strategia, poi il design, infine lo sviluppo e la pubblicazione."
      />

      <div className="process-grid">
        {steps.map((step) => {
          const Icon = step.icon
          return (
            <article className="process-card" key={step.title}>
              <Icon size={24} />
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </article>
          )
        })}
      </div>
    </section>
  )
}
