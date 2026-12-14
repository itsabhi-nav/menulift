# SEO baseline and environment — 15 December 2026

## Timing and limitations
This is a **post-implementation baseline**, captured from the existing production build at commit `9ca85ba`, not a reconstruction of the state before the earlier SEO work. Pre-SEO full build output, complete raw-HTML crawl, Lighthouse and field metrics were not saved and are UNAVAILABLE. Earlier work recorded that full lint already failed, but a complete before/after comparison cannot be proven. See IMPLEMENTATION-REPORT.md for the prior run.

## Environment
- VERIFIED: git repository, baseline commit `9ca85ba`; follow-up work isolated on `seo/stage-1-20261215`.
- VERIFIED: Next.js 16.4.6 App Router, React 19.3.0, npm/package-lock. Static generation and Next partial prerendering with runtime portions; English URLs are unprefixed via proxy, Hindi uses `/hi`. See package.json and production build output.
- VERIFIED: `npm run build`; `npx tsc --noEmit`; `npm run lint`; SEO tests in `tests/seo.test.mjs` against an explicitly configured production test origin. Production build passed with network access for Google Fonts in the earlier run; full lint had 12 errors and 9 warnings outside SEO files.
- VERIFIED: analytics scripts are optional and controlled by GA, Google Ads, Meta Pixel and Clarity environment IDs. Their connection, consent settings and actual data are UNAVAILABLE.
- VERIFIED: public web research available (qualitative Tier B); Search Console, keyword API, paid data, real field performance and live account access UNAVAILABLE. Browser automation was unavailable in the previous run; Lighthouse was not installed. Lab mobile metrics and real-device display are UNAVAILABLE.
- VERIFIED: `.env.example` and project config provide deployment hints for Vercel/Netlify; actual hosting, whether the public site is live and host-level redirect behavior are UNVERIFIED. No production account was changed.

## Page snapshot
`PAGE-BASELINE.csv` records status, title, description, canonical path, H1, supporting headings, robots, OG/Twitter and JSON-LD types for each of the 30 localized indexable pages. Captured from a production build using a non-production test origin; paths are relative so no domain is hardcoded. All 30 returned 200. The prior production regression run checked those same 30 pages, English-prefix 308 and a missing-page 404.

## Risk baseline
- VERIFIED: current source permits GPTBot, OAI-SearchBot and PerplexityBot on public paths; no owner decision on AI-training use is on record. Preserve the current policy pending owner instruction; do not describe it as undecided in effect. See DECISIONS-LOG.md.
- VERIFIED: admin and credits paths are excluded in robots; admin and credits also emit noindex where applicable. A disallowed page may not be crawled to discover its noindex; robots is not access control.
- VERIFIED: source flags prices, claims, stories, founder/contact information as placeholders. External verification, real consent and six first-lakh guarantee conditions are UNAVAILABLE.
- VERIFIED: generated `llms.txt` is optional. It is not a guaranteed search, indexing or AI ranking mechanism.

## Follow-up baseline tests (same production build)
`SEO_TEST_ORIGIN=http://localhost:3017 SEO_EXPECTED_SITE_URL=<build-origin> node --test tests/seo.test.mjs`: six tests passed, covering 30 page responses, title/description uniqueness and presence, canonical, hreflang, H1, OG/Twitter presence, JSON parseability, raw FAQ and guidance, internal page links, robots, sitemap, llms.txt, redirect and 404. This is not a schema.org semantic validator, a Google rich-results test, a real-device test or field data.
