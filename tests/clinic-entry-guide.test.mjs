import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
import { test } from "node:test";
const read = (p) => readFileSync(new URL("../" + p, import.meta.url), "utf8");
test("clinic entry guide distinguishes hosting, participation and regional interest", () => {
  const guide = read("components/clinic-entry-guide.tsx");
  assert.match(guide, /href: regionalHostEnquiryUrl/);
  assert.match(guide, /href: "\/ja\/opportunities"/);
  assert.match(guide, /href: "\/ja\/clinic-interest"/);
  assert.match(guide, /相談無料・予約未確定/);
  assert.match(guide, /希望登録・参加義務なし/);
  assert.match(guide, /候補日は空き保証ではなく/);
  assert.match(guide, /相談時点の支払いは不要/);
  assert.match(guide, /min-h-12/);
  assert.doesNotMatch(guide, /buy\.stripe\.com|<form\b|\/api\/|mailto:/);
  assert.match(read("components/contact-form.tsx"), /regionalHostEnquiryUrl = "https:\/\/form\.jotform\.com\/262648437888073"/);
});
test("both existing hosting pages and home link to the established pathways", () => {
  assert.match(read("components/clinic-request.tsx"), /locale==="ja" && <ClinicEntryGuide\/>/);
  assert.match(read("app/ja/national-clinic-tour/page.tsx"), /<ClinicEntryGuide \/>/);
  const home = read("components/simple-japanese-home.tsx");
  for (const link of ["/ja/national-clinic-tour", "/ja/clinic-interest", "/ja/opportunities"]) assert.ok(home.includes('href="' + link + '"'));
});
