import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { sagaWinterOffers, sagaWinterEarlybird, isSagaWinterEarlybirdOpen, sagaWinterDay2 } from "../lib/saga-winter-2026.ts";

test("Day 2 venue reservation does not open unapproved checkout", () => {
  assert.equal(sagaWinterDay2.date, "2026-12-29");
  assert.equal(sagaWinterDay2.venue, "北陵高等学校 体育館");
  assert.equal(sagaWinterDay2.accessWindow, "8:00〜17:00");
  assert.equal(sagaWinterDay2.paidEntryOpen, false);
  assert.ok(Object.values(sagaWinterOffers).every(p => p.starts.startsWith("2026-12-28")));
  for (const path of ["../app/ja/saga/page.tsx", "../app/ja/fukuoka/page.tsx", "../components/japanese-calendar-data.ts"]) {
    assert.ok(readFileSync(new URL(path, import.meta.url), "utf8").includes("sagaWinterDay2.venue"));
  }
});

test("Saga earlybird uses JST cutoff and approved 1,000 JPY once-only campaign", () => {
  assert.equal(sagaWinterEarlybird.code, "SAGA1000");
  assert.equal(sagaWinterEarlybird.amountOff, 1000);
  assert.equal(isSagaWinterEarlybirdOpen(Date.parse("2026-12-20T23:59:59+09:00")), true);
  assert.equal(isSagaWinterEarlybirdOpen(Date.parse("2026-12-21T00:00:00+09:00")), false);
  assert.deepEqual(Object.values(sagaWinterOffers).map(p => p.amount - sagaWinterEarlybird.amountOff), [4500,4500,3400,8900,11100]);
});

test("Saga display and checkout share the cutoff; only the existing approved promotion is applied", () => {
  const page = readFileSync(new URL("../app/ja/saga/page.tsx", import.meta.url), "utf8");
  const route = readFileSync(new URL("../app/api/clinics/saga-winter-20261228/checkout/route.ts", import.meta.url), "utf8");
  assert.ok(page.includes('export const dynamic = "force-dynamic"'));
  assert.ok(page.includes("isSagaWinterEarlybirdOpen()"));
  assert.ok(page.includes("早割適用価格"));
  assert.ok(page.includes("29日単日・2日間プランは現時点で決済を受け付けません"));
  assert.ok(route.includes("isSagaWinterEarlybirdOpen()"));
  assert.ok(route.includes("stripe.promotionCodes.retrieve(sagaWinterEarlybird.promotionId)"));
  assert.ok(route.includes("coupon.amount_off!==sagaWinterEarlybird.amountOff"));
  assert.ok(route.includes("discounts:[{promotion_code:sagaWinterEarlybird.promotionId}]"));
  assert.ok(route.includes("idempotencyKey:ref"));
  assert.ok(route.includes("unit_amount:plan.amount"));
  assert.ok(!route.includes('form.get("coupon")'));
});
