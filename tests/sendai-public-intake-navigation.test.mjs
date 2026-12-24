import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
const home=readFileSync(new URL("../components/simple-japanese-home.tsx",import.meta.url),"utf8");
const hub=readFileSync(new URL("../app/ja/sendai/page.tsx",import.meta.url),"utf8");
const school=readFileSync(new URL("../app/ja/sendai-school/page.tsx",import.meta.url),"utf8");
test("school recruitment is visible before the long home programme list",()=>{
 assert.equal((home.match(/id="home-sendai-school"/g)||[]).length,1);
 assert.ok(home.indexOf('id="home-sendai-school"')<home.indexOf('<JapaneseRecruitmentLinks/>'));
 for(const href of ["/ja/sendai","/ja/sendai-school","/ja/gream-sendai","/ja/gream-sendai/girls","/ja/gream","/ja/u12","/ja/u15"])assert.ok(home.includes('href="'+href+'"'),href);
});
test("the existing free consultation routes are distinct from paid enrolment",()=>{
 assert.ok(hub.includes('const schoolForm = "https://form.jotform.com/263053122067044"'));
 assert.ok(hub.includes('const boysForm = "https://form.jotform.com/263082418714053"'));
 assert.ok(hub.includes('const girlsForm = "https://form.jotform.com/263083176331050"'));
 for(const [id,form] of [["u12","schoolForm"],["u15","schoolForm"],["boys","boysForm"],["girls","girlsForm"]])assert.match(hub,new RegExp('intake:'+form+', intakeLabel:"[^"]+", intakeId:"'+id+'"'));
 assert.ok(hub.includes('href={r.intake}'));
 assert.ok(hub.includes("女子チームの正式設立・JBA登録・活動開始日は未確定"));
 assert.ok(school.includes("新規の月額決済をお願いしません"));
});
test("do not send existing applicants through intake twice",()=>{
 assert.ok(hub.includes("再登録せず"));
 assert.ok(school.includes("再登録せず"));
});
