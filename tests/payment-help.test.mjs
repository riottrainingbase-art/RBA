import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { paymentHelpCopy, paymentHelpHref, journeyCopy, getPaymentJourney, paymentJourney } from "../lib/payment-help.ts";

const source = path => readFileSync(new URL("../"+path, import.meta.url), "utf8");
const routes = {
  saga: "app/ja/saga/page.tsx",
  rizehope: "app/ja/international/rizehope-japan-2027/page.tsx",
  backbone: "app/backbone/chiba/chiba-street.tsx",
  aichi: "app/ja/events/aichi-clinic-2027/apply/page.tsx",
};

test("registration help is reachable before any new checkout", () => {
  assert.match(source("components/simple-japanese-home.tsx"), /href="\/ja\/registration#payment-help"/);
  assert.match(source("components/payment-quick-start.tsx"), /href="#payment-help"/);
  for (const page of ["app/ja/registration/page.tsx","components/localized-registration.tsx"]) {
    assert.match(source(page), /id="payment-help"/);
    assert.match(source(page), /<PaymentHelp locale=/);
  }
  for (const [programme, path] of Object.entries(routes)) {
    assert.ok(source(path).includes('<EventPaymentHelp programme="'+programme+'"'));
  }
  assert.doesNotMatch(source("components/payment-help.tsx"), /https?:\/\/|fetch\(|<form|onSubmit|localStorage/);
  assert.doesNotMatch(source("app/ja/registration/page.tsx"), /263327163227051/);
  assert.doesNotMatch(source("lib/rba-registration-directory.ts"), /263327163227051|shinjo/i);
});

test("five languages and all four public event routes generate distinct subject-only RBA contact links", () => {
  assert.equal(Object.keys(paymentHelpCopy).length, 5);
  for (const [locale, copy] of Object.entries(paymentHelpCopy)) {
    const subjects = new Set();
    assert.equal(copy.issues.length, 3);
    for (const programme of [undefined, ...Object.keys(routes)]) {
      for (const [i, [label]] of copy.issues.entries()) {
        const url = new URL(paymentHelpHref(locale, i, programme));
        assert.equal(url.protocol, "mailto:");
        assert.equal(url.pathname, "riot.training.base@gmail.com");
        assert.deepEqual([...url.searchParams.keys()], ["subject"]);
        assert.equal(url.hash, "");
        const subject = url.searchParams.get("subject");
        assert.ok(subject.endsWith(label));
        assert.doesNotMatch(subject, /[?#@\r\n]|https?:|utm_|[0-9]{7,}/i);
        subjects.add(subject);
      }
    }
    assert.equal(subjects.size, 15);
  }
});

test("common registration journey preserves distinct payment gates across five languages", () => {
  assert.deepEqual(paymentJourney,{saga:"individual",rizehope:"review",backbone:"individual",aichi:"official"});
  assert.deepEqual(Object.keys(journeyCopy),Object.keys(paymentHelpCopy));
  for (const locale of Object.keys(journeyCopy)) {
    assert.equal(journeyCopy[locale].steps.length,3);
    for (const programme of Object.keys(paymentJourney)) {
      assert.ok(getPaymentJourney(programme,locale));
      assert.doesNotMatch(getPaymentJourney(programme,locale), /https?:|plink_|utm_|263\d{12}/);
    }
    assert.equal(getPaymentJourney("shinjo",locale),null);
    assert.ok(journeyCopy[locale].restricted.includes("NEW DIRECTIONS"));
  }
  assert.match(source("components/payment-help.tsx"), /<RegistrationJourney programme=\{programme\}/);
  assert.match(source("components/payment-quick-start.tsx"), /<RegistrationJourney locale=\{locale\}/);
});
