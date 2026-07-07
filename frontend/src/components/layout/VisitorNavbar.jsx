import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import SectionLink from '../common/SectionLink.jsx'
import { RUBRIQUES, QSN_SOUS_RUBRIQUES, SECTIONS_ACCUEIL } from '../../data/rubriques.js'
import logoDiego from '../../assets/logo diego.png'

/* Menu principal : ancres de la one-page (type section) et rubriques à
   pages dédiées (type page), avec leurs sous-menus respectifs. */
const LINKS = [
  { id: 'accueil', type: 'section', label: 'Accueil' },
  { id: 'carte', type: 'section', label: 'Carte' },
  {
    id: 'qui-sommes-nous',
    type: 'section',
    label: 'Qui sommes-nous',
    children: QSN_SOUS_RUBRIQUES.map((s) => ({ type: 'section', id: s.id, label: s.label })),
  },
  ...RUBRIQUES.map((r) => ({
    id: r.id,
    type: 'page',
    path: r.path,
    label: r.label,
    children: r.enfants.map((e) => ({ type: 'page', path: e.path, label: e.label })),
  })),
  { id: 'faq', type: 'section', label: 'FAQ' },
  { id: 'contact', type: 'section', label: 'Contact' },
]

/* Clé d'identification d'une sous-rubrique (ancre ou chemin de page). */
const childKey = (child) => (child.type === 'page' ? child.path : child.id)

/* Cibles du scrollspy sur la one-page : pour chaque entrée du menu, les ids
   DOM à surveiller. Les rubriques à pages sont représentées par leur section
   d'aperçu `rubrique-<id>` ; les ancres de sous-rubriques (Qui sommes-nous)
   activent aussi leur entrée de sous-menu. */
const SPY_TARGETS = LINKS.map((link) => ({
  link,
  targets:
    link.type === 'page'
      ? [{ domId: `rubrique-${link.id}`, child: '' }]
      : [
          { domId: link.id, child: '' },
          ...(link.children?.map((c) => ({ domId: c.id, child: c.id })) ?? []),
        ],
}))

function Chevron() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function NavItemLink({ link, className, ...rest }) {
  if (link.type === 'page') {
    return (
      <Link to={link.path} className={className} {...rest} />
    )
  }
  return <SectionLink to={link.id} className={className} {...rest} />
}

export default function VisitorNavbar() {
  const location = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('accueil')
  const [activeChild, setActiveChild] = useState('')
  const [logoOk, setLogoOk] = useState(true)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const path = location.pathname.replace(/\/+$/, '') || '/'

    /* Sur une page de rubrique : la rubrique parente ET la sous-rubrique
       correspondante sont marquées actives. */
    const pageLink = LINKS.find(
      (l) => l.type === 'page' && (path === l.path || path.startsWith(`${l.path}/`)),
    )
    if (pageLink) {
      const child = pageLink.children?.find(
        (c) => path === c.path || path.startsWith(`${c.path}/`),
      )
      setActive(pageLink.id)
      setActiveChild(child ? child.path : '')
      return undefined
    }

    const sectionId = path.replace(/^\/+/, '') || 'accueil'
    if (!SECTIONS_ACCUEIL.has(sectionId)) {
      setActive('')
      setActiveChild('')
      return undefined
    }

    /* Sur la one-page : scrollspy basé position sur toutes les entrées du
       menu (ancres, sous-ancres et sections d'aperçu des rubriques). */
    let raf = 0

    const home = document.querySelector('.db-home')
    const navH =
      (home && parseInt(getComputedStyle(home).getPropertyValue('--db-nav-h'), 10)) ||
      74
    const line = navH + 20

    const compute = () => {
      raf = 0
      let current = LINKS[0].id
      let currentChild = ''
      let bestTop = Number.NEGATIVE_INFINITY
      for (const { link, targets } of SPY_TARGETS) {
        for (const target of targets) {
          const el = document.getElementById(target.domId)
          if (!el) continue
          const top = el.getBoundingClientRect().top
          if (top - line <= 0 && top > bestTop) {
            current = link.id
            currentChild = target.child
            bestTop = top
          }
        }
      }

      setActive((prev) => (prev === current ? prev : current))
      setActiveChild((prev) => (prev === currentChild ? prev : currentChild))
    }

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(compute)
    }

    compute()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  /* Referme le menu mobile à chaque navigation. */
  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  const close = () => setOpen(false)

  return (
    <>
      <header className={`db-nav${scrolled ? ' is-scrolled' : ''}`}>
        <nav className="db-nav__inner" aria-label="Navigation principale">
          <SectionLink to="accueil" className="db-brand" aria-label="Diego Brest — accueil">
            {logoOk ? (
              <img
                src={logoDiego}
                alt="Logo de l'association Diego Brest"
                className="db-brand__logo"
                onError={() => setLogoOk(false)}
              />
            ) : (
              <span className="db-brand__logo-fallback" aria-hidden="true">
                DB
              </span>
            )}
            <span className="db-brand__txt">
              <span className="db-brand__name">Diego Brest</span>
              <span className="db-brand__sub">Brest · Antsiranana</span>
            </span>
          </SectionLink>

          <ul className="db-nav__links">
            {LINKS.map((link) => {
              const isActive = active === link.id

              if (link.children) {
                return (
                  <li
                    key={link.id}
                    className={`db-nav__item db-nav__item--hasmenu${isActive ? ' is-active' : ''}`}
                  >
                    <NavItemLink
                      link={link}
                      className={`db-nav__link db-nav__link--menu${isActive ? ' is-active' : ''}`}
                      aria-current={isActive ? 'true' : undefined}
                    >
                      {link.label}
                      <Chevron />
                    </NavItemLink>
                    <div className="db-nav__submenu" aria-label={`Sous-menu ${link.label}`}>
                      {link.children.map((child) => {
                        const isChildActive = activeChild === childKey(child)
                        return (
                          <NavItemLink
                            key={childKey(child)}
                            link={child}
                            className={isChildActive ? 'is-active' : undefined}
                            aria-current={isChildActive ? 'true' : undefined}
                          >
                            {child.label}
                          </NavItemLink>
                        )
                      })}
                    </div>
                  </li>
                )
              }

              return (
                <li key={link.id}>
                  <NavItemLink
                    link={link}
                    className={`db-nav__link${isActive ? ' is-active' : ''}`}
                    aria-current={isActive ? 'true' : undefined}
                  >
                    {link.label}
                  </NavItemLink>
                </li>
              )
            })}
          </ul>

          <div className="db-nav__cta">
            <SectionLink to="soutenir" className="db-nav__don">
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M12 21s-7.5-4.9-10-9.6C.6 8.4 2.6 5 6 5c2 0 3.4 1 4.5 2.6a1.8 1.8 0 0 0 3 0C14.6 6 16 5 18 5c3.4 0 5.4 3.4 4 6.4C19.5 16.1 12 21 12 21z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Faire un don
            </SectionLink>
            <Link to="/login" className="db-nav__login" aria-label="Connexion à l'espace membre">
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" width="16" height="16">
                <path
                  d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4M10 17l5-5-5-5M15 12H3"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="db-nav__login-txt">Connexion</span>
            </Link>

            <button
              type="button"
              className={`db-burger${open ? ' is-open' : ''}`}
              aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
              aria-expanded={open}
              aria-controls="db-mobile-menu"
              onClick={() => setOpen((v) => !v)}
            >
              <span aria-hidden="true" />
            </button>
          </div>
        </nav>
      </header>

      <div
        id="db-mobile-menu"
        className={`db-mobile${open ? ' is-open' : ''}`}
        aria-hidden={!open}
      >
        {LINKS.map((link) => {
          const isActive = active === link.id

          if (link.children) {
            return (
              <div key={link.id} className="db-mobile__group">
                <NavItemLink
                  link={link}
                  className={isActive ? 'is-active' : undefined}
                  onClick={close}
                  tabIndex={open ? 0 : -1}
                >
                  {link.label}
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" width="18" height="18">
                    <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </NavItemLink>
                <div className="db-mobile__sub">
                  {link.children.map((child) => {
                    const isChildActive = activeChild === childKey(child)
                    return (
                      <NavItemLink
                        key={childKey(child)}
                        link={child}
                        className={isChildActive ? 'is-active' : undefined}
                        aria-current={isChildActive ? 'true' : undefined}
                        onClick={close}
                        tabIndex={open ? 0 : -1}
                      >
                        {child.label}
                      </NavItemLink>
                    )
                  })}
                </div>
              </div>
            )
          }

          return (
            <NavItemLink
              key={link.id}
              link={link}
              className={isActive ? 'is-active' : undefined}
              onClick={close}
              tabIndex={open ? 0 : -1}
            >
              {link.label}
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" width="18" height="18">
                <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </NavItemLink>
          )
        })}
        <SectionLink
          to="soutenir"
          className="db-mobile__don"
          onClick={close}
          tabIndex={open ? 0 : -1}
        >
          Faire un don
        </SectionLink>
        <Link
          to="/login"
          className="db-mobile__login"
          onClick={close}
          tabIndex={open ? 0 : -1}
        >
          Connexion
        </Link>
      </div>
    </>
  )
}
