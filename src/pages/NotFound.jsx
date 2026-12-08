import { Link } from 'react-router-dom'
import { pages } from '../seo'

export default function NotFound() {
  return (
    <section className="hero hero--page">
      <div className="container">
        <h1 className="hero__title">{pages['/404'].h1}</h1>
        <p className="hero__tagline">That address is not a page on this site. Start from Home or an audience page.</p>
        <div className="cta-row">
          <Link className="btn btn--primary" to="/">
            Home
          </Link>
          <Link className="btn btn--outline" to="/business-owners">
            Business owners
          </Link>
          <Link className="btn btn--outline" to="/ca-partners">
            CA partners
          </Link>
          <Link className="btn btn--outline" to="/investors">
            Investors
          </Link>
        </div>
      </div>
    </section>
  )
}
