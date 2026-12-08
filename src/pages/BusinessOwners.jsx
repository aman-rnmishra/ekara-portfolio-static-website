import AudiencePage from './AudiencePage'
import { pages } from '../seo'
import { CTA, ownerFaqs, seeItems } from '../content'

export default function BusinessOwners() {
  return (
    <AudiencePage
      h1={pages['/business-owners'].h1}
      subhead="See what is selling, who owes you, what sits in stock, and how much cash you have."
      cta={CTA.default}
      benefits={[
        { icon: 'chart', title: 'One live picture', line: 'Most owners already keep accounts in ERP or accounting software. The gap is a current view, not another set of books.' },
        { icon: 'dash', title: 'CEO and CFO dashboards', line: 'Investors can see their own dashboard from the same figures.' },
        { icon: 'chat', title: 'Daily WhatsApp', line: 'A short update so you do not have to open a report to know where things stand.' },
        { icon: 'stock', title: 'Stock in three layers', line: 'Raw material, work in progress and finished goods — not only a single total.' },
      ]}
      see={seeItems}
      reassurance={{
        title: 'The books stay with your CA',
        body: 'Ekara does no accounting. Your CA keeps the books, the ledgers and the filings. The first step is a 30-minute live view, using your own ERP or accounting software numbers where possible.',
      }}
      faqs={ownerFaqs}
      shot={{
        src: '/screens/dashboard.webp',
        alt: 'Ekara FI dashboard showing revenue, cash, burn, runway and Financial Score for a demo company',
        width: 960,
        height: 600,
      }}
      extraShot={{
        src: '/screens/business-360.webp',
        alt: 'Ekara business 360 view of sales, dues, cash and stock for a demo company',
        width: 960,
        height: 600,
      }}
    />
  )
}
