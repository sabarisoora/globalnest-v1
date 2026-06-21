# GlobalNest

Trust infrastructure for global property ownership. This is the investor-grade MVP marketing site for **GlobalNest Verify** — a frontend-only Next.js app with realistic mock data, no backend, no auth, no payments.

## Stack

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React icons

## Pages

| Route        | Description                                              |
|--------------|-----------------------------------------------------------|
| `/`          | Home — hero, problem, solution, trust layer, product preview, vision |
| `/product`   | GlobalNest Verify workflow: upload → AI analysis → risk assessment → summary |
| `/demo`      | Full demo trust report for "Palm View Residence," Dubai Marina |
| `/about`     | Mission, vision, founder story                            |
| `/waitlist`  | Early access signup form (name, email, country, role) — persists to `data/waitlist.json` |
| `/contact`   | Contact form — persists to `data/contact.json`             |
| `/admin`     | Internal-only view of waitlist signups and contact messages. Not linked from navigation, marked `noindex`. |

Both forms call real API routes (`/api/waitlist`, `/api/contact`) that validate input and write submissions to local JSON files under `/data`. This is a lightweight stand-in for a real backend — good enough to prove the form works end-to-end, not meant for production traffic. Swap in a real database or service (Airtable, Supabase, etc.) when you're ready to go further than the MVP.

## Getting started

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`.

## Build

```bash
npm run build
npm run start
```

## Deploy to Vercel

1. Push this repo to GitHub.
2. Import it at [vercel.com/new](https://vercel.com/new).
3. No environment variables are required — everything is static frontend with mock data.
4. Deploy.

## Design tokens

Defined in `tailwind.config.js`:

- **Primary** `#2563EB` — verification, trust actions
- **Secondary** `#10B981` — confirmed / passed states
- **Accent** `#F59E0B` — items to watch
- **Ink** `#0F172A` — text and dark surfaces
- **Canvas / Section** `#FFFFFF` / `#FAFAFA`

The signature visual element is `components/ui/TrustSeal.tsx`, a circular trust-score ring reused across the hero, product preview, and demo report. Its score is computed once in `lib/trust-score.ts` from weighted sub-metrics, so the headline number and the breakdown shown underneath it can never drift out of sync.

The demo property gallery (`/demo`) uses hand-built SVG line-art interiors in `components/demo/illustrations/`, not photos — swap these for real photography before anything investor-facing goes out.

## Notes

- Trust scores, documents, and developer history are mock data for demo purposes.
- Waitlist and contact forms are real and functional — submissions persist to local JSON files. No authentication, real database, payments, or real AI, per the MVP brief.
- Custom 404 page, `robots.txt`, and `sitemap.xml` are included.
- Fonts use system font stacks (no external font fetching), so the build works fully offline.
