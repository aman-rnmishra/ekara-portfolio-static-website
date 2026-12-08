import { pages } from '../seo'
import { EMAIL } from '../content'

export default function Privacy() {
  return (
    <section className="hero hero--page">
      <div className="container prose">
        <h1 className="hero__title">{pages['/privacy'].h1}</h1>
        <p>
          A full privacy policy is being published. Until it is ready, privacy requests can be sent to{' '}
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
        </p>
        <p>This page does not set out legal terms. Those will appear here when the policy is published.</p>
      </div>
    </section>
  )
}
