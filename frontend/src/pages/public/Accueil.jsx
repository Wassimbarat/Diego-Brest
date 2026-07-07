import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import '../../styles/home.css'

import VisitorNavbar from '../../components/layout/VisitorNavbar.jsx'
import SiteFooter from '../../components/layout/SiteFooter.jsx'
import ImmersiveIntro from '../../components/home/immersive-intro/ImmersiveIntro.jsx'
import MadagascarMapSection from '../../components/home/MadagascarMapSection.jsx'
import QuiSommesNousSection from '../../components/home/QuiSommesNousSection.jsx'
import ImmersiveSection from '../../components/home/ImmersiveSection.jsx'
import FaqSection from '../../components/home/FaqSection.jsx'
import ContactTrackingSection from '../../components/home/ContactTrackingSection.jsx'
import { RUBRIQUES } from '../../data/rubriques.js'

import soutImg from '../../assets/diego6.jpg'

function Chip({ children }) {
  return (
    <span className="db-chip">
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M20 6 9 17l-5-5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      {children}
    </span>
  )
}

function SublinkArrow() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/* Aperçu d'une rubrique principale : section imagée + liens
   vers ses pages dédiées. */
function RubriqueApercu({ rubrique }) {
  return (
    <ImmersiveSection
      id={`rubrique-${rubrique.id}`}
      eyebrow={rubrique.eyebrow}
      title={rubrique.apercu.titre}
      text={rubrique.apercu.texte}
      ctaLabel={`Explorer ${rubrique.label}`}
      ctaTo={rubrique.path.slice(1)}
      image={rubrique.apercu.image}
      align={rubrique.apercu.align}
    >
      <nav className="db-sublinks" aria-label={`Pages de la rubrique ${rubrique.label}`}>
        {rubrique.enfants.map((enfant) => (
          <Link key={enfant.path} to={enfant.path} className="db-sublink">
            {enfant.label}
            <SublinkArrow />
          </Link>
        ))}
      </nav>
    </ImmersiveSection>
  )
}

export default function Accueil() {
  const location = useLocation()

  useEffect(() => {
    const id = location.pathname.replace(/^\/+/, '') || 'accueil'
    const scroll = (behavior = 'smooth') => {
      const el = document.getElementById(id)
      if (id === 'accueil' || !el) {
        window.scrollTo({ top: 0, behavior })
      } else {
        el.scrollIntoView({ behavior, block: 'start' })
      }
    }

    const timers = [
      setTimeout(() => scroll('auto'), 60),
      setTimeout(() => scroll('smooth'), 260),
      setTimeout(() => scroll('auto'), 760),
    ]

    return () => timers.forEach((timer) => clearTimeout(timer))
  }, [location.pathname])

  return (
    <div className="db-home">
      <button
        type="button"
        className="db-skip"
        onClick={() => {
          const m = document.getElementById('contenu')
          if (m) {
            m.focus()
            m.scrollIntoView()
          }
        }}
      >
        Aller au contenu
      </button>

      <VisitorNavbar />

      <main id="contenu" tabIndex={-1} style={{ outline: 'none' }}>
        <ImmersiveIntro />

        <MadagascarMapSection />

        <QuiSommesNousSection />

        {RUBRIQUES.map((rubrique) => (
          <RubriqueApercu key={rubrique.id} rubrique={rubrique} />
        ))}

        <ImmersiveSection
          id="soutenir"
          eyebrow="Agir avec nous"
          title="Agir avec nous"
          text="Adhérer, parrainer, donner ou prêter main-forte : chaque geste compte."
          ctaLabel="Nous soutenir"
          ctaTo="contact"
          image={soutImg}
          align="left"
        >
          <div className="db-section__extra">
            <Chip>Devenir membre</Chip>
            <Chip>Faire un don</Chip>
            <Chip>Parrainer</Chip>
            <Chip>Bénévolat</Chip>
          </div>
        </ImmersiveSection>

        <FaqSection />

        <ContactTrackingSection />
      </main>

      <SiteFooter />
    </div>
  )
}
