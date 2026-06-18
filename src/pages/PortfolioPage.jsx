import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { projects } from '../data/siteData.js'
import Button from '../components/Button.jsx'
import SectionHeading from '../components/SectionHeading.jsx'

export default function PortfolioPage() {
  return (
    <section className="section page-section page-detail" id="portfolio-page">
      <a className="back-link" href="#/">
        <ArrowLeft size={18} /> Torna alla Home
      </a>

      <SectionHeading
        label="Portfolio"
        title="Case study e progetti digitali reali."
        text="Una pagina dedicata ai lavori principali: app, siti web, gestionali e piattaforme create per attività vere."
      />

      <div className="portfolio-grid portfolio-page-grid">
        {projects.map((project, index) => {
          const Icon = project.icon

          return (
            <article className="card project-card project-page-card" key={project.title}>
              <div className="project-head">
                <span>0{index + 1}</span>
                <Icon size={26} />
              </div>

              <small>{project.category}</small>
              <h3>{project.title}</h3>
              <p>{project.text}</p>

              <div className="project-extra">
                <strong>Obiettivo</strong>
                <p>
                  Creare un prodotto digitale professionale, chiaro da usare e pronto per supportare
                  processi reali, clienti, contenuti o organizzazione interna.
                </p>
              </div>

              <div className="tag-list">
                {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
              </div>

              <div className="project-link">
                Case study <ArrowUpRight size={16} />
              </div>
            </article>
          )
        })}
      </div>

      <div className="page-cta">
        <h2>Vuoi un progetto simile?</h2>
        <p>Posso aiutarti a trasformare la tua idea in un sito, un'app o un gestionale professionale.</p>
        <Button href="#/contatti">Contattami</Button>
      </div>
    </section>
  )
}
