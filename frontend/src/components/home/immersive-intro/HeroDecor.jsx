import { memo } from 'react'

/* Décor du héro : voile d'assombrissement + halos colorés.
   (Les vignettes photo flottantes ont été retirées à la demande.) */
export default memo(function HeroDecor({ opacity = 1 }) {
  return (
    <div
      className="di-herodecor"
      aria-hidden="true"
      style={{ opacity, visibility: Number(opacity) === 0 ? 'hidden' : 'visible' }}
    >
      <span className="di-hero-dim" />

      <span className="di-halo di-halo--cyan" />
      <span className="di-halo di-halo--teal" />
      <span className="di-halo di-halo--amber" />
    </div>
  )
})
