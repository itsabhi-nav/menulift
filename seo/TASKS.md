# SEO TASKS — updated 15 December 2026

Impact/Effort: H high, M medium, L low. P0: indexing/trust blockers or high impact / low effort; P1: high/medium; P2: medium; P3: optional.

| ID | Stage | Task | Priority | Impact | Effort | Status | Evidence / files | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| P01 | Preflight | Isolate work and preserve user drafts | P0 | H | L | Completed | `seo/stage-1-20261215`, git status | Existing media drafts untouched; no push. |
| P02 | Preflight | Capture environment, prior limitations and page baseline | P0 | H | M | Completed | BASELINE.md, PAGE-BASELINE.csv | Snapshot is after previous SEO, not before. |
| R01 | 1 | Business discovery and qualitative sources | P1 | H | M | Completed | SEO-RESEARCH.md, KEYWORD-RESEARCH.md | Tier B. No invented volumes. |
| R02 | 1 | Map all EN/HI indexable pages | P1 | H | M | Completed | KEYWORD-MAPPING.csv | Keyword selections are estimates. |
| R03 | 1 | Competitor and content gaps | P2 | M | M | Completed | COMPETITOR-ANALYSIS.md, CONTENT-GAP-ANALYSIS.md | No traffic/ranking data. |
| T01 | 2 | Canonical, sitemap and robots URL configuration | P0 | H | M | Completed | src/lib/seo.ts, src/app/sitemap.ts, src/app/robots.ts, tests | Earlier implementation; live crawl changes must be reviewed after deployment. |
| T02 | 2 | Titles, descriptions, H1, OG, Twitter, language alternates | P0 | H | M | Completed | tests/seo.test.mjs, PAGE-BASELINE.csv | 30 production-build URLs checked. |
| T03 | 2 | Server HTML, page links, 404 and redirects | P0 | H | M | Completed | tests/seo.test.mjs | Internal page links only; external links, assets and full redirect graph not exhaustively checked. |
| T04 | 2 | Structured data accuracy and external rich-results validation | P1 | H | M | Partially completed | tests/seo.test.mjs, IMPLEMENTATION-REPORT.md | JSON syntax and presence checked; semantic/schema.org validation and Google live tools outstanding. |
| T05 | 2 | Staging protection and production indexability | P0 | H | M | Partially completed | src/lib/seo.ts, BASELINE.md | Config logic tested; host-specific preview headers and deployed origin require verification. |
| T06 | 2 | Real claims, founder, contacts, prices, testimonials and guarantee conditions | P0 | H | H | Requires human approval | OWNER-ACTIONS.md, src/lib/content.ts | Existing placeholders must be verified, corrected or removed by owner. |
| T07 | 2 | Choose AI search versus training crawler policy | P1 | H | L | Partially completed | DECISIONS-LOG.md, OWNER-ACTIONS.md | Owner requested GPTBot block and OAI-SearchBot access; verify deployment and decide other training crawlers separately. |
| T08 | 2 | Full lint and visual/mobile/field performance | P1 | H | H | Partially completed | BASELINE.md, IMPLEMENTATION-REPORT.md | Full lint has pre-existing errors; Lighthouse/browser and field metrics unavailable. |
| T09 | 2 | Search Console, Bing, analytics, sitemap submission | P1 | H | M | Requires external access | OWNER-ACTIONS.md | Not connected or submitted. |
| T10 | 2 | Real local address, business profile, local schema | P2 | M | M | Not applicable | SEO-RESEARCH.md | Cannot assert a physical location without evidence; reassess if supplied. |
| G01 | 3 | Content, PR, backlink, conversion and competitor plans | P2 | M | M | Completed | SEO-GROWTH-STRATEGY.md, BACKLINK-OPPORTUNITIES.md, CONTENT-CALENDAR.md, CONVERSION-OPTIMIZATION-PLAN.md | Plans only; no outreach sent. |
| G02 | 3 | Monitor real search, conversions and AI referrals | P1 | H | M | Requires external access | MONTHLY-SEO-REPORT-TEMPLATE.md, OWNER-ACTIONS.md | No metrics or results claimed. |
| G03 | 3 | Seek real reviews and permissioned case studies | P2 | M | M | Requires human approval | REPUTATION-AND-PR.md | Never fabricate, buy or incentivize deceptive reviews. |
| G04 | 3 | New guides and outreach | P2 | M | H | Recommended | CONTENT-CALENDAR.md, BACKLINK-OPPORTUNITIES.md | Publish/contact only after owner approval. |

## Week-1 quick wins
1. Confirm actual origin in `NEXT_PUBLIC_SITE_URL` for the production build and verify rendered canonical/sitemap after deployment.
2. Replace or substantiate placeholder numbers, reviews, prices and contact/founder details; provide the six guarantee conditions.
3. Verify Search Console ownership and submit `/sitemap.xml` after the live build is confirmed.
4. After deployment verify GPTBot is blocked and OAI-SearchBot remains allowed; decide other training-crawler policies separately.
