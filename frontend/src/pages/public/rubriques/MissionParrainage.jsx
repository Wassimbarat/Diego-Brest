import PageShell from '../../../components/layout/PageShell.jsx'
import Reveal from '../../../components/common/Reveal.jsx'
import ContactCta from '../../../components/common/ContactCta.jsx'
import { PAGE_IMAGES } from '../../../data/rubriques.js'

const CRUMBS = [{ label: 'Missions', to: '/missions' }]

const ETAPES = [
  {
    titre: 'Prendre contact',
    texte:
      "Écrivez-nous via le formulaire de contact : l'équipe vous présente le fonctionnement du parrainage et répond à vos questions.",
  },
  {
    titre: 'Être mis en relation',
    texte:
      "L'antenne locale de Diego identifie les enfants dont la scolarité a besoin d'un soutien, en lien avec les familles et les écoles.",
  },
  {
    titre: 'Accompagner dans la durée',
    texte:
      'Votre soutien couvre les frais de scolarité et les fournitures. Vous recevez des nouvelles régulières grâce au relais sur place.',
  },
]

export default function MissionParrainage() {
  return (
    <PageShell
      kicker="Missions · Solidarité de personne à personne"
      title="Parrainage"
      lead="Parrainer, c'est accompagner la scolarité d'un enfant de la région de Diego-Suarez dans la durée, avec le suivi de l'antenne locale de l'association."
      image={PAGE_IMAGES.missionParrainage}
      breadcrumb={CRUMBS}
    >
      <div className="pg-sheet">
        <Reveal>
          <div className="pg-prose">
            <h2 className="pg-h2">Un lien direct, un suivi sur place</h2>
            <p>
              À Madagascar, la scolarité représente un coût important pour de
              nombreuses familles. Le parrainage permet de lever cet obstacle :
              un parrain ou une marraine en France, un enfant scolarisé dans la
              région de Diego, et entre les deux, l'antenne locale de
              l'association qui assure le suivi et la transparence.
            </p>
          </div>

          <div className="pg-cards" style={{ marginTop: 28 }}>
            {ETAPES.map((e, i) => (
              <article className="pg-card" key={e.titre} style={{ cursor: 'default' }}>
                <span className="pg-card__num">Étape {i + 1}</span>
                <h3 className="pg-card__title">{e.titre}</h3>
                <p className="pg-card__text">{e.texte}</p>
              </article>
            ))}
          </div>

          <div className="pg-note">
            <b>Modalités pratiques</b>
            <span>
              Montant, rythme des versements et modalités de suivi sont
              présentés lors du premier contact.{' '}
              <mark className="pg-todo">Détails à compléter par le bureau.</mark>
            </span>
          </div>

          <ContactCta
            titre="Devenir parrain ou marraine"
            texte="Un message suffit pour démarrer : l'équipe vous rappelle et vous guide pas à pas."
          />
        </Reveal>
      </div>
    </PageShell>
  )
}
