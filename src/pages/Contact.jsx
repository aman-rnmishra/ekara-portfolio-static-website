import { pages } from '../seo'
import { EMAIL, PHONE, PHONE_TEL, LINKEDIN, ADDRESS, WHATSAPP_HREF } from '../content'
import LeadForm from '../components/LeadForm'

export default function Contact() {
  return (
    <section className="hero hero--page">
      <div className="container contact-layout">
        <div>
          <h1 className="hero__title">{pages['/contact'].h1}</h1>
          <p className="hero__tagline">Use the company’s own figures where possible. India first, open globally.</p>
          <div suppressHydrationWarning>
            <LeadForm />
          </div>
        </div>
        <aside className="contact-aside">
          <h2 className="section__title">Talk to us</h2>
          <ul className="contact-list">
            <li>
              <div>
                <strong>Email</strong>
                <p>
                  <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
                </p>
              </div>
            </li>
            <li>
              <div>
                <strong>Phone</strong>
                <p>
                  <a href={`tel:${PHONE_TEL}`}>{PHONE}</a>
                </p>
              </div>
            </li>
            <li>
              <div>
                <strong>WhatsApp</strong>
                <p>
                  <a className="btn btn--outline" href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer">
                    WhatsApp us
                  </a>
                </p>
              </div>
            </li>
            <li>
              <div>
                <strong>LinkedIn</strong>
                <p>
                  <a href={LINKEDIN} target="_blank" rel="noopener noreferrer">
                    Ekara Financials
                  </a>
                </p>
              </div>
            </li>
            <li>
              <div>
                <strong>Offices</strong>
                <p>
                  {ADDRESS}
                  <br />
                  Also in Ludhiana.
                </p>
              </div>
            </li>
          </ul>
        </aside>
      </div>
    </section>
  )
}
