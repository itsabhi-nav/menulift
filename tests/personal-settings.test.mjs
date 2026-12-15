import test from "node:test";
import assert from "node:assert/strict";

// Never run this write test against a real site or a database containing real data.
const origin = new URL(process.env.MENULIFT_SETTINGS_TEST_ORIGIN || "http://localhost:3127");
if (process.env.MENULIFT_SETTINGS_TEST_ISOLATED !== "1" || !["localhost", "127.0.0.1"].includes(origin.hostname) || origin.port !== "3127") {
  throw new Error("Run only against the isolated local test server on port 3127");
}

async function getSettings() {
  const response = await fetch(new URL("/api/site/settings", origin), { cache: "no-store" });
  assert.equal(response.status, 200);
  assert.match(response.headers.get("cache-control") || "", /no-store/i);
  return response.json();
}

test("saved personal information reaches public settings without stale cache", async () => {
  const login = await fetch(new URL("/api/admin/login", origin), {
    method: "POST",
    redirect: "manual",
    headers: { origin: origin.origin, "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ password: "isolated-settings-test-pass" }),
  });
  assert.equal(login.status, 303);
  const cookie = login.headers.get("set-cookie")?.split(";")[0];
  assert.ok(cookie?.startsWith("ml_admin="), "isolated login failed");

  const initial = await getSettings();
  const save = async (settings) => {
    const response = await fetch(new URL("/api/admin/settings", origin), {
      method: "POST",
      headers: { origin: origin.origin, cookie, "content-type": "application/json" },
      body: JSON.stringify(settings),
    });
    assert.equal(response.status, 200);
    return response.json();
  };

  try {
    const first = { ...initial, founderName: "Test Founder", founderRole: "Test role", email: "hello@example.com", phoneDisplay: "+91 98765 00123", whatsappNumber: "919876500123", instagram: "https://example.com/profile" };
    await save(first);
    assert.deepEqual(await getSettings(), first);
    const second = { ...first, founderName: "Updated Founder", phoneDisplay: "+91 98765 00456", whatsappNumber: "919876500456", instagram: "" };
    await save(second);
    assert.deepEqual(await getSettings(), second);
    assert.deepEqual(await getSettings(), second);

    // Server-rendered fallback must not send visitors to the old placeholder number.
    for (const path of ["/", "/hi"]) {
      const response = await fetch(new URL(path, origin));
      const html = await response.text();
      assert.equal(response.status, 200);
      assert.ok(!html.includes("wa.me/919876543210"));
    }
  } finally {
    await save(initial);
  }
});
