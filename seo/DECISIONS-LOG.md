# SEO decisions log — 15 December 2026

| Decision | Classification | Reason / remaining action |
| --- | --- | --- |
| Use the project's existing Next.js implementation and localized URL structure. | VERIFIED | 15 indexable route types in English and Hindi. No URL or redirect changes in this follow-up. |
| `NEXT_PUBLIC_SITE_URL` is the deployment's canonical origin. | VERIFIED | Existing project configuration and owner instruction. No production hostname hardcoded; set it before build. |
| Treat India and English/Hindi as the target. | VERIFIED | Existing content, service scope and localized routes. Cities and physical locations UNAVAILABLE. |
| Continue without Search Console, GA4, keyword volume or rank metrics. | UNAVAILABLE | No authorized account/API or dataset. Public-web research is Tier B; qualitative intent mapping is an ESTIMATE. |
| Preserve existing crawler rules for this follow-up. | VERIFIED | Existing robots explicitly allows GPTBot (training), OAI-SearchBot (search), PerplexityBot and wildcard public access. This is the current effect, not evidence of owner preference. Owner should decide training use; do not silently change live crawl rules. |
| Separate discovery, retrieval and training decisions. | VERIFIED | [OpenAI crawler docs](https://developers.openai.com/api/docs/bots) distinguish OAI-SearchBot and GPTBot. [Google-Extended](https://developers.google.com/crawling/docs/google-extended) governs specific non-Search training/grounding uses and is not a Google Search ranking signal. CCBot and wildcard behavior should be reviewed with official [Common Crawl guidance](https://commoncrawl.org/ccbot). No new rules added. |
| Do not add location schema, real ratings, author credentials, customer stories or numerical keyword estimates. | UNAVAILABLE | Evidence and owner permission were not supplied. Existing visible placeholder claims remain a priority owner action. |
| Do not auto-run outreach, publish, deploy, change analytics accounts or submit a sitemap. | Requires human approval | User asked for gap assessment and local changes, not third-party account actions. |
| Keep existing testimonial/counter UI pending owner verification. | Partially completed | Source flags them as placeholders; changing an established, user-approved UI without confirmed replacement risks removing requested content. Owner must verify or replace before promoting. |
| Six guarantee conditions are not supplied. | UNAVAILABLE | Existing promise is owner-provided, but exact eligibility and terms require confirmation; do not invent conditions. |
| Post-SEO production build is the baseline for this follow-up. | VERIFIED | True pre-SEO measurements were not preserved. Never present post-change numbers as pre-change data. |
