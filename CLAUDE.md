# Hustles Sites — Monorepo Guide

## Overview
Monorepo for ad-supported, SEO-optimized tool websites. Each site is a Next.js 14 app with static export, deployed to Cloudflare Pages.

## Architecture
- **Monorepo**: pnpm workspaces + Turborepo
- **Framework**: Next.js 14 (App Router, `output: 'export'`)
- **Styling**: Tailwind CSS
- **Hosting**: Cloudflare Pages (free tier — unlimited bandwidth)
- **Ads**: Google AdSense Auto Ads (no manual placeholders needed)
- **Repo**: github.com/nicoguedes/hustles-sites (private)

## Sites

| Site | Directory | Domain | Languages |
|---|---|---|---|
| CalcFree | `apps/calcfree` | calcfree.org | EN, PT-BR, ES, DE, FR |
| SlimPDF | `apps/slimpdf` | slimpdf.org | EN, PT-BR, ES, DE, FR |
| GeradorFacil | `apps/geradorfacil` | geradorfacil.com | PT-BR |

## Commands
```bash
pnpm dev:calcfree      # Dev server on :3000
pnpm dev:slimpdf       # Dev server on :3000
pnpm dev:geradorfacil  # Dev server on :3000
pnpm build             # Build all sites
```

## Deploying
```bash
pnpm --filter <name> build
wrangler pages deploy apps/<name>/out --project-name <name> --commit-dirty=true
```

## Creating New Websites — Key Rules

### Design
- Modern, clean UI with Tailwind CSS
- Mobile-first responsive design
- Dark mode support (system preference + toggle)
- **No ad placeholders** — Google Auto Ads handles placement automatically
- Design should be ad-friendly: good spacing, clear content sections, sidebar areas
- SVG favicons + inline SVG logos using `currentColor` for dark mode compatibility
- OG images as 1200x630 PNGs with brand gradient

### Multi-language (i18n)
- English at root (`/`), other languages at subpaths (`/pt-br/`, `/es/`, `/de/`, `/fr/`)
- Each language gets its own layout.tsx with localized metadata
- Use native URL slugs per language (e.g., `/de/rechner/`, `/fr/calculatrices/`)
- Priority languages by value: German (highest CPM), French, Spanish (highest volume), Portuguese-BR
- **hreflang tags**: Every language layout must include ALL other language alternates (bidirectional)
- Language switcher in every header
- Currency formatting: use `Intl.NumberFormat` with correct locale/currency per language

### SEO (Critical)
- Every page needs: title, description, keywords, og:title, og:description, og:url, og:locale
- Use Next.js Metadata API in layout.tsx files
- JSON-LD WebApplication structured data on every tool/calculator page
- `sitemap.ts` must include ALL URLs across ALL languages
- `robots.ts` pointing to sitemap
- Semantic HTML: proper h1/h2/h3 hierarchy
- SEO content sections at bottom of each tool page explaining what the tool does
- Each page's meta description must be unique and keyword-rich

### AdSense
- Publisher ID: `ca-pub-5145090180776915`
- Use raw `<script>` tag in `<head>` (NOT Next.js `Script` component — it renders as `<link rel="preload">` in static export)
- Add `google-adsense-account` meta tag for verification
- Auto Ads will inject ads automatically — no manual ad slots needed

### File Processing Sites (like SlimPDF)
- ALL processing must be client-side (browser APIs)
- PDF: use `pdf-lib` library
- Images: use Canvas API
- Files never leave the user's browser — emphasize privacy
- For `Uint8Array` to Blob: cast as `new Blob([data as BlobPart])`

### Static Export Caveats
- `output: 'export'` means no server-side features (no middleware, no API routes, no redirects)
- Dark mode: use inline `<script>` in `<head>` to prevent flash (reads localStorage before paint)
- Root layout should NOT include Header/Footer if language sections have their own — use route-level layouts instead

### Domain Research
- Check availability via `whois -h whois.verisign-grs.com "domain.com"` for .com
- Check .org via `whois -h whois.publicdomainregistry.com "domain.org"`
- Check .io via `whois -h whois.nic.io "domain.io"`
- Prefer .org (cheapest, trusted) over .io (expensive, geopolitical risk)
- .com is king but most good names are taken
- Ideas backlog: see GitHub Issue #1
