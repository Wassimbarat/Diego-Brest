import { useEffect, useRef } from 'react'
import { useInView } from '../../hooks/useInView.js'
import SectionLink from '../common/SectionLink.jsx'

export default function ImmersiveSection({
  id,
  eyebrow,
  title,
  text,
  ctaLabel,
  ctaTo = 'contact',
  image,
  align = 'left',
  children,
}) {
  const [cardRef, inView] = useInView()
  const sectionRef = useRef(null)
  const bgRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    const bg = bgRef.current
    if (!section || !bg) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let frame = 0
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const rect = section.getBoundingClientRect()
        const vh = window.innerHeight || 800
        const progress = (rect.top + rect.height / 2 - vh / 2) / vh
        const shift = Math.max(-40, Math.min(40, -progress * 50))
        bg.style.setProperty('--db-par', `${shift}px`)
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <section
      id={id}
      ref={sectionRef}
      className={`db-section db-section--media db-section--${align}`}
    >
      <div
        className="db-section__bg"
        ref={bgRef}
        style={image ? { '--db-sec-img': `url(${image})` } : undefined}
        aria-hidden="true"
      />
      <div className={`db-section__veil db-section__veil--${align}`} aria-hidden="true" />

      <div className="db-shell">
        <div
          ref={cardRef}
          className={`db-section__card db-reveal db-reveal--${align}${
            inView ? ' is-visible' : ''
          }`}
        >
          <span className="db-eyebrow">{eyebrow}</span>
          <h2 className="db-h2">{title}</h2>
          <p className="db-lead">{text}</p>

          {children}

          {ctaLabel && (
            <SectionLink
              to={ctaTo}
              className="db-btn db-btn--ghost"
              style={{ marginTop: 28 }}
            >
              {ctaLabel}
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </SectionLink>
          )}
        </div>
      </div>
    </section>
  )
}
