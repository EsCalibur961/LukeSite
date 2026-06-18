import { MessageCircle } from 'lucide-react'
import { contacts } from '../data/siteData.js'
import Logo from './Logo.jsx'

export default function Footer() {
  return (
    <>
      <footer className="footer">
        <Logo compact />
        <span>© {new Date().getFullYear()} Luke Digital Studio</span>
        <a href="#home">Torna su</a>
      </footer>

      <a className="floating-whatsapp" href={`https://wa.me/${contacts.whatsapp}`} target="_blank" rel="noreferrer" aria-label="WhatsApp">
        <MessageCircle size={24} />
      </a>
    </>
  )
}
