# Website backup — current context before 30 Nov 2026 copy rewrite

Captured from the React source in this repo before applying `Ekara-website-fix-30Nov.docx`. This is a content snapshot, not a git history.

**Product framing at backup time:** “India’s Unified Finance Ecosystem” / “Startup & Personal Finance Ecosystem Enabler”. Single-page app (`index.html` with empty `#root`). Hash sections only (no `/ca-partners`, `/business-owners`, `/investors` routes). Contact and privacy were in-page sections.

## Title and meta

- **Title:** Ekara Financials | Startup & Personal Finance | ekara.co.in
- **Description:** Ekara Financials - India's pioneering Startup & Personal Finance Ecosystem Enabler. Empowering India's next-gen founders with 360° financial partnership.

## Navigation

Home, Startup Suite, Personal Finance, Corporate Finance, Services, Impact, Leadership, Contact Us, About Us, Privacy Policy.

## Hero

- Label: India's Unified Finance Ecosystem
- H1: Empowering Individuals, Startups & Enterprises
- Tagline: A 360° financial partner powering every stage of your financial journey.
- CTAs: Connect Today (`#contact`), Our Services (`#startup-suite`)
- Journey track: Start → Grow → Scale

## About (`#about`)

- Label: Our Mission
- Title: Bridging the gap between ideas, funding & financial confidence
- Vision: Make every Indian founder financially confident and every startup financially ready.
- Promise: A 360° financial partner powering every stage of your financial journey.
- Quote: “We, at Ekara, reconstruct your finance by providing sophisticated and strategic financial advice which enriches your wealth.” — Ekara Team

## Startup Finance Suite (`#startup-suite`)

Equipping founders with the tools and insights to master their startup's financial journey.

- Grant Advisory & Funding
- Investor Matchmaking
- Business Modelling
- Compliance Advisory
- Accounting & Taxes — Streamline your financial records and tax compliance with end-to-end support.
- Founder Training (Finance 101)
- Financial Reporting Platform — startups upload data (MRR, burn, runway, cash, etc.); investors get portfolio dashboards (Healthy / Watch), benchmarking, downloadable analytics.

## Personal Finance Suite (`#personal-finance-suite`)

Expense Management; Goal Management; Personal & Business Loans; Home Loans & LAP; Auto Loans; Insurances & Mutual Funds.

## Corporate Finance Suite (`#corporate-finance-suite`)

Expense Management; Goal Management; Accountancy — Maintain books, ledgers, and financial statements with accuracy and timely closure support; Project Funding; CC Limit; Working Capital; Term Loan; Tax Planning.

## Services (`#services`)

Individual Finance; Fund Raising & Debt Advisory; Business Plans & Feasibility; Outsourcing (Accounting & Corporate Secretarial, Payroll, Tax/TDS/GST, PE accounts); Business & Financial Modelling; Valuation Services.

## Impact (`#impact`)

Unverified public metrics shown on the site:

- 6000+ Startups Engaged
- 1000+ College Partners
- 200+ Investment Partners
- 500+ Incubation Centre Partners

## Why Ekara

“Think globally, act locally.” Associate partners listed: Banks, NBFCs, Private Equity, Investors, Debt Investors, Family Offices.

## Founder (`#founder`) — public homepage highlighting

Anima Mishra, Founder & CEO. Photo `/photo.jpg`. LinkedIn `https://www.linkedin.com/in/anima-mishra-40048541`. Long bio on advisory, reporting, capital readiness.

## Contact (`#contact`)

- Email: team@ekara.co.in
- WhatsApp: +91 9431348343
- Registered office: Plot No. F/2, Sector-5 C, Bokaro Steel City, Bokaro, Jharkhand 827006
- Branch: House No. 183, New Moti Bagh Colony, Near Phullawal Chowk, Ludhiana 141013
- LinkedIn used member-view URL: `https://www.linkedin.com/company/ekara-financials/?viewAsMember=true`

## Privacy (`#privacy`)

Full 11-section policy in the React bundle (introduction through contact). Not a lawyer-signed public legal page; treated as current site copy only.

## Footer

Ekara Financial Services Pvt Ltd. Regd Office: Plot No. F/2, Sector-5 C, Bokaro Steel City, Jharkhand 827006. Privacy Policy hash link. ekara.co.in.

## Technical notes at backup time

- Vite + React SPA; no prerender; no `robots.txt` / `sitemap.xml` in `public/`
- Favicon: PNG logo only (`/company-logo.png`); no `/favicon.ico`
- No Organization / SoftwareApplication JSON-LD
- No self-canonical or Open Graph tags
- Real paths `/contact` and `/privacy` did not exist as standalone pages
