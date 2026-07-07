import { Link } from 'react-router-dom'
import SectionLink from '../common/SectionLink.jsx'
import { RUBRIQUES } from '../../data/rubriques.js'
import logoDiego from '../../assets/logo diego.png'

const FACEBOOK_URL =
  'https://www.facebook.com/pages/Association-Diego-Brest/308089842607316'

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12z" />
    </svg>
  )
}

export default function SiteFooter() {
  return (
    <footer className="db-footer">
      <div className="db-shell">
        <div className="db-footer__grid">
          <div className="db-footer__brand">
            <SectionLink to="accueil" className="db-brand">
              <img src={logoDiego} alt="Logo Diego Brest" className="db-brand__logo" />
              <span className="db-brand__txt">
                <span className="db-brand__name">Diego Brest</span>
                <span className="db-brand__sub">Brest · Antsiranana</span>
              </span>
            </SectionLink>
            <p>
              Association de solidarité internationale créée en 1997, au service
              des liens entre la Bretagne et le nord de Madagascar.
            </p>
            <a
              href={FACEBOOK_URL}
              className="db-fb"
              target="_blank"
              rel="noopener noreferrer"
              style={{ marginTop: 16 }}
            >
              <FacebookIcon />
              Suivez-nous sur Facebook
            </a>
          </div>

          <div className="db-footer__cols">
            <div className="db-footer__col">
              <h4>Découvrir</h4>
              <SectionLink to="qui-sommes-nous">Qui sommes-nous</SectionLink>
              {RUBRIQUES.map((r) => (
                <Link key={r.id} to={r.path}>
                  {r.label}
                </Link>
              ))}
            </div>
            <div className="db-footer__col">
              <h4>Agir</h4>
              <SectionLink to="soutenir">Nous soutenir</SectionLink>
              <Link to="/evenements/actualites">Actualités</Link>
              <SectionLink to="carte">Carte interactive</SectionLink>
              <SectionLink to="faq">FAQ</SectionLink>
              <SectionLink to="contact">Contact</SectionLink>
              <Link to="/login">Espace membre</Link>
            </div>
          </div>
        </div>

        <div className="db-footer__bottom">
          <span>© {new Date().getFullYear()} Association Diego Brest. Tous droits réservés.</span>
          <nav className="db-footer__legal" aria-label="Informations légales">
            <Link to="/mentions-legales">Mentions légales</Link>
            <Link to="/mentions-legales#donnees">Données personnelles</Link>
          </nav>
          <span>Solidarité Brest ↔ Antsiranana · Région Diana</span>
        </div>
      </div>
    </footer>
  )
}
