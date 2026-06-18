import { Instagram, Mail, MessageCircle } from 'lucide-react'
import { contacts } from '../data/siteData.js'
import Button from './Button.jsx'

export default function Contact() {
  return (
    <section className="contact page-section" id="contatti">
      <div className="contact-box">
        <span>Contatti</span>
        <h2>Hai un'idea? Trasformiamola in un prodotto digitale professionale.</h2>
        <p>
          Contattami per sviluppare un'app, un sito web o un gestionale su misura per la tua attività. Prima della pubblicazione curiamo testi, immagini, link, dominio e versione mobile.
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
