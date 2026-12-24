import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { programmeSsot, deriveProgrammeLifecycle } from "../lib/programme-ssot.ts";
import { sendaiU12FeeCopy } from "../lib/sendai-u12-fee-copy.ts";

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
  assert.match(page,/sendaiU12FeeCopy\(programmeSsot\["sendai-u12-school"\]\)/);
  assert.match(page,/u12Fees\.ja/);
  const display=sendaiU12FeeCopy(programmeSsot["sendai-u12-school"]).ja;
  assert.ok(display.includes(fees.enrollment.toLocaleString("ja-JP")));
  assert.ok(display.includes(fees.monthly.toLocaleString("ja-JP")));
});

test("SSOT RIZEHOPE fees and deposits match the event page", () => {
  const page = root("app/ja/international/rizehope-japan-2027/page.tsx");
  const r = programmeSsot["rizehope-2027"];
  for (const amount of [r.fees.teamTotal, r.fees.individualRegular, r.deposit.team, r.deposit.individualRegular]) {
    assert.ok(page.includes(amount.toLocaleString("ja-JP")), `rizehope amount ${amount}`);
  }
  assert.equal(r.fees.individualEarlyBird, 22000); // historical terms, not an active offer
  assert.equal(r.deposit.individualEarlyBird, 11000);
  assert.equal(r.fees.individualRegular, r.deposit.individualRegular * 2);
  assert.equal(r.fees.teamTotal, r.deposit.team * 2);
  assert.doesNotMatch(page, /RIZEUNITED1400|4gMfZj9mnfY01Mp9gr7EQ2w|22,000|11,000/);
  assert.match(page, /263243952545057/);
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

test("official bio hubs use existing canonical page routes, not direct checkout", () => {
  const ja = root("app/ja/links/page.tsx");
  const en = root("app/links/page.tsx");
  for (const page of [ja, en]) {
    assert.doesNotMatch(page, /square\.link|buy\.stripe\.com|collectionCheckout/);
    const links = [...page.matchAll(/"(\/(?:[a-z0-9-]+\/?)+)"/g)].map(m => m[1]);
    for (const href of new Set(links)) {
      assert.ok(root("app" + href.replace(/\/$/, "") + "/page.tsx"), href);
    }
  }
  assert.ok(ja.indexOf('id:"events"') < ja.indexOf('id:"families"'));
  assert.match(ja, /href:"\/ja\/team-training"/);
  assert.match(en, /"\/ja\/supporters"/);
});

test("D-HUB Japanese hub and coach page use the current weekly programme wording", () => {
  const pages = [
    "definitive-content/ja/d-hub.html",
    "definitive-content/ja/d-hub-coaches.html",
    "app/ja/d-hub/coaches/page.tsx",
  ];
  for (const path of pages) {
    const source = root(path);
    assert.ok(source.includes("毎週火曜20:00〜21:30"), path);
    assert.doesNotMatch(source, /月1回(?:の)?オンラインクリニック/, path);
  }
});


test("bio hubs use official design tokens, fixed click identifiers and clear language routes", () => {
  const ja = root("app/ja/links/page.tsx");
  const en = root("app/links/page.tsx");
  const css = root("app/ja/links/links.module.css");
  assert.match(css, /var\(--ink,/);
  assert.match(css, /var\(--paper,/);
  assert.match(css, /var\(--orange,/);
  assert.doesNotMatch(css, /#10233f|#203f62/i);
  for (const page of [ja, en]) {
    assert.match(page, /<GrowthClickTracking\s*\/>/);
    assert.match(page, /index\s*:\s*false\s*,\s*follow\s*:\s*true/);
  }
  for (const path of ["/families", "/coaches", "/work-with-rba", "/organizer", "/policies"]) assert.ok(en.includes('"'+path+'"'), path);
  for (const path of ["/links", "/zh-tw/opportunities", "/ko/opportunities"]) assert.ok(ja.includes('"'+path+'"'), path);
  assert.match(en, /data-growth-id=\{\x60bio-en-\$\{id\}\x60\}/);
});

test("JST early-bird remains available through the final second of the advertised day",()=>{for(const [id,last,next] of [["rizehope-2027","2026-12-06T23:59:59.999+09:00","2026-12-07T00:00:00+09:00"],["saga-winter-2026","2026-12-20T23:59:59.999+09:00","2026-12-21T00:00:00+09:00"],["aichi-2027","2027-01-31T23:59:59.999+09:00","2027-02-01T00:00:00+09:00"]]){const entry=programmeSsot[id];assert.equal(deriveProgrammeLifecycle(entry,new Date(last)).earlyBirdOpen,true);assert.equal(deriveProgrammeLifecycle(entry,new Date(next)).earlyBirdOpen,false);}const entry=programmeSsot["rizehope-2027"];assert.equal(deriveProgrammeLifecycle(entry,new Date("2027-02-28T23:59:59.999+09:00")).ended,false);assert.equal(deriveProgrammeLifecycle(entry,new Date("2027-03-01T00:00:00+09:00")).ended,true);});


test("BACKBONE approved price and capacity match the existing official entry and server gate",()=>{
 const p=programmeSsot["backbone-chiba-2027"];assert.equal(p.flowType,"A");assert.equal(p.fees.full,6600);assert.match(p.audience,/60名/);
 const lib=root("lib/backbone-chiba-2027.ts");assert.match(lib,/CHIBA_PRICE=programmeSsot\["backbone-chiba-2027"\].fees!\.full/);assert.match(lib,/CHIBA_CAPACITY=60/);assert.match(lib,/PAYMENTS_ENABLED==="true"/);
 const ui=root("app/backbone/backbone-experience.tsx");assert.match(ui,/\/backbone\/chiba#entry/);assert.match(ui,/chibaEntryOpen\?/);
 const webhook=root("app/api/backbone/chiba-2027/webhook/route.ts");assert.match(webhook,/paymentIntents\.retrieve/);assert.match(webhook,/verifyRegistrationReceipt/);assert.match(root("lib/registration-evidence.ts"),/c\.disputed/);
 const sql=root("supabase/migrations/20261201023000_backbone_chiba_2027.sql");assert.match(sql,/backbone_chiba_2027_confirmation_outbox/);assert.match(sql,/enable row level security/);
});


test("December 5 confirmed facts stay consistent across the affected public surfaces",()=>{
 const logistics=root("lib/okinawa-camp-logistics.ts");
 assert.match(logistics,/finalDayTrainingConfirmed:\s*true/);
 for(const phrase of ["12月24日も練習を実施","Basketball training will also take place on 24 December","12月24日亦將進行籃球訓練","12월 24일에도 농구 훈련"])assert.ok(logistics.includes(phrase));
 const camp=root("app/ja/events/okinawa-international-camp-2026/page.tsx");
 assert.match(camp,/12月24日も練習を実施します（施設確認済み）/);
 assert.doesNotMatch(camp,/午後の利用が可能な場合|24日に午後の利用ができない場合/);
 assert.match(root("app/ko/events/okinawa-international-camp-2026/page.tsx"),/OKINAWA_CAMP_LOGISTICS_COPY\.ko\.departure/);
 for(const path of ["app/ja/fukuoka/page.tsx","components/japanese-calendar-data.ts","components/public-programme-catalogue.ts"])assert.ok(root(path).includes("RBA × Five Stars Academy"),path);
 assert.match(root("app/ja/fukuoka/page.tsx"),/instagram\.com\/five_stars_academy\//);
 const audience=root("components/audience-journeys.tsx");
 assert.match(audience,/sendaiU12FeeCopy\(programmeSsot\["sendai-u12-school"\]\)/);
 assert.doesNotMatch(audience,/10,000|7,700/);
 assert.doesNotMatch(audience,/Your place is confirmed after payment or written confirmation/);
 for(const path of ["definitive-content/zh-tw/d-hub.html","definitive-content/ko/d-hub.html"]){
  const content=root(path);assert.ok(content.includes("COACH LAB"));assert.ok(content.includes("PLAYERS"));assert.ok(content.includes("3,300"));assert.ok(content.includes("20:00–21:30"));assert.doesNotMatch(content,/30–45/);
 }
 assert.doesNotMatch(root("definitive-content/en/d-hub.html"),/One regular online clinic per month|Regular monthly online clinic/);
});

test("D-HUB unified join is explicitly gated and checks price, consent, identity and membership before checkout",()=>{
 const join=root("app/ja/d-hub/join/page.tsx");
 assert.match(join,/RBA_DHUB_NATIVE_JOIN_ENABLED==="true"/);
 for(const required of ["terms","new_member","adult"])assert.ok(join.includes('fd.get("'+required+'")!=="yes"'));
 assert.match(join,/programmeSsot\.dhub\.fees!\.monthly/);
 assert.match(join,/rba-application-gateway/);
 assert.match(join,/rba-checkout-gateway/);
 assert.match(join,/user\.email_confirmed_at/);
 assert.match(join,/u\.searchParams\.get\("client_reference_id"\)===subjectId/);
 assert.match(join,/payment\.decision!=="allowed"/);
 assert.match(join,/robots:\{index:false,follow:false\}/);
 const gateway=root("supabase/functions/rba-checkout-gateway/index.ts");
 for(const guard of ["dhub_guardian_required","dhub_gream_access_included","dhub_membership_already_active","dhub_access_review_pending","subscription_already_active","legacy_membership_check_failed"])assert.ok(gateway.includes(guard),guard);
 assert.match(gateway,/\.eq\("email_normalized",email\)/);
 assert.match(gateway,/\.contains\("alternate_emails",\[email\]\)/);
 assert.match(root("audit/browser-release/check.mjs"),/audit\/public-links\/check\.mjs/);
});
