import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'
import '../../styles/home.css'
import '../../styles/membre.css'

function EcranVerification() {
  return (
    <div className="db-home mb-verif" role="status" aria-live="polite">
      <div className="mb-verif__inner">
        <div className="mb-verif__bar" aria-hidden="true" />
        <div className="mb-skel mb-skel--titre" aria-hidden="true" />
        <div className="mb-skel mb-skel--ligne" aria-hidden="true" />
        <div className="mb-skel mb-skel--ligne mb-skel--courte" aria-hidden="true" />
        <span className="mb-verif__texte">Vérification de votre session…</span>
      </div>
    </div>
  )
}

export default function RequireAuth({ children }) {
  const { statut } = useAuth()
  const location = useLocation()

  if (statut === 'chargement') {
    return <EcranVerification />
  }

  if (statut === 'anonyme') {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />
  }

  return children
}
