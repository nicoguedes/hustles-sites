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

## Step 4: Build the Site

Create the site at `apps/<site-name>/` following these rules from CLAUDE.md:

1. **Setup**: package.json, next.config.js (output: 'export'), tailwind.config.ts, tsconfig.json, postcss.config.js
2. **Root layout**: Inter font, dark mode script, AdSense script (`ca-pub-5145090180776915`), favicon
3. **Homepage**: Hero section, tool cards grid, JSON-LD
4. **Tool pages**: Each with layout.tsx (metadata) + page.tsx ('use client' with real-time calculations)
5. **Multi-language**: /pt-br/, /es/, /de/, /fr/ sections with localized content
6. **SEO**: sitemap.ts (all URLs, all languages), robots.ts, hreflang in every layout, JSON-LD on every page
7. **No ad placeholders** — Google Auto Ads handles it
8. **Assets**: SVG favicon, inline SVG logo with currentColor, 1200x630 PNG OG image

Use parallel agents to build language sections simultaneously.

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
