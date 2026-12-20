import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const read = file => readFileSync(file, "utf8");

// The monthly payment links created 2026-12-15 (and U12 on 2026-12-20) must
// exist in site code as the canonical registry — not only in the operator
// ledger — with URLs matching the Stripe-verified values character for
// character (~/workspace/rba-stripe-links-2026-12-15/LINKS.md).
test("monthly payment link registry carries every verified live link", () => {
  const lib = read("lib/monthly-payment-links.ts");
  for (const url of [
    "https://buy.stripe.com/cNi5kF423dPSezbcsD7EQ2S", // RTB BASE ¥3,300
    "https://buy.stripe.com/7sYaEZgOP4fi0IlcsD7EQ2T", // RTB PERFORMANCE ¥8,800
    "https://buy.stripe.com/aFa00lbuveTWbmZ64f7EQ2U", // S&C 月2回 ¥7,700
    "https://buy.stripe.com/7sY6oJ1TVh243Ux1NZ7EQ2V", // S&C 月4回 ¥13,200
    "https://buy.stripe.com/5kQ3cx0PR9zCezb64f7EQ2W", // S&C 月8回 ¥24,200
    "https://buy.stripe.com/8x2dRbdCD7ru8aNakv7EQ2X", // U15 ELITE ¥16,500
    "https://buy.stripe.com/9B6fZj7ef136cr30JV7EQ3O", // U12 月会費 ¥8,900 (2026-12-20)
  ]) assert.match(lib, new RegExp(url.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  for (const id of [
    "plink_1UmbKpRXDnnSs6XNLWncNger", "price_1UhktzRXDnnSs6XNYvumeUh2",
    "plink_1UmbKqRXDnnSs6XNyT6txfZ6", "price_1Uhku1RXDnnSs6XNCECMD54f",
    "plink_1UmbKrRXDnnSs6XN3RwmN0BS", "price_1UhkttRXDnnSs6XNTUcBaQcZ",
    "plink_1UmbKtRXDnnSs6XNb6zo2IgQ", "price_1UhktvRXDnnSs6XNHO5mEwjG",
    "plink_1UmbKuRXDnnSs6XNev6HzyQY", "price_1UhktxRXDnnSs6XNLyH5gRHz",
    "plink_1UmbKvRXDnnSs6XNmYiqkfbz", "price_1UmHRORXDnnSs6XNBYIZELRy",
    "plink_1UofQSRXDnnSs6XNuNr3f0KT", "price_1UofQNRXDnnSs6XNpdhhdkP6",
  ]) assert.ok(lib.includes(id), id);
});

test("registry RTB plan ids and amounts stay aligned with the RTB catalog", () => {
  const lib = read("lib/monthly-payment-links.ts");
  const catalog = read("app/ja/rtb/catalog.ts");
  for (const [id, amount] of [["base", 3300], ["performance", 8800], ["athlete-2", 7700], ["athlete-4", 13200], ["athlete-8", 24200]]) {
    assert.ok(catalog.includes(`id:"${id}"`), `catalog ${id}`);
    assert.ok(lib.includes(`id: "${id}"`), `registry ${id}`);
    assert.ok(lib.includes(`amount: ${amount}`), `registry amount ${id}`);
  }
});

test("registry U12 amount matches the programme SSOT monthly fee", () => {
  const ssot = read("lib/programme-ssot.ts");
  assert.match(ssot, /"sendai-u12-school"[\s\S]*?monthly: 8900/);
  const lib = read("lib/monthly-payment-links.ts");
  assert.ok(lib.includes("amount: 8900"));
});
