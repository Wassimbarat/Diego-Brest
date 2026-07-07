import { useEffect, useState } from 'react'
import { useInView } from '../../hooks/useInView.js'
import { withBase } from '../../lib/basePath.js'

import actuImg from '../../assets/diego4.jpg'

const FACEBOOK_URL =
  'https://www.facebook.com/pages/Association-Diego-Brest/308089842607316'

const NB_ACTUS = 3

function formatDate(iso) {
  if (!iso) return ''
  const [y, m, d] = iso.split('-').map(Number)
  const date = new Date(y, m - 1, d)
  return new Intl.DateTimeFormat('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date)
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12z" />
    </svg>
  )
}

function NewsCard({ actu }) {
  const [imgOk, setImgOk] = useState(true)
  const [ouvert, setOuvert] = useState(false)
  const [detail, setDetail] = useState({ status: 'idle', contenu: '' })

  const basculer = async () => {
    if (ouvert) {
      setOuvert(false)
      return
    }
    if (detail.status === 'ok') {
      setOuvert(true)
      return
    }
    if (detail.status === 'loading') return

    setDetail({ status: 'loading', contenu: '' })
    try {
      const r = await fetch(withBase(`api/actualites/${encodeURIComponent(actu.slug)}`))
      if (!r.ok) throw new Error(String(r.status))
      const json = await r.json()
      setDetail({ status: 'ok', contenu: json.data?.contenu || '' })
      setOuvert(true)
    } catch {
      setDetail({ status: 'error', contenu: '' })
    }
  }

  const paragraphes = detail.contenu.split(/\n+/).filter((p) => p.trim() !== '')

  return (
    <article className="db-news__card">
      <div className="db-news__media" aria-hidden={!actu.image || !imgOk}>
        {actu.image && imgOk ? (
          <img
            src={withBase(actu.image)}
            alt=""
            loading="lazy"
            onError={() => setImgOk(false)}
          />
        ) : (
          <div className="db-news__media-fallback" />
        )}
        {actu.date_publication && (
          <time className="db-news__date" dateTime={actu.date_publication}>
            {formatDate(actu.date_publication)}
          </time>
        )}
      </div>
      <div className="db-news__body">
        <h3>{actu.titre}</h3>
        <p>{actu.resume}</p>

        <div
          className={`db-news__fullwrap${ouvert ? ' is-open' : ''}`}
          aria-hidden={!ouvert}
        >
          <div className="db-news__full" id={`actu-contenu-${actu.id}`}>
            {paragraphes.map((paragraphe) => (
              <p key={paragraphe.slice(0, 40)}>{paragraphe}</p>
            ))}
          </div>
        </div>

        {detail.status === 'error' && (
          <p className="db-news__err" role="status">
            Impossible de charger l'article. Réessayez dans un instant.
          </p>
        )}

        <button
          type="button"
          className="db-news__more"
          onClick={basculer}
          aria-expanded={ouvert}
          aria-controls={`actu-contenu-${actu.id}`}
          disabled={detail.status === 'loading'}
        >
          {detail.status === 'loading' ? 'Chargement…' : ouvert ? 'Réduire' : 'Lire plus'}
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </article>
  )
}

export default function ActualitesSection({ limit = NB_ACTUS }) {
  const [ref, inView] = useInView()
  const [status, setStatus] = useState('loading')
  const [actus, setActus] = useState([])

  useEffect(() => {
    const ctrl = new AbortController()
    fetch(withBase(`api/actualites?limit=${limit}`), { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(r.status))))
      .then((json) => {
        setActus(Array.isArray(json.data) ? json.data : [])
        setStatus('ok')
      })
      .catch((err) => {
        if (err.name !== 'AbortError') setStatus('error')
      })
    return () => ctrl.abort()
  }, [limit])

  return (
    <section id="actualites" className="db-news">
      <div
        className="db-news__bg"
        style={{ backgroundImage: `url(${actuImg})` }}
        aria-hidden="true"
      />
      <div className="db-news__veil" aria-hidden="true" />

      <div className="db-shell">
        <div ref={ref} className={`db-reveal${inView ? ' is-visible' : ''}`}>
          <div className="db-news__head">
            <div>
              <span className="db-eyebrow">La vie de l'association</span>
              <h2 className="db-h2">Une association vivante</h2>
              <p className="db-lead">
                Repas malgache annuel, collectes, marchés solidaires, missions
                et rencontres rythment la vie de l'association.
              </p>
            </div>
            <a
              href={FACEBOOK_URL}
              className="db-fb"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FacebookIcon />
              Suivez-nous sur Facebook
            </a>
          </div>

          {status === 'loading' && (
            <div className="db-news__grid" aria-hidden="true">
              {Array.from({ length: Math.min(limit, 3) }, (_, i) => (
                <div className="db-news__card db-news__card--skeleton" key={i}>
                  <div className="db-news__media" />
                  <div className="db-news__body">
                    <span className="db-skel db-skel--title" />
                    <span className="db-skel" />
                    <span className="db-skel db-skel--short" />
                  </div>
                </div>
              ))}
            </div>
          )}

          {status === 'ok' && actus.length > 0 && (
            <div className="db-news__grid">
              {actus.map((a) => (
                <NewsCard actu={a} key={a.id} />
              ))}
            </div>
          )}

          {status === 'ok' && actus.length === 0 && (
            <p className="db-news__notice">
              Les prochaines actualités arriveront bientôt — en attendant,
              retrouvez-nous sur Facebook.
            </p>
          )}

          {status === 'error' && (
            <p className="db-news__notice" role="status">
              Impossible de charger les actualités pour le moment.
              Retrouvez-nous sur Facebook en attendant.
            </p>
          )}
        </div>
      </div>
    </section>
  )
}
