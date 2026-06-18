export default function About() {
  return (
    <section className="section page-section" id="chi-sono">
      <div className="section-heading">
        <span>Chi Sono</span>
        <h2>Creo prodotti digitali su misura per attività che vogliono distinguersi.</h2>
        <p>
          Unisco design, sviluppo e strategia per trasformare un'idea in un prodotto digitale chiaro,
          moderno e pronto per essere pubblicato.
        </p>
      </div>

      <div className="card about-card" style={{ minHeight: "auto" }}>
        <p>
          Ciao, sono <strong>Lucas Giarraffa</strong>.
        </p>

        <p>
          Realizzo app mobile, siti web e software gestionali personalizzati per aziende,
          professionisti e attività che vogliono migliorare la propria presenza digitale
          e lavorare in modo più ordinato.
        </p>

        <p>
          Ho sviluppato progetti nei settori eventi, beauty, editoria e food, curando sia
          l'aspetto tecnico che quello estetico per creare soluzioni moderne, veloci e intuitive.
        </p>

        <p>
          Specializzato nella progettazione di applicazioni mobile, piattaforme web e software
          gestionali, seguo ogni progetto dall'idea iniziale fino alla pubblicazione finale.
        </p>

        <div className="service-grid" style={{ marginTop: 24 }}>
          <div className="card">
            <h3>📱 App Mobile</h3>
            <p>Applicazioni iOS e Android moderne, scalabili e pensate per l'utilizzo reale.</p>
          </div>

          <div className="card">
            <h3>🌐 Siti Web Premium</h3>
            <p>Esperienze web professionali, responsive e ottimizzate per ogni dispositivo.</p>
          </div>

          <div className="card">
            <h3>⚙️ Software Gestionali</h3>
            <p>Strumenti digitali progettati per semplificare il lavoro e organizzare i processi.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
