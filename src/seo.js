import { EMAIL, PHONE, LINKEDIN, CIN, homeFaqs } from './content'

export const SITE = 'https://ekara.co.in'
export const LOGO = `${SITE}/company-logo.png`
export const OG_IMAGE = `${SITE}/og-image.png`
export { EMAIL, PHONE, LINKEDIN, CIN }
export const PHONE_TEL = '+919431348343'

const books = 'ERP or accounting software'

export const pages = {
  '/': {
    title: `Ekara | Live dashboards on your ${books}`,
    description: `Live budget vs actual, cash and raw material stock from your ${books}, plus CEO, CFO and investor dashboards. Books stay with your CA.`,
    canonical: `${SITE}/`,
    h1: `A live dashboard on your ${books}, plus a short daily WhatsApp update`,
    robots: 'index, follow',
  },
  '/ca-partners': {
    title: `Ekara for CAs | A live ${books} view for your clients`,
    description: `A live ${books} dashboard for your clients, while the books stay with you. Recurring commission on clients you bring. Book a 30-minute live view.`,
    canonical: `${SITE}/ca-partners`,
    h1: `A live ${books} dashboard for your clients, while the books stay with you`,
    robots: 'index, follow',
  },
  '/business-owners': {
    title: `Live sales, stock, dues and cash from ${books} | Ekara`,
    description: `See budget vs actual, cash and stock live from your ${books}, plus CEO, CFO and investor dashboards. Books stay with your CA.`,
    canonical: `${SITE}/business-owners`,
    h1: `Live sales, stock, dues and cash from the ${books} you already keep`,
    robots: 'index, follow',
  },
  '/investors': {
    title: `Portfolio cash, burn and runway from ${books} | Ekara`,
    description: `CEO, CFO and investor dashboards, with budget vs actual, cash, burn and runway, from each company’s ${books}. Books stay with the CA.`,
    canonical: `${SITE}/investors`,
    h1: `Portfolio cash, burn and runway — read live from each company’s ${books}`,
    robots: 'index, follow',
  },
  '/contact': {
    title: 'Contact Ekara | Book a 30-minute live view',
    description: 'Book a 30-minute live view. Write to team@ekara.co.in or call +91 9431348343. Ekara Financial Services Pvt Ltd, Bokaro Steel City and Ludhiana.',
    canonical: `${SITE}/contact`,
    h1: 'Book a 30-minute live view',
    robots: 'index, follow',
  },
  '/privacy': {
    title: 'Privacy | Ekara Financial Services Pvt Ltd',
    description: 'A full privacy policy is being published. Privacy requests: team@ekara.co.in.',
    canonical: `${SITE}/privacy`,
    h1: 'Privacy',
    robots: 'noindex, follow',
  },
  '/404': {
    title: 'Page not found | Ekara',
    description: 'That address is not a page on this site.',
    canonical: `${SITE}/`,
    h1: 'Page not found',
    robots: 'noindex, follow',
  },
}

export function normalizePath(path) {
  if (!path) return '/'
  const clean = path.split('?')[0].split('#')[0]
  if (clean.length > 1 && clean.endsWith('/')) return clean.slice(0, -1)
  return clean || '/'
}

export function pageFor(path) {
  const key = normalizePath(path)
  return pages[key] || pages['/404']
}

export function jsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${SITE}/#organization`,
        name: 'Ekara Financial Services Pvt Ltd',
        alternateName: ['Ekara Financials', 'Ekara'],
        url: `${SITE}/`,
        logo: LOGO,
        email: EMAIL,
        telephone: '+91-9431348343',
        identifier: { '@type': 'PropertyValue', name: 'CIN', value: CIN },
        sameAs: [LINKEDIN],
        address: [
          {
            '@type': 'PostalAddress',
            streetAddress: 'Plot No. F-02, Sector-5',
            addressLocality: 'Bokaro Steel City',
            addressRegion: 'Jharkhand',
            postalCode: '827006',
            addressCountry: 'IN',
          },
          {
            '@type': 'PostalAddress',
            addressLocality: 'Ludhiana',
            addressRegion: 'Punjab',
            addressCountry: 'IN',
          },
        ],
        contactPoint: {
          '@type': 'ContactPoint',
          email: EMAIL,
          telephone: '+91-9431348343',
          contactType: 'sales',
        },
      },
      {
        '@type': 'SoftwareApplication',
        '@id': `${SITE}/#software`,
        name: 'Ekara',
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web',
        url: `${SITE}/`,
        description: `Ekara sits on a company's existing ${books} and gives the CEO, the CFO and investors a live view of sales, dues, cash, burn and runway, budget versus actual, stock (raw material, work in progress and finished goods), CEO, CFO and investor dashboards and a health score, plus a short daily WhatsApp update. The Capital Eligibility Center helps identify grants, loans and tax incentives a business may qualify for; it does not promise that an application will be approved. Ekara does no accounting; the books stay with the CA.`,
        featureList: [
          'Live view of sales, dues and cash',
          'Budget versus actual',
          'Raw material, work in progress (WIP) and finished goods stock',
          'Burn and runway',
          'Health score',
          'CEO, CFO and investor dashboards',
          'Short daily WhatsApp update',
          'Capital Eligibility Center: helps identify grants, loans and tax incentives a business may qualify for',
          `Works with existing ${books}`,
        ],
        provider: { '@id': `${SITE}/#organization` },
      },
    ],
  }
}

export function faqJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: homeFaqs.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  }
}

export function headTags(path) {
  const p = pageFor(path)
  const tags = [
    `<title>${escapeHtml(p.title)}</title>`,
    `<meta name="description" content="${escapeHtml(p.description)}" />`,
    `<meta name="robots" content="${p.robots}" />`,
    `<link rel="canonical" href="${p.canonical}" />`,
    `<link rel="icon" href="/favicon.ico" sizes="any" />`,
    `<link rel="icon" type="image/png" href="/company-logo.png" />`,
    `<link rel="apple-touch-icon" href="/apple-touch-icon.png" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:url" content="${p.canonical}" />`,
    `<meta property="og:title" content="${escapeHtml(p.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(p.description)}" />`,
    `<meta property="og:site_name" content="Ekara Financials" />`,
    `<meta property="og:image" content="${OG_IMAGE}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(p.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(p.description)}" />`,
    `<meta name="twitter:image" content="${OG_IMAGE}" />`,
  ]
  if (normalizePath(path) === '/') {
    tags.push(`<script type="application/ld+json" id="ekara-jsonld">${JSON.stringify(jsonLd())}</script>`)
    tags.push(`<script type="application/ld+json" id="ekara-faq-jsonld">${JSON.stringify(faqJsonLd())}</script>`)
  }
  return tags.join('')
}

function escapeHtml(s) {
  return s
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}
