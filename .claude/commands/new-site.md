# New Site Creation Wizard

You are guiding the user through creating a new ad-supported tool website in the hustles-sites monorepo.

## Step 1: Idea Selection

First, check the GitHub issues backlog for existing ideas:
```bash
gh issue view 1 --repo nicoguedes/hustles-sites
```

Present the ideas from the backlog to the user. Ask:
- "Would you like to build one of these, or do you have a new idea?"
- If new idea: discuss the concept, target audience, and potential search volume

## Step 2: Domain Research

Once the idea is chosen, brainstorm domain names and check availability:

For .com domains:
```bash
whois -h whois.verisign-grs.com "domain.com" 2>&1 | grep -i "No match\|Domain Name:\|Creation Date"
```

For .org domains:
```bash
whois -h whois.publicdomainregistry.com "domain.org" 2>&1 | grep -i "No Match\|NOT FOUND\|Domain Name:"
```

For .io domains:
```bash
whois -h whois.nic.io "domain.io" 2>&1 | grep -i "Domain not found\|Domain Name:"
```

Recommend .org (cheapest ~$10/yr, trusted) unless a great .com is available. Avoid .io ($35/yr + geopolitical risk).

Present available options to the user and let them pick.

## Step 3: Plan the Tools/Pages

Based on the site concept, plan:
- What tools/calculators/generators to include
- URL structure for each language (e.g., `/calculators/`, `/calculadoras/`, `/rechner/`, `/calculatrices/`)
- SEO keywords per tool per language
- Which languages to support (default: EN, PT-BR, ES, DE, FR)

## Step 4: Build the Site (Shared Architecture)

Create the site at `apps/<site-name>/` using the **shared architecture with slug mapping** (see CalcFree and SlimPDF as reference):

### File structure:
```
apps/<site-name>/
  app/
    i18n/
      config.ts          ← locales, tool definitions with slug mappings per locale
      dictionaries.ts    ← ALL translations (labels, SEO meta, content) for all tools + all languages
    components/
      tools/             ← ONE component per tool, accepts locale + translations props
      LocaleHeader.tsx   ← shared header with locale-aware nav + language switcher
      LocaleFooter.tsx   ← shared footer
    [locale]/
      layout.tsx         ← generateStaticParams for all locales, dynamic metadata + hreflang
      page.tsx           ← homepage per locale (tool cards from dictionary)
      [slug]/
        page.tsx         ← resolves slug → component, generateStaticParams for all tool+locale combos
    layout.tsx           ← root: html/body shell, AdSense script, dark mode script, ThemeProvider
    page.tsx             ← root homepage (English, for backward compat with /)
    globals.css
    sitemap.ts           ← dynamically generated from i18n config
    robots.ts
  public/
    favicon.svg
    logo.svg
    og-image.jpg         ← 1200x630 JPEG with brand gradient
  package.json
  next.config.js         ← output: 'export'
  tailwind.config.ts
  tsconfig.json
  postcss.config.js
```

### Build order:
1. **Config**: package.json, next.config.js, tailwind, tsconfig, postcss
2. **i18n/config.ts**: Define locales, tool IDs, slug mappings per locale
3. **i18n/dictionaries.ts**: All translations (tool labels, SEO meta, UI strings)
4. **Tool components**: One per tool in `components/tools/`, accepts `locale` + `t` (translations) props, 'use client'
5. **LocaleHeader/Footer**: Shared components that read locale for nav links + language switcher
6. **[locale]/layout.tsx**: `generateStaticParams` → all locales, dynamic metadata per locale
7. **[locale]/page.tsx**: Homepage with tool cards from dictionary
8. **[locale]/[slug]/page.tsx**: Slug resolver → component, `generateStaticParams` → all tool+locale combos
9. **Root layout.tsx**: html/body shell only (NO Header/Footer — locale layout handles those)
10. **Root page.tsx**: English homepage for `/`
11. **sitemap.ts**: Generate all URLs from config
12. **Assets**: favicon.svg, og-image.png

### Key rules:
- **DO NOT duplicate components per language** — one component per tool, translations via props
- Locale-specific tools (e.g., PT-BR INSS) can have hardcoded text if they exist in only one language
- Use `Intl.NumberFormat` with locale's currency for money formatting
- For Uint8Array to Blob: `new Blob([data as BlobPart])`
- No ad placeholders — Google Auto Ads handles placement
- AdSense script as raw `<script>` (not Next.js Script component)

### OG Image rules (critical for social sharing previews):
- **Always use absolute URLs** for og:image (e.g., `https://example.com/og-image.jpg`), never relative paths — Facebook/WhatsApp crawlers can't resolve relative URLs in static exports
- **Always include `width: 1200, height: 630, alt`** in the image object
- **Page-level openGraph overrides layout-level entirely** in Next.js — if a `page.tsx` defines `openGraph`, it MUST include `images` too, otherwise the layout's images are lost
- Use JPEG format for OG images (smaller file size than PNG)

### SEO improvements (apply to every tool page):

#### FAQPage JSON-LD schema
Every tool page MUST include a `FAQPage` JSON-LD block in addition to the `WebApplication` one. This enables Google rich snippets (accordion-style FAQ results). Add 3-4 natural questions per tool that real users would search for. Place it right after the WebApplication script:
```jsx
<script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Natural question people would Google?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Informative answer, 2-3 sentences.',
          },
        },
        // 2-3 more questions...
      ],
    }),
  }}
/>
```
- Questions should match actual search queries (long-tail keywords)
- Answers should be concise but informative (2-3 sentences)
- Use the page's language (PT-BR for Brazilian sites, English for multi-language)

#### SEO content sections (Critical for AdSense Approval)
Every tool page MUST have a substantial editorial content section below the tool UI. This is critical for both ranking AND AdSense approval — Google rejects sites with "screens without publisher content" (i.e., pages that are mostly just a widget). Each section should have:
- **400-800+ words** of genuinely useful, educational content (NOT 150-300 — that's too thin for AdSense)
- Multiple `<h2>` and `<h3>` headings with keyword-rich titles
- Detailed explanation of the algorithm/methodology behind the tool
- Real-world use cases and practical examples
- Tips, best practices, and important considerations
- FAQ sub-section with 3-5 questions and detailed answers
- Use `prose prose-gray dark:prose-invert max-w-none` styling
- Content must be unique per page — no copy-paste across tools
- Include relevant keywords naturally (don't keyword-stuff)

#### Required Policy Pages
Every new site MUST include these pages from day one:
- **About page** (`/sobre` or `/{locale}/about`): Site mission, tools overview, technology, privacy commitment, contact email
- **Privacy Policy** (`/privacidade` or `/{locale}/privacy`): Client-side processing, AdSense cookies, no data collection, HTTPS, user rights
- **Terms of Use** (`/termos` or `/{locale}/terms`): Permitted/prohibited use, disclaimers, IP, ads, applicable law
- Link all three from the footer on every page
- Contact email format: `contato@<domain>`
- Include these pages in the sitemap

#### Homepage Content Requirements
The homepage must have more than just a tool grid:
- "How it Works" section explaining the 3-step process
- Editorial section (400+ words) explaining what the site offers, who it's for, privacy benefits
- FAQ section with 4-5 common questions
- Internal links to key tool pages

#### Cross-site footer links
Every new site's footer MUST include a "Nossos Sites" / "Our Sites" section linking to all other sites in the network:
- CalcFree — calcfree.org
- SlimPDF — slimpdf.org
- GeradorFacil — geradorfacil.com
- CalculePro — calculepro.com.br
- CustoKm — custokm.com.br
- (plus any newer sites)

Use `target="_blank" rel="noopener"` on these external links. This strengthens internal link building across the network.

**Also update all existing site footers** to include the new site when adding a new one.

## Step 5: Update Root Config

Add scripts to root package.json:
```json
"dev:<name>": "pnpm --filter <name> dev",
"build:<name>": "pnpm --filter <name> build"
```

## Step 6: Test, Deploy, Push

```bash
pnpm install
pnpm --filter <name> build
wrangler pages project create <name> --production-branch main
wrangler pages deploy apps/<name>/out --project-name <name> --branch main --commit-dirty=true
```

**Important:** Verify in Cloudflare Pages dashboard that the production branch is set to `main` (not `master`). A mismatch causes deploys to go to preview instead of production.

```
git add -A && git commit && git push
```

## Step 7: Post-Deploy

- Remind user to add the domain in Cloudflare Pages dashboard
- Remind user to verify production branch is set to `main` in Cloudflare Pages → Settings → Builds & deployments
- Remind user to disable **Bot Fight Mode** (Security → Bots) — it blocks Facebook/WhatsApp/Google crawlers on free tier
- Remind user to set AI crawlers to "Do not block" and robots.txt to "Instruct AI bot traffic with robots.txt"
- Remind user to add the site in Google AdSense
- Remind user to add the site in Google Search Console and submit sitemap
- Update GitHub Issue #1 with the new site status
- **Verify AdSense readiness**: Confirm all policy pages exist (about, privacy, terms), all tool pages have 400+ words of editorial content, homepage has substantial content beyond just a tool grid

## Key References
- AdSense Publisher ID: `ca-pub-5145090180776915`
- GitHub repo: nicoguedes/hustles-sites
- Cloudflare account: wrangler whoami
- CLAUDE.md has all technical rules
