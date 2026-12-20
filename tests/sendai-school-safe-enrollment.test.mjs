import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const read = file => readFileSync(file, "utf8");

test("new U15 school leads cannot pay monthly fees before court approval, but existing member billing remains", () => {
  const page = read("app/ja/u15-skill-up/page.tsx");
  assert.doesNotMatch(page, /buy\.stripe\.com/);
  assert.match(page, /billing\.stripe\.com/);
  assert.match(page, /会場利用条件/);
  assert.match(page, /新規の月額決済/);
  assert.match(page, /263053122067044/);
  assert.doesNotMatch(page, /<iframe/);
  assert.match(page, /GrowthClickTracking/);
});

test("U15 trial is bookable via the decided trial payment link (2026-12-20 decision)", () => {
  const lib = read("lib/school-trial.ts");
  const form = read("components/school-trial-form.tsx");
  const page = read("app/ja/u15-skill-up/page.tsx");
  // Dedicated, verified trial link only; fee and enrolment-fee offset are the decided terms.
  assert.match(lib, /buy\.stripe\.com\/dRmfZj5678vygHj0JV7EQ3N/);
  assert.match(lib, /schoolTrialFee = 1500/);
  assert.match(lib, /schoolTrialStripeUrl/);
  assert.match(form, /buildSchoolTrialCheckoutUrl/);
  assert.match(form, /入会金から差し引きます/);
  assert.match(page, /SchoolTrialForm/);
  assert.match(page, /体験料1,500円は入会金から差し引きます|体験料：1,500円/);
});

test("U15 trial form only asks what persists; checkout collects name and date", () => {
  const lib = read("lib/school-trial.ts");
  const form = read("components/school-trial-form.tsx");
  // Grade/source persist as codes on the Stripe checkout session; email is prefilled.
  assert.match(lib, /client_reference_id/);
  assert.match(lib, /u15trial-\$\{gradeCode\}-\$\{sourceCode\}/);
  assert.match(lib, /prefilled_email/);
  assert.match(form, /buildSchoolTrialCheckoutUrl/);
  // No vanishing or double-entry fields on the web form: child name, guardian,
  // phone and trial date are collected at Stripe checkout, not here.
  assert.doesNotMatch(form, /name="player"|name="guardian"|name="phone"|name="trial_date"/);
  assert.doesNotMatch(form, /同じ内容をご入力/);
});

test("U12 court is labelled as a candidate, not a confirmed school venue", () => {
  const page = read("app/ja/u12-school/page.tsx");
  assert.match(page, /会場候補/);
  assert.match(page, /利用条件を確認中/);
  assert.match(page, /GrowthClickTracking/);
  assert.match(page, /263053122067044/);
});

test("school hub, start page and social copy identify pending venue permissions", () => {
  const pages = [
    read("app/ja/sendai-school/page.tsx"),
    read("app/ja/start/page.tsx"),
    read("components/campaign-share-kit.tsx"),
  ];
  for (const text of pages) {
    assert.match(text, /利用許可/);
    assert.match(text, /無料相談/);
  }
  assert.match(read("app/ja/links/page.tsx"), /会場許可後/);
});

test("joining via free trial consultation never implies a free first coaching session", () => {
  const page = read("app/ja/sendai-school/page.tsx");
  assert.match(page, /相談は無料です/);
  assert.match(page, /体験費用/);
  assert.doesNotMatch(page, /体験無料|無料体験会が確定|残り[0-9]+枠/);
});
