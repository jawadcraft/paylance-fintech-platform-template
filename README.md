# PAYLANCE

[![Download the complete source](https://img.shields.io/badge/Download-Complete_Source_Code-111111?style=flat-square&logo=github)](https://github.com/jawadcraft/paylance-fintech-platform-template/archive/refs/heads/main.zip)
Prefer to browse the code? [Open the repository](https://github.com/jawadcraft/paylance-fintech-platform-template).
> **Full documentation:** [docs.jawadiftikhar.com/docs/paylance.html](https://docs.jawadiftikhar.com/docs/paylance.html) - setup, customisation, deployment and connecting real data.

**A free, open-source fintech dashboard and digital banking website template.**
Built with Next.js, TypeScript, Tailwind CSS, Framer Motion, GSAP, Recharts,
React Hook Form + Zod and Zustand.

[Live demo](https://paylance.jawadiftikhar.com/) ·
[Source on GitHub](https://github.com/jawadcraft/paylance-fintech-platform-template) ·
[Design notes](./DESIGN.md) ·
[Hire the developer](https://www.jawadiftikhar.com#contact)

> PAYLANCE is a product concept. Banking, card and payment experiences shown are
> simulated and do not move real money or connect to real bank accounts.

---

## Why this template exists

Most free dashboards are either a bare admin table or a landing page with a
screenshot of a product. PAYLANCE is both halves of a real fintech product: a
complete marketing website **and** an interactive banking dashboard with
accounts, transactions, cards, budgets, payments, analytics, settings and
notifications.

It is designed to be useful as-is, and honest enough to learn from: every
number is clearly sample data, every interaction works in the browser, and
nothing pretends to be a real bank.

If people are looking for a **free website template**, a **free dashboard to
download**, a **Next.js dashboard template**, a **banking dashboard UI** or a
**fintech website template**, this project is meant to be a genuinely good
answer.

## What's inside

### Marketing website
- Home with an animated banking dashboard preview, bento features and a tabbed
  product showcase
- About, Features index and **8 feature detail pages**
- Pricing with a monthly/yearly toggle and a full comparison table
- Security, Business and Resources (searchable library)
- Blog ("The Ledger") with **6 full articles**
- Contact form with validation and success state
- Custom 404
- Light / dark / system theme, persisted with no flash on load

### Authentication (demo)
- Sign in, sign up, forgot password, reset password
- Password strength meter, field-level validation and success states

### Banking dashboard
- Overview with balances, cashflow, spending mix, budgets and recent activity
- Accounts with account switching, activity chart, details and CSV export
- Transactions with search, category/type/period filters, sorting,
  pagination and a detail drawer
- Cards with virtual/physical cards, freeze/unfreeze, limit editing and card
  creation
- Analytics with range switching, income vs. expenses, spending mix, weekly
  rhythm and merchant breakdown
- Budgets with live progress, creation, limit edits and over-budget states
- Payments with a validated send-money form, recipients and transfer history
- Settings with profile, preferences, notifications, security and appearance
- Notifications with read/unread state and category filters
- Command palette (⌘K / Ctrl K), collapsible sidebar and mobile navigation

## Tech stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS + CSS custom-property design tokens |
| Motion | Framer Motion + GSAP ScrollTrigger |
| Charts | Recharts + custom SVG sparklines |
| Icons | Lucide React |
| Forms | React Hook Form + Zod |
| State | Zustand |
| Fonts | Plus Jakarta Sans + Inter via `next/font` |

## Run it locally

```bash
git clone https://github.com/jawadcraft/paylance-fintech-platform-template.git
cd paylance-fintech-platform
npm install
npm run dev          # http://localhost:3000
```

Other scripts:

```bash
npm run build        # production build
npm run start        # serve the production build
npm run typecheck    # tsc --noEmit
```

Optional: copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SITE_URL`
for canonical URLs and Open Graph metadata.

## Deploy to GitHub Pages

This repo includes a GitHub Actions workflow
(`.github/workflows/deploy.yml`) that builds a static export and deploys it to
GitHub Pages on every push to `main`.

1. Push the repo to GitHub.
2. In **Settings → Pages**, set the source to **GitHub Actions**.
3. Push to `main` (or run the workflow manually).

The production site runs on the custom domain
**[paylance.jawadiftikhar.com](https://paylance.jawadiftikhar.com/)**. The build
sets `GITHUB_PAGES=true` and `PAGES_CUSTOM_DOMAIN=paylance.jawadiftikhar.com`,
which enables `output: "export"` and `trailingSlash` in `next.config.ts` while
leaving `basePath` empty (a custom domain serves the site from the root).

Without a custom domain, remove `PAGES_CUSTOM_DOMAIN` and the build automatically
uses `/<repo-name>` as the base path for `https://<user>.github.io/<repo>/`.

DNS: create a `CNAME` record for `paylance` pointing at
`jawadcraft.github.io`, then set the custom domain in the repo's Pages settings.

To test the Pages build locally:

```powershell
# Windows PowerShell
$env:GITHUB_PAGES="true"
$env:NEXT_PUBLIC_SITE_URL="https://jawadiftikhar-dev.github.io/paylance-fintech-platform"
npm run build
# static output is in ./out
```

## Project structure

```
src/
  app/
    (marketing)/        marketing pages + shared nav/footer
    (auth)/            authentication pages
    dashboard/         app shell + nine dashboard pages
    sitemap.ts robots.ts opengraph-image.tsx
  components/
    ui/                design-system primitives
    marketing/         marketing sections and demos
    dashboard/         app shell, navigation and widgets
    charts/            Recharts wrappers + SVG sparkline
    motion/            reveal, stagger, counter, magnetic, marquee
  data/                centralized sample financial + editorial data
  stores/              Zustand UI and bank stores
  lib/                 utilities, site config, brand constants
```

All sample financial data lives in `src/data/*` and is clearly illustrative.
Dashboard state resets on refresh by design, which keeps the demo honest and
avoids hydration flashes.

## SEO

The site ships with per-page metadata, canonical URLs, Open Graph and Twitter
cards, generated Open Graph image, JSON-LD (`WebApplication` + `Article`),
`sitemap.xml`, `robots.txt`, semantic headings and descriptive internal links.

Suggested keywords this project is relevant for: free fintech dashboard, free
banking dashboard template, Next.js dashboard template, open-source dashboard,
download dashboard UI, fintech website template, banking UI kit, React admin
dashboard, Tailwind dashboard, personal finance dashboard.

Search ranking is never guaranteed, but the on-page and repository metadata are
set up to be discoverable.

## Customize it, or hire me

This template is MIT licensed. Fork it, rebrand it, ship it.

If you want a **fully customized website or dashboard** - your own brand, real
payments, authentication, database, API integrations, a premium bespoke design
- or you simply want help making this yours, I'm available for hire:

- Website & contact: [https://www.jawadiftikhar.com#contact](https://www.jawadiftikhar.com#contact)
- Email: [hello@jawadiftikhar.com](mailto:hello@jawadiftikhar.com)
- WhatsApp: [+92 307 6987496](https://wa.me/923076987496)
- All my projects: [https://www.jawadiftikhar.com/projects](https://www.jawadiftikhar.com/projects)

## Author

**Jawad Iftikhar** · [jawadiftikhar.com](https://www.jawadiftikhar.com)

Designed and built with care. If this template helped you, a star on the repo
is genuinely appreciated.

## License

[MIT](./LICENSE) © 2026 Jawad Iftikhar

Third-party assets (fonts, icons, imagery) are documented in
[ASSET-LICENSES.md](./ASSET-LICENSES.md).

---

## License and asset ownership

The source code is MIT licensed - see [LICENSE](LICENSE).

All custom resources - imagery, brand marks, editorial content and other original assets - are the property of Paylance and are licensed by [Jawad Iftikhar](https://www.jawadiftikhar.com). They are not covered by the MIT license and may not be reused without written permission.
