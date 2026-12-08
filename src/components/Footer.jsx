import { Link } from 'react-router-dom'
import { CIN, EMAIL, PHONE, PHONE_TEL, LINKEDIN } from '../content'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__content">
        <p className="footer__legal">
          Ekara Financial Services Pvt Ltd
          <br />
          CIN {CIN}
          <br />
          Registered office: Plot No. F-02, Sector-5, Bokaro Steel City, Jharkhand 827006. Also in Ludhiana.
        </p>
        <p className="footer__contact">
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <span aria-hidden="true"> · </span>
          <a href={`tel:${PHONE_TEL}`}>{PHONE}</a>
          <span aria-hidden="true"> · </span>
          <a href={LINKEDIN} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
        </p>
        <p className="footer__links">
          <Link to="/ca-partners">CA partners</Link>
          <Link to="/business-owners">Business owners</Link>
          <Link to="/investors">Investors</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/privacy">Privacy</Link>
        </p>
        <p className="footer__copy">© 2026 Ekara Financial Services Pvt Ltd</p>
      </div>
    </footer>
  )
}
