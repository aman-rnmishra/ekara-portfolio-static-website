import { Link } from 'react-router-dom'
import { pages } from '../seo'
import { CTA, WHATSAPP_HREF, homeFaqs, seeItems } from '../content'
import Section from '../components/Section'
import FeatureCard from '../components/FeatureCard'
import ProductShot from '../components/ProductShot'
import Faq from '../components/Faq'
import CtaBand from '../components/CtaBand'
import { Reveal } from '../components/Reveal'
import { Icon } from '../components/Icons'

const steps = [
  { icon: 'plug', title: 'Connect', line: 'Connect your existing ERP or accounting software.' },
  { icon: 'eye', title: 'See the live view', line: 'See a live view of sales, dues, cash and stock.' },
  { icon: 'chat', title: 'Get the daily update', line: 'Get a short daily WhatsApp update.' },
]

export default function Home() {
  const { h1 } = pages['/']
  return (
    <>
      <section className="hero">
        <div className="container hero__grid">
          <div>
            <p className="hero__eyebrow">Know where your business stands. Know what to do next.</p>
            <h1 className="hero__title">{h1}</h1>
            <p className="hero__tagline">See sales, cash, stock and runway live — from the books you already keep.</p>
            <div className="cta-row">
              <Link className="btn btn--primary" to="/contact#book">
                {CTA.default}
              </Link>
              <a className="btn btn--outline" href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer">
                WhatsApp us
              </a>
            </div>
          </div>
          <ProductShot
            src="/screens/dashboard.webp"
            alt="Ekara FI dashboard showing revenue, cash, burn, runway and Financial Score for a demo company"
            width={960}
            height={600}
            priority
          />
        </div>
      </section>

      <Section alt>
        <Reveal>
          <h2 className="section__title">How it works</h2>
          <div className="steps">
            {steps.map((s) => (
              <article key={s.title} className="step">
                <span className="feature-card__icon">
                  <Icon name={s.icon} />
                </span>
                <h3>{s.title}</h3>
                <p>{s.line}</p>
              </article>
            ))}
          </div>
        </Reveal>
      </Section>

      <Section>
        <Reveal>
          <h2 className="section__title">What you see</h2>
          <div className="card-grid card-grid--3">
            {seeItems.map((item) => (
              <FeatureCard key={item.title} {...item} />
            ))}
          </div>
        </Reveal>
      </Section>

      <Section alt>
        <Reveal>
          <h2 className="section__title">Built for three audiences</h2>
          <div className="card-grid card-grid--3">
            <FeatureCard title="Business owners" line="A live view of cash, stock and dues without another set of books." to="/business-owners" linkLabel="For business owners" />
            <FeatureCard title="CA partners" line="Keep the books. Offer clients a live view, and earn a recurring commission." to="/ca-partners" linkLabel="For CA partners" />
            <FeatureCard title="Investors" line="Read cash, burn and runway from the same books the company already keeps." to="/investors" linkLabel="For investors" />
          </div>
        </Reveal>
      </Section>

      <Section>
        <Reveal>
          <div className="split">
            <div>
              <h2 className="section__title">Daily WhatsApp update</h2>
              <p>Each day, a short message carries the same live picture, so you do not have to open a report.</p>
            </div>
            <ProductShot
              src="/screens/whatsapp-update.webp"
              variant="phone"
              alt="Daily WhatsApp update with the same live picture of the business"
              width={390}
              height={766}
            />
          </div>
        </Reveal>
      </Section>

      <Section alt>
        <Reveal>
          <h2 className="section__title">Ekara does no accounting</h2>
          <p className="prose-p">Your CA keeps the books, the ledgers and the filings.</p>
        </Reveal>
      </Section>

      <Section>
        <Reveal>
          <h2 className="section__title">For CAs and partners</h2>
          <p className="prose-p">
            CAs and partners who introduce a client earn a recurring commission. When a business needs audit, GST or advisory work, Ekara refers that work back to CAs.
          </p>
          <p>
            <Link className="btn btn--outline" to="/ca-partners">
              See the partner programme
            </Link>
          </p>
        </Reveal>
      </Section>

      <Section alt>
        <Faq items={homeFaqs} />
      </Section>

      <CtaBand support="The first conversation is a 30-minute live view, using the company’s own figures where possible. India first, open globally." />
    </>
  )
}
