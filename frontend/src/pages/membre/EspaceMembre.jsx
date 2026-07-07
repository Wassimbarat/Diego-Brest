import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'
import logoDiego from '../../assets/logo diego.png'
import '../../styles/home.css'
import '../../styles/membre.css'

function IconeDocument() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 3h7l4 4v14H7V3Z" />
      <path d="M14 3v4h4" />
      <path d="M10 12h5M10 15.5h5" />
    </svg>
  )
}

function IconeCalendrier() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="4" y="5.5" width="16" height="15" rx="2.5" />
      <path d="M4 10h16M8.5 3.5v3.5M15.5 3.5v3.5" />
      <path d="M8.5 14h2.5" />
    </svg>
  )
}

function IconeMains() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 20.5s-7-4.3-7-9.5a3.8 3.8 0 0 1 7-2 3.8 3.8 0 0 1 7 2c0 5.2-7 9.5-7 9.5Z" />
    </svg>
  )
}

function IconeCarte() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3.5" y="5.5" width="17" height="13" rx="2.5" />
      <circle cx="9" cy="11" r="2" />
      <path d="M6.2 15.8c.6-1.4 1.6-2.1 2.8-2.1s2.2.7 2.8 2.1" />
      <path d="M14.5 9.5H18M14.5 12.5h3.5" />
    </svg>
  )
}

function IconeSortie() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M14 4H6v16h8" />
      <path d="M10.5 12H21m0 0-3.5-3.5M21 12l-3.5 3.5" />
    </svg>
  )
}

const RUBRIQUES = [
  {
    icone: IconeDocument,
    titre: 'Documents de l’association',
    texte: 'Comptes rendus, statuts et bulletins réservés aux adhérents.',
  },
  {
    icone: IconeCalendrier,
    titre: 'Événements à venir',
    texte: 'Rencontres, collectes et temps forts entre Brest et Antsiranana.',
  },
  {
    icone: IconeMains,
    titre: 'Suivi des parrainages',
    texte: 'Les nouvelles des enfants et des projets que vous soutenez.',
  },
  {
    icone: IconeCarte,
    titre: 'Mon adhésion',
    texte: 'Votre cotisation, vos reçus et vos informations personnelles.',
  },
]

function formaterDate(brute) {
  if (!brute) return null
  const date = new Date(String(brute).replace(' ', 'T'))
  if (Number.isNaN(date.getTime())) return null

  return new Intl.DateTimeFormat('fr-FR', { dateStyle: 'long', timeStyle: 'short' }).format(date)
}

export default function EspaceMembre() {
  const { membre, logout } = useAuth()
  const navigate = useNavigate()
  const [deconnexionEnCours, setDeconnexionEnCours] = useState(false)

  const prenom = membre?.prenom || membre?.nom || 'membre'
  const nomComplet = [membre?.prenom, membre?.nom].filter(Boolean).join(' ') || membre?.email
  const initiales = useMemo(() => {
    const lettres = [membre?.prenom?.[0], membre?.nom?.[0]].filter(Boolean).join('')
    return (lettres || membre?.email?.[0] || '?').toUpperCase()
  }, [membre])

  const derniereConnexion = formaterDate(membre?.derniere_connexion)

  const surDeconnexion = async () => {
    if (deconnexionEnCours) return
    setDeconnexionEnCours(true)
    await logout()
    navigate('/login', { replace: true })
  }

  return (
    <div className="db-home mb-page">
      <div className="mb-fond" aria-hidden="true" />

      <header className="mb-haut">
        <Link to="/" className="mb-marque">
          <img src={logoDiego} alt="" />
          <span>
            Association Diego Brest
            <small>Espace membre</small>
          </span>
        </Link>

        <button
          type="button"
          className="mb-sortie"
          onClick={surDeconnexion}
          disabled={deconnexionEnCours}
        >
          <IconeSortie />
          <span>{deconnexionEnCours ? 'Déconnexion…' : 'Se déconnecter'}</span>
        </button>
      </header>

      <main className="mb-corps">
        <section className="mb-accueil" style={{ '--i': 0 }}>
          <p className="mb-kicker">
            <span className="mb-kicker__pastille" />
            Bienvenue dans votre espace
          </p>
          <h1 className="mb-titre">
            Bonjour, <em>{prenom}</em>.
          </h1>
          <p className="mb-sous">
            Heureux de vous retrouver parmi les membres du pont Brest ↔ Antsiranana.
            {derniereConnexion
              ? ` Votre dernière visite remonte au ${derniereConnexion}.`
              : ' Ceci est votre première connexion à l’espace membre.'}
          </p>
        </section>

        <div className="mb-grille">
          <section className="mb-rubriques" aria-labelledby="mb-titre-rubriques" style={{ '--i': 1 }}>
            <h2 id="mb-titre-rubriques">Votre espace s'ouvre progressivement</h2>
            <p className="mb-rubriques__intro">
              L'espace membre est en cours de construction. Voici ce que vous y
              retrouverez dans les prochaines semaines.
            </p>

            <ul className="mb-liste">
              {RUBRIQUES.map((rubrique, index) => {
                const Icone = rubrique.icone
                return (
                  <li key={rubrique.titre} className="mb-liste__ligne" style={{ '--i': index + 2 }}>
                    <span className="mb-liste__icone">
                      <Icone />
                    </span>
                    <span className="mb-liste__texte">
                      <b>{rubrique.titre}</b>
                      <span>{rubrique.texte}</span>
                    </span>
                    <span className="mb-liste__etat">Bientôt</span>
                  </li>
                )
              })}
            </ul>
          </section>

          <aside className="mb-profil" aria-label="Votre profil" style={{ '--i': 2 }}>
            <div className="mb-profil__identite">
              <span className="mb-profil__avatar" aria-hidden="true">{initiales}</span>
              <div>
                <b>{nomComplet}</b>
                {membre?.fonction ? <span>{membre.fonction}</span> : null}
              </div>
            </div>

            <dl className="mb-profil__infos">
              <div>
                <dt>Email</dt>
                <dd>{membre?.email}</dd>
              </div>
              {membre?.ville || membre?.pays ? (
                <div>
                  <dt>Localisation</dt>
                  <dd>{[membre?.ville, membre?.pays].filter(Boolean).join(', ')}</dd>
                </div>
              ) : null}
              <div>
                <dt>Statut</dt>
                <dd>
                  <span className="mb-profil__role">
                    {membre?.role === 'admin' ? 'Administrateur' : 'Membre adhérent'}
                  </span>
                </dd>
              </div>
            </dl>

            <p className="mb-profil__note">
              Une information à mettre à jour ?{' '}
              <Link to="/contact">Écrivez-nous.</Link>
            </p>
          </aside>
        </div>
      </main>

      <footer className="mb-pied">
        Association Diego Brest — solidarité entre Brest et Antsiranana depuis 1997.
      </footer>
    </div>
  )
}
