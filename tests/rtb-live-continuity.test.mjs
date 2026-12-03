import {test} from "node:test";import assert from "node:assert/strict";import {readFileSync} from "node:fs";
const read=p=>readFileSync(new URL("../"+p,import.meta.url),"utf8");
test("preserve deployed RTB enquiry, candidate contract terms and non-charging reservation",()=>{
 const frame=read("app/ja/rtb/commerce-frame.tsx"),reserve=read("app/ja/rtb/reserve/page.tsx"),home=read("app/ja/rtb/page.tsx"),sendai=read("app/ja/rtb/sendai/page.tsx"),offers=read("app/ja/rtb/offers.ts");
 assert.ok(frame.includes("https://lin.ee/X0iVIlU"));assert.ok(frame.includes('href="/ja/rtb/terms"'));
 assert.ok(reserve.includes('id="staff-schedule"'));assert.ok(reserve.includes("263340333776054"));
 assert.ok(home.includes("/ja/rtb/reserve#staff-schedule"));assert.ok(sendai.includes("日曜10:00以降"));
 assert.ok(offers.includes("予約・契約条件確定後に個別の決済方法"));
 assert.ok(reserve.includes("フォーム送信だけで課金されることはありません"));
 assert.doesNotMatch(reserve,/https:\/\/(?:buy|book)\.stripe\.com/);
});
