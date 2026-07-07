import { Link } from 'react-router-dom'
import PageShell from '../../../components/layout/PageShell.jsx'
import Reveal from '../../../components/common/Reveal.jsx'
import { PAGE_IMAGES } from '../../../data/rubriques.js'
import ramenaImg from '../../../assets/Ramena.jpg'
import antsirananaImg from '../../../assets/Antsiranana.jpg'

const CRUMBS = [{ label: 'Sciences humaines', to: '/sciences-humaines' }]

const A_DECOUVRIR = [
  'Les plages de Ramena, au bord de la baie',
  "Les trois baies et la Mer d'Émeraude",
  "La Montagne d'Ambre et sa forêt tropicale",
  "Les Tsingy de l'Ankarana",
  'Le Lac Sacré et ses crocodiles',
]

export default function SciencesDiegoSuarez() {
  return (
    <PageShell
      kicker="Sciences humaines · Le Grand Nord"
      title="Diego-Suarez"
      lead="Antsiranana, « là où il y a du sel » : une ville portuaire à l'extrême nord de Madagascar, liée à Brest par une longue histoire maritime."
      image={PAGE_IMAGES.diegoSuarez}
      breadcrumb={CRUMBS}
    >
      <div className="pg-sheet">
        <Reveal>
          <nav className="pg-chapnav" aria-label="Chapitres">
            <a href="#histoire">Histoire</a>
            <a href="#geographie">Géographie</a>
          </nav>

          <section id="histoire" className="pg-chapter" aria-labelledby="titre-histoire">
            <div className="pg-duo">
              <div className="pg-prose">
                <h2 id="titre-histoire" className="pg-h2">
                  Histoire
                </h2>
                <p>
                  En malgache, la ville s'appelle <strong>Antsiranana</strong>,
                  « là où il y a du sel ». Son autre nom,
                  <strong> Diego-Suarez</strong>, vient de deux navigateurs
                  portugais du XVIᵉ siècle, parmi les premiers Européens à
                  aborder la grande terre rouge.
                </p>
                <p>
                  La ville s'est construite en deux ensembles : la
                  <strong> ville basse</strong>, autour du port, des anciens
                  quartiers coloniaux et militaires, et la
                  <strong> ville haute</strong>, où battent les quartiers
                  populaires.
                </p>
                <p>
                  C'est l'histoire maritime qui relie Diego-Suarez à Brest :
                  jusqu'en 1975, les deux ports ont coopéré autour de leurs
                  arsenaux — la <strong>SECREN</strong> à Antsiranana, la
                  <strong> DCAN</strong> à Brest. De ce lien, entretenu par de
                  nombreux Brestois et Bretons, est née l'association Diego
                  Brest en 1997.
                </p>
              </div>
              <figure className="pg-figure">
                <img src={antsirananaImg} alt="Vue d'Antsiranana et de sa baie" loading="lazy" />
                <figcaption>Antsiranana, entre ville haute et ville basse.</figcaption>
              </figure>
            </div>
          </section>

          <section id="geographie" className="pg-chapter" aria-labelledby="titre-geographie">
            <div className="pg-duo">
              <div className="pg-prose">
                <h2 id="titre-geographie" className="pg-h2">
                  Géographie
                </h2>
                <p>
                  Diego-Suarez occupe l'extrême nord de Madagascar, au bord de
                  l'une des plus vastes baies du monde, gardée par l'îlot
                  emblématique du <strong>Pain de Sucre</strong>. La ville est
                  le chef-lieu de la <strong>région Diana</strong>, territoire
                  d'action de l'association.
                </p>
                <p>
                  Autour de la ville, les paysages changent en quelques
                  dizaines de kilomètres : plages et récifs, forêt tropicale
                  d'altitude, massifs calcaires et savanes.
                </p>
                <ul>
                  {A_DECOUVRIR.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </div>
              <figure className="pg-figure">
                <img src={ramenaImg} alt="La plage de Ramena, près de Diego-Suarez" loading="lazy" />
                <figcaption>Ramena, à l'entrée de la baie de Diego-Suarez.</figcaption>
              </figure>
            </div>
          </section>

          <div className="pg-cta">
            <div>
              <h2>Poursuivre la découverte</h2>
              <p>
                Élargissez le regard à l'échelle de la Grande Île : histoire et
                géographie de Madagascar.
              </p>
            </div>
            <Link to="/sciences-humaines/madagascar" className="db-btn db-btn--primary">
              Madagascar
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>
        </Reveal>
      </div>
    </PageShell>
  )
}
