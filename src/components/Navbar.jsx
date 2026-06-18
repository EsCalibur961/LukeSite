import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { contacts, navLinks } from '../data/siteData.js'
import Logo from './Logo.jsx'

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="navbar">
      <Logo />
      <button className="menu-btn" type="button" aria-label="Apri menu" onClick={() => setOpen(!open)}>
        {open ? <X size={22} /> : <Menu size={22} />}
      </button>

      <nav className={open ? 'nav-menu is-open' : 'nav-menu'}>
        {navLinks.map((link) => (
          <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
            {link.label}
          </a>
        ))}
        <a
          className="nav-contact"
          href={`https://wa.me/${contacts.whatsapp}`}
          target="_blank"
          rel="noreferrer"
          onClick={() => setOpen(false)}
        >
          WhatsApp
        </a>
      </nav>
    </header>
  )
}
