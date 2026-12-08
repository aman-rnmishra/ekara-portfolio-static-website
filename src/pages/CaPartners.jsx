import AudiencePage from './AudiencePage'
import { pages } from '../seo'
import { CTA, caFaqs, seeItems } from '../content'

export default function CaPartners() {
  return (
    <AudiencePage
      h1={pages['/ca-partners'].h1}
      subhead="Keep the books. Give clients a live view they will actually use."
      cta={CTA.ca}
      benefits={[
        { icon: 'eye', title: 'Clients see the picture', line: 'A daily view of sales, dues, cash and stock — without you handing over the ledgers.' },
        { icon: 'dash', title: 'You remain the accountant', line: 'Ekara sits on the books you already maintain. You do not move the client off their existing system.' },
        { icon: 'grant', title: 'Recurring commission', line: 'Partners who bring a client earn a recurring commission on that client.' },
        { icon: 'arrow', title: 'Work referred back', line: 'Audit, GST and advisory work is referred back to CAs, not taken in-house.' },
      ]}
      see={seeItems}
      reassurance={{
        title: 'You remain the accountant',
        body: 'Ekara does no accounting. The client does not need to move off their ERP or accounting software, and you do not hand the ledgers over.',
      }}
      faqs={caFaqs}
      shot={{
        src: '/screens/business-360.webp',
        alt: 'Ekara business view a CA can offer clients from the books they already keep',
        width: 960,
        height: 600,
      }}
    />
  )
}
