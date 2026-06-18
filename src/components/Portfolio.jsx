import { ArrowUpRight } from 'lucide-react'
import { projects } from '../data/siteData.js'
import SectionHeading from './SectionHeading.jsx'

export default function Portfolio() {
  return (
    <section className="section page-section" id="portfolio">
      <SectionHeading
        label="Portfolio"
        title="Progetti reali, costruiti per attività e obiettivi concreti."
        text="Una selezione di piattaforme, app e siti realizzati per risolvere esigenze concrete."
      />

      <div className="portfolio-grid">
        {projects.map((project, index) => {
          const Icon = project.icon
          return (
            <article className="card project-card" key={project.title}>
              <div className="project-head">
                <span>0{index + 1}</span>
                <Icon size={25} />
              </div>
              <small>{project.category}</small>
              <h3>{project.title}</h3>
              <p>{project.text}</p>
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
    </section>
  )
}
