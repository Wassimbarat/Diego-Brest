import PageShell from '../../../components/layout/PageShell.jsx'
import Reveal from '../../../components/common/Reveal.jsx'
import ContactCta from '../../../components/common/ContactCta.jsx'
import { PAGE_IMAGES } from '../../../data/rubriques.js'

const CRUMBS = [{ label: 'Association', to: '/association' }]

const ROLES_BUREAU = [
  { role: 'Présidence', detail: "Représente l'association et anime la vie associative." },
  { role: 'Vice-présidence', detail: 'Seconde la présidence et suit les projets en cours.' },
  { role: 'Secrétariat', detail: 'Convocations, comptes rendus et vie administrative.' },
  { role: 'Trésorerie', detail: 'Comptes, cotisations et suivi des financements.' },
]

const MISSIONS_ANTENNE = [
  'Assurer le lien permanent avec les partenaires locaux (santé, communes, associations)',
  'Suivre sur place les projets financés et en rendre compte au bureau',
  'Faire remonter les besoins exprimés par les habitants et les structures locales',
  'Accueillir et accompagner les missions envoyées depuis Brest',
]

function AnchorIcon({ path }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d={path} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function Administration() {
  return (
    <PageShell
      kicker="Association · Organisation"
      title="Administration"
      lead="Deux équipes complémentaires font vivre l'association : le bureau, à Brest, et l'antenne locale, à Diego-Suarez."
      image={PAGE_IMAGES.administration}
      breadcrumb={CRUMBS}
    >
      <div className="pg-sheet">
        <Reveal>
          <nav className="pg-chapnav" aria-label="Sections de la page">
            <a href="#bureau-brestois">Bureau Brestois</a>
            <a href="#antenne-diego">Antenne locale Diego</a>
          </nav>

          <section id="bureau-brestois" className="pg-panel pg-chapter" aria-labelledby="titre-bureau">
            <div className="pg-panel__head">
              <AnchorIcon path="M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6" />
              <h2 id="titre-bureau" className="pg-h3" style={{ margin: 0 }}>
                Bureau Brestois
              </h2>
            </div>
            <div className="pg-prose">
              <p>
                Élu par l'assemblée générale, le bureau pilote l'association
                depuis Brest : orientations, budget, organisation des collectes
                et des événements, relations avec le CHU de Brest et les
                partenaires bretons.
              </p>
            </div>
            <div className="pg-roles">
              {ROLES_BUREAU.map((r) => (
                <div key={r.role}>
                  <b>{r.role}</b>
                  <span>{r.detail}</span>
                  <span>
                    <mark className="pg-todo">nom à compléter</mark>
                  </span>
                </div>
              ))}
            </div>
          </section>

          <section id="antenne-diego" className="pg-panel pg-chapter" aria-labelledby="titre-antenne">
            <div className="pg-panel__head">
              <AnchorIcon path="M12 21s-6-5.2-6-10a6 6 0 1 1 12 0c0 4.8-6 10-6 10zm0-7.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z" />
              <h2 id="titre-antenne" className="pg-h3" style={{ margin: 0 }}>
                Antenne locale Diego
              </h2>
            </div>
            <div className="pg-prose">
              <p>
                À Antsiranana, l'antenne locale est le relais de terrain de
                l'association. C'est elle qui garantit que les actions
                répondent aux besoins réellement exprimés sur place — un
                principe fondateur de Diego Brest.
              </p>
            </div>
            <ul className="pg-list" style={{ marginTop: 16 }}>
              {MISSIONS_ANTENNE.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
            <p style={{ marginTop: 16 }}>
              <mark className="pg-todo">Composition de l'antenne à compléter.</mark>
            </p>
          </section>

          <ContactCta
            titre="Contacter le bureau ou l'antenne"
            texte="Pour joindre l'équipe de Brest ou le relais de Diego-Suarez, passez par le formulaire de contact : votre message sera transmis à la bonne personne."
          />
        </Reveal>
      </div>
    </PageShell>
  )
}
