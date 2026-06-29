import Head from 'next/head'
import { useState } from 'react'

const services = [
  {
    label: 'Expertise comptable',
    title: 'Comptes fiables, decisions claires',
    text: 'Tenue, revision, etats financiers, tableaux de bord et accompagnement fiscal pour garder une vision nette de votre activite.',
  },
  {
    label: 'Intelligence economique',
    title: 'Comprendre les marches et les acteurs',
    text: "Veille strategique, analyse sectorielle, cartographie des risques et exploitation d'informations utiles a la decision.",
  },
  {
    label: 'Intelligence financiere',
    title: 'Lire les signaux financiers',
    text: 'Analyse de performance, etudes de rentabilite, evaluation des opportunites et appui aux choix de financement.',
  },
  {
    label: 'Intelligence sociale',
    title: 'Anticiper les dynamiques humaines',
    text: 'Etudes sociales, diagnostic organisationnel, suivi des indicateurs RH et accompagnement des transformations internes.',
  },
  {
    label: 'Conseil de gestion',
    title: 'Structurer la croissance',
    text: "Diagnostic financier, controle interne, budget, pilotage de tresorerie et plans d'action adaptes aux dirigeants.",
  },
  {
    label: 'Accompagnement PME',
    title: 'Un partenaire proche du terrain',
    text: 'Creation, formalisation, organisation administrative et suivi regulier pour les entrepreneurs, PME et structures familiales.',
  },
]

const steps = ['Ecouter', 'Diagnostiquer', 'Structurer', 'Suivre']

export default function Home() {
  const [formStatus, setFormStatus] = useState('idle')

  async function handleContactSubmit(event) {
    event.preventDefault()
    setFormStatus('sending')

    const form = event.currentTarget
    const formData = new FormData(form)

    try {
      const response = await fetch('/__forms.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(formData).toString(),
      })

      if (!response.ok) {
        throw new Error('Form submission failed')
      }

      form.reset()
      setFormStatus('sent')
    } catch (error) {
      setFormStatus('error')
    }
  }

  return (
    <div className="site-shell">
      <Head>
        <title>Nguena & Fils Consulting - NFC</title>
        <meta
          name="description"
          content="Cabinet d'expertise et de conseil en gestion, intelligence economique, financiere et sociale pour dirigeants, PME et organisations."
        />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <header className="topbar" aria-label="Navigation principale">
        <a className="brand" href="#accueil" aria-label="Nguena & Fils Consulting">
          <span className="brand-mark">NFC</span>
          <span>
            <strong>Nguena & Fils</strong>
            <small>Consulting</small>
          </span>
        </a>
        <nav>
          <a href="#expertises">Expertises</a>
          <a href="#methode">Methode</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main id="accueil">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow">Cabinet d'expertise et de conseil</p>
            <h1 id="hero-title">Nguena & Fils Consulting - NFC</h1>
            <p className="hero-lede">
              Nouveau ne du groupe Dynamic Young Economists, le cabinet capitalise
              plus de 6 ans d'experience de fait dans les etudes, la recherche et
              la consultation pour eclairer les decisions des organisations.
            </p>
            <div className="hero-actions">
              <a className="button primary" href="#contact">Demander un rendez-vous</a>
              <a className="button secondary" href="#expertises">Voir les expertises</a>
            </div>
          </div>
          <div className="hero-panel" aria-label="Synthese des interventions NFC">
            <div className="panel-line">
              <span>Intelligence economique</span>
              <strong>Veille</strong>
            </div>
            <div className="panel-line">
              <span>Intelligence financiere</span>
              <strong>Analyse</strong>
            </div>
            <div className="panel-line">
              <span>Intelligence sociale</span>
              <strong>Diagnostic</strong>
            </div>
          </div>
        </section>

        <section className="intro" aria-label="Presentation du cabinet">
          <p>
            NFC accompagne les entreprises avec une approche familiale, rigoureuse et
            confidentielle. Notre role est de transformer les donnees economiques,
            financieres, sociales, comptables et administratives en informations
            utiles pour piloter l'activite.
          </p>
        </section>

        <section className="services" id="expertises" aria-labelledby="services-title">
          <div className="section-heading">
            <p className="eyebrow">Nos expertises</p>
            <h2 id="services-title">Des missions concretes pour proteger et developper votre entreprise.</h2>
          </div>
          <div className="service-grid">
            {services.map((service) => (
              <article className="service-card" key={service.label}>
                <p>{service.label}</p>
                <h3>{service.title}</h3>
                <span>{service.text}</span>
              </article>
            ))}
          </div>
        </section>

        <section className="method" id="methode" aria-labelledby="method-title">
          <div>
            <p className="eyebrow">Notre methode</p>
            <h2 id="method-title">Un accompagnement lisible, du premier entretien au suivi.</h2>
          </div>
          <div className="step-list">
            {steps.map((step, index) => (
              <div className="step" key={step}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <strong>{step}</strong>
              </div>
            ))}
          </div>
        </section>

        <section className="sectors" aria-label="Clients accompagnes">
          <h2>Pour les entrepreneurs, PME, associations et organisations qui veulent des chiffres fiables.</h2>
          <p>
            Nous intervenons aupres de structures en creation, en croissance ou en
            reorganisation, avec une attention particuliere aux enjeux de veille,
            de tresorerie, de conformite, de climat social et de transmission.
          </p>
        </section>

        <section className="contact" id="contact" aria-labelledby="contact-title">
          <div>
            <p className="eyebrow">Entrer en relation</p>
            <h2 id="contact-title">Parlons de vos priorites d'etudes, de conseil et de gestion.</h2>
          </div>
          <div className="contact-card">
            <p>Nguena & Fils Consulting - NFC</p>
            <a href="mailto:contact@nfc-consulting.com">contact@nfc-consulting.com</a>
            <a href="tel:+237000000000">+237 000 000 000</a>
            <span>Rendez-vous sur site ou a distance</span>
          </div>
          <form
            className="contact-form"
            name="contact-nfc"
            method="POST"
            data-netlify="true"
            netlify-honeypot="bot-field"
            onSubmit={handleContactSubmit}
          >
            <input type="hidden" name="form-name" value="contact-nfc" />
            <p className="hidden-field">
              <label>
                Ne pas remplir ce champ: <input name="bot-field" />
              </label>
            </p>
            <label>
              Nom complet
              <input name="name" type="text" autoComplete="name" required />
            </label>
            <label>
              Email
              <input name="email" type="email" autoComplete="email" required />
            </label>
            <label>
              Objet
              <input name="subject" type="text" required />
            </label>
            <label>
              Message
              <textarea name="message" rows="5" required />
            </label>
            <button className="button primary" type="submit" disabled={formStatus === 'sending'}>
              {formStatus === 'sending' ? 'Envoi en cours...' : 'Envoyer un email'}
            </button>
            {formStatus === 'sent' && (
              <p className="form-note success">Votre message a ete envoye.</p>
            )}
            {formStatus === 'error' && (
              <p className="form-note error">L'envoi a echoue. Veuillez reessayer ou utiliser l'adresse email.</p>
            )}
          </form>
        </section>
      </main>

      <footer>
        <span>Nguena & Fils Consulting - NFC</span>
        <span>Expertise, conseil et accompagnement des dirigeants</span>
      </footer>
    </div>
  )
}
