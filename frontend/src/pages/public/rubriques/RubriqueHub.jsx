import { Link } from 'react-router-dom'
import PageShell from '../../../components/layout/PageShell.jsx'
import Reveal from '../../../components/common/Reveal.jsx'
import ContactCta from '../../../components/common/ContactCta.jsx'
import { RUBRIQUES } from '../../../data/rubriques.js'

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/* Page hub d'une rubrique : présente ses sous-rubriques en cartes.
   `children` permet d'ajouter des sections propres à une rubrique. */
export default function RubriqueHub({ id, children, cta = true }) {
  const rubrique = RUBRIQUES.find((r) => r.id === id)

  return (
    <PageShell
      kicker={rubrique.eyebrow}
      title={rubrique.label}
      lead={rubrique.hero.lead}
      image={rubrique.hero.image}
    >
      <div className="pg-sheet">
        <Reveal>
          <h2 className="pg-h2">Dans cette rubrique</h2>
          <div className="pg-cards">
            {rubrique.enfants.map((enfant, i) => (
              <Link className="pg-card" to={enfant.path} key={enfant.path}>
                <span className="pg-card__num">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="pg-card__title">{enfant.label}</h3>
                <p className="pg-card__text">{enfant.resume}</p>
                {enfant.chapitres && (
                  <div className="pg-card__tags">
                    {enfant.chapitres.map((c) => (
                      <span key={c}>{c}</span>
                    ))}
                  </div>
                )}
                <span className="pg-card__go">
                  Découvrir
                  <Arrow />
                </span>
              </Link>
            ))}
          </div>

          {cta && <ContactCta />}
        </Reveal>
      </div>

      {children}
    </PageShell>
  )
}
