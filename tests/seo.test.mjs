import test from "node:test";
import assert from "node:assert/strict";

// Run against a built server configured with the same canonical origin.
const server = (process.env.SEO_TEST_ORIGIN || "http://localhost:3000").replace(/\/$/, "");
const canonical = process.env.SEO_EXPECTED_SITE_URL?.replace(/\/$/, "");
if (!canonical) throw new Error("Set SEO_EXPECTED_SITE_URL to the configured canonical origin");

async function page(path) {
  const response = await fetch(`${server}${path}`, { redirect: "manual" });
  return { response, body: await response.text() };
}

test("sitemap uses configured origin and reciprocal language links", async () => {
  const { response, body } = await page("/sitemap.xml");
  assert.equal(response.status, 200);
  const entries = [...body.matchAll(/<url>\s*([\s\S]*?)<\/url>/g)].map((match) => match[1]);
  assert.equal(entries.length, 30);
  for (const entry of entries) {
    const location = entry.match(/<loc>(.*?)<\/loc>/)?.[1];
    assert.ok(location?.startsWith(`${canonical}/`), location);
    for (const language of ["en", "hi", "x-default"]) assert.match(entry, new RegExp(`hreflang="${language}"`));
  }
});

test("robots and llms files use configured origin and protect admin paths", async () => {
  const robots = await page("/robots.txt");
  assert.equal(robots.response.status, 200);
  assert.ok(robots.body.includes(`Sitemap: ${canonical}/sitemap.xml`));
  assert.match(robots.body, /Disallow: \/admin/);
  for (const bot of ["GPTBot", "OAI-SearchBot", "PerplexityBot"]) assert.ok(robots.body.includes(`User-Agent: ${bot}`));
  assert.match(robots.body, /User-Agent: GPTBot\s+Disallow: \/(?:\s|$)/);
  assert.match(robots.body, /User-Agent: OAI-SearchBot[\s\S]*?Allow: \//);
  const llms = await page("/llms.txt");
  assert.equal(llms.response.status, 200);
  assert.ok(llms.body.includes(`${canonical}/zomato-onboarding`));
});

test("localized pages serve a unique canonical, language alternatives, H1 and valid JSON-LD", async () => {
  const paths = ["", "pricing", "faq", "zomato-onboarding", "swiggy-onboarding", "documents-for-zomato-swiggy", "fssai-for-cloud-kitchen", "how-it-works", "results", "about", "book", "check", "partners", "privacy", "terms"];
  const titles = new Map();
  const descriptions = new Map();
  for (const path of paths.flatMap((p) => [p ? `/${p}` : "/", p ? `/hi/${p}` : "/hi"])) {
    const { response, body } = await page(path);
    assert.equal(response.status, 200, path);
    const link = body.match(/<link\s+rel="canonical"\s+href="([^"]+)"/);
    assert.ok(link, `${path}: missing canonical`);
    assert.equal(link[1].replace(/\/$/, ""), `${canonical}${path === "/" ? "" : path}`, path);
    assert.equal((body.match(/<h1(?:\s|>)/g) || []).length, 1, path);
    const title = body.match(/<title>(.*?)<\/title>/)?.[1];
    const description = body.match(/<meta\s+name="description"\s+content="([^"]+)"/i)?.[1];
    assert.ok(title && description, `${path}: title or description missing`);
    assert.ok(!titles.has(title), `${path}: duplicate title with ${titles.get(title)}`);
    assert.ok(!descriptions.has(description), `${path}: duplicate description with ${descriptions.get(description)}`);
    titles.set(title, path);
    descriptions.set(description, path);
    assert.match(body, /<meta\s+property="og:title"/i, `${path}: Open Graph missing`);
    assert.match(body, /<meta\s+name="twitter:card"/i, `${path}: Twitter card missing`);
    assert.doesNotMatch(body, /<meta\s+name="robots"\s+content="[^"]*noindex/i, `${path}: unexpectedly noindex`);
    for (const language of ["en", "hi", "x-default"]) assert.match(body, new RegExp(`hreflang="${language}"`, "i"), `${path}: ${language}`);
    const schemas = [...body.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
    assert.ok(schemas.length > 0, `${path}: no JSON-LD`);
    for (const schema of schemas) assert.doesNotThrow(() => JSON.parse(schema[1]), path);
  }
});

test("FAQ answers and official guidance are in server-rendered HTML", async () => {
  const faq = await page("/faq");
  assert.ok(faq.body.includes("Platform onboarding fees and other charges may vary"));
  const guide = await page("/documents-for-zomato-swiggy");
  assert.ok(guide.body.includes("FSSAI restaurant application guide"));
  assert.ok(guide.body.includes("/fssai-for-cloud-kitchen"));
});

test("crawlable internal page links resolve without broken links or redirects", async () => {
  const pages = ["", "pricing", "faq", "zomato-onboarding", "swiggy-onboarding", "documents-for-zomato-swiggy", "fssai-for-cloud-kitchen", "how-it-works", "results", "about", "book", "check", "partners", "privacy", "terms"];
  const links = new Set();
  for (const path of pages.flatMap((p) => [p ? `/${p}` : "/", p ? `/hi/${p}` : "/hi"])) {
    const { body } = await page(path);
    for (const match of body.matchAll(/<a\b[^>]*\bhref="([^"]+)"/gi)) {
      const href = match[1].replaceAll("&amp;", "&");
      if (!href.startsWith("/") || href.startsWith("//")) continue;
      const url = new URL(href, server);
      if (/\.[a-z\d]+$/i.test(url.pathname)) continue;
      links.add(url.pathname);
    }
  }
  assert.ok(links.size > 0, "No internal links found");
  for (const path of links) {
    const { response } = await page(path);
    assert.equal(response.status, 200, `${path} returned ${response.status}`);
  }
});

test("English prefix redirects and missing pages return 404", async () => {
  const redirect = await page("/en/pricing");
  assert.equal(redirect.response.status, 308);
  assert.equal(new URL(redirect.response.headers.get("location"), server).pathname, "/pricing");
  assert.equal((await page("/seo-check-page-that-does-not-exist")).response.status, 404);
});
