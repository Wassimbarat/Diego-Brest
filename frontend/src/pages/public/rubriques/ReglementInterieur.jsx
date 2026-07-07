import PageShell from '../../../components/layout/PageShell.jsx'
import Reveal from '../../../components/common/Reveal.jsx'
import ContactCta from '../../../components/common/ContactCta.jsx'
import { PAGE_IMAGES } from '../../../data/rubriques.js'

const CRUMBS = [{ label: 'Association', to: '/association' }]

const THEMES = [
  {
    titre: 'Vie associative',
    points: [
      "Modalités pratiques d'adhésion et de renouvellement",
      'Organisation des réunions du bureau et des commissions',
      'Communication interne entre Brest et Diego',
    ],
  },
  {
    titre: 'Actions et missions',
    points: [
      'Préparation et validation des missions sur place',
      'Relations avec les partenaires locaux et institutionnels',
      'Suivi et compte rendu des projets financés',
    ],
  },
  {
    titre: 'Gestion',
    points: [
      "Règles d'engagement des dépenses et remboursements",
      'Gestion du matériel collecté et des expéditions',
      "Archivage des documents de l'association",
    ],
  },
]

export default function ReglementInterieur() {
  return (
    <PageShell
      kicker="Association · Fonctionnement"
      title="Règlement intérieur"
      lead="Le règlement intérieur complète les statuts : il précise les règles de fonctionnement quotidien de l'association, à Brest comme à Diego-Suarez."
      image={PAGE_IMAGES.reglement}
      breadcrumb={CRUMBS}
    >
      <div className="pg-sheet">
        <Reveal>
          <div className="pg-prose">
            <h2 className="pg-h2">À quoi sert le règlement intérieur ?</h2>
            <p>
              Là où les statuts fixent le cadre légal de l'association, le
              règlement intérieur organise la vie de tous les jours : il est
              adopté et modifié par le bureau, plus simplement que les statuts,
              et s'impose à tous les membres.
            </p>
            <p>
              Il aborde notamment les thèmes suivants :
            </p>
          </div>

          <div className="pg-cards" style={{ marginTop: 28 }}>
            {THEMES.map((t, i) => (
              <article className="pg-card" key={t.titre} style={{ cursor: 'default' }}>
                <span className="pg-card__num">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="pg-card__title">{t.titre}</h3>
                <ul className="pg-list">
                  {t.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="pg-note">
            <b>Texte intégral</b>
            <span>
              Le règlement intérieur en vigueur sera publié ici dans son
              intégralité.{' '}
              <mark className="pg-todo">Document à ajouter par le bureau.</mark>
            </span>
          </div>

          <ContactCta
            titre="Une question sur le fonctionnement ?"
            texte="Le bureau répond volontiers aux questions des membres et des futurs adhérents sur l'organisation de l'association."
          />
        </Reveal>
      </div>
    </PageShell>
  )
}
