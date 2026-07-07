import { useInView } from '../../hooks/useInView.js'
import { withBase } from '../../lib/basePath.js'

const STATS = [
  { value: '1997', label: 'Année de création à Brest' },
  { value: '≈ 200', label: 'Sympathisants' },
  { value: '7', label: 'Communes accompagnées' },
  { value: '1', label: 'Convention santé avec le CHU de Brest' },
]

const DOMAINS = [
  {
    title: 'Santé',
    icon: (
      <path
        d="M12 21s-7-4.6-9.3-9A5.4 5.4 0 0 1 12 6.3 5.4 5.4 0 0 1 21.3 12C19 16.4 12 21 12 21zM9 12h2l1-2 2 4 1-2h2"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
    items: [
      'Formation du personnel médical et paramédical',
      'Dotation en matériel des hôpitaux et dispensaires',
      'Soutien au centre de soins oculaires de Sambava',
    ],
  },
  {
    title: 'Eau & énergie',
    icon: (
      <path
        d="M13 2 4.5 13.5H11L9.5 22 19 9.5h-6.5L13 2z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
    items: [
      'Remise en état des dispensaires : eau, électricité, panneaux solaires',
      'Formation de techniciens de maintenance',
      'Poêles à basse consommation',
    ],
  },
  {
    title: 'Éducation & culture',
    icon: (
      <path
        d="M4 19V5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zm0 0a2 2 0 0 0 2 2h13M8 7h7M8 11h5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
    items: [
      'Manuels et fournitures scolaires pour les écoles',
      'Restauration du fonds de la bibliothèque universitaire',
      'Machines à coudre, livres et matériel de sport pour les associations locales',
    ],
  },
  {
    title: 'Vie solidaire',
    icon: (
      <path
        d="M8.5 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zm7 0a3 3 0 1 0-2.6-4.5M2 20c0-3 2.9-5 6.5-5s6.5 2 6.5 5m2-8c2.7.5 5 2.3 5 5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
    items: [
      'Marchés de la Solidarité Internationale',
      'Repas malgache annuel',
      'Collectes et échanges entre les deux villes',
    ],
  },
]

export default function ImpactSection() {
  const [ref, inView] = useInView()

  return (
    <section id="impact" className="db-impact">
      <div
        className="db-impact__bg"
        style={{ backgroundImage: `url(${withBase('scenes/04-histoire.jpg')})` }}
        aria-hidden="true"
      />
      <div className="db-impact__veil" aria-hidden="true" />

      <div className="db-shell">
        <div ref={ref} className={`db-reveal${inView ? ' is-visible' : ''}`}>
          <span className="db-eyebrow">Des actions concrètes depuis 1997</span>
          <h2 className="db-h2">Ce que l'association a déjà accompli</h2>
          <p className="db-lead db-impact__lead">
            Avec le Conseil Général de la Santé de Diego et le CHU de Brest,
            l'association agit sur le terrain, dans la province d'Antsiranana.
          </p>

          <dl className="db-impact__stats">
            {STATS.map((s) => (
              <div className="db-impact__stat" key={s.label}>
                <dt>{s.label}</dt>
                <dd>{s.value}</dd>
              </div>
            ))}
          </dl>

          <div className="db-impact__grid">
            {DOMAINS.map((d) => (
              <article className="db-impact__card" key={d.title}>
                <span className="db-impact__icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none">{d.icon}</svg>
                </span>
                <h3>{d.title}</h3>
                <ul>
                  {d.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
