import { Icon } from './Icons'
import { Link } from 'react-router-dom'

export default function FeatureCard({ icon, title, line, to, linkLabel }) {
  return (
    <article className="feature-card">
      {icon && (
        <span className="feature-card__icon">
          <Icon name={icon} />
        </span>
      )}
      <h3 className="feature-card__title">{title}</h3>
      <p className="feature-card__line">{line}</p>
      {to && (
        <Link className="feature-card__link" to={to}>
          {linkLabel || 'Learn more'}
        </Link>
      )}
    </article>
  )
}
