import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { programmeSsot } from "../lib/programme-ssot.ts";

const root = (p) => readFileSync(new URL("../" + p, import.meta.url), "utf8");

test("D-HUB PREMIUM price is registered in the SSOT next to the regular fee", () => {
  assert.equal(programmeSsot["dhub"].fees.premiumMonthly, 5980);
  assert.equal(programmeSsot["dhub"].fees.monthly, 3300);
  assert.equal(programmeSsot["dhub"].flowType, "C");
});

test("D-HUB PREMIUM gate derives its price from the SSOT and fails closed", () => {
  const lib = root("lib/dhub-premium.ts");
  assert.match(lib, /DHUB_PREMIUM_PRICE = programmeSsot\["dhub"\]\.fees!\.premiumMonthly/);
  assert.match(lib, /DHUB_PREMIUM_PROGRAM_TYPE = "coach_lab_premium"/);
  assert.match(lib, /DHUB_PREMIUM_ENABLED !== "true"/);
  assert.match(lib, /DHUB_PREMIUM_SQUARE_READY !== "true"/);
  assert.match(lib, /url\.hostname === "form\.typeform\.com"/);
  assert.match(lib, /url\.hostname === "form\.jotform\.com"/);
});

test("PREMIUM access reconciliation is wired into both access-request pages and the admin list", () => {
  for (const page of ["app/ja/d-hub/access-request/page.tsx", "app/d-hub/access-request/page.tsx"]) {
    const s = root(page);
    assert.match(s, /coach_lab_premium/, page);
    assert.match(s, /D-HUB COACH LAB PREMIUM/, page);
  }
  assert.match(root("app/ja/d-hub/admin/page.tsx"), /COACH LAB PREMIUM/);
});

test("PREMIUM release steps are documented", () => {
  const doc = root("docs/dhub-premium-release.md");
  assert.match(doc, /DHUB_PREMIUM_ENABLED/);
  assert.match(doc, /coach_lab_premium/);
  assert.match(doc, /5,980/);
});
