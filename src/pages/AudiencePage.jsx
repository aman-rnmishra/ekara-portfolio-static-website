import { Link } from 'react-router-dom'
import { WHATSAPP_HREF } from '../content'
import Section from '../components/Section'
import FeatureCard from '../components/FeatureCard'
import ProductShot from '../components/ProductShot'
import Faq from '../components/Faq'
import CtaBand from '../components/CtaBand'
import { Icon } from '../components/Icons'
import { Reveal } from '../components/Reveal'

export default function AudiencePage({ h1, subhead, cta, benefits, see, reassurance, faqs, shot, extraShot }) {
  return (
    <>
      <section className="hero hero--page">
        <div className="container">
          <h1 className="hero__title">{h1}</h1>
          <p className="hero__tagline">{subhead}</p>
          <div className="cta-row">
            <Link className="btn btn--primary" to="/contact#book">
              {cta}
            </Link>
            <a className="btn btn--outline" href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer">
              WhatsApp us
            </a>
          </div>
        </div>
      </section>

      <Section alt>
        <Reveal>
          <h2 className="section__title">Why this matters</h2>
          <div className="card-grid card-grid--2">
            {benefits.map((b) => (
              <FeatureCard key={b.title} {...b} />
            ))}
          </div>
        </Reveal>
      </Section>

      <Section>
        <Reveal>
          <div className={extraShot ? 'shot-stack' : undefined}>
            <ProductShot {...shot} />
            {extraShot && <ProductShot {...extraShot} />}
          </div>
        </Reveal>
      </Section>

      <Section alt>
        <Reveal>
          <h2 className="section__title">What you see includes</h2>
          <ul className="icon-list">
            {see.map((item) => (
              <li key={item.title}>
                <span className="feature-card__icon">
                  <Icon name={item.icon} />
                </span>
                <div>
                  <strong>{item.title}</strong>
                  <p>{item.line}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </Section>

      <Section>
        <Reveal>
          <h2 className="section__title">{reassurance.title}</h2>
          <p className="prose-p">{reassurance.body}</p>
        </Reveal>
      </Section>

      <Section alt>
        <Faq items={faqs} />
      </Section>

      <CtaBand label={cta} support="India is the first market. The same offer is open globally." />
    </>
  )
}
