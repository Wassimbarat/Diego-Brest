import PageShell from '../../../components/layout/PageShell.jsx'
import ActualitesSection from '../../../components/home/ActualitesSection.jsx'
import { PAGE_IMAGES } from '../../../data/rubriques.js'

const CRUMBS = [{ label: 'Événements', to: '/evenements' }]

export default function EvenementsActualites() {
  return (
    <PageShell
      kicker="Événements · La vie de l'association"
      title="Actualités"
      lead="Missions, collectes, rencontres et temps forts : les dernières nouvelles de Diego Brest, à Brest comme à Antsiranana."
      image={PAGE_IMAGES.actualites}
      breadcrumb={CRUMBS}
    >
      <ActualitesSection limit={9} />
    </PageShell>
  )
}
