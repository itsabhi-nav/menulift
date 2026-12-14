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
  const llms = await page("/llms.txt");
  assert.equal(llms.response.status, 200);
  assert.ok(llms.body.includes(`${canonical}/zomato-onboarding`));
});

test("localized pages serve a unique canonical, language alternatives, H1 and valid JSON-LD", async () => {
  const paths = ["", "pricing", "faq", "zomato-onboarding", "swiggy-onboarding", "documents-for-zomato-swiggy", "fssai-for-cloud-kitchen", "how-it-works", "results", "about", "book", "check", "partners", "privacy", "terms"];
  for (const path of paths.flatMap((p) => [p ? `/${p}` : "/", p ? `/hi/${p}` : "/hi"])) {
    const { response, body } = await page(path);
    assert.equal(response.status, 200, path);
    const link = body.match(/<link\s+rel="canonical"\s+href="([^"]+)"/);
    assert.ok(link, `${path}: missing canonical`);
    assert.equal(link[1].replace(/\/$/, ""), `${canonical}${path === "/" ? "" : path}`, path);
    assert.equal((body.match(/<h1(?:\s|>)/g) || []).length, 1, path);
    for (const language of ["en", "hi", "x-default"]) assert.match(body, new RegExp(`hreflang="${language}"`, "i"), `${path}: ${language}`);
    const schemas = [...body.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
    assert.ok(schemas.length > 0, `${path}: no JSON-LD`);
    for (const schema of schemas) assert.doesNotThrow(() => JSON.parse(schema[1]), path);
  }
});

test("English prefix redirects and missing pages return 404", async () => {
  const redirect = await page("/en/pricing");
  assert.equal(redirect.response.status, 308);
  assert.equal(new URL(redirect.response.headers.get("location"), server).pathname, "/pricing");
  assert.equal((await page("/seo-check-page-that-does-not-exist")).response.status, 404);
});
