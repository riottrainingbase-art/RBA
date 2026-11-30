import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {coachCampOptions,coachLearningModules,checkCoachRelease,estimateCoachCamp,shizugawaCoachCamp} from "../lib/camp-coach-learning.ts";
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

test("release preflight rejects incomplete approval and insufficient capacity",()=>{
 const e={venue:true,paidEducation:true,adultLodging:true,meals:true,safeguarding:true,fees:true,cancellation:true,separateCheckout:true,capacityConfirmed:true,day1Remaining:3,day2Remaining:4,adultBedsRemaining:2};
 assert.equal(checkCoachRelease({}, "coach_stay",1).eligible,false);
 assert.equal(checkCoachRelease(e,"coach_stay",2).eligible,true);
 assert.equal(checkCoachRelease(e,"coach_stay",3).eligible,false);
 assert.equal(checkCoachRelease(e,"coach_two_days",4).eligible,false);
 assert.equal(checkCoachRelease(e,"coach_day",4,"2/7").eligible,true);
 assert.equal(checkCoachRelease(e,"coach_day",4,"2/6").eligible,false);
 assert.equal(checkCoachRelease(e,"coach_day",1,"2/8").eligible,false);
 for(const k of ["venue","paidEducation","adultLodging","meals","safeguarding","fees","cancellation","separateCheckout","capacityConfirmed"])assert.equal(checkCoachRelease({...e,[k]:false},"coach_stay",1).eligible,false);
 assert.equal(checkCoachRelease({...e,adultBedsRemaining:NaN},"coach_stay",1).eligible,false);
 assert.equal(checkCoachRelease(e,"guardian_stay",1).eligible,false);
});
test("all learning modules have a practical output and overnight work stays on day 1",()=>{
 assert.equal(coachLearningModules.length,6);
 assert.ok(coachLearningModules.every(m=>m.focus.length>0&&m.output.length>0));
 assert.equal(coachLearningModules.filter(m=>m.phase==="宿泊研修").length,1);
 assert.equal(coachLearningModules.find(m=>m.phase==="宿泊研修").day,"2/6");
});
