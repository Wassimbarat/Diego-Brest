import PageShell from '../../../components/layout/PageShell.jsx'
import Reveal from '../../../components/common/Reveal.jsx'
import ContactCta from '../../../components/common/ContactCta.jsx'
import { PAGE_IMAGES } from '../../../data/rubriques.js'
import ambanjaImg from '../../../assets/Ambanja.jpg'

const CRUMBS = [{ label: 'Missions', to: '/missions' }]

const ACTIONS = [
  {
    titre: 'École et savoir',
    points: [
      'Envoi de manuels et de fournitures scolaires',
      'Restauration et enrichissement du fonds de la Bibliothèque Universitaire',
      'Acheminement de livres pour les jeunes et les adultes',
    ],
  },
  {
    titre: 'Vie quotidienne',
    points: [
      'Machines à coudre pour une association de femmes',
      "Matériel de sport pour l'association Zatovo",
      'Poêles à basse consommation pour les foyers',
    ],
  },
  {
    titre: 'Culture et échanges',
    points: [
      'Repas malgache annuel à Brest',
      'Participation aux marchés de la Solidarité Internationale',
      'Échanges culturels entre les deux villes',
    ],
  },
]

export default function MissionEducative() {
  return (
    <PageShell
      kicker="Missions · Éducation et culture"
      title="Éducatives et culturelles"
      lead="Accès au savoir, à la culture et aux équipements utiles au quotidien : l'association accompagne écoles, bibliothèques et associations locales de la région de Diego."
      image={PAGE_IMAGES.missionEducative}
      breadcrumb={CRUMBS}
    >
      <div className="pg-sheet">
        <Reveal>
          <div className="pg-duo">
            <div className="pg-prose">
              <h2 className="pg-h2">Le savoir comme levier</h2>
              <p>
                De la salle de classe à la bibliothèque universitaire, les
                actions éducatives de l'association visent un même objectif :
                donner aux jeunes de la province d'Antsiranana les moyens
                d'apprendre dans de bonnes conditions.
              </p>
              <p>
                Cet engagement s'étend à la vie associative locale — sport,
                couture, équipements sobres en énergie — et aux échanges
                culturels qui font vivre l'amitié entre Brest et Diego-Suarez.
              </p>
            </div>
            <figure className="pg-figure">
              <img src={ambanjaImg} alt="Paysage d'Ambanja, dans la région Diana" loading="lazy" />
              <figcaption>Ambanja, l'une des communes de la région Diana.</figcaption>
            </figure>
          </div>

          <div className="pg-cards" style={{ marginTop: 34 }}>
            {ACTIONS.map((a, i) => (
              <article className="pg-card" key={a.titre} style={{ cursor: 'default' }}>
                <span className="pg-card__num">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="pg-card__title">{a.titre}</h3>
                <ul className="pg-list">
                  {a.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <ContactCta
            titre="Donner des livres ou du matériel ?"
            texte="Manuels, livres, matériel de sport ou de couture : contactez-nous avant tout envoi, les collectes sont organisées selon les besoins exprimés sur place."
          />
        </Reveal>
      </div>
    </PageShell>
  )
}
