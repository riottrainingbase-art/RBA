import { pathToFileURL } from "node:url";

const accountId = "acct_1UGdxZRXDnnSs6XN";
const databaseOrigin = "https://ctngdzzorhzpdxswahzl.supabase.co";
const stripeOrigin = "https://api.stripe.com/v1/";
const webhookUrl = "https://riotbasketballacademy.com/api/backbone/chiba-2027/webhook";
const webhookId = "we_1Ul2eXRXDnnSs6XN6CHk01xh";
const priceId = "price_1Ul2YSRXDnnSs6XN6fXVMG4i";
const manualLinkId = "plink_1Ul2hMRXDnnSs6XNl8PNExRO";
const events = [
  "checkout.session.completed", "checkout.session.async_payment_succeeded",
  "checkout.session.expired", "charge.refunded", "charge.dispute.created",
  "charge.dispute.updated", "charge.dispute.closed",
];

async function read(fetcher, url, headers, method = "GET") {
  const response = await fetcher(url, {
    method, headers, redirect: "error", cache: "no-store", signal: AbortSignal.timeout(10000),
  });
  if (!response.ok) throw new Error("read_failed");
  return method === "HEAD" ? null : response.json();
}

export async function inspect(env = process.env, fetcher = fetch) {
  const prefix = "BACKBONE_CHIBA_2027_";
  const stripeKey = env[prefix + "STRIPE_SECRET_KEY"] ?? "";
  const databaseKey = env[prefix + "SUPABASE_SERVICE_ROLE_KEY"] ?? "";
  const databaseUrl = env.NEXT_PUBLIC_SUPABASE_URL ?? databaseOrigin;
  const checks = [];
  const check = (name, ok) => checks.push({ name, ok: Boolean(ok) });
  const validStripe = /^(rk|sk)_live_\S+$/.test(stripeKey);
  const validDatabase = databaseUrl.replace(/\/$/, "") === databaseOrigin &&
    /^(sb_secret_\S+|eyJ[\w.-]+)$/.test(databaseKey);
  check("stripe_live_credential", validStripe);
  check("approved_database_credential_and_origin", validDatabase);
  check("webhook_signing_secret", /^whsec_\S+$/.test(env[prefix + "STRIPE_WEBHOOK_SECRET"] ?? ""));
  check("registration_identity_secret", (env[prefix + "IDENTITY_SECRET"] ?? "").length >= 32);
  check("approved_terms_version", Boolean(env[prefix + "TERMS_VERSION"]?.trim()));
  check("approved_price_and_capacity",
    env[prefix + "APPROVED_PRICE"] === "6600" && env[prefix + "APPROVED_CAPACITY"] === "60");

  if (validStripe) {
    const headers = { Authorization: "Bearer " + stripeKey };
    try {
      const account = await read(fetcher, stripeOrigin + "account", headers);
      check("correct_stripe_account", account.id === accountId);
      if (account.id === accountId) {
        const openSessionsUrl = new URL(stripeOrigin + "checkout/sessions");
        // One result is sufficient to block cutover. Do not fetch or print a roster.
        openSessionsUrl.search = new URLSearchParams({ payment_link: manualLinkId, status: "open", limit: "1" });
        const [price, webhook, manualLink, openSessions] = await Promise.all([
          read(fetcher, stripeOrigin + "prices/" + priceId, headers),
          read(fetcher, stripeOrigin + "webhook_endpoints/" + webhookId, headers),
          read(fetcher, stripeOrigin + "payment_links/" + manualLinkId, headers),
          read(fetcher, openSessionsUrl.toString(), headers),
        ]);
        check("live_price_6600_jpy", price.active && price.livemode &&
          price.currency === "jpy" && price.unit_amount === 6600 && price.type === "one_time");
        check("live_webhook_event_coverage", webhook.livemode && webhook.status === "enabled" &&
          webhook.url === webhookUrl && events.every(event => webhook.enabled_events?.includes(event)));
        check("manual_checkout_retired", manualLink.livemode && manualLink.active === false);
        check("no_open_manual_checkout_sessions", Array.isArray(openSessions.data) &&
          openSessions.data.length === 0 && openSessions.has_more === false);
      }
    } catch {
      check("stripe_read_complete", false);
    }
  }

  if (validDatabase) {
    const headers = { apikey: databaseKey };
    if (databaseKey.startsWith("eyJ")) headers.Authorization = "Bearer " + databaseKey;
    try {
      const root = databaseOrigin + "/rest/v1/";
      await Promise.all([
        read(fetcher, root + "backbone_chiba_2027_registrations?select=id&limit=0", headers, "HEAD"),
        read(fetcher, root + "backbone_chiba_2027_confirmation_outbox?select=registration_id&limit=0", headers, "HEAD"),
      ]);
      check("registration_and_confirmation_tables_accessible", true);
    } catch {
      check("registration_and_confirmation_tables_accessible", false);
    }
  }

  return {
    technicalChecksPassed: checks.every(item => item.ok),
    checks,
    unsetReleaseFlags: ["RECONCILED", "PAYMENTS_ENABLED"].filter(flag => env[prefix + flag] !== "true"),
    manualEvidenceRequired: [
      "existing applications, payments and open Checkout Sessions reconciled",
      "signed delivery, retry, refund and confirmation checked",
    ],
    launchAuthorized: false,
  };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const result = await inspect();
  console.log(JSON.stringify(result, null, 2));
  if (!result.technicalChecksPassed || result.unsetReleaseFlags.length) process.exitCode = 1;
}
