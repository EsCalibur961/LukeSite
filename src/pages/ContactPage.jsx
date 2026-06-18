import { Instagram, Mail, MessageCircle, ArrowLeft } from 'lucide-react'
import { contacts } from '../data/siteData.js'
import Button from '../components/Button.jsx'
import SectionHeading from '../components/SectionHeading.jsx'

export default function ContactPage() {
  return (
    <section className="section page-section page-detail" id="contatti-page">
      <a className="back-link" href="#/">
        <ArrowLeft size={18} /> Torna alla Home
      </a>

      <SectionHeading
        label="Contatti"
        title="Parliamo del tuo prossimo prodotto digitale."
        text="Scrivimi per app, siti web, gestionali, landing page o consulenze digitali."
      />

      <div className="contact-box contact-page-box">
        <h2>Raccontami cosa vuoi costruire.</h2>
        <p>
          Prima di iniziare definiamo obiettivo, funzionalità, stile, pubblico e priorità.
          Poi prepariamo una struttura chiara e pronta allo sviluppo.
        </p>

        <div className="contact-actions">
          <Button href={`https://wa.me/${contacts.whatsapp}`} external>
            <MessageCircle size={18} /> WhatsApp
          </Button>
          <Button href={`mailto:${contacts.email}`} variant="secondary">
            <Mail size={18} /> Email
          </Button>
          <Button href={contacts.instagram} variant="secondary" external>
            <Instagram size={18} /> Instagram
          </Button>
        </div>
      </div>
    </section>
  )
}
