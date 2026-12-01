import test from "node:test";import assert from "node:assert/strict";import {sendaiDay,campaignSource} from "../app/ja/rtb/sendai/campaign.ts";import {readFileSync} from "node:fs";test("Sendai trial remains age 3rd grade through junior high and interest only",()=>{assert.equal(sendaiDay.grades,"小学3年生〜中学3年生");assert.equal(sendaiDay.amount,3300);assert.equal(sendaiDay.state,"interest-only");assert.equal(sendaiDay.form,"https://form.jotform.com/263340333776054");assert.equal(campaignSource("speed"),"speed");assert.equal(campaignSource(["speed"]),"direct");assert.equal(campaignSource("private-email"),"direct");const page=readFileSync(new URL("../app/ja/rtb/sendai/page.tsx",import.meta.url),"utf8");assert.match(page,/登録無料/);assert.doesNotMatch(page,/buy\.stripe\.com/);});

test("Sendai campaign answers parents' concerns without implying guaranteed outcomes or a paid booking",()=>{
 const page=readFileSync(new URL("../app/ja/rtb/sendai/page.tsx",import.meta.url),"utf8");
 const css=readFileSync(new URL("../app/ja/rtb/sendai/sendai.module.css",import.meta.url),"utf8");
 assert.match(page,/こんな悩みを、抱えていませんか/);assert.match(page,/小学生でも筋力トレーニング/);assert.match(page,/入会する必要は/);
 assert.match(page,/希望登録無料/);assert.match(page,/登録時の課金はありません/);assert.match(page,/特定の成果や傷害予防を保証するものではありません/);
 assert.doesNotMatch(css,/#e4d62b/i);assert.match(css,/focus-visible/);
});
