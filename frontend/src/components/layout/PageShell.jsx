import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import '../../styles/home.css'
import '../../styles/pages.css'
import VisitorNavbar from './VisitorNavbar.jsx'
import SiteFooter from './SiteFooter.jsx'

/* Gabarit commun des pages de rubrique : héro imagé + fil d'Ariane,
   contenu, footer. Le contenu compose des blocs .pg-section / .pg-sheet. */
export default function PageShell({
  kicker,
  title,
  lead,
  image,
  imagePos = '50% 50%',
  breadcrumb = [],
  children,
}) {
  const location = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [location.pathname])

  useEffect(() => {
    const prev = document.title
    document.title = `${title} — Association Diego Brest`
    return () => {
      document.title = prev
    }
  }, [title])

  return (
    <div className="db-home pg-page">
      <button
        type="button"
        className="db-skip"
        onClick={() => {
          const m = document.getElementById('contenu')
          if (m) {
            m.focus()
            m.scrollIntoView()
          }
        }}
      >
        Aller au contenu
      </button>

      <VisitorNavbar />

      <header className="pg-hero">
        <div
          className="pg-hero__bg"
          style={image ? { backgroundImage: `url("${image}")`, backgroundPosition: imagePos } : undefined}
          aria-hidden="true"
        />
        <div className="pg-hero__veil" aria-hidden="true" />

        <div className="db-shell pg-hero__inner">
          <nav className="pg-crumbs" aria-label="Fil d'Ariane">
            <Link to="/">Accueil</Link>
            {breadcrumb.map((c) => (
              <Link key={c.to} to={c.to}>
                {c.label}
              </Link>
            ))}
            <span aria-current="page">{title}</span>
          </nav>

          {kicker && <p className="pg-kicker">{kicker}</p>}
          <h1 className="pg-title">{title}</h1>
          {lead && <p className="pg-lead">{lead}</p>}
        </div>
      </header>

      <main id="contenu" tabIndex={-1} className="pg-main">
        {children}
      </main>

      <SiteFooter />
    </div>
  )
}
