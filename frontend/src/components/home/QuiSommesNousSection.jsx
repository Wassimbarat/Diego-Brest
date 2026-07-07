import SectionLink from '../common/SectionLink.jsx'
import heroImg from '../../assets/Antsiranana.jpg'
import brestImg from '../../assets/Brest.jpg'
import actionImg from '../../assets/diego-suarez.jpg'
import presentationBgImg from '../../assets/Joffreville.jpg'
import '../../styles/qui-sommes-nous.css'

const NAV_ANCHORS = [
  { id: 'mot-presidente', label: 'Mot de la Présidente' },
  { id: 'presentation-association', label: 'Présentation' },
  { id: 'objectifs-association', label: 'Objectifs' },
]

const OBJECTIFS = [
  {
    title: 'Actions médicales et techniques',
    intro:
      "Dans le cadre d'une convention avec les acteurs de santé de la région de Diego, le CHU de Brest et l'association, l'aide se concentre sur les besoins concrets des centres de soins.",
    items: [
      'Former le personnel médical et paramédical selon les demandes exprimées localement.',
      "Remettre en état les dispensaires, avec des travaux d'eau, d'électricité et des installations solaires.",
      "Former des techniciens capables d'assurer la maintenance sur place.",
      "Doter les hôpitaux, dispensaires et centres de soins en matériel adapté, dont le centre de soins oculaires de Sambava soutenu par l'association.",
    ],
  },
  {
    title: 'Actions éducatives et culturelles',
    intro:
      "L'association accompagne aussi l'accès au savoir, à la culture et aux équipements utiles au quotidien.",
    items: [
      'Envoyer des manuels et fournitures scolaires.',
      'Restaurer et enrichir le fonds documentaire de la Bibliothèque Universitaire.',
      'Acheminer des livres pour les jeunes et les adultes.',
      'Soutenir des associations locales avec du matériel de couture, de sport et des équipements sobres en énergie.',
    ],
  },
]

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="m5 12 4.2 4.2L19 6.8" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function QuiSommesNousSection() {
  return (
    <section id="qui-sommes-nous" className="qsn-page qsn-onepage" aria-labelledby="qsn-titre">
      <div className="qsn-hero">
        <div className="qsn-shell qsn-hero__grid">
          <div className="qsn-hero__text">
            <p className="qsn-kicker">Association Diego Brest</p>
            <h2 id="qsn-titre" className="qsn-title">
              Qui sommes-nous <em>?</em>
            </h2>
            <p className="qsn-lead">
              Née à Brest en 1997, pour faire vivre la solidarité entre la
              Bretagne et le nord de Madagascar.
            </p>

            <nav className="qsn-jump" aria-label="Sections Qui sommes-nous">
              {NAV_ANCHORS.map((item) => (
                <SectionLink key={item.id} to={item.id}>
                  {item.label}
                </SectionLink>
              ))}
            </nav>
          </div>

          <div className="qsn-visual" aria-label="Vues de Brest et d'Antsiranana">
            <figure className="qsn-photo qsn-photo--large">
              <img src={heroImg} alt="Vue d'Antsiranana à Madagascar" />
            </figure>
            <figure className="qsn-photo qsn-photo--small">
              <img src={brestImg} alt="Vue de Brest et de sa rade" />
            </figure>
            <div className="qsn-visual__badge">
              <b>1997</b>
              <span>création de l'association</span>
            </div>
          </div>
        </div>
      </div>

      <section id="mot-presidente" className="qsn-section qsn-section--word">
        <div className="qsn-shell qsn-word">
          <div>
            <p className="qsn-kicker">Le mot de la Présidente</p>
            <h2 className="qsn-h2">Un engagement simple : relier, écouter, agir.</h2>
          </div>

          <article className="qsn-letter">
            <p>
              Chers amis de Diego Brest, notre association avance avec une
              conviction simple : les liens humains changent les territoires
              quand ils sont entretenus avec respect et constance.
            </p>
            <p>
              Entre Brest et Antsiranana, la solidarité se construit dans la
              durée, au plus près des besoins exprimés sur place. Merci à
              toutes celles et ceux qui donnent du temps, du matériel ou une
              présence : c'est cette énergie collective qui fait vivre Diego
              Brest.
            </p>
            <footer>La Présidente de l'Association Diego Brest</footer>
          </article>
        </div>
      </section>

      <section id="presentation-association" className="qsn-section qsn-section--presentation">
        <div
          className="qsn-section__bg"
          style={{ backgroundImage: `url(${presentationBgImg})` }}
          aria-hidden="true"
        />
        <div className="qsn-section__veil" aria-hidden="true" />

        <div className="qsn-shell qsn-presentation">
          <div className="qsn-section__head">
            <p className="qsn-kicker">Présentation</p>
            <h2 className="qsn-h2">Une histoire entre deux ports.</h2>
            <p className="qsn-lead">
              Des personnes attachées aux échanges culturels, médicaux et
              solidaires avec la province d'Antsiranana.
            </p>
          </div>

          <div className="qsn-story">
            <div className="qsn-story__text">
              <p>
                Créée en 1997 à l'initiative d'un ressortissant malgache
                installé à Brest, l'association fédère environ deux cents
                sympathisants autour des liens entre la Bretagne et Madagascar.
              </p>
              <p>
                Jusqu'en 1975, les ports de Brest et de Diego-Suarez ont
                entretenu une coopération maritime qui a marqué de nombreux
                Bretons. C'est de ce lien qu'est née l'association, qui agit
                aujourd'hui avec des partenaires de terrain pour améliorer les
                conditions de vie des habitants.
              </p>
            </div>

            <aside className="qsn-facts" aria-label="Repères de l'association">
              <div>
                <b>1997</b>
                <span>Création à Brest</span>
              </div>
              <div>
                <b>≈ 200</b>
                <span>Sympathisants</span>
              </div>
              <div>
                <b>Brest · Antsiranana</b>
                <span>Deux ports liés par l'histoire</span>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section id="objectifs-association" className="qsn-section qsn-section--objectifs">
        <div className="qsn-shell">
          <div className="qsn-objectifs__top">
            <div>
              <p className="qsn-kicker">Objectifs</p>
              <h2 className="qsn-h2">Des projets utiles, lisibles et suivis.</h2>
            </div>
            <p className="qsn-lead">
              Santé, technique, éducation, culture : tout ce qui améliore la
              vie quotidienne dans la région d'Antsiranana.
            </p>
          </div>

          <div className="qsn-objectifs">
            {OBJECTIFS.map((objectif) => (
              <article key={objectif.title} className="qsn-objectif">
                <h3>{objectif.title}</h3>
                <p>{objectif.intro}</p>
                <ul>
                  {objectif.items.map((item) => (
                    <li key={item}>
                      <CheckIcon />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="qsn-solidarite">
            <img src={actionImg} alt="Paysage de Diego-Suarez, territoire d'action de l'association" />
            <div>
              <h3>Solidarité internationale</h3>
              <p>
                Diego Brest participe également aux actions de solidarité
                internationale, aux marchés solidaires et à la vie associative
                locale, notamment à travers le repas malgache annuel.
              </p>
              <SectionLink to="contact" className="qsn-cta">
                Contacter l'association
                <ArrowIcon />
              </SectionLink>
            </div>
          </div>
        </div>
      </section>
    </section>
  )
}
