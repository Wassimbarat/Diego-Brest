import PageShell from '../../../components/layout/PageShell.jsx'
import Reveal from '../../../components/common/Reveal.jsx'
import SectionLink from '../../../components/common/SectionLink.jsx'
import { PAGE_IMAGES } from '../../../data/rubriques.js'
import joffrevilleImg from '../../../assets/Joffreville.jpg'
import nosyBeImg from '../../../assets/Nosy Be.jpg'

const CRUMBS = [{ label: 'Sciences humaines', to: '/sciences-humaines' }]

export default function SciencesMadagascar() {
  return (
    <PageShell
      kicker="Sciences humaines · La Grande Île"
      title="Madagascar"
      lead="Quatrième plus grande île du monde, Madagascar abrite une nature et des cultures uniques — et, tout au nord, la province d'Antsiranana où agit l'association."
      image={PAGE_IMAGES.madagascar}
      imagePos="50% 30%"
      breadcrumb={CRUMBS}
    >
      <div className="pg-sheet">
        <Reveal>
          <nav className="pg-chapnav" aria-label="Chapitres">
            <a href="#histoire">Histoire</a>
            <a href="#geographie">Géographie</a>
          </nav>

          <section id="histoire" className="pg-chapter" aria-labelledby="titre-histoire-mada">
            <div className="pg-duo">
              <div className="pg-prose">
                <h2 id="titre-histoire-mada" className="pg-h2">
                  Histoire
                </h2>
                <p>
                  Le peuplement de Madagascar est l'un des plus singuliers au
                  monde : venus d'Asie du Sud-Est par la mer, puis d'Afrique de
                  l'Est, ses habitants ont forgé une culture unique, où la
                  langue malgache voisine avec des traditions océaniennes et
                  africaines.
                </p>
                <p>
                  Unifiée en grande partie au XIXᵉ siècle par le royaume de
                  Madagascar, l'île devient colonie française en 1896, avant de
                  retrouver son indépendance le <strong>26 juin 1960</strong>.
                </p>
                <p>
                  Tout au nord, la baie de Diego-Suarez a longtemps été un
                  point d'appui maritime majeur — c'est cet héritage qui a
                  tissé les liens entre les marins de Brest et ceux
                  d'Antsiranana.
                </p>
              </div>
              <figure className="pg-figure">
                <img src={joffrevilleImg} alt="Paysage de Joffreville, sur les pentes de la Montagne d'Ambre" loading="lazy" />
                <figcaption>Joffreville, aux portes de la Montagne d'Ambre.</figcaption>
              </figure>
            </div>
          </section>

          <section id="geographie" className="pg-chapter" aria-labelledby="titre-geo-mada">
            <div className="pg-duo">
              <div className="pg-prose">
                <h2 id="titre-geo-mada" className="pg-h2">
                  Géographie
                </h2>
                <p>
                  Séparée de l'Afrique par le canal du Mozambique, Madagascar
                  s'étire sur près de 1 600 kilomètres dans l'océan Indien.
                  Des hauts plateaux centraux aux côtes bordées de lagons,
                  l'île offre une mosaïque de climats et de paysages.
                </p>
                <p>
                  Isolée depuis des millions d'années, elle abrite une
                  biodiversité exceptionnelle : une grande partie de ses
                  espèces — lémuriens, caméléons, baobabs — ne se rencontre
                  nulle part ailleurs.
                </p>
                <p>
                  La capitale, <strong>Antananarivo</strong>, se situe sur les
                  hauts plateaux. À l'extrême nord, la <strong>région Diana</strong>
                  {' '}et sa capitale Antsiranana forment le territoire d'action
                  de Diego Brest.
                </p>
              </div>
              <figure className="pg-figure">
                <img src={nosyBeImg} alt="Côte de Nosy Be, au nord-ouest de Madagascar" loading="lazy" />
                <figcaption>Nosy Be, au large de la côte nord-ouest.</figcaption>
              </figure>
            </div>
          </section>

          <div className="pg-cta">
            <div>
              <h2>Situer les villes du Grand Nord</h2>
              <p>
                Antsiranana, Ramena, Sambava, Ambanja… Explorez la carte
                interactive des communes liées à l'association.
              </p>
            </div>
            <SectionLink to="carte" className="db-btn db-btn--primary">
              Ouvrir la carte
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </SectionLink>
          </div>
        </Reveal>
      </div>
    </PageShell>
  )
}
