import { withBase } from '../../../lib/basePath.js'

import fbAccueil from '../../../assets/diego2.jpg'
import fbPresentation from '../../../assets/Antsiranana.jpg'
import fbMissions from '../../../assets/diego-suarez.jpg'
import fbHistoire from '../../../assets/diego5.jpg'
import fbMadagascar from '../../../assets/diego4.jpg'

export const clamp = (x, a, b) => Math.max(a, Math.min(b, x))
export const clamp01 = (x) => (x < 0 ? 0 : x > 1 ? 1 : x)
export const smooth = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1)
  return t * t * (3 - 2 * t)
}

export const SCENES = [
  {
    id: 'accueil',
    src: withBase('scenes/01-accueil.jpg'),
    fallback: fbAccueil,
    pos: '50% 38%',
    hero: true,
    kicker: 'Association de solidarité · depuis 1997',
    title: 'Diego · Brest',
    titleWords: ['Diego', 'Brest'],
    body: 'Un pont de solidarité entre le Grand Nord de Madagascar et la rade de Brest.',
    keywords: [
      { t: 'Solidarité', c: 'cyan' },
      { t: 'Océan Indien', c: 'teal' },
      { t: 'Culture', c: 'green' },
      { t: 'Santé', c: 'amber' },
    ],
    stats: [
      { n: '1997', l: 'Création' },
      { n: '7', l: 'Communes' },
      { n: 'Diana', l: "Région d'action" },
    ],
    cta: { label: 'Découvrir', to: 'presentation' },
  },
  {
    id: 'presentation',
    src: withBase('scenes/02-presentation.jpg'),
    fallback: fbPresentation,
    pos: '50% 58%',
    kicker: "L'association",
    title: "Née d'un lien, portée par ses membres",
    body: 'Développer les échanges humains, culturels et médicaux avec la province d’Antsiranana — avec environ 200 sympathisants.',
    chips: ['Depuis 1997', '≈ 200 sympathisants', 'Diana & Sava'],
  },
  {
    id: 'missions',
    src: withBase('scenes/03-missions.jpg'),
    fallback: fbMissions,
    pos: '50% 52%',
    kicker: 'Nos missions',
    title: 'Des actions concrètes sur le terrain',
    body: 'Santé et centres de santé, électrification solaire, parrainage scolaire, culture et solidarité internationale.',
    chips: ['Santé / CSB', 'Électrification', 'Parrainage', 'Culture', 'Solidarité'],
  },
  {
    id: 'histoire',
    src: withBase('scenes/04-histoire.jpg'),
    fallback: fbHistoire,
    pos: '50% 50%',
    kicker: 'Brest ↔ Antsiranana',
    title: 'Deux ports, une amitié',
    body: 'De la SECREN à la DCAN, un lien maritime unit Diego-Suarez et Brest. C’est de ce lien qu’est née l’association.',
    chips: ['SECREN', 'DCAN', 'Un héritage maritime'],
  },
  {
    id: 'madagascar',
    src: withBase('scenes/madagascar satelite.jpg'),
    fallback: fbMadagascar,
    pos: '50% 50%',
    mode: 'out',
    kicker: 'Cap sur le Grand Nord',
    title: 'Explorez notre univers',
    body: 'Du Grand Nord à l’île entière — notre territoire, nos missions et ceux qui le font vivre.',
    cta: { label: 'Ouvrir la carte', to: 'carte' },
  },
]

export function computeIntro(p, reduce = false) {
  const n = SCENES.length
  const seg = 1 / n

  const scenes = SCENES.map((s, i) => {
    const center = (i + 0.5) * seg
    let op
    if (i === 0 && p <= center) op = 1
    else if (i === n - 1 && p >= center) op = 1
    else op = clamp(1 - Math.abs(p - center) / seg, 0, 1)
    op = clamp(op * 1.4, 0, 1)

    const local = clamp01((p - i * seg) / seg)
    const dir = s.dir || (i % 2 === 0 ? -1 : 1)
    const zProg = clamp((p - center) / seg, -1, 1)

    let scale
    let tx
    let ty
    let z
    /* Grade constant par scène (jamais animé par frame — perf).
       Héro : réglage fin conservé ; autres scènes : rendu plus riche. */
    let filter = s.hero
      ? 'saturate(1.12) brightness(1.26) contrast(1.05)'
      : 'saturate(1.16) contrast(1.07) brightness(1.03)'
    if (s.mode === 'out') {
      scale = 1.34 - local * 0.3
      tx = 0
      ty = (0.5 - local) * 3
      z = reduce ? 0 : Math.min(0, zProg) * 440
      filter += ' brightness(1.03) contrast(1.05)'
    } else {
      scale = 1.05 + local * 0.16
      tx = (local - 0.5) * 3.4 * dir
      ty = (local - 0.5) * -4.5
      z = reduce ? 0 : zProg < 0 ? zProg * 200 : zProg * 520
    }

    let tOp
    if (i === 0) tOp = 1 - smooth(0.5, 0.82, local)
    else tOp = smooth(0.1, 0.3, local) * (1 - smooth(0.66, 0.9, local))
    tOp = clamp01(tOp)
    const tY = (0.5 - local) * 46
    const tX = (0.5 - local) * -10 * dir

    return {
      data: s,
      local,
      imgStyle: {
        transform: `perspective(1200px) translateZ(${z.toFixed(1)}px) scale(${scale.toFixed(3)}) translate(${tx.toFixed(2)}%, ${ty.toFixed(2)}%)`,
        opacity: op,
        filter,
        visibility: op === 0 ? 'hidden' : 'visible',
      },
      textStyle: {
        opacity: tOp,
        transform: `translate(${tX.toFixed(1)}px, ${tY.toFixed(1)}px)`,
        visibility: tOp === 0 ? 'hidden' : 'visible',
      },
    }
  })

  const spaceMix = smooth((n - 1) * seg + seg * 0.35, 1, p)
  const activeIdx = p >= 1 ? n - 1 : clamp(Math.floor(p / seg), 0, n - 1)

  return {
    scenes,
    activeIdx,
    particleOpacity: (1 - spaceMix * 0.65).toFixed(3),
    particleY: (-p * 150).toFixed(1),
    sunOpacity: (1 - spaceMix * 0.8).toFixed(3),
    leafOpacity: (1 - spaceMix).toFixed(3),
    starOpacity: spaceMix.toFixed(3),
    hintOpacity: 1 - smooth(0.015, 0.11, p),
    heroOpacity: (1 - smooth(0.05, 0.19, p)).toFixed(3),
    histoireOpacity: (smooth(0.58, 0.66, p) * (1 - smooth(0.78, 0.86, p))).toFixed(3),
  }
}
