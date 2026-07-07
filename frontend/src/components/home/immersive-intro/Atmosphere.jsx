import { memo, useMemo } from 'react'

const ACCENT = '#f4d58d'

const LEAF_COLORS = [
  'rgba(45, 212, 191, 0.42)',
  'rgba(74, 222, 128, 0.38)',
  'rgba(34, 132, 104, 0.52)',
  'rgba(244, 213, 141, 0.4)',
]

function buildMotes(n) {
  const arr = []
  for (let i = 0; i < n; i++) {
    const size = (2 + Math.random() * 4.5).toFixed(1)
    const dur = (9 + Math.random() * 12).toFixed(1)
    const delay = (-Math.random() * 20).toFixed(1)
    const blur = (Math.random() * 1.1).toFixed(2)
    const z = Math.round(Math.random() * 440 - 230)
    const fz = z * 0.06
    arr.push({
      wrapper: {
        left: `${(4 + Math.random() * 92).toFixed(2)}%`,
        top: `${(10 + Math.random() * 82).toFixed(2)}%`,
        transform: `perspective(1100px) translateZ(${z}px)`,
        translate: `calc(var(--di-mx, 0) * ${fz.toFixed(1)}px) calc(var(--di-my, 0) * ${(fz * 0.7).toFixed(1)}px)`,
      },
      inner: {
        width: `${size}px`,
        height: `${size}px`,
        filter: `blur(${blur}px)`,
        boxShadow: `0 0 8px 1px ${ACCENT}66`,
        animation: `di-float ${dur}s ease-in-out ${delay}s infinite`,
      },
    })
  }
  return arr
}

function buildLeaves(n) {
  const arr = []
  for (let i = 0; i < n; i++) {
    const w = 22 + Math.random() * 26
    const z = Math.round(Math.random() * 480 - 260)
    const fz = z * 0.07
    arr.push({
      wrapper: {
        left: `${(Math.random() * 96).toFixed(2)}%`,
        transform: `perspective(1100px) translateZ(${z}px) rotateZ(${Math.round(Math.random() * 360)}deg)`,
        translate: `calc(var(--di-mx, 0) * ${fz.toFixed(1)}px) calc(var(--di-my, 0) * ${(fz * 0.6).toFixed(1)}px)`,
        filter: `blur(${(Math.abs(z) / 300).toFixed(2)}px)`,
      },
      inner: {
        width: `${w.toFixed(0)}px`,
        height: `${(w * (1.5 + Math.random() * 0.5)).toFixed(0)}px`,
        background: `linear-gradient(135deg, ${LEAF_COLORS[i % LEAF_COLORS.length]}, ${LEAF_COLORS[(i + 2) % LEAF_COLORS.length]})`,
        opacity: (0.4 + Math.random() * 0.35).toFixed(2),
        animation: `di-leaf ${(14 + Math.random() * 12).toFixed(1)}s linear ${(-Math.random() * 26).toFixed(1)}s infinite`,
      },
    })
  }
  return arr
}

function buildStars(n) {
  const arr = []
  for (let i = 0; i < n; i++) {
    const s = (1 + Math.random() * 1.6).toFixed(1)
    arr.push({
      left: `${(Math.random() * 100).toFixed(2)}%`,
      top: `${(Math.random() * 68).toFixed(2)}%`,
      width: `${s}px`,
      height: `${s}px`,
      animation: `di-twinkle ${(2.5 + Math.random() * 4).toFixed(1)}s ease-in-out ${(-Math.random() * 6).toFixed(1)}s infinite`,
    })
  }
  return arr
}

export default memo(function Atmosphere({
  sunOpacity = 1,
  particleOpacity = 1,
  particleY = 0,
  leafOpacity = 1,
  starOpacity = 0,
  coreOpacity = 1,
  vignetteOpacity = 1,
  scrimOpacity = 1,
  density = 16,
  leafDensity = 7,
  grain = true,
}) {
  const motes = useMemo(
    () =>
      buildMotes(density).map((m, i) => (
        <span key={i} className="di-mote3d" style={m.wrapper}>
          <span className="di-mote" style={m.inner} />
        </span>
      )),
    [density],
  )

  const leaves = useMemo(
    () =>
      buildLeaves(leafDensity).map((l, i) => (
        <span key={i} className="di-leaf3d" style={l.wrapper}>
          <span className="di-leaf" style={l.inner} />
        </span>
      )),
    [leafDensity],
  )

  const stars = useMemo(
    () => buildStars(42).map((s, i) => <span key={i} className="di-star" style={s} />),
    [],
  )

  return (
    <>
      <div className="di-atm di-atm--core" style={{ opacity: coreOpacity }} />
      <div
        className="di-atm di-sun"
        style={{
          opacity: sunOpacity,
          background: `radial-gradient(circle 42% at 84% 10%, ${ACCENT}55, ${ACCENT}00 60%)`,
        }}
      />
      <div className="di-atm di-rays" />
      <div className="di-atm di-mist" />

      <div
        className="di-leaves"
        style={{
          opacity: leafOpacity,
          visibility: Number(leafOpacity) === 0 ? 'hidden' : 'visible',
        }}
      >
        {leaves}
      </div>

      <div
        className="di-particles"
        style={{
          opacity: particleOpacity,
          transform: `translateY(${particleY}px)`,
        }}
      >
        {motes}
      </div>

      <div
        className="di-stars"
        style={{
          opacity: starOpacity,
          visibility: Number(starOpacity) === 0 ? 'hidden' : 'visible',
        }}
      >
        {stars}
      </div>

      <div className="di-atm di-vignette" style={{ opacity: vignetteOpacity }} />
      <div className="di-atm di-scrim" style={{ opacity: scrimOpacity }} />

      {grain && <div className="di-atm di-grain" />}
    </>
  )
})
