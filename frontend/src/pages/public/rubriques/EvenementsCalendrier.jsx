import PageShell from '../../../components/layout/PageShell.jsx'
import Reveal from '../../../components/common/Reveal.jsx'
import ContactCta from '../../../components/common/ContactCta.jsx'
import { PAGE_IMAGES } from '../../../data/rubriques.js'

const CRUMBS = [{ label: 'Événements', to: '/evenements' }]

const FACEBOOK_URL =
  'https://www.facebook.com/pages/Association-Diego-Brest/308089842607316'

const RENDEZ_VOUS = [
  {
    quand: 'Chaque année',
    titre: 'Repas malgache',
    texte:
      "Le grand rendez-vous convivial de l'association : cuisine malgache, musique et retrouvailles, au profit des actions menées à Diego-Suarez.",
  },
  {
    quand: 'Selon le calendrier local',
    titre: 'Marchés de la Solidarité Internationale',
    texte:
      "L'association tient un stand sur les marchés et manifestations de solidarité internationale de la région brestoise, pour présenter ses actions et récolter des fonds.",
  },
  {
    quand: "Toute l'année",
    titre: 'Collectes de matériel',
    texte:
      'Livres, fournitures scolaires, matériel médical ou de couture : les collectes sont organisées au fil des besoins exprimés par les partenaires de Diego.',
  },
  {
    quand: 'Chaque année',
    titre: 'Assemblée générale',
    texte:
      "Le moment où les membres font le bilan de l'année, votent les orientations et renouvellent le bureau de l'association.",
  },
]

export default function EvenementsCalendrier() {
  return (
    <PageShell
      kicker="Événements · Les rendez-vous"
      title="Calendrier"
      lead="Les rendez-vous qui rythment l'année de l'association. Les dates précises sont annoncées ici et sur notre page Facebook."
      image={PAGE_IMAGES.calendrier}
      breadcrumb={CRUMBS}
    >
      <div className="pg-sheet">
        <Reveal>
          <h2 className="pg-h2">Les rendez-vous réguliers</h2>

          <div className="pg-agenda">
            {RENDEZ_VOUS.map((r) => (
              <article className="pg-agenda__item" key={r.titre}>
                <div className="pg-agenda__when">{r.quand}</div>
                <div>
                  <h3>{r.titre}</h3>
                  <p>{r.texte}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="pg-note">
            <b>Prochaines dates</b>
            <span>
              Les prochaines dates seront publiées sur cette page dès leur
              confirmation, ainsi que sur{' '}
              <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer">
                notre page Facebook
              </a>
              .
            </span>
          </div>

          <ContactCta
            titre="Participer à un événement ?"
            texte="Bénévole d'un jour ou membre fidèle, chacun peut donner un coup de main lors des événements de l'association."
          />
        </Reveal>
      </div>
    </PageShell>
  )
}
