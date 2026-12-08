import { Link } from 'react-router-dom'
import { CTA, WHATSAPP_HREF } from '../content'

export default function CtaBand({ label = CTA.default, support }) {
  return (
    <section className="cta-band">
      <div className="container">
        <h2 className="cta-band__title">{label}</h2>
        {support && <p className="cta-band__support">{support}</p>}
        <div className="cta-row">
          <Link className="btn btn--primary btn--on-dark" to="/contact#book">
            {label}
          </Link>
          <a className="btn btn--outline-light" href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer">
            WhatsApp us
          </a>
        </div>
      </div>
    </section>
  )
}
