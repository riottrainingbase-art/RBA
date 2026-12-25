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

// RTB S&C annual-prepay links and the formalised ATHLETE ASSESSMENT link,
// created 2026-12-25 under the representative-approved proposals P-A / P-B
// (LINKS.md 2026-12-25 section). API-verified at creation.
test("registry carries the RTB S&C annual links and the ATHLETE ASSESSMENT link", () => {
  const lib = read("lib/monthly-payment-links.ts");
  for (const url of [
    "https://buy.stripe.com/7sYbJ3dCD4ficr3gIT7ER0g", // S&C 月2回 年払い ¥77,000
    "https://buy.stripe.com/8x228t1TV5jmfDfgIT7ER0h", // S&C 月4回 年払い ¥132,000
    "https://buy.stripe.com/00wdRbcyz9zCcr350b7ER0i", // S&C 月8回 年払い ¥242,000
    "https://buy.stripe.com/fZu5kF6ab7rucr3gIT7ER0j", // ATHLETE ASSESSMENT ¥6,600
  ]) assert.match(lib, new RegExp(url.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  for (const id of [
    "plink_1UqLf8RXDnnSs6XNiWmpKc3G", "price_1UqLevRXDnnSs6XNHm0xoHpf",
    "plink_1UqLf9RXDnnSs6XNGWtJYUX8", "price_1UqLezRXDnnSs6XNSea5W7X1",
    "plink_1UqLfBRXDnnSs6XNdW1XcqHP", "price_1UqLf0RXDnnSs6XNFQ4cAV32",
    "plink_1UqLfLRXDnnSs6XNwTVTk6QS", "price_1UqLfKRXDnnSs6XNeQMlsifE",
  ]) assert.ok(lib.includes(id), id);
  for (const amount of [77000, 132000, 242000, 6600]) assert.ok(lib.includes(`amount: ${amount}`), `amount ${amount}`);
});

test("registry U12 amount matches the programme SSOT monthly fee", () => {
  const ssot = read("lib/programme-ssot.ts");
  assert.match(ssot, /"sendai-u12-school"[\s\S]*?monthly: 8900/);
  const lib = read("lib/monthly-payment-links.ts");
  assert.ok(lib.includes("amount: 8900"));
});

// School links added 2026-12-24 for the decided January 2027 Sendai school
// pricing (LINKS.md 2026-12-21/22 sections). The annual URLs are the
// post-replacement ones; the deactivated originals must never reappear.
test("registry carries the current school payment links and none of the deactivated annuals", () => {
  const lib = read("lib/monthly-payment-links.ts");
  for (const url of [
    "https://buy.stripe.com/8x23cx423eTW62FeAL7EQ3P", // U15 月会費 ¥9,900
    "https://buy.stripe.com/6oU4gB9mn6nq3UxeAL7EQ3Y", // U15 年会費 ¥99,000 (差し替え後)
    "https://buy.stripe.com/14AdRbfKLdPS62F0JV7EQ3Z", // U12 年会費 ¥89,000 (差し替え後)
    "https://buy.stripe.com/4gM6oJgOP4figHjfEP7EQ3U", // 入会金（共通） ¥11,500
    "https://buy.stripe.com/9B600lbuv7ru76J2S37EQ3W", // 入会金（体験経由） ¥10,000
  ]) assert.match(lib, new RegExp(url.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  for (const id of [
    "plink_1Up6EYRXDnnSs6XNk2r7GdgX", "price_1Up6EURXDnnSs6XNzCKsJq6x",
    "plink_1Up9pCRXDnnSs6XNsENJF9v0", "price_1Up9p9RXDnnSs6XNdCN1eeXQ",
    "plink_1Up9pORXDnnSs6XNsvOOYssP", "price_1Up9pLRXDnnSs6XN7uArT7CA",
    "plink_1Up6F7RXDnnSs6XNF802YRJw", "price_1Up6F2RXDnnSs6XNAPnDYrb0",
    "plink_1Up71XRXDnnSs6XN2xK64FPs", "price_1Up71NRXDnnSs6XNqgo64oww",
  ]) assert.ok(lib.includes(id), id);
  for (const dead of [
    "plink_1Up6EcRXDnnSs6XNvMglCZIE", "https://buy.stripe.com/dRm7sN8ijaDGezb64f7EQ3Q",
    "plink_1Up6EiRXDnnSs6XNUQZNyKSn", "https://buy.stripe.com/6oU8wRfKL6nq3UxeAL7EQ3R",
  ]) assert.ok(!lib.includes(dead), `deactivated link must not be registered: ${dead}`);
  for (const amount of [9900, 99000, 89000, 11500, 10000]) assert.ok(lib.includes(`amount: ${amount}`), `amount ${amount}`);
});
