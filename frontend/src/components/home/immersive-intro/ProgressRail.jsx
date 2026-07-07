import { memo } from 'react'
import { SCENES } from './scenes.js'

export default memo(function ProgressRail({ activeIdx, onSelect }) {
  return (
    <nav className="di-rail" aria-label="Progression de l'intro">
      {SCENES.map((s, i) => (
        <button
          key={s.id}
          type="button"
          className={`di-rail__dot${i === activeIdx ? ' is-active' : ''}`}
          aria-label={`Aller à : ${s.kicker}`}
          aria-current={i === activeIdx ? 'true' : undefined}
          onClick={() => onSelect(i)}
        />
      ))}
    </nav>
  )
})
