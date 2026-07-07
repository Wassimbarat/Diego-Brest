import { Link } from 'react-router-dom'

export default function SectionLink({ to, children, ...rest }) {
  const path = to === 'accueil' ? '/' : `/${to}`
  return (
    <Link to={path} {...rest}>
      {children}
    </Link>
  )
}
