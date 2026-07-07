import { Link } from 'react-router-dom'
import logoDiego from '../../assets/logo diego.png'
import '../../styles/home.css'
import '../../styles/page404.css'

export default function PageIntrouvable() {
  return (
    <div className="db-home nf-page">
      <span className="nf-chiffre" aria-hidden="true">404</span>

      <header className="nf-haut">
        <Link to="/" className="nf-marque">
          <img src={logoDiego} alt="" />
          <span>Association Diego Brest</span>
        </Link>
      </header>

      <main className="nf-corps">
        <p className="nf-kicker">Erreur 404</p>
        <h1 className="nf-titre">
          Cette page a pris <em>le large</em>.
        </h1>
        <p className="nf-texte">
          L'adresse demandée n'existe pas — ou plus. Le reste du site est
          toujours à quai, entre Brest et Antsiranana.
        </p>

        <div className="nf-actions">
          <Link to="/" className="db-btn db-btn--primary">
            Retour à l'accueil
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
          <Link to="/contact" className="db-btn db-btn--ghost">
            Nous contacter
          </Link>
        </div>

        <nav className="nf-liens" aria-label="Pages principales">
          <Link to="/carte">La carte</Link>
          <Link to="/actualites">Actualités</Link>
          <Link to="/soutenir">Nous soutenir</Link>
          <Link to="/login">Espace membre</Link>
        </nav>
      </main>

      <footer className="nf-pied">
        © {new Date().getFullYear()} Association Diego Brest
      </footer>
    </div>
  )
}
