import { useCallback, useEffect, useRef, useState } from 'react'
import { useInertialProgress } from '../../../hooks/useInertialProgress.js'
import { SCENES, computeIntro } from './scenes.js'
import { ScenePhotos, SceneTexts } from './SceneLayers.jsx'
import Atmosphere from './Atmosphere.jsx'
import HeroDecor from './HeroDecor.jsx'
import HistoireDecor from './HistoireDecor.jsx'
import ProgressRail from './ProgressRail.jsx'

const N = SCENES.length

const ANCHOR_IDS = new Set(['presentation', 'missions', 'histoire'])

export default function ImmersiveIntro() {
  const trackRef = useRef(null)
  const stageRef = useRef(null)
  const p = useInertialProgress(trackRef)
  const [reduce] = useState(
    () =>
      typeof window !== 'undefined' &&
      !!window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const vals = computeIntro(p, reduce)

  useEffect(() => {
    for (const s of SCENES) {
      for (const src of [s.src, s.fallback]) {
        const img = new Image()
        img.src = src
        img.decode?.().catch(() => {})
      }
    }
  }, [])

  useEffect(() => {
    const stage = stageRef.current
    if (!stage || typeof window === 'undefined' || !window.matchMedia) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const fine = window.matchMedia('(pointer: fine)').matches
    if (reduce || !fine) return

    let raf = 0
    let mx = 0
    let my = 0
    const apply = () => {
      raf = 0
      stage.style.setProperty('--di-mx', mx.toFixed(3))
      stage.style.setProperty('--di-my', my.toFixed(3))
    }
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(apply)
    }
    const onMove = (e) => {
      mx = (e.clientX / window.innerWidth - 0.5) * 2
      my = (e.clientY / window.innerHeight - 0.5) * 2
      schedule()
    }
    const onLeave = () => {
      mx = 0
      my = 0
      schedule()
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    window.addEventListener('blur', onLeave)
    return () => {
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('mouseleave', onLeave)
      window.removeEventListener('blur', onLeave)
      cancelAnimationFrame(raf)
    }
  }, [])

  const scrollToScene = useCallback((i) => {
    const track = trackRef.current
    if (!track) return
    const scrollable = track.offsetHeight - window.innerHeight
    const top = track.offsetTop + (i / N) * Math.max(0, scrollable)
    window.scrollTo({ top, behavior: 'smooth' })
  }, [])

  return (
    <section id="accueil" className="di-track" ref={trackRef}>
      {SCENES.map((s, i) =>
        ANCHOR_IDS.has(s.id) ? (
          <span
            key={`anchor-${s.id}`}
            id={s.id}
            className="di-anchor"
            aria-hidden="true"
            style={{
              top: `calc((100% - 100vh) * ${i / N})`,
              height: `calc((100% - 100vh) / ${N})`,
            }}
          />
        ) : null,
      )}

      <div className="di-stage" ref={stageRef}>
        <div className="di-tilt">
          <ScenePhotos scenes={vals.scenes} />

          <Atmosphere
            sunOpacity={vals.sunOpacity}
            particleOpacity={vals.particleOpacity}
            particleY={vals.particleY}
            leafOpacity={vals.leafOpacity}
            starOpacity={vals.starOpacity}
            coreOpacity={(1 - Number(vals.heroOpacity) * 0.9).toFixed(3)}
            vignetteOpacity={(1 - Number(vals.heroOpacity) * 0.65).toFixed(3)}
            scrimOpacity={(1 - Number(vals.heroOpacity) * 0.72).toFixed(3)}
          />

          <HeroDecor opacity={vals.heroOpacity} />

          <HistoireDecor opacity={vals.histoireOpacity} />
        </div>

        <SceneTexts scenes={vals.scenes} />

        <ProgressRail activeIdx={vals.activeIdx} onSelect={scrollToScene} />

        <div className="di-hint" style={{ opacity: vals.hintOpacity }} aria-hidden="true">
          <span className="di-hint__txt">Défiler</span>
          <span className="di-hint__chev" />
        </div>
      </div>
    </section>
  )
}
