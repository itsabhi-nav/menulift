# SEO research — 15 December 2026

## Business and audience
Menulift is an independent Indian service helping home kitchens, cloud kitchens and new restaurants prepare documents, apply to Zomato and Swiggy, set up menus and seek launch support. The website's conversions are a readiness quiz, free-call booking and WhatsApp inquiry. It supports English and Hindi. Audience location is India; no verified physical location is available.

## Findings and confidence
- High: official [Zomato onboarding tutorial](https://www.youtube.com/watch?v=Dz7TYlH_igg) describes restaurant information, menu/photos, PAN, FSSAI, bank details and GST as applicable to its process; [Swiggy's guide](https://blog.swiggy.com/food/complete-guide-to-partner-with-swiggy/) discusses restaurant applications and documents. Requirements and charges can change; verify with each platform.
- High: [FSSAI's restaurant guide](https://foscos.fssai.gov.in/assets/docs/fbo/HowtoapplylicenseforRestaurant.pdf) describes FoSCoS applications and premises. Eligibility depends on actual business details.
- High: [Google's language guidance](https://developers.google.com/search/docs/specialty/international/localized-versions) recommends reciprocal alternates. [Robots groups](https://developers.google.com/crawling/docs/robots-txt/robots-txt-spec) use the most specific matching group; rules for named bots need the same protected-path rules.
- High: [OpenAI describes different search and training crawlers](https://developers.openai.com/api/docs/bots); at the research baseline both were allowed. The owner later directed GPTBot be blocked while OAI-SearchBot remains allowed. llms.txt is optional, not a ranking guarantee.
- Medium: the meaningful demand themes inferred from public search results are restaurant registration, required documents, fees and FSSAI for home/cloud kitchens. Search volume, ranking difficulty, CPC and current site's search positions are unavailable; no numbers are inferred.
- High: the source code marks customer stories, reviews, success statistics, prices, personal/contact details and founder bio as placeholders. These require owner verification; they are not evidence of real outcomes. The six conditions of the new sales guarantee were not supplied. Existing terms also conflict with its guarantee wording. The owner must resolve these before relying on claims.

## Baseline
Next.js App Router, multilingual clean English URLs and /hi, existing FAQ/service JSON-LD, metadata helpers, sitemap and robots. Existing static llms.txt hardcodes the production hostname. Named robot groups unintentionally omit wildcard exclusions. The sitemap and JSON-LD use an unnormalized base in some places. Metadata lacks Hindi variants on many pages; some structured data is English on Hindi pages and pricing includes explicitly placeholder amounts. Search Console, verified analytics, real local address, keyword volume, Core Web Vitals field data and index coverage are unavailable. No search position or traffic assertions are made.

## Constraints
No private accounts or external changes were accessed. Search results are indicative, not a statistically valid keyword-volume dataset. Findings reflect available public pages on the research date; recheck platform requirements and Google documentation before substantive updates.

## Follow-up research classification — 15 December 2026
Tier B: live public web access was available, but no Search Console or keyword API. Public documentation and observed pages are VERIFIED as reviewed on this date; keyword targeting and competitive opportunities are ESTIMATE / qualitative. Volumes, CPC, competition scores, traffic and rankings remain UNAVAILABLE. Current crawler purpose references: [OpenAI](https://developers.openai.com/api/docs/bots), [Google-Extended](https://developers.google.com/crawling/docs/google-extended), [Common Crawl](https://commoncrawl.org/ccbot); metadata and crawling behavior: [Google robots metadata](https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag). Website output should be checked after deployment because crawler rules and canonical targets affect indexing.
