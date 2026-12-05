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

test("the same tentative event is present in schedule, opportunities, local and member views", () => {
  const data = read("components/programme-data.ts");
  assert.match(data, /id:"fukuoka-u13-2027", startDate:"2027-04-24", endDate:"2027-04-25", interestOnly:true/);
  assert.match(data, /意向登録無料／参加費未定/);
  assert.match(read("components/japanese-calendar-data.ts"), /p\.interestOnly\?"開催調整中・無料意向受付"/);
  assert.match(read("components/japanese-event-calendar.tsx"), /p\.interestOnly\?"参加希望を無料で登録する/);
  assert.match(read("components/opportunity-explorer.tsx"), /p\.interestOnly\?/);
  assert.match(read("components/member-clinic-catalog.tsx"), /id === "fukuoka-u13-2027"/);
  assert.match(read("components/member-app.tsx"), /<FukuokaU13Recruitment source="calendar"\/>/);
  assert.match(read("lib/regional-programmes.ts"), /"fukuoka-u13-2027": \["福岡県", "佐賀県", "鹿児島県"\]/);
  assert.match(read("components/regional-tournaments.tsx"), /開催調整中・無料意向登録へ/);
});
