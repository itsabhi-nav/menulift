# Owner actions — no account changes have been made

## P0: verify the site and claims
1. Confirm the intended public canonical origin. In the actual hosting project's build environment, set `NEXT_PUBLIC_SITE_URL` to that HTTPS origin, with no path. Do not commit secrets or use the temporary test origin. Rebuild and deploy through your normal process; this task has not deployed anything.
2. After deployment, open `/robots.txt`, `/sitemap.xml` and `/llms.txt` on the live site and check that the configured origin is correct. On at least the English and Hindi homepage and one service page, inspect canonical and hreflang links. Confirm production is indexable and does not contain a `noindex` directive. Check redirect behavior at the actual host; do not change production redirect rules without understanding traffic impact.
3. Replace or verify source-code placeholders: 200+ outlets, average timeline and growth metrics, case studies and testimonials with customer consent, founder name/photo/bio, contact details and prices. Provide the six signed first-lakh guarantee conditions, eligible plan names and exact refund terms. Current website content is not evidence that these are true. Coordinate any legal review independently.

## P1: Google Search Console and Bing
4. Sign in to Search Console yourself. Add a Domain property and complete DNS ownership verification with your DNS provider, or use a URL-prefix property with an available verification method. Do not share DNS credentials here.
5. In Search Console select the verified production property, submit its `/sitemap.xml`, inspect representative English and Hindi URLs with URL Inspection, and monitor Page indexing, Sitemaps and Core Web Vitals reports. Submission is a request to crawl, not an indexing guarantee. Allow normal processing time.
6. Optionally verify the actual production site in Bing Webmaster Tools and submit the same sitemap there. Do not assume access or indexing until verified in the service.

## P1: analytics, consent and crawler choice
7. Confirm privacy/consent requirements and property ownership with the appropriate adviser. If desired, configure the existing analytics environment IDs and publish an approved privacy/consent implementation. In GA4 DebugView, verify `check_completed` and `booking_made` only after a completed action using isolated test data. Confirm the correct GA4 property and exclude test traffic. Google Ads conversion IDs/labels require their own approved setup.
8. The local policy now disallows `GPTBot` and allows `OAI-SearchBot` on public pages. Verify the deployed `/robots.txt` after publishing; it is not live until then. OpenAI documents the separate controls at https://developers.openai.com/api/docs/bots. Other companies' crawlers are unaffected; decide separately whether to change Google-Extended https://developers.google.com/crawling/docs/google-extended or other training-crawler policies.
9. For staging builds outside automatically detected Vercel/Netlify previews, set `SEO_NOINDEX=true` **at build time** and ideally use access control. On the actual staging deployment inspect rendered robots metadata and verify production has not inherited this setting. Robots rules and noindex are not substitutes for authentication.

## P2: evidence, performance and publishing
10. Once live, run PageSpeed Insights / Lighthouse on mobile and desktop for the homepage, a guide and the booking page. Record lab results separately from Search Console or CrUX field data; compare after representative changes. Visual testing should include both languages and narrow mobile widths.
11. Review seo/CONTENT-CALENDAR.md and seo/REPUTATION-AND-PR.md. Provide verified case-study evidence and written consent before publishing or contacting anyone. Do not buy fake reviews or backlinks.
