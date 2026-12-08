import AudiencePage from './AudiencePage'
import { pages } from '../seo'
import { CTA, investorFaqs, seeItems } from '../content'

export default function Investors() {
  return (
    <AudiencePage
      h1={pages['/investors'].h1}
      subhead="One set of books. A current view of cash, burn and runway — not a delayed pack."
      cta={CTA.investors}
      benefits={[
        { icon: 'chart', title: 'Stop waiting for month-end', line: 'When the books are already in ERP or accounting software, that delay is not necessary.' },
        { icon: 'dash', title: 'Same figures, three seats', line: 'The CEO, the CFO and investors each have a dashboard from the same numbers.' },
        { icon: 'eye', title: 'One company or several', line: 'Each company stays on the books it already keeps. You get a live reading of those books.' },
        { icon: 'chat', title: 'Owners stay in the loop', line: 'Owners and CFOs can also receive a short daily WhatsApp update.' },
      ]}
      see={seeItems}
      reassurance={{
        title: 'The books stay with the CA',
        body: 'Ekara does no accounting. Portfolio companies do not need to leave their ERP or accounting software, and they do not need a new finance system.',
      }}
      faqs={investorFaqs}
      shot={{
        src: '/screens/dashboard.webp',
        alt: 'Ekara FI dashboard showing revenue, cash, burn, runway and Financial Score for a demo company',
        width: 960,
        height: 600,
      }}
    />
  )
}
