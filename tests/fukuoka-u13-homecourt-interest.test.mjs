import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const read = (p) => readFileSync(p, "utf8");
test("Fukuoka interest funnel remains free, tentative, role-based, and linked across Homecourt", () => {
  const c = read("components/fukuoka-u13-recruitment.tsx");
  assert.match(c, /https:\/\/form\.jotform\.com\/263328018692057/);
  for (const role of ["選手・保護者","チーム・指導者","開催協力者"]) assert.ok(c.includes(role));
  for (const text of ["開催調整中","参加費未定","登録は参加や出場を確約しません","現時点で決済なし"]) assert.ok(c.includes(text));
  assert.ok(!/buy\.stripe\.com|square\.link|\/api\/commerce/.test(c));
  assert.match(read("app/ja/my-homecourt/fukuoka-u13-2027/page.tsx"), /FukuokaU13Landing/);
  for (const [path,source] of [["components/my-homecourt.tsx","public"],["components/member-app.tsx","member"],["components/member-clinic-catalog.tsx","catalog"]]) assert.ok(read(path).includes('<FukuokaU13Recruitment source="'+source+'"/>'));
});
