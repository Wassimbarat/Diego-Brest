import { useInView } from '../../hooks/useInView.js'

/* Enveloppe d'apparition au scroll — réutilise .db-reveal (home.css).
   Seuil quasi nul : les blocs de page entiers sont bien plus hauts que
   l'écran, un ratio élevé ne serait jamais atteint (contenu invisible). */
export default function Reveal({ children, className = '', as: Tag = 'div', ...rest }) {
  const [ref, inView] = useInView({ threshold: 0.01 })
  return (
    <Tag ref={ref} className={`db-reveal${inView ? ' is-visible' : ''}${className ? ` ${className}` : ''}`} {...rest}>
      {children}
    </Tag>
  )
}
