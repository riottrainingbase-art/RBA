import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {coachCampOptions,estimateCoachCamp,shizugawaCoachCamp} from "../lib/camp-coach-learning.ts";
const read = p=>readFileSync(new URL("../"+p,import.meta.url),"utf8");
test("coach-only three options and draft price gate",()=>{
 assert.deepEqual(coachCampOptions.map(x=>x.key),["coach_day","coach_two_days","coach_stay"]);
 assert.equal(shizugawaCoachCamp.feesConfirmed,false);
 assert.equal(estimateCoachCamp("coach_day",1).total,5500);
 assert.equal(estimateCoachCamp("coach_two_days",2).total,17600);
 assert.equal(estimateCoachCamp("coach_stay",5).total,66000);
 assert.equal(estimateCoachCamp("coach_stay",5).mealCount,20);
 assert.equal(estimateCoachCamp("coach_stay",5).overnightCount,5);
 for(const x of ["guardian_stay","guardian_visit","player","other"])assert.equal(estimateCoachCamp(x,1),null);
 for(const n of [0,-1,1.5,11,NaN])assert.equal(estimateCoachCamp("coach_stay",n),null);
});
test("Shizugawa only: no adult checkout and no auto-send",()=>{
 const component=read("components/camp-coach-learning.tsx");
 const page=read("components/united-miyagi.tsx");
 const payment=read("app/ja/events/shizugawa-united-2027/payment/page.tsx");
 assert.ok(page.indexOf("<CampCoachLearning/>")>page.indexOf('id="shizugawa"'));
 assert.ok(page.indexOf("<CampCoachLearning/>")<page.indexOf('id="rizehope"'));
 assert.match(payment,/#coach-development/);
 assert.match(component,/mailto:/);
 assert.doesNotMatch(component,/buy\.stripe\.com|book\.stripe\.com|fetch\(|<form\b/);
 assert.match(component,/現時点では指導者向け決済を受け付けていません/);
 assert.match(component,/参加確定ではありません/);
});
