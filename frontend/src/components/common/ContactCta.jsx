import SectionLink from './SectionLink.jsx'

/* Bande d'appel à l'action en fin de page de rubrique. */
export default function ContactCta({
  titre = "Une question, une envie d'agir ?",
  texte = "L'équipe de l'association répond à toutes les demandes : adhésion, don, bénévolat ou simple renseignement.",
  label = "Contacter l'association",
  to = 'contact',
}) {
  return (
    <div className="pg-cta">
      <div>
        <h2>{titre}</h2>
        <p>{texte}</p>
      </div>
      <SectionLink to={to} className="db-btn db-btn--primary">
        {label}
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </SectionLink>
    </div>
  )
}
