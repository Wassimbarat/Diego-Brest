import PageShell from '../../../components/layout/PageShell.jsx'
import Reveal from '../../../components/common/Reveal.jsx'
import ContactCta from '../../../components/common/ContactCta.jsx'
import { PAGE_IMAGES } from '../../../data/rubriques.js'

const CRUMBS = [{ label: 'Association', to: '/association' }]

export default function RepertoireSirene() {
  return (
    <PageShell
      kicker="Association · Identité administrative"
      title="Répertoire SIRENE"
      lead="L'inscription au répertoire SIRENE atteste de l'existence administrative de l'association et permet à chacun de vérifier son identité officielle."
      image={PAGE_IMAGES.sirene}
      breadcrumb={CRUMBS}
    >
      <div className="pg-sheet">
        <Reveal>
          <div className="pg-prose">
            <h2 className="pg-h2">L'identité officielle de l'association</h2>
            <p>
              Le répertoire SIRENE, tenu par l'INSEE, recense toutes les
              entreprises et associations françaises. Chaque structure y reçoit
              un numéro unique — le SIREN — qui l'identifie auprès des
              administrations, des banques et des partenaires.
            </p>
            <p>
              L'association Diego Brest est une association de solidarité
              internationale régie par la <strong>loi du 1ᵉʳ juillet 1901</strong>,
              créée à Brest en <strong>1997</strong> à l'initiative d'un
              ressortissant malgache installé dans la ville.
            </p>
          </div>

          <dl className="pg-facts">
            <div>
              <dt>Dénomination</dt>
              <dd>Association Diego Brest</dd>
            </div>
            <div>
              <dt>Forme juridique</dt>
              <dd>Association déclarée (loi 1901)</dd>
            </div>
            <div>
              <dt>Création</dt>
              <dd>1997, à Brest</dd>
            </div>
            <div>
              <dt>Siège social</dt>
              <dd>
                Brest — <mark className="pg-todo">adresse à compléter</mark>
              </dd>
            </div>
            <div>
              <dt>Numéro SIREN</dt>
              <dd>
                <mark className="pg-todo">à compléter</mark>
              </dd>
            </div>
            <div>
              <dt>Numéro SIRET</dt>
              <dd>
                <mark className="pg-todo">à compléter</mark>
              </dd>
            </div>
          </dl>

          <div className="pg-note">
            <b>Vérifier en ligne</b>
            <span>
              L'identité de toute association française peut être consultée
              librement sur{' '}
              <a href="https://annuaire-entreprises.data.gouv.fr" target="_blank" rel="noopener noreferrer">
                annuaire-entreprises.data.gouv.fr
              </a>
              , le service public d'accès aux données du répertoire SIRENE.
            </span>
          </div>

          <ContactCta
            titre="Besoin d'un justificatif ?"
            texte="Pour toute demande de document administratif (avis SIRENE, récépissé de déclaration), contactez le bureau de l'association."
          />
        </Reveal>
      </div>
    </PageShell>
  )
}
