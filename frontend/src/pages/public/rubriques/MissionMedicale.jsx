import PageShell from '../../../components/layout/PageShell.jsx'
import Reveal from '../../../components/common/Reveal.jsx'
import ContactCta from '../../../components/common/ContactCta.jsx'
import { PAGE_IMAGES } from '../../../data/rubriques.js'
import sambavaImg from '../../../assets/Sambava.jpg'

const CRUMBS = [{ label: 'Missions', to: '/missions' }]

const VOLETS = [
  {
    titre: 'Former',
    points: [
      'Formation du personnel médical et paramédical, selon les demandes exprimées localement',
      "Formation de techniciens capables d'assurer la maintenance des équipements sur place",
    ],
  },
  {
    titre: 'Équiper',
    points: [
      'Dotation en matériel des hôpitaux, dispensaires et centres de soins',
      'Soutien au centre de soins oculaires de Sambava',
    ],
  },
  {
    titre: 'Rénover',
    points: [
      "Remise en état des dispensaires : travaux d'eau et d'électricité",
      "Installation de panneaux solaires pour fiabiliser l'alimentation électrique",
    ],
  },
]

export default function MissionMedicale() {
  return (
    <PageShell
      kicker="Missions · Santé et technique"
      title="Médicales et techniques"
      lead="Dans le cadre d'une convention avec les acteurs de santé de la région de Diego et le CHU de Brest, l'association agit au plus près des besoins des centres de soins."
      image={PAGE_IMAGES.missionMedicale}
      breadcrumb={CRUMBS}
    >
      <div className="pg-sheet">
        <Reveal>
          <div className="pg-duo">
            <div className="pg-prose">
              <h2 className="pg-h2">Une convention, trois volets</h2>
              <p>
                Les actions médicales et techniques s'inscrivent dans une
                <strong> convention</strong> qui réunit le Conseil Général de la
                Santé de Diego, le <strong>CHU de Brest</strong> et
                l'association. Ce cadre garantit que chaque intervention répond
                à une demande exprimée par les équipes de santé locales.
              </p>
              <p>
                Former les personnes, équiper les structures et remettre en
                état les bâtiments : les trois volets avancent ensemble, pour
                des résultats qui durent.
              </p>
            </div>
            <figure className="pg-figure">
              <img src={sambavaImg} alt="Paysage de Sambava, où l'association soutient le centre de soins oculaires" loading="lazy" />
              <figcaption>Sambava, dont le centre de soins oculaires est soutenu par l'association.</figcaption>
            </figure>
          </div>

          <div className="pg-cards" style={{ marginTop: 34 }}>
            {VOLETS.map((v, i) => (
              <article className="pg-card" key={v.titre} style={{ cursor: 'default' }}>
                <span className="pg-card__num">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="pg-card__title">{v.titre}</h3>
                <ul className="pg-list">
                  {v.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <ContactCta
            titre="Soutenir les actions santé"
            texte="Matériel médical, compétences techniques ou don financier : chaque contribution renforce les centres de soins de la province d'Antsiranana."
            label="Nous soutenir"
            to="soutenir"
          />
        </Reveal>
      </div>
    </PageShell>
  )
}
