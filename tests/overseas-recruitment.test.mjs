import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const read = p => readFileSync(new URL("../" + p, import.meta.url), "utf8");
const component = read("components/overseas-recruitment.tsx");
test("both existing public pathways include the shared overseas component exactly once", () => {
 for (const p of ["components/international-platform.tsx","components/opportunity-explorer.tsx"]) {
  assert.equal((read(p).match(/<OverseasRecruitment locale=\{locale\}\/>/g) ?? []).length, 1);
 }
});
test("candidate enquiries are clearly tentative and have no payment link", () => {
 for (const id of ["korea-iyibs-2027","penang-camp-planning","taiwan-exchange-planning"]) assert.ok(component.includes(id));
 assert.ok(component.includes("開催調整中・相談受付"));
 assert.ok(component.includes("予約・参加確定・契約・決済は発生しません"));
 assert.ok(component.includes("mailto:riot.training.base@gmail.com"));
 assert.doesNotMatch(component,/https?:\/\/(?:buy|book)\.stripe\.com|\/api\/checkout/);
});
test("all four locales and separate travel contracts are represented", () => {
 assert.ok(component.includes('({ja,en,"zh-tw":zh,ko})'));
 assert.ok(component.includes("必要な資格を有する事業者"));
 assert.ok(component.includes("保護者同意後"));
});
