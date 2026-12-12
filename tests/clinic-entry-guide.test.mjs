import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
import { test } from "node:test";
const read = (p) => readFileSync(new URL("../" + p, import.meta.url), "utf8");
test("clinic entry guide distinguishes hosting, participation and regional interest", () => {
  const guide = read("components/clinic-entry-guide.tsx");
  assert.match(guide, /href: regionalHostEnquiryUrl/);
  assert.match(guide, /href: "\/ja\/opportunities"/);
  assert.match(guide, /href: "\/ja\/clinic-interest"/);
  assert.match(guide, /ご相談は無料です。まだ予約は確定しません。/);
  assert.match(guide, /登録は無料です。参加する義務はありません。/);
  assert.match(guide, /候補日の空き状況や会場の利用条件を確認し、ご相談のうえ日程を決めます。/);
  assert.match(guide, /この段階でお支払いいただく必要はありません。/);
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

test("Japanese copy keeps the three audience paths and consent boundaries clear", () => {
  const guide = read("components/clinic-entry-guide.tsx");
  for (const title of ["自分の地域で開催したい","クリニックに参加したい","自分の街で開催してほしい"]) assert.ok(guide.includes(title));
  assert.ok(guide.includes("体育館を探していただく必要はありません"));
  assert.ok(guide.includes("同意事項をご確認ください"));
  assert.ok(guide.includes("お子さまのお名前や医療情報、写真は送らないでください"));
  assert.ok(guide.includes("「別の日を希望」「日程は相談して決めたい」"));
  const clinic=read("components/clinic-request.tsx");
  const tour=read("app/ja/national-clinic-tour/page.tsx");
  const interest=read("components/domestic-growth.tsx");
  assert.ok(clinic.includes("書面で合意してから正式に開催を決定"));
  assert.ok(tour.includes("お支払いの前に総額と内訳"));
  assert.ok(interest.includes("参加申込や予約が成立することはなく、お支払いも不要です。") && interest.includes("参加する義務もありません。"));
  assert.ok(interest.includes("開催をお約束するものではありません"));
});
