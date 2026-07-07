import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useInView } from '../../hooks/useInView.js'
import { withBase } from '../../lib/basePath.js'

const EMPTY = { name: '', email: '', phone: '', subject: '', message: '' }
const SUBJECTS = {
  adhesion: 'Adhésion',
  don: 'Faire un don',
  parrainage: 'Parrainage',
  benevolat: 'Bénévolat / événements',
  autre: 'Autre',
}

/* Ordre des champs pour placer le focus sur la première erreur. */
const FIELD_IDS = {
  name: 'c-name',
  email: 'c-email',
  phone: 'c-phone',
  subject: 'c-subject',
  message: 'c-message',
}
const FIELD_ORDER = ['name', 'email', 'phone', 'subject', 'message']

/* Clés d'erreur renvoyées par l'API → champs du formulaire. */
const SERVER_FIELDS = {
  nom: 'name',
  email: 'email',
  telephone: 'phone',
  sujet: 'subject',
  message: 'message',
}

function validateContact(form) {
  const errors = {}

  if (form.name.trim() === '') {
    errors.name = 'Indiquez votre nom.'
  }

  if (form.email.trim() === '') {
    errors.email = 'Indiquez votre adresse email.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    errors.email = 'Cette adresse email ne semble pas valide.'
  }

  if (form.phone.trim() !== '' && !/^[+0-9 ().-]{6,20}$/.test(form.phone.trim())) {
    errors.phone = 'Ce numéro de téléphone ne semble pas valide.'
  }

  if (form.subject === '') {
    errors.subject = 'Choisissez un sujet.'
  }

  if (form.message.trim() === '') {
    errors.message = 'Écrivez votre message.'
  } else if (form.message.trim().length < 10) {
    errors.message = 'Détaillez votre demande en quelques mots (10 caractères minimum).'
  }

  return errors
}

function focusFirstError(errors) {
  const first = FIELD_ORDER.find((field) => errors[field])
  if (first) document.getElementById(FIELD_IDS[first])?.focus()
}

function cleanCode(value) {
  return value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 20)
}

function statusLabel(statut) {
  if (statut === 'traite') return 'Traitée'
  if (statut === 'lu') return 'En cours de traitement'
  return 'Nouvelle demande'
}

export default function ContactTrackingSection() {
  const [form, setForm] = useState(EMPTY)
  const [fieldErrors, setFieldErrors] = useState({})
  const [contactState, setContactState] = useState({ status: 'idle', data: null, error: null })
  const [trackInput, setTrackInput] = useState('')
  const [trackingState, setTrackingState] = useState({ status: 'idle', data: null, error: null })
  const [headRef, headIn] = useInView()
  const [gridRef, gridIn] = useInView({ threshold: 0.05 })

  const onChange = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
    setFieldErrors((errors) => (errors[name] ? { ...errors, [name]: undefined } : errors))
    if (contactState.status !== 'idle') {
      setContactState({ status: 'idle', data: null, error: null })
    }
  }

  const onSubmitContact = async (e) => {
    e.preventDefault()
    if (contactState.status === 'loading') return

    const locales = validateContact(form)
    if (Object.values(locales).some(Boolean)) {
      setFieldErrors(locales)
      focusFirstError(locales)
      return
    }

    setFieldErrors({})
    setContactState({ status: 'loading', data: null, error: null })

    try {
      const payload = {
        nom: form.name.trim(),
        email: form.email.trim(),
        telephone: form.phone.trim(),
        sujet: SUBJECTS[form.subject] || form.subject.trim(),
        message: form.message.trim(),
      }
      const response = await fetch(withBase('api/contact'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const json = await response.json().catch(() => ({}))

      if (!response.ok) {
        if (response.status === 422 && json.errors) {
          const serveur = {}
          for (const [cle, message] of Object.entries(json.errors)) {
            if (SERVER_FIELDS[cle]) serveur[SERVER_FIELDS[cle]] = message
          }
          if (Object.keys(serveur).length > 0) {
            setFieldErrors(serveur)
            focusFirstError(serveur)
            setContactState({ status: 'idle', data: null, error: null })
            return
          }
        }
        const message = json.message || Object.values(json.errors || {})[0] || "Impossible d'envoyer le message."
        throw new Error(message)
      }

      setContactState({ status: 'success', data: json.data, error: null })
      setTrackInput(json.data?.code_suivi || '')
      setTrackingState({ status: 'idle', data: null, error: null })
      setForm(EMPTY)
    } catch (error) {
      setContactState({
        status: 'error',
        data: null,
        error: error.message || "Impossible d'envoyer le message.",
      })
    }
  }

  const onSubmitTracking = async (e) => {
    e.preventDefault()
    const code = cleanCode(trackInput)
    setTrackInput(code)

    if (code.length !== 20) {
      setTrackingState({
        status: 'error',
        data: null,
        error: 'Le code de suivi doit contenir 20 caractères.',
      })
      return
    }

    setTrackingState({ status: 'loading', data: null, error: null })

    try {
      const response = await fetch(withBase(`api/contact/suivi/${code}`))
      const json = await response.json().catch(() => ({}))

      if (!response.ok) {
        throw new Error(json.message || 'Aucune demande trouvée pour ce code.')
      }

      setTrackingState({ status: 'success', data: json.data, error: null })
    } catch (error) {
      setTrackingState({
        status: 'error',
        data: null,
        error: error.message || 'Impossible de consulter cette demande.',
      })
    }
  }

  return (
    <section id="contact" className="db-contact">
      <div className="db-shell">
        <header
          className={`db-contact__head db-reveal${headIn ? ' is-visible' : ''}`}
          ref={headRef}
        >
          <span className="db-eyebrow">Échangeons</span>
          <h2 className="db-h2">
            Contactez l'association ou <span className="db-gradient-text">suivez votre demande</span>
          </h2>
          <p className="db-lead">
            Une question, un projet, une envie d'aider&nbsp;? Écrivez-nous. Chaque
            demande reçoit un code unique pour suivre son traitement.
          </p>
        </header>

        <div
          className={`db-contact__grid db-reveal${gridIn ? ' is-visible' : ''}`}
          ref={gridRef}
        >
          <div className="db-panel">
            <h3>Formulaire de contact</h3>
            <p className="db-panel__hint">
              Votre message est transmis à l'équipe. Un code de suivi est généré
              automatiquement après l'envoi.
            </p>

            <form className="db-form" onSubmit={onSubmitContact} noValidate>
              <div className="db-field">
                <label htmlFor="c-name">Nom</label>
                <input id="c-name" name="name" type="text" autoComplete="name"
                  placeholder="Votre nom" value={form.name} onChange={onChange}
                  aria-invalid={fieldErrors.name ? 'true' : undefined}
                  aria-describedby={fieldErrors.name ? 'c-name-erreur' : undefined}
                  className={fieldErrors.name ? 'db-invalid' : undefined} />
                {fieldErrors.name && (
                  <p className="db-field__error" id="c-name-erreur">{fieldErrors.name}</p>
                )}
              </div>
              <div className="db-field">
                <label htmlFor="c-email">Email</label>
                <input id="c-email" name="email" type="email" autoComplete="email"
                  placeholder="vous@exemple.fr" value={form.email} onChange={onChange}
                  aria-invalid={fieldErrors.email ? 'true' : undefined}
                  aria-describedby={fieldErrors.email ? 'c-email-erreur' : undefined}
                  className={fieldErrors.email ? 'db-invalid' : undefined} />
                {fieldErrors.email && (
                  <p className="db-field__error" id="c-email-erreur">{fieldErrors.email}</p>
                )}
              </div>
              <div className="db-field">
                <label htmlFor="c-phone">Téléphone <span className="db-field__optional">facultatif</span></label>
                <input id="c-phone" name="phone" type="tel" autoComplete="tel"
                  placeholder="06 12 34 56 78" value={form.phone} onChange={onChange}
                  aria-invalid={fieldErrors.phone ? 'true' : undefined}
                  aria-describedby={fieldErrors.phone ? 'c-phone-erreur' : undefined}
                  className={fieldErrors.phone ? 'db-invalid' : undefined} />
                {fieldErrors.phone && (
                  <p className="db-field__error" id="c-phone-erreur">{fieldErrors.phone}</p>
                )}
              </div>
              <div className="db-field">
                <label htmlFor="c-subject">Sujet</label>
                <select id="c-subject" name="subject" value={form.subject} onChange={onChange}
                  aria-invalid={fieldErrors.subject ? 'true' : undefined}
                  aria-describedby={fieldErrors.subject ? 'c-subject-erreur' : undefined}
                  className={fieldErrors.subject ? 'db-invalid' : undefined}>
                  <option value="" disabled>Choisir un sujet…</option>
                  {Object.entries(SUBJECTS).map(([value, label]) => (
                    <option value={value} key={value}>{label}</option>
                  ))}
                </select>
                {fieldErrors.subject && (
                  <p className="db-field__error" id="c-subject-erreur">{fieldErrors.subject}</p>
                )}
              </div>
              <div className="db-field db-field--full">
                <label htmlFor="c-message">Message</label>
                <textarea id="c-message" name="message" placeholder="Votre message…"
                  value={form.message} onChange={onChange}
                  aria-invalid={fieldErrors.message ? 'true' : undefined}
                  aria-describedby={fieldErrors.message ? 'c-message-erreur' : undefined}
                  className={fieldErrors.message ? 'db-invalid' : undefined} />
                {fieldErrors.message && (
                  <p className="db-field__error" id="c-message-erreur">{fieldErrors.message}</p>
                )}
              </div>

              <div className="db-form__actions">
                <button type="submit" className="db-btn db-btn--primary" disabled={contactState.status === 'loading'}>
                  {contactState.status === 'loading' ? 'Envoi…' : 'Envoyer'}
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </div>

              {contactState.status === 'success' && contactState.data?.code_suivi && (
                <p className="db-notice" role="status">
                  Message envoyé. Votre code de suivi est&nbsp;:
                  {' '}<code>{contactState.data.code_suivi}</code>
                </p>
              )}
              {contactState.status === 'error' && (
                <p className="db-notice db-notice--error" role="alert">
                  {contactState.error}
                </p>
              )}

              <p className="db-form__rgpd">
                Les informations transmises servent uniquement à traiter votre
                demande. <Link to="/mentions-legales">En savoir plus sur vos données</Link>.
              </p>
            </form>
          </div>

          <div className="db-panel">
            <h3>Suivre ma demande</h3>
            <p className="db-panel__hint">
              Saisissez le code reçu lors de votre demande pour consulter son
              avancement.
            </p>

            <span className="db-track__code">
              Chaque demande reçoit un <strong>code unique de 20 caractères</strong>
              {' '}permettant de suivre son traitement.
            </span>

            <form className="db-track__form db-form" onSubmit={onSubmitTracking} noValidate>
              <div className="db-field db-field--full">
                <label htmlFor="t-code">Code de suivi</label>
                <input id="t-code" name="trackingCode" type="text" maxLength={20}
                  placeholder="Ex : 7K2P9Q4M1XR8B5N3T6WZ"
                  value={trackInput}
                  onChange={(e) => {
                    setTrackInput(cleanCode(e.target.value))
                    if (trackingState.status !== 'idle') {
                      setTrackingState({ status: 'idle', data: null, error: null })
                    }
                  }} />
              </div>
              <div className="db-form__actions">
                <button type="submit" className="db-btn db-btn--ghost" disabled={trackingState.status === 'loading'}>
                  {trackingState.status === 'loading' ? 'Recherche…' : 'Suivre ma demande'}
                </button>
              </div>
              {trackingState.status === 'success' && trackingState.data && (
                <div className="db-status-card" role="status">
                  <span className={`db-status-pill db-status-pill--${trackingState.data.statut}`}>
                    {statusLabel(trackingState.data.statut)}
                  </span>
                  <strong>{trackingState.data.sujet}</strong>
                  <p>{trackingState.data.message}</p>
                  {trackingState.data.reponse_admin ? (
                    <blockquote>
                      <span>Réponse de l'association</span>
                      {trackingState.data.reponse_admin}
                    </blockquote>
                  ) : (
                    <p className="db-status-card__muted">
                      Votre demande a bien été reçue. Une réponse apparaîtra ici dès que l'équipe l'aura traitée.
                    </p>
                  )}
                </div>
              )}
              {trackingState.status === 'error' && (
                <p className="db-notice db-notice--error" role="alert">
                  {trackingState.error}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
