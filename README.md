# Axon Outsourcing — Global Corporate Website

Complete multi-page B2B corporate website for **Axon Outsourcing** (`https://axonoutsourcing.com`), built with **Next.js (App Router)**, **React**, **TypeScript**, and **Tailwind CSS**.

## Technology Stack

- **Framework:** Next.js 15 (App Router, static generation for content pages)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS v4 with centralised brand design tokens (`src/app/globals.css`)
- **Typography:** `Plus Jakarta Sans` (display) & `Inter` (body) via `next/font/google`
- **Icons:** `lucide-react`
- **Validation:** `zod` (shared client + API validation)

## Brand Identity

Design tokens are anchored directly to the official uploaded Axon Outsourcing logo (`public/brand/axon-logo.png`):

- **Axon Blue:** `#0074B9`
- **Axon Green:** `#00A658`
- **Axon Yellow:** `#FBE016`
- **Ink Charcoal:** `#161817`
- **Deep Corporate Navy:** `#0B1A2E` / `#071220`

## Project Structure

```text
src/
├── app/
│   ├── api/contact/route.ts       # Validated enquiry API (Resend or webhook adapter)
│   ├── api/newsletter/route.ts    # Validated Insights newsletter adapter
│   ├── about/page.tsx
│   ├── careers/page.tsx
│   ├── contact/page.tsx
│   ├── how-we-work/page.tsx
│   ├── insights/                  # Archive + dynamic [slug] article pages
│   ├── legal/                     # Privacy Policy, Terms of Service, Cookie Notice (drafts)
│   ├── security-compliance/page.tsx
│   ├── services/                  # Overview + 10 static service detail pages
│   ├── who-we-help/               # Overview + 4 static audience segment pages
│   ├── globals.css                # Design tokens & base accessibility styles
│   ├── layout.tsx                 # Root layout, fonts, skip link, Organization schema
│   ├── page.tsx                   # Homepage
│   ├── sitemap.ts                 # Dynamic XML sitemap
│   ├── robots.ts                  # Robots directives
│   ├── not-found.tsx
│   └── error.tsx
├── components/
│   ├── forms/                     # ContactForm, NewsletterForm
│   ├── layout/                    # Header (dropdowns + mobile drawer), Footer, AxonLogo
│   ├── sections/                  # HomeHero, PageHeader, CtaBand, filter grids
│   └── ui/                        # Primitives, ButtonLink, Accordion, Breadcrumbs, ServiceIcon
├── data/                          # Centralised config, services, segments, insights, company data
├── lib/                           # SEO helpers (metadata + JSON-LD), Zod schemas
└── types/                         # Shared TypeScript interfaces
public/
├── brand/                         # Official Axon logo + asset upgrade notes
└── images/                        # Drop-in folders for approved company photography
```

## Local Development

### Prerequisites
- Node.js `>= 20` (developed on Node `v26.4.0`)
- npm `>= 10`

### Setup & Run

```bash
npm install
cp .env.example .env.local
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000).

### Verification Commands

```bash
npm run typecheck   # Strict TypeScript check
npm run lint        # ESLint verification
npm run build       # Production build & static route export check
npm run start       # Serve production build locally
```

## Activating Form & Booking Integrations

Forms are genuinely integration-ready and **never** simulate fake delivery when credentials are missing. Copy `.env.example` to `.env.local` (or configure environment variables in your host platform):

1. **Enquiry form via Resend**
   - `CONTACT_EMAIL_PROVIDER=resend`
   - `RESEND_API_KEY=re_...`
   - `CONTACT_FROM_EMAIL=website@axonoutsourcing.com`
   - `CONTACT_TO_EMAIL=enquiries@axonoutsourcing.com`
2. **Enquiry form via CRM / Webhook**
   - `CONTACT_EMAIL_PROVIDER=webhook`
   - `CONTACT_WEBHOOK_URL=https://...`
3. **Insights newsletter**
   - `NEWSLETTER_WEBHOOK_URL=https://...`
4. **Optional live scheduling calendar**
   - `NEXT_PUBLIC_BOOKING_URL=https://calendly.com/...`

## Content Governance & Pre-Launch Review

See **[CONTENT_VERIFICATION.md](./CONTENT_VERIFICATION.md)** for the complete management sign-off checklist covering:
- Official vector/reversed logo upgrades & approved photography
- Conflicting/unverified metrics and ISO 27001 edition check
- Office addresses, emails, telephones and leadership details
- Legal policy drafts and client reference permissions

## Deployment

This project deploys cleanly to **Vercel**, **Netlify**, **AWS Amplify**, **Cloudflare (OpenNext)**, or any Node.js container hosting supporting Next.js 15 App Router.

1. Set `NEXT_PUBLIC_SITE_URL=https://axonoutsourcing.com` and required form credentials.
2. Run `npm run build` as the build command.
3. Verify `/sitemap.xml`, `/robots.txt`, `/api/contact` and mobile navigation after deployment.
