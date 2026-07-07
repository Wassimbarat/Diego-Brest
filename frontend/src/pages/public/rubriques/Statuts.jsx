import PageShell from '../../../components/layout/PageShell.jsx'
import Reveal from '../../../components/common/Reveal.jsx'
import ContactCta from '../../../components/common/ContactCta.jsx'
import { PAGE_IMAGES } from '../../../data/rubriques.js'

const CRUMBS = [{ label: 'Association', to: '/association' }]

const ARTICLES = [
  {
    titre: 'Dénomination et durée',
    texte:
      "Il est fondé entre les adhérents une association régie par la loi du 1ᵉʳ juillet 1901, ayant pour dénomination « Association Diego Brest ». Sa durée est illimitée.",
  },
  {
    titre: 'Objet',
    texte:
      "L'association a pour objet de regrouper les personnes physiques et morales désireuses de développer et d'entretenir des échanges économiques, culturels et médicaux, afin d'améliorer les conditions de vie des habitants de la province d'Antsiranana (Madagascar).",
  },
  {
    titre: 'Siège social',
    texte: 'Le siège social est fixé à Brest.',
    todo: 'adresse exacte à reporter depuis les statuts déposés',
  },
  {
    titre: 'Membres',
    texte:
      "L'association se compose de personnes physiques et morales. Les conditions d'adhésion, les catégories de membres et le montant des cotisations sont précisés dans les statuts et le règlement intérieur.",
    todo: 'détail des catégories et cotisations à compléter',
  },
  {
    titre: 'Administration',
    texte:
      "L'association est administrée par un bureau élu par l'assemblée générale. Une antenne locale assure le relais des actions à Diego-Suarez.",
  },
  {
    titre: 'Assemblée générale',
    texte:
      "L'assemblée générale réunit chaque année l'ensemble des membres pour approuver les comptes, définir les orientations et renouveler le bureau.",
    todo: 'modalités de convocation et de vote à compléter',
  },
]

export default function Statuts() {
  return (
    <PageShell
      kicker="Association · Texte fondateur"
      title="Statuts"
      lead="Les statuts définissent l'objet, le fonctionnement et les organes de l'association. En voici les points essentiels, dans l'attente de la publication du texte intégral."
      image={PAGE_IMAGES.statuts}
      breadcrumb={CRUMBS}
    >
      <div className="pg-sheet">
        <Reveal>
          <div className="pg-prose">
            <h2 className="pg-h2">Ce que disent les statuts</h2>
            <p>
              Déposés en préfecture lors de la création de l'association en
              1997, les statuts constituent son texte de référence. Les
              résumés ci-dessous en présentent la structure ; ils ne se
              substituent pas au texte officiel.
            </p>
          </div>

          <div className="pg-cards" style={{ marginTop: 28 }}>
            {ARTICLES.map((a, i) => (
              <article className="pg-card" key={a.titre} style={{ cursor: 'default' }}>
                <span className="pg-card__num">Article {i + 1}</span>
                <h3 className="pg-card__title">{a.titre}</h3>
                <p className="pg-card__text">
                  {a.texte}
                  {a.todo && (
                    <>
                      {' '}
                      <mark className="pg-todo">{a.todo}</mark>
                    </>
                  )}
                </p>
              </article>
            ))}
          </div>

          <div className="pg-note">
            <b>Texte intégral</b>
            <span>
              Le texte complet des statuts sera publié ici au format PDF.{' '}
              <mark className="pg-todo">Document à ajouter par le bureau.</mark>
            </span>
          </div>

          <ContactCta
            titre="Consulter les statuts complets"
            texte="Les statuts déposés peuvent être communiqués sur simple demande auprès du bureau de l'association."
          />
        </Reveal>
      </div>
    </PageShell>
  )
}
