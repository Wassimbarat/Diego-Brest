import { withBase } from './basePath.js'

export class AuthApiError extends Error {
  constructor(message, status = 0, champs = {}) {
    super(message)
    this.name = 'AuthApiError'
    this.status = status
    this.champs = champs
  }
}

async function requeteJson(path, options = {}) {
  let response

  try {
    response = await fetch(withBase(path), {
      credentials: 'include',
      headers: { 'Content-Type': 'application/json', ...(options.headers ?? {}) },
      ...options,
    })
  } catch {
    throw new AuthApiError('Impossible de contacter le serveur. Vérifiez votre connexion et réessayez.')
  }

  let corps = null
  try {
    corps = await response.json()
  } catch {
    corps = null
  }

  if (!response.ok) {
    throw new AuthApiError(
      corps?.message ?? 'Une erreur inattendue est survenue.',
      response.status,
      corps?.errors ?? {},
    )
  }

  return corps
}

export const connexion = (email, motDePasse) =>
  requeteJson('api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, mot_de_passe: motDePasse }),
  })

export const deconnexion = () => requeteJson('api/auth/logout', { method: 'POST' })

export const membreCourant = () => requeteJson('api/auth/me')
