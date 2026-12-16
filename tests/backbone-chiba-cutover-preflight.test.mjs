import assert from "node:assert/strict";
import { test } from "node:test";
import { inspect } from "../scripts/backbone-chiba-cutover-preflight.mjs";

const env = Object.fromEntries(Object.entries({
  STRIPE_SECRET_KEY: "rk_live_fixture", SUPABASE_SERVICE_ROLE_KEY: "sb_secret_fixture",
  STRIPE_WEBHOOK_SECRET: "whsec_fixture", IDENTITY_SECRET: "x".repeat(32),
  TERMS_VERSION: "fixture", APPROVED_PRICE: "6600", APPROVED_CAPACITY: "60",
  RECONCILED: "true", PAYMENTS_ENABLED: "true",
}).map(([key, value]) => ["BACKBONE_CHIBA_2027_" + key, value]));

function fixture({ account = "acct_1UGdxZRXDnnSs6XN", wrongPrice = false,
  disabled = false, manual = false, openManual = false, incompleteSessions = false, databaseDenied = false } = {}) {
  const calls = [];
  const fetcher = async (url, options) => {
    const { pathname } = new URL(url);
    calls.push(pathname);
    assert.equal(options.redirect, "error");
    if (pathname.startsWith("/rest/")) {
      assert.equal(options.method, "HEAD");
      assert.equal(new URL(url).searchParams.get("limit"), "0");
      return { ok: !databaseDenied };
    }
    assert.equal(options.method, "GET");
    if (pathname.endsWith("/checkout/sessions")) {
      const params = new URL(url).searchParams;
      assert.equal(params.get("payment_link"), "plink_1Ul2hMRXDnnSs6XNl8PNExRO");
      assert.equal(params.get("status"), "open");
      assert.equal(params.get("limit"), "1");
      return { ok: true, json: async () => ({
        data: openManual ? [{ id: "cs_fixture" }] : [],
        has_more: incompleteSessions,
      }) };
    }
    const data = pathname.endsWith("/account") ? { id: account } :
      pathname.includes("/prices/") ? {
        active: true, livemode: true, currency: "jpy", unit_amount: wrongPrice ? 6500 : 6600, type: "one_time",
      } : pathname.includes("/webhook_endpoints/") ? {
        livemode: true, status: disabled ? "disabled" : "enabled",
        url: "https://riotbasketballacademy.com/api/backbone/chiba-2027/webhook",
        enabled_events: ["checkout.session.completed", "checkout.session.async_payment_succeeded",
          "checkout.session.expired", "charge.refunded", "charge.dispute.created",
          "charge.dispute.updated", "charge.dispute.closed"],
      } : { livemode: true, active: manual };
    return { ok: true, json: async () => data };
  };
  return { calls, fetcher };
}

test("missing credentials fail without external calls", async () => {
  const { calls, fetcher } = fixture();
  const report = await inspect({}, fetcher);
  assert.equal(report.technicalChecksPassed, false);
  assert.deepEqual(calls, []);
});

test("verified setup uses read-only access and never reports credentials or approval", async () => {
  const { fetcher } = fixture();
  const report = await inspect(env, fetcher);
  assert.equal(report.technicalChecksPassed, true);
  assert.equal(report.launchAuthorized, false);
  assert.doesNotMatch(JSON.stringify(report), /rk_live_fixture|sb_secret_fixture|whsec_fixture/);
});

test("other Stripe accounts cannot be queried for payment data", async () => {
  const { calls, fetcher } = fixture({ account: "acct_wrong" });
  assert.equal((await inspect(env, fetcher)).technicalChecksPassed, false);
  assert.deepEqual(calls.filter(path => path.startsWith("/v1/")), ["/v1/account"]);
});

test("wrong price, disabled webhook, active manual link and inaccessible database block readiness", async () => {
  const cases = {
    wrongPrice: "live_price_6600_jpy", disabled: "live_webhook_event_coverage",
    manual: "manual_checkout_retired", openManual: "no_open_manual_checkout_sessions",
    incompleteSessions: "no_open_manual_checkout_sessions", databaseDenied: "registration_and_confirmation_tables_accessible",
  };
  for (const [option, name] of Object.entries(cases)) {
    const report = await inspect(env, fixture({ [option]: true }).fetcher);
    assert.equal(report.technicalChecksPassed, false);
    assert.equal(report.checks.find(item => item.name === name)?.ok, false);
  }
});
