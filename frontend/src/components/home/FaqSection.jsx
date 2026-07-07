import { Link } from 'react-router-dom'
import Reveal from '../common/Reveal.jsx'

const QUESTIONS = [
  {
    q: "Comment adhérer à l'association ?",
    a: "L'adhésion est ouverte aux personnes physiques comme aux personnes morales. Écrivez-nous via le formulaire de contact : le bureau vous transmettra le bulletin d'adhésion et le montant de la cotisation.",
  },
  {
    q: 'Comment faire un don ?',
    a: "Les dons, financiers ou matériels, soutiennent directement les actions menées dans la province d'Antsiranana. Contactez-nous pour connaître les modalités : chaque geste compte.",
  },
  {
    q: "Où l'association agit-elle ?",
    a: "Dans le nord de Madagascar, autour de Diego-Suarez (Antsiranana) et des communes de la région Diana. Sur place, l'antenne locale veille à ce que chaque action réponde à un besoin réellement exprimé.",
  },
  {
    q: 'Comment devenir bénévole ?',
    a: 'Repas malgache annuel, marchés de la solidarité internationale, collectes, tri et expédition de matériel : les occasions de donner un coup de main ne manquent pas, ponctuellement ou dans la durée.',
  },
  {
    q: 'Puis-je donner des livres ou du matériel ?',
    a: 'Oui : manuels scolaires, livres, matériel médical, machines à coudre ou équipements sportifs. Contactez-nous avant tout dépôt, les collectes sont organisées selon les besoins exprimés à Diego.',
  },
  {
    q: "Comment suivre la vie de l'association ?",
    a: (
      <>
        Retrouvez les dernières nouvelles sur la page{' '}
        <Link to="/evenements/actualites">Actualités</Link> et suivez-nous sur
        Facebook pour ne manquer aucun rendez-vous.
      </>
    ),
  },
]

export default function FaqSection() {
  return (
    <section id="faq" className="db-faq" aria-labelledby="faq-titre">
      <div className="db-shell">
        <Reveal>
          <span className="db-eyebrow">Questions fréquentes</span>
          <h2 id="faq-titre" className="db-h2">
            Vos questions, nos réponses
          </h2>
          <p className="db-lead">
            Adhésion, dons, bénévolat : l'essentiel pour rejoindre ou soutenir
            l'association. Une autre question ? Le formulaire de contact est
            juste en dessous.
          </p>

          <dl className="db-faq__grid">
            {QUESTIONS.map((item) => (
              <div className="db-faq__item" key={item.q}>
                <dt>{item.q}</dt>
                <dd>{item.a}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  )
}
