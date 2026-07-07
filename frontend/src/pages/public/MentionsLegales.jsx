import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import logoDiego from '../../assets/logo diego.png'
import '../../styles/home.css'
import '../../styles/legal.css'

function ACompleter({ children }) {
  return <mark className="lgl-todo">{children}</mark>
}

export default function MentionsLegales() {
  const location = useLocation()

  useEffect(() => {
    if (location.hash) {
      const el = document.getElementById(location.hash.slice(1))
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        return
      }
    }
    window.scrollTo(0, 0)
  }, [location.hash])

  return (
    <div className="db-home lgl-page">
      <header className="lgl-haut">
        <Link to="/" className="lgl-marque">
          <img src={logoDiego} alt="" />
          <span>Association Diego Brest</span>
        </Link>
        <Link to="/" className="lgl-retour">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M15 5 8 12l7 7" />
          </svg>
          Retour au site
        </Link>
      </header>

      <main className="lgl-corps">
        <p className="lgl-kicker">Informations réglementaires</p>
        <h1 className="lgl-titre">
          Mentions légales <em>&amp; données personnelles</em>
        </h1>
        <p className="lgl-maj">Dernière mise à jour : juillet 2026</p>

        <section className="lgl-section" aria-labelledby="lgl-editeur">
          <h2 id="lgl-editeur">Éditeur du site</h2>
          <p>
            Ce site est édité par l'<strong>Association Diego Brest</strong>,
            association de solidarité internationale régie par la loi du
            1<sup>er</sup> juillet 1901, créée en 1997 à Brest.
          </p>
          <ul>
            <li>
              Siège social : <ACompleter>adresse du siège à compléter</ACompleter>, Brest
            </li>
            <li>
              Directeur ou directrice de la publication :{' '}
              <ACompleter>nom de la présidence à compléter</ACompleter>
            </li>
            <li>
              Contact : via le <Link to="/contact">formulaire de contact</Link> du site
            </li>
          </ul>
        </section>

        <section className="lgl-section" aria-labelledby="lgl-hebergeur">
          <h2 id="lgl-hebergeur">Hébergement</h2>
          <p>
            Le site est hébergé par <strong>OVH SAS</strong>, 2 rue Kellermann,
            59100 Roubaix, France — ovhcloud.com.
          </p>
        </section>

        <section className="lgl-section" aria-labelledby="lgl-pi">
          <h2 id="lgl-pi">Propriété intellectuelle</h2>
          <p>
            Sauf mention contraire, les textes, photographies et éléments
            graphiques de ce site appartiennent à l'Association Diego Brest ou
            sont utilisés avec l'accord de leurs auteurs. Toute reproduction à
            des fins commerciales sans autorisation préalable est interdite.
            Les fonds de carte affichés dans la section « Carte » proviennent
            d'Esri World Imagery et des contributeurs OpenStreetMap, sous leurs
            licences respectives.
          </p>
        </section>

        <section className="lgl-section" id="donnees" aria-labelledby="lgl-donnees">
          <h2 id="lgl-donnees">Données personnelles</h2>
          <p>
            Les données saisies dans le formulaire de contact (nom, adresse
            email, téléphone facultatif, message) sont utilisées uniquement
            pour répondre à votre demande. Elles sont destinées aux seuls
            bénévoles de l'association chargés de son traitement et ne sont ni
            cédées ni vendues à des tiers.
          </p>
          <p>
            L'espace membre traite les informations liées à votre adhésion
            (identité, coordonnées, cotisation). Ces comptes sont créés par
            l'association pour ses adhérents.
          </p>
          <p>
            Les messages de contact sont conservés le temps de leur traitement,
            puis au plus <ACompleter>durée à confirmer par l'association</ACompleter>.
            Conformément au règlement général sur la protection des données
            (RGPD) et à la loi Informatique et Libertés, vous disposez d'un
            droit d'accès, de rectification, d'effacement et d'opposition sur
            vos données. Pour l'exercer, écrivez-nous via le{' '}
            <Link to="/contact">formulaire de contact</Link>. Vous pouvez
            également adresser une réclamation à la CNIL (cnil.fr).
          </p>
        </section>

        <section className="lgl-section" aria-labelledby="lgl-cookies">
          <h2 id="lgl-cookies">Cookies</h2>
          <p>
            Ce site n'utilise ni cookie publicitaire ni outil de mesure
            d'audience. Un unique cookie de session, strictement nécessaire au
            fonctionnement de l'espace membre, est déposé lors de la connexion ;
            il est exempté de consentement au sens des recommandations de la
            CNIL. Les polices de caractères sont hébergées sur ce même site,
            sans requête vers des services tiers.
          </p>
        </section>

        <p className="lgl-pied-note">
          Une question sur ces informations ?{' '}
          <Link to="/contact">Contactez l'association.</Link>
        </p>
      </main>

      <footer className="lgl-pied">
        © {new Date().getFullYear()} Association Diego Brest — solidarité entre
        Brest et Antsiranana depuis 1997.
      </footer>
    </div>
  )
}
