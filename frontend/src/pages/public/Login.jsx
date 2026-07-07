import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'
import { AuthApiError } from '../../lib/authApi.js'
import logoDiego from '../../assets/logo diego.png'
import boucleIle from '../../assets/pain-de-sucre-loop.mp4'
import posterIle from '../../assets/pain-de-sucre-poster.jpg'
import '../../styles/home.css'
import '../../styles/login.css'

function useMouvementReduit() {
  const [reduit, setReduit] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const surChangement = (event) => setReduit(event.matches)
    media.addEventListener('change', surChangement)
    return () => media.removeEventListener('change', surChangement)
  }, [])

  return reduit
}

function IconeOeil({ barre }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2.5 12s3.5-6.5 9.5-6.5S21.5 12 21.5 12s-3.5 6.5-9.5 6.5S2.5 12 2.5 12Z" />
      <circle cx="12" cy="12" r="2.8" />
      {barre ? <path d="M4 20 20 4" /> : null}
    </svg>
  )
}

function IconeAlerte() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3.5 22 20H2L12 3.5Z" />
      <path d="M12 10v4.5" />
      <circle cx="12" cy="17.2" r="0.4" fill="currentColor" />
    </svg>
  )
}

export default function Login() {
  const { statut, login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const mouvementReduit = useMouvementReduit()

  const destination = location.state?.from ?? '/espace-membre'

  const [valeurs, setValeurs] = useState({ email: '', motDePasse: '' })
  const [erreurs, setErreurs] = useState({})
  const [erreurGlobale, setErreurGlobale] = useState('')
  const [envoi, setEnvoi] = useState(false)
  const [mdpVisible, setMdpVisible] = useState(false)
  const [secousse, setSecousse] = useState(false)
  const refEmail = useRef(null)

  const anneeCourante = useMemo(() => new Date().getFullYear(), [])

  useEffect(() => {
    refEmail.current?.focus()
  }, [])

  if (statut === 'connecte') {
    return <Navigate to={destination} replace />
  }

  const majChamp = (champ) => (event) => {
    setValeurs((precedent) => ({ ...precedent, [champ]: event.target.value }))
    setErreurs((precedent) => ({ ...precedent, [champ]: undefined }))
    setErreurGlobale('')
  }

  const validerLocalement = () => {
    const suivantes = {}

    if (valeurs.email.trim() === '') {
      suivantes.email = 'Indiquez votre adresse email.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valeurs.email.trim())) {
      suivantes.email = 'Cette adresse email ne semble pas valide.'
    }

    if (valeurs.motDePasse === '') {
      suivantes.motDePasse = 'Indiquez votre mot de passe.'
    }

    return suivantes
  }

  const declencherSecousse = () => {
    setSecousse(false)
    requestAnimationFrame(() => setSecousse(true))
  }

  const surSoumission = async (event) => {
    event.preventDefault()
    if (envoi) return

    const locales = validerLocalement()
    if (Object.keys(locales).length > 0) {
      setErreurs(locales)
      declencherSecousse()
      return
    }

    setEnvoi(true)
    setErreurGlobale('')

    try {
      await login(valeurs.email.trim(), valeurs.motDePasse)
      navigate(destination, { replace: true })
    } catch (erreur) {
      if (erreur instanceof AuthApiError && erreur.status === 422) {
        setErreurs({
          email: erreur.champs.email,
          motDePasse: erreur.champs.mot_de_passe,
        })
      } else {
        setErreurGlobale(erreur.message ?? 'Une erreur inattendue est survenue.')
      }
      declencherSecousse()
      setEnvoi(false)
    }
  }

  return (
    <div className="db-home lg-page">
      <div className="lg-media" aria-hidden="true">
        {mouvementReduit ? (
          <img className="lg-media__visuel" src={posterIle} alt="" />
        ) : (
          <video
            className="lg-media__visuel"
            src={boucleIle}
            poster={posterIle}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
          />
        )}
        <div className="lg-media__voile" />
        <div className="lg-media__horizon" />
      </div>

      <header className="lg-haut">
        <Link to="/" className="lg-marque">
          <img src={logoDiego} alt="" />
          <span>Association Diego Brest</span>
        </Link>
        <Link to="/" className="lg-retour">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M15 5 8 12l7 7" />
          </svg>
          Retour au site
        </Link>
      </header>

      <main className="lg-layout">
        <section className="lg-hero">
          <p className="lg-hero__kicker">
            <span className="lg-hero__pastille" />
            Espace membre
          </p>
          <h1 className="lg-hero__titre">
            Le soleil se couche sur la baie,
            <br />
            <em>la solidarité, jamais.</em>
          </h1>
          <p className="lg-hero__sous">
            Brest ↔ Antsiranana, un pont humain depuis 1997.
          </p>
        </section>

        <section className="lg-panneau" aria-labelledby="lg-titre-connexion">
          <form
            className={`lg-forme${secousse ? ' lg-forme--secousse' : ''}`}
            onSubmit={surSoumission}
            noValidate
            onAnimationEnd={() => setSecousse(false)}
          >
            <div className="lg-forme__entete" style={{ '--i': 0 }}>
              <h2 id="lg-titre-connexion">Connexion</h2>
              <p>Accédez à vos documents, événements et informations d'adhésion.</p>
            </div>

            {erreurGlobale !== '' && (
              <div className="lg-alerte" role="alert">
                <IconeAlerte />
                <span>{erreurGlobale}</span>
              </div>
            )}

            <div className="lg-champ" style={{ '--i': 1 }}>
              <label htmlFor="lg-email">Adresse email</label>
              <input
                id="lg-email"
                ref={refEmail}
                type="email"
                name="email"
                autoComplete="email"
                inputMode="email"
                placeholder="prenom.nom@exemple.fr"
                value={valeurs.email}
                onChange={majChamp('email')}
                aria-invalid={erreurs.email ? 'true' : undefined}
                aria-describedby={erreurs.email ? 'lg-email-erreur' : undefined}
                className={erreurs.email ? 'lg-invalide' : undefined}
                disabled={envoi}
              />
              {erreurs.email ? (
                <p className="lg-champ__erreur" id="lg-email-erreur">{erreurs.email}</p>
              ) : (
                <p className="lg-champ__aide">Celle utilisée lors de votre adhésion.</p>
              )}
            </div>

            <div className="lg-champ" style={{ '--i': 2 }}>
              <label htmlFor="lg-mdp">Mot de passe</label>
              <div className="lg-champ__mdp">
                <input
                  id="lg-mdp"
                  type={mdpVisible ? 'text' : 'password'}
                  name="mot_de_passe"
                  autoComplete="current-password"
                  placeholder="Votre mot de passe"
                  value={valeurs.motDePasse}
                  onChange={majChamp('motDePasse')}
                  aria-invalid={erreurs.motDePasse ? 'true' : undefined}
                  aria-describedby={erreurs.motDePasse ? 'lg-mdp-erreur' : undefined}
                  className={erreurs.motDePasse ? 'lg-invalide' : undefined}
                  disabled={envoi}
                />
                <button
                  type="button"
                  className="lg-champ__bascule"
                  onClick={() => setMdpVisible((v) => !v)}
                  aria-label={mdpVisible ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}
                  disabled={envoi}
                >
                  <IconeOeil barre={mdpVisible} />
                </button>
              </div>
              {erreurs.motDePasse ? (
                <p className="lg-champ__erreur" id="lg-mdp-erreur">{erreurs.motDePasse}</p>
              ) : (
                <p className="lg-champ__aide">Mot de passe remis par l'association.</p>
              )}
            </div>

            <button type="submit" className="lg-envoyer" style={{ '--i': 3 }} disabled={envoi}>
              {envoi ? (
                <>
                  <span className="lg-envoyer__spin" aria-hidden="true" />
                  Connexion en cours…
                </>
              ) : (
                'Se connecter'
              )}
            </button>

            <p className="lg-forme__pied" style={{ '--i': 4 }}>
              Pas encore membre ?{' '}
              <Link to="/contact">Contactez l'association pour adhérer.</Link>
            </p>
          </form>

          <p className="lg-panneau__mention">
            © {anneeCourante} Association Diego Brest — accès réservé aux adhérents.
          </p>
        </section>
      </main>
    </div>
  )
}
