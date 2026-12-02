import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { programmeSsot, deriveProgrammeLifecycle } from "../lib/programme-ssot.ts";

const root = (p) => readFileSync(new URL("../" + p, import.meta.url), "utf8");

test("SSOT saga fees match the saga pricing library", () => {
  const lib = root("lib/saga-winter-2026.ts");
  const fees = programmeSsot["saga-winter-2026"].fees;
  for (const [key, amount] of Object.entries(fees)) {
    assert.match(lib, new RegExp(`${key}:\\s*\\{[^}]*amount:\\s*${amount}\\b|${key}:\\s*\\{label:[^}]*amount:${amount}\\b`), `saga plan ${key}`);
  }
  assert.match(lib, /amountOff:\s*1000/);
});

test("SSOT okinawa fees match the okinawa pricing library", () => {
  const lib = root("lib/okinawa-camp-pricing.ts");
  const fees = programmeSsot["okinawa-december-camp"].fees;
  assert.match(lib, new RegExp(`day: ${fees.residentDay}, housing: ${fees.residentStay}`));
  assert.match(lib, new RegExp(`day: ${fees.nonResidentDay}, housing: ${fees.nonResidentStay}`));
});

test("SSOT U12 fees match the U12 school page", () => {
  const page = root("app/ja/u12-school/page.tsx");
  const fees = programmeSsot["sendai-u12-school"].fees;
  assert.ok(page.includes(fees.enrollment.toLocaleString("ja-JP")));
  assert.ok(page.includes(fees.monthly.toLocaleString("ja-JP")));
});

test("SSOT RIZEHOPE fees and deposits match the event page", () => {
  const page = root("app/ja/international/rizehope-japan-2027/page.tsx");
  const r = programmeSsot["rizehope-2027"];
  for (const amount of [r.fees.teamTotal, r.fees.individualEarlyBird, r.fees.individualRegular, r.deposit.team, r.deposit.individualEarlyBird, r.deposit.individualRegular]) {
    assert.ok(page.includes(amount.toLocaleString("ja-JP")), `rizehope amount ${amount}`);
  }
});

test("SSOT D-HUB monthly fee matches the coaches page", () => {
  const html = root("definitive-content/ja/d-hub-coaches.html");
  assert.ok(html.includes(`¥${programmeSsot["dhub"].fees.monthly.toLocaleString("ja-JP")}`));
});

test("lifecycle derivation ends events and closes early bird after deadlines", () => {
  const rizehope = programmeSsot["rizehope-2027"];
  assert.deepEqual(deriveProgrammeLifecycle(rizehope, new Date("2026-12-02T00:00:00+09:00")), { ended: false, earlyBirdOpen: true });
  assert.deepEqual(deriveProgrammeLifecycle(rizehope, new Date("2026-12-07T00:00:00+09:00")), { ended: false, earlyBirdOpen: false });
  assert.deepEqual(deriveProgrammeLifecycle(rizehope, new Date("2027-03-01T00:00:00+09:00")), { ended: true, earlyBirdOpen: false });
});

test("every SSOT programme declares a flow type", () => {
  for (const p of Object.values(programmeSsot)) assert.ok(["A", "B", "C"].includes(p.flowType), p.id);
});
