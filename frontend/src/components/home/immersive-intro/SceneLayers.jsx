import { memo } from 'react'
import SectionLink from '../../common/SectionLink.jsx'
import { smooth } from './scenes.js'

const Arrow = () => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

function UnfoldTitle({ title, local }) {
  return (
    <h2 className="di-title">
      {title.split(' ').map((w, k) => {
        const st = 0.08 + k * 0.045
        const r = smooth(st, st + 0.14, local)
        return (
          <span
            key={k}
            className="di-title__w"
            style={{
              opacity: r.toFixed(3),
              transform: `rotateX(${((1 - r) * 80).toFixed(1)}deg)`,
            }}
          >
            {w}
          </span>
        )
      })}
    </h2>
  )
}

const SceneText = memo(
  function SceneText({ data, local }) {
    return (
      <div className="di-text__inner">
        <div className="di-kicker">{data.kicker}</div>

        {data.hero && data.titleWords ? (
          <h2 className="di-title di-title--hero">
            {data.titleWords.map((w, i) => (
              <span key={w} className="di-title__part">
                {i > 0 && (
                  <span className="di-title__dot" aria-hidden="true">
                    ·
                  </span>
                )}
                <span className="di-title__word">{w}</span>
              </span>
            ))}
          </h2>
        ) : (
          <UnfoldTitle title={data.title} local={local} />
        )}

        <p className="di-body">{data.body}</p>

        {data.keywords && (
          <div className="di-kws">
            {data.keywords.map((k) => (
              <span className={`di-kw di-kw--${k.c}`} key={k.t}>
                {k.t}
              </span>
            ))}
          </div>
        )}

        {data.chips && (
          <div className="di-chips">
            {data.chips.map((c) => (
              <span className="di-chip" key={c}>
                {c}
              </span>
            ))}
          </div>
        )}

        {data.stats && (
          <div className="di-stats">
            {data.stats.map((s) => (
              <div className="di-stat" key={s.l}>
                <b>{s.n}</b>
                <span>{s.l}</span>
              </div>
            ))}
          </div>
        )}

        {data.cta && (
          <div className="di-ctaw">
            <SectionLink to={data.cta.to} className="di-cta">
              {data.cta.label}
              <Arrow />
            </SectionLink>
          </div>
        )}
      </div>
    )
  },
  (prev, next) => prev.data === next.data && prev.local === next.local,
)

export function ScenePhotos({ scenes }) {
  return (
    <>
      {scenes.map(({ data, imgStyle }) => (
        <div
          key={`img-${data.id}`}
          className={`di-imgwrap${data.mode === 'out' ? ' di-imgwrap--satellite' : ''}`}
          aria-hidden="true"
        >
          <div
            className="di-img"
            style={{
              backgroundImage: `url('${data.src}'), url('${data.fallback}')`,
              backgroundPosition: data.pos,
              ...imgStyle,
            }}
          />
        </div>
      ))}
    </>
  )
}

export function SceneTexts({ scenes }) {
  return (
    <>
      {scenes.map(({ data, local, textStyle }) => (
        <div
          key={`txt-${data.id}`}
          className={`di-text${data.hero ? ' di-text--hero' : ''}`}
          style={textStyle}
        >
          <SceneText data={data} local={data.hero ? 0 : local} />
        </div>
      ))}
    </>
  )
}
