import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { connexion, deconnexion, membreCourant } from '../lib/authApi.js'

const AuthContext = createContext(null)

// statut : 'chargement' (vérification de session en cours) | 'connecte' | 'anonyme'
export function AuthProvider({ children }) {
  const [membre, setMembre] = useState(null)
  const [statut, setStatut] = useState('chargement')

  useEffect(() => {
    let actif = true

    membreCourant()
      .then((reponse) => {
        if (!actif) return
        setMembre(reponse.data)
        setStatut('connecte')
      })
      .catch(() => {
        if (!actif) return
        setMembre(null)
        setStatut('anonyme')
      })

    return () => {
      actif = false
    }
  }, [])

  const login = useCallback(async (email, motDePasse) => {
    const reponse = await connexion(email, motDePasse)
    setMembre(reponse.data)
    setStatut('connecte')
    return reponse.data
  }, [])

  const logout = useCallback(async () => {
    try {
      await deconnexion()
    } catch {
      // La session locale est effacée même si le serveur est injoignable.
    }
    setMembre(null)
    setStatut('anonyme')
  }, [])

  const value = useMemo(
    () => ({ membre, statut, login, logout }),
    [membre, statut, login, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const contexte = useContext(AuthContext)

  if (!contexte) {
    throw new Error('useAuth doit être utilisé à l’intérieur de <AuthProvider>.')
  }

  return contexte
}
