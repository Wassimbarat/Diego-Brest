import { Routes, Route, Navigate, useParams } from 'react-router-dom'
import Accueil from './pages/public/Accueil.jsx'
import Login from './pages/public/Login.jsx'
import MentionsLegales from './pages/public/MentionsLegales.jsx'
import PageIntrouvable from './pages/public/PageIntrouvable.jsx'
import EspaceMembre from './pages/membre/EspaceMembre.jsx'
import RequireAuth from './components/auth/RequireAuth.jsx'
import { SECTIONS_ACCUEIL } from './data/rubriques.js'

import RubriqueHub from './pages/public/rubriques/RubriqueHub.jsx'
import RepertoireSirene from './pages/public/rubriques/RepertoireSirene.jsx'
import Statuts from './pages/public/rubriques/Statuts.jsx'
import ReglementInterieur from './pages/public/rubriques/ReglementInterieur.jsx'
import Administration from './pages/public/rubriques/Administration.jsx'
import EvenementsActualites from './pages/public/rubriques/EvenementsActualites.jsx'
import EvenementsCalendrier from './pages/public/rubriques/EvenementsCalendrier.jsx'
import SciencesDiegoSuarez from './pages/public/rubriques/SciencesDiegoSuarez.jsx'
import SciencesMadagascar from './pages/public/rubriques/SciencesMadagascar.jsx'
import MissionMedicale from './pages/public/rubriques/MissionMedicale.jsx'
import MissionParrainage from './pages/public/rubriques/MissionParrainage.jsx'
import MissionEducative from './pages/public/rubriques/MissionEducative.jsx'
import ImpactSection from './components/home/ImpactSection.jsx'

function SectionOuIntrouvable() {
  const { section } = useParams()
  return SECTIONS_ACCUEIL.has(section) ? <Accueil /> : <PageIntrouvable />
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Accueil />} />
      <Route path="/login" element={<Login />} />
      <Route path="/mentions-legales" element={<MentionsLegales />} />
      <Route
        path="/espace-membre"
        element={
          <RequireAuth>
            <EspaceMembre />
          </RequireAuth>
        }
      />

      {/* Rubrique Association */}
      <Route path="/association" element={<RubriqueHub id="association" />} />
      <Route path="/association/repertoire-sirene" element={<RepertoireSirene />} />
      <Route path="/association/statuts" element={<Statuts />} />
      <Route path="/association/reglement-interieur" element={<ReglementInterieur />} />
      <Route path="/association/administration" element={<Administration />} />

      {/* Rubrique Événements */}
      <Route path="/evenements" element={<RubriqueHub id="evenements" />} />
      <Route path="/evenements/actualites" element={<EvenementsActualites />} />
      <Route path="/evenements/calendrier" element={<EvenementsCalendrier />} />

      {/* Rubrique Sciences humaines */}
      <Route path="/sciences-humaines" element={<RubriqueHub id="sciences-humaines" />} />
      <Route path="/sciences-humaines/diego-suarez" element={<SciencesDiegoSuarez />} />
      <Route path="/sciences-humaines/madagascar" element={<SciencesMadagascar />} />

      {/* Rubrique Missions */}
      <Route
        path="/missions"
        element={
          <RubriqueHub id="missions" cta={false}>
            <section className="pg-section">
              <ImpactSection />
            </section>
          </RubriqueHub>
        }
      />
      <Route path="/missions/medicales-techniques" element={<MissionMedicale />} />
      <Route path="/missions/parrainage" element={<MissionParrainage />} />
      <Route path="/missions/educatives-culturelles" element={<MissionEducative />} />

      {/* Anciennes ancres de la one-page devenues des pages dédiées */}
      <Route path="/actualites" element={<Navigate to="/evenements/actualites" replace />} />
      <Route path="/impact" element={<Navigate to="/missions" replace />} />

      <Route path="/:section" element={<SectionOuIntrouvable />} />
      <Route path="*" element={<PageIntrouvable />} />
    </Routes>
  )
}

export default App
