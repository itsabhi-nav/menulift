# SEO implementation report — 15 December 2026

## Stage 1: completed research and mapping
- Completed: business discovery, qualitative intent clustering, 15 English page mappings with Hindi equivalents, public competitor review, content gaps and first-party source review. See SEO-RESEARCH.md, KEYWORD-RESEARCH.md, KEYWORD-MAPPING.csv, COMPETITOR-ANALYSIS.md and CONTENT-GAP-ANALYSIS.md.
- Requires external access: actual Search Console queries, indexed URLs, rank history, clicks, impressions and conversion baselines. Keyword volume, difficulty, CPC and competitor traffic/backlink metrics were unavailable and are not invented.

## Stage 2: implemented
- Completed: canonical base derives from NEXT_PUBLIC_SITE_URL, normalized once; no production hostname fallback. localhost is the development fallback. Set the public origin at production build time; changing it requires a rebuild. All English/Hindi canonicals, hreflang, sitemap, robots, JSON-LD and generated llms.txt use this base. .env.example and README use an example host.
- Completed: 30 sitemap URLs with reciprocal English/Hindi/x-default references; sitemap excludes admin and credits. Preserved existing crawler choices while applying protected-path exclusions to each named bot. Noindex support for SEO_NOINDEX=true and known Vercel/Netlify preview environments; admin metadata is noindex. Robots is not authentication; admin authorization remains essential.
- Completed: page-specific Hindi metadata for existing pages; distinct English home title; source-linked onboarding guides; visible localized breadcrumbs and relevant internal guide links. Existing SEO pages contain visible localized answers and FAQs.
- Completed: replaced unverifiable unconditional platform-fee claims with guidance to check current platform terms; removed unsupported precise duration statistics from FAQs; updated terms language to acknowledge separately agreed guarantees without asserting platform approval control.
- Completed: removed placeholder founder/person and placeholder offer-price structured data; removed English-only FAQ JSON-LD on the bilingual accordion; retained relevant organization, website, breadcrumb, service and visible FAQ JSON-LD on guide pages. Made accordion answers present in server HTML. Google FAQ rich results are restricted and are not promised.
- Completed: removed global founder-image preload and hardcoded Supabase preconnect, which were not needed by most pages. Decorative video is not presented as indexed primary video content. No false local address or ratings added.
- Partially completed: previews outside recognized hosting environments need SEO_NOINDEX=true at build time. Hosting-specific protection and access controls should be independently verified.
- Requires owner verification: source marks 200+ outlets, average timing, founder and contact details, testimonials, client stories and prices as placeholders. Website still shows some of these because owner must provide real evidence or approve replacement; do not represent them as verified results. Six conditions for the first-lakh guarantee were not supplied. Check guarantee copy, service names, refund terms and actual agreements before publication. Confirm no claims imply platform affiliation.
- Requires external access: Search Console verification, submit sitemap after deployment, Bing Webmaster Tools, analytics consent and GA4/Google Ads IDs, index inspection, actual business profile verification and field Core Web Vitals.
- Not applicable without verified evidence: LocalBusiness address/map schema and fabricated location pages. No VideoObject added for decorative background footage. No ranking, indexing, rich results or AI citation guarantees.

## Validation
- Completed: production Next.js webpack build and TypeScript with NEXT_PUBLIC_SITE_URL set to a separate test origin; Google Font downloads required network access.
- Completed: tests/seo.test.mjs: 4 tests pass against production build; validates 30 EN/HI pages, canonical origin, one H1 each, reciprocal alternates, parseable JSON-LD, sitemap, robots, llms.txt, /en redirect and 404. Separate test confirms SEO_NOINDEX and alternate origins are recognized. Checked all 30 public page statuses on production build.
- Completed: scoped ESLint on changed SEO code; git diff --check.
- Partially completed: full project lint fails on 12 pre-existing errors and 9 warnings in admin/booking/check/floating-action code (see /private/tmp/menulift-seo-full-lint.log during this session). Errors are outside this change; earlier pre-SEO lint also failed.
- Requires follow-up: browser tooling unavailable for visual mobile verification and Lighthouse; no real-device performance or Search Console field data. HTML/structured-data parsing is not a Google Rich Results Test or live indexing confirmation.

## Stage 3: prepared
- Completed: growth strategy, content calendar, opportunity list, competitor monitoring and monthly reporting template, conversion measurement plan.
- Recommended: earn editorially relevant links via genuine resources and real case studies only. No outreach or external publication performed.
- Requires approval/access: owner consent for outreach and customer stories; Search Console/GA4/Bing verification; real business, pricing, refund and guarantee facts; any publishing or external account change.

## Reproducible checks
1. Set `NEXT_PUBLIC_SITE_URL` to a test origin and build with `npx next build --webpack`.
2. Start the built server locally; set `SEO_TEST_ORIGIN` to that server and `SEO_EXPECTED_SITE_URL` to the build origin; run `node --test tests/seo.test.mjs`.
3. Set `SEO_NOINDEX=true` for non-indexable staging builds and inspect the rendered robots meta; deploys outside recognized preview platforms require explicit configuration.
