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
    og-image.png         ← 1200x630 with brand gradient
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
wrangler pages project create <name> --production-branch master
wrangler pages deploy apps/<name>/out --project-name <name> --commit-dirty=true
git add -A && git commit && git push
```

## Step 7: Post-Deploy

- Remind user to add the domain in Cloudflare Pages dashboard
- Remind user to add the site in Google AdSense
- Remind user to add the site in Google Search Console and submit sitemap
- Update GitHub Issue #1 with the new site status

## Key References
- AdSense Publisher ID: `ca-pub-5145090180776915`
- GitHub repo: nicoguedes/hustles-sites
- Cloudflare account: wrangler whoami
- CLAUDE.md has all technical rules
