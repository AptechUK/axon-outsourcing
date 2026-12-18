# Content & Brand Verification Checklist (`axonoutsourcing.com`)

This checklist tracks **every fact, statistic, credential, contact detail, portrait, legal document and integration** that must be reviewed and approved by Axon Outsourcing management before deploying this website to production.

In accordance with project guidelines, **no fabricated statistics, client logos, testimonials, awards, job vacancies or fake booking availability** have been published on the live pages.

---

## 1. Brand Assets (`public/brand/` & `public/images/`)

- [ ] **Official logo (installed):** `public/brand/axon-logo.png` (`300 × 95 px`, white background) was supplied and placed unaltered. Sampled palette: Blue `#0074B9`, Green `#00A658`, Yellow `#FBE016`, Ink `#161817`.
- [ ] **Vector logo upgrade:** Supply scalable `axon-logo.svg` for crisp 4K / Retina rendering.
- [ ] **Reversed dark-mode logo:** Supply `axon-logo-reversed.svg` (white wordmark on transparent background) so the footer can drop the white backing plate.
- [ ] **Standalone icon / favicon:** Supply `axon-mark.svg` and `src/app/icon.png` / `favicon.ico`.
- [ ] **Open Graph preview image:** Supply `public/brand/og-image.png` (`1200 × 630 px`).
- [ ] **Leadership photography:** Supply approved high-resolution portraits for `public/images/leadership/rohit-garg.jpg` and `geetika-garg.jpg` (plus any additional leadership).
- [ ] **Office & delivery-centre photography:** Supply authentic photos of London, Ireland, New Delhi and Mumbai premises and teams.

---

## 2. Operational Statistics & Commercial Claims (Conflicting / Unverified)

Update `src/data/site-config.ts` (`OPERATIONAL_STATS_PENDING_VERIFICATION` and `publishFlags`) only once signed off:

- [ ] **Headcount:** Supplied mockup states **`75+ CA / CPA / ACCA qualified staff`**; public press articles cite **`250+ total staff / 150+ qualified accountants`**. Confirm exact approved current wording.
- [ ] **Annual client / company count:** Mockup hero states **`1,200+ firms served annually`** whereas mockup stats band states **`1,200+ year-end companies annually`**. Resolve discrepancy and confirm audited figure.
- [ ] **Monthly payslips:** Mockup states **`5K+ payslips processed monthly`**. Verify current average.
- [ ] **Annual bookkeeping / VAT filings:** Mockup states **`1,000+ bookkeeping / VAT returns annually`**. Verify current average.
- [ ] **iXBRL taggings:** Mockup states **`50+ iXBRL taggings annually`**. Verify current average.
- [ ] **Experience years:** Mockup cites **`50+ years combined leadership experience`**; public UK site cites **`15+ years industry experience`**. Confirm approved phrasing.
- [ ] **Complimentary work sample offer:** Mockup cites a **`complimentary 15-hour work sample / risk-free trial`**. Confirm whether this offer is active globally, eligible services and terms.

---

## 3. Security, ISO Certifications & Industry Bodies

Update `CERTIFICATIONS_AND_STANDARDS` in `src/data/site-config.ts`:

- [ ] **ISO/IEC 27001 Edition (URGENT):** Both mockup and public sites reference **`ISO 27001:2013`**. Confirm whether Axon has transitioned to **`ISO/IEC 27001:2022`**, plus certificate number, certifying body, scope and expiry date.
- [ ] **ISO 9001:2015:** Confirm current certificate validity, scope and expiry date.
- [ ] **GDPR (UK & EU):** Confirm approved Data Processing Agreement (DPA) wording, SCC/IDTA status and Data Protection contact email.
- [ ] **Industry badges from mockup:** Verify active status and logo usage permission for: `NASSCOM`, `IPA`, `CPA`, `Accountex`, `QuickBooks Certified`, `Xero`.

---

## 4. Client Logos, Testimonials & Case Studies

- [ ] **Illustrative logos in mockup (`REMOVED`):** `Harrow & Finch CPAs`, `Bramble Bookkeeping`, `Solent Tax Group`, `Meridian Advisors`, `Northgate Finance` were excluded as illustrative placeholders. Supply written permission + vector logos for real clients if a logo strip is desired.
- [ ] **Sample testimonials in mockup (`REMOVED`):** The three sample quotes were excluded. Supply verified, written-permission client quotes (named or approved anonymised) or real case studies if desired.

---

## 5. Contact Details, Offices & Legal Entities

Update `OFFICE_LOCATIONS` and `SITE_CONFIG.contact` in `src/data/site-config.ts`:

- [ ] **Canonical global email:** Decide between `hello@axonoutsourcing.com` (mockup), `info@axonoutsourcing.com`, `info@axonoutsourcing.co.uk` or `info@axonoutsourcing.ie`.
- [ ] **UK office:** Confirm `199 Field End Road, Eastcote, Pinner, HA5 1QZ, London`, `info@axonoutsourcing.co.uk`, `+44 207 096 0082`.
- [ ] **Ireland office:** Confirm exact street address (**Dublin** vs **Newbridge**), `info@axonoutsourcing.ie`, and primary telephone (`+353 1 556 3639` vs `+353 899 727 406`).
- [ ] **New Delhi delivery centre:** Confirm whether registered address (`Plot No. 13, Block-DP, Pitampura, Maurya Enclave, New Delhi – 110034`) or primary production centre address should be published, plus phone/email.
- [ ] **Mumbai delivery centre:** Confirm active status, street address, phone and email.
- [ ] **North America / Australia numbers:** Add verified phone numbers or contact lines if local presence is established.
- [ ] **Social links:** Supply official LinkedIn (and X/Facebook if active) URLs.
- [ ] **Legal entity names & registration numbers:** Supply per-jurisdiction corporate entity names for footer and legal pages.

---

## 6. Leadership & Team Profiles

Update `LEADERSHIP_PROFILES` in `src/data/company.ts`:

- [ ] **Name spelling:** Confirm **`Rohit Garg`** vs **`Rohith Garg`** (sources differ).
- [ ] **Rohit Garg:** Confirm exact title, post-nominals (`FCA, FIPA, CPA`), approved bio, headshot and LinkedIn URL.
- [ ] **Geetika Garg:** Confirm exact title, post-nominals (`FCA, CPA, MBA`), approved bio, headshot and LinkedIn URL.
- [ ] **Wider management team:** Confirm whether to add operational leaders referenced publicly on the UK site (e.g., CEO, Operations Managers, HR Manager).

---

## 7. Jurisdiction-Specific Service Claims

Confirm exact service eligibility per market before removing disclaimer notes:

- [ ] **United Kingdom:** Confirm accounting, bookkeeping, payroll, VAT, year-end, tax, audit support (ICAEW/ACCA templates), company secretarial.
- [ ] **Ireland:** Confirm FRS 102/105, ROS Form 11 / CT1 / VAT, payroll, audit support (PQA/SCAPS), company secretarial.
- [ ] **United States:** Confirm exact tax return, payroll, bookkeeping and CPA back-office scope & software.
- [ ] **Canada:** Confirm exact tax, payroll, bookkeeping and CPA scope & software.
- [ ] **Australia:** Confirm exact tax, BAS/GST, payroll and cloud bookkeeping scope & software.
- [ ] **India:** Confirm client-facing domestic services vs delivery-centre focus.

---

## 8. Careers, Legal Pages & Live Integrations

- [ ] **Careers:** Supply live open vacancies (title, location, department, apply email/ATS) when hiring.
- [ ] **Legal counsel review:** Replace draft text in:
  - `src/app/legal/privacy-policy/page.tsx`
  - `src/app/legal/terms-of-service/page.tsx`
  - `src/app/legal/cookie-notice/page.tsx`
- [ ] **Enquiry delivery provider:** Configure `CONTACT_EMAIL_PROVIDER` (`resend` or `webhook`) + credentials in deployment environment variables (see `.env.example`).
- [ ] **Newsletter provider:** Configure `NEWSLETTER_WEBHOOK_URL` if Insights email sign-ups are enabled.
- [ ] **Booking calendar (optional):** Set `NEXT_PUBLIC_BOOKING_URL` to a live Calendly/Cal.com URL to activate direct scheduling on `/contact`.
- [ ] **Analytics (optional):** If adding GA4/Plausible, update Cookie Notice and add a UK/EU-compliant consent banner.
- [ ] **Remove `noIndex`** on `/legal/*` pages only once approved legal copy is inserted (or keep excluded as preferred).
