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
| CalculePro | `apps/calculepro` | calculepro.com.br | PT-BR |
| CustoKm | `apps/custokm` | custokm.com.br | PT-BR |
| VidTweak | `apps/vidtweak` | vidtweak.com | EN, PT-BR, ES, DE, FR |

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
pnpm deploy:<name>
# Or manually:
wrangler pages deploy apps/<name>/out --project-name <name> --branch main --commit-dirty=true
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

### Multi-language (i18n) — Shared Architecture with Slug Mapping

**Architecture** (DO NOT duplicate pages per language):
```
app/
  i18n/
    config.ts          ← locales, tool definitions with slug mapping per locale
    dictionaries.ts    ← all translations (labels, SEO meta, content)
  components/
    tools/             ← one component per tool, accepts locale + translations props
    LocaleHeader.tsx   ← shared header, renders nav per locale
    LocaleFooter.tsx   ← shared footer
  [locale]/
    layout.tsx         ← generateStaticParams for all locales, dynamic metadata
    page.tsx           ← homepage, reads locale for card translations
    [slug]/
      page.tsx         ← resolves slug → component via config, passes translations
```

**Key principles:**
- ONE component per tool — receives `locale` and `translations` props
- Slug mapping in `i18n/config.ts` maps each tool to localized URLs per language
- `generateStaticParams()` produces all locale+slug combinations for static export
- Localized URL slugs for SEO (e.g., `/de/zinseszins`, `/fr/interet-compose`)
- Locale-specific tools (e.g., PT-BR-only INSS calculator) can have hardcoded text since they exist in one language
- Priority languages by value: German (highest CPM), French, Spanish (highest volume), Portuguese-BR
- **hreflang tags**: Every page must include alternates to ALL other language versions of the same tool
- Language switcher in every header
- Currency formatting: use `Intl.NumberFormat` with correct locale/currency per language
- Root `/` renders English homepage for backward compatibility

### Accents & Diacritics
- All text content MUST use proper accents and diacritics for the target language
- Portuguese requires: á, à, â, ã, é, ê, í, ó, ô, õ, ú, ç (e.g., "vídeo", "grátis", "não", "começar", "você", "código", "áudio", "câmera")
- Spanish requires: á, é, í, ó, ú, ñ, ü (e.g., "cálculo", "interés", "compresión")
- French requires: é, è, ê, ë, à, â, ù, û, ü, ô, î, ï, ç, œ, æ (e.g., "intérêt", "résumé")
- German requires: ä, ö, ü, ß (e.g., "Größe", "Qualität")
- This applies to ALL text: titles, descriptions, meta tags, keywords, labels, error messages, FAQ content, and JSON-LD structured data
- Never omit accents — missing diacritics hurt SEO and look unprofessional

### SEO (Critical)
- Every page needs: title, description, keywords, og:title, og:description, og:url, og:locale
- Use Next.js Metadata API in layout.tsx files
- JSON-LD WebApplication structured data on every tool/calculator page
- `sitemap.ts` must include ALL URLs across ALL languages
- `robots.ts` pointing to sitemap
- Semantic HTML: proper h1/h2/h3 hierarchy
- Each page's meta description must be unique and keyword-rich
- **Substantial SEO content sections** at bottom of each tool page (see "AdSense Content Requirements" below)

### AdSense
- Publisher ID: `ca-pub-5145090180776915`
- Auto Ads will inject ads automatically — no manual ad slots needed
- **How to add AdSense to a new site:**
  1. Add the `google-adsense-account` meta tag in the `metadata` export of the root `layout.tsx`:
     ```tsx
     other: {
       'google-adsense-account': 'ca-pub-5145090180776915',
     },
     ```
  2. Add the AdSense script in `<head>` inside `RootLayout` (use raw `<script>` tag, NOT Next.js `Script` component — it renders as `<link rel="preload">` in static export):
     ```tsx
     <html lang="...">
       <head>
         <script
           async
           src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5145090180776915"
           crossOrigin="anonymous"
         />
       </head>
       ...
     ```
  3. After deploying, add the site's domain in the [AdSense dashboard](https://www.google.com/adsense/) under Sites → Add site

### AdSense Content Requirements (Critical for Approval)
AdSense will reject sites with "Google-served ads on screens without publisher content." Every site MUST have:

#### Required Policy Pages
Every site must have these pages (localized for the primary language):
- **About page** (`/sobre` or `/[locale]/about`): Describe the site, its mission, tools offered, technology, privacy commitment, and contact info
- **Privacy Policy** (`/privacidade` or `/[locale]/privacy`): Cover client-side processing, Google AdSense cookies, no personal data collection, HTTPS security, third-party services, user rights
- **Terms of Use** (`/termos` or `/[locale]/terms`): Cover permitted/prohibited use, disclaimers, intellectual property, advertising model, applicable law

These pages must be linked from the footer on every page. Contact email: `contato@<domain>`.

#### Minimum Content Per Tool Page
Each tool/calculator page must have **substantial editorial content** below the tool widget — not just the tool itself. This is the #1 reason for AdSense rejection. Requirements:
- **400-800+ words** of genuinely useful, educational content per page
- Multiple H2/H3 headings with keyword-rich titles
- Detailed explanation of what the tool does and how it works (the algorithm, methodology, etc.)
- Real-world use cases and practical examples
- Tips, best practices, and important considerations
- FAQ section with 3-5 questions and detailed answers
- Use `prose prose-gray dark:prose-invert max-w-none` styling
- Content must be unique per page — no copy-paste across tools

#### Homepage Content
The homepage must have more than just a tool grid. Include:
- Expanded "How it Works" section with 3 steps
- Editorial section explaining what the site offers, who it's for, and why it's free
- FAQ section with 4-5 common questions
- Internal links to key tool pages

#### Why This Matters
Google's policy explicitly rejects "screens without content or with low value content" and "screens that are under construction." A page with only a widget/tool and 2-3 sentences is considered "low value content." The editorial sections demonstrate expertise, provide value to users, and give AdSense sufficient content to serve contextually relevant ads.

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
