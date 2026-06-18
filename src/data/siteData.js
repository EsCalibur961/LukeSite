import {
  AppWindow,
  ArrowUpRight,
  BarChart3,
  Code2,
  Database,
  Globe2,
  Layers3,
  Rocket,
  ShieldCheck,
  Smartphone,
  Workflow,
  Zap
} from 'lucide-react'

export const brand = {
  name: 'Luke',
  studio: 'Digital Studio',
  claim: 'Trasformo idee e attività in prodotti digitali professionali.'
}

export const contacts = {
  whatsapp: '393000000000',
  email: 'ilmiticogiarraffa@gmail.com',
  instagram: 'https://instagram.com/ilmiticogiarraffa'
}

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Servizi', href: '#servizi' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Chi Sono', href: '#chi-sono' },
  { label: 'Metodo', href: '#metodo' },
  { label: 'Contatti', href: '#contatti' }
]

export const services = [
  {
    icon: Smartphone,
    title: 'App iOS & Android',
    text: 'Applicazioni mobile moderne con login, dati live, ruoli, notifiche e interfacce chiare.'
  },
  {
    icon: Globe2,
    title: 'Siti web premium',
    text: 'Siti vetrina, landing page e portfolio con struttura professionale e design mobile-first.'
  },
  {
    icon: Database,
    title: 'Gestionali personalizzati',
    text: 'Pannelli admin, prenotazioni, ordini, eventi, clienti, stati e flussi aziendali.'
  },
  {
    icon: Workflow,
    title: 'Automazioni operative',
    text: 'Strumenti digitali per ridurre lavoro manuale e collegare processi importanti.'
  }
]

export const projects = [
  {
    icon: AppWindow,
    title: 'YoSoy Events',
    category: 'Mobile App',
    text: 'Piattaforma privata per la gestione di eventi internazionali, camere, maestri, pagamenti e organizzazione operativa',
    tags: ['React Native', 'Firebase', 'Eventi']
  },
  {
    icon: Layers3,
    title: 'Ficus Gelato',
    category: 'App + Gestionale',
    text: 'Ecosistema digitale per prenotazioni, ordini, community e gestione interna dedicato al settore food',
    tags: ['Mobile', 'Food', 'Gestionale']
  },
  {
    icon: ShieldCheck,
    title: 'Medea Beauty Lounge',
    category: 'Website Premium',
    text: 'Sito web premium progettato per valorizzare il brand, aumentare le prenotazioni e migliorare la presenza online',
    tags: ['Beauty', 'SEO', 'Vercel']
  },
  {
    icon: BarChart3,
    title: 'FattiDiretti',
    category: 'News Platform',
    text: 'Portale editoriale moderno con articoli, podcast, gestione contenuti e area amministrativa avanzata',
    tags: ['React', 'News', 'Admin']
  }
]

export const steps = [
  {
    icon: Rocket,
    title: 'Strategia',
    text: 'Definiamo obiettivo, pubblico, funzionalità e identità del progetto.'
  },
  {
    icon: Code2,
    title: 'Design & sviluppo',
    text: 'Creo una struttura ordinata, responsive e coerente con il brand.'
  },
  {
    icon: Zap,
    title: 'Pubblicazione',
    text: 'Prepariamo il prodotto per test, deploy e miglioramenti finali.'
  }
]

export const highlights = [
  { value: 'Mobile-first', label: 'perfetto da smartphone' },
  { value: 'Premium UI', label: 'look serio e professionale' },
  { value: 'Vercel ready', label: 'pronto alla pubblicazione' }
]
