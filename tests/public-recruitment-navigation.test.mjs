import test from "node:test";
import assert from "node:assert/strict";
import {recruitmentKind,calendarDisplayStatus} from "../lib/public-recruitment-navigation.ts";
test("featured navigation uses the verified public route classification, not a seat count",()=>{
 const rows=[["okinawa-unify-dec21","申込・決済受付中","apply"],["iwate-miyako-20270123","申込・決済受付中","apply"],["saga-winter-2026","申込・決済受付中","apply"],["saga-winter-day2-2026","申込・決済受付中","apply"],["rizehope-2027","参加条件・受付案内","team"],["kobe-guam-u14-2027","無料参加希望受付","interest"],["backbone-chiba-2027","公式ページで受付確認","conditional"],["okinawa-december-camp","申込受付中（仮予約）","conditional"],["shizugawa-2027","申込・決済受付中",null],["fukuoka-dec27-2026","開催決定・募集未発表",null],["unknown","申込・決済受付中",null]];
 for(const [id,status,want] of rows)assert.equal(recruitmentKind({id,status}),want,id);
});
test("closed, info-only and ongoing listings cannot become recruitment links",()=>{
 const p={id:"okinawa-unify-dec21",status:"申込・決済受付中"};
 for(const flag of ["infoOnly","registrationClosed","ongoing"])assert.equal(recruitmentKind({...p,[flag]:true}),null);
 assert.equal(recruitmentKind({...p,status:"新規受付終了"}),null);
 assert.equal(recruitmentKind({id:"x",status:"開催調整中・無料意向受付"}),"interest");
 assert.equal(recruitmentKind({id:"x",status:"開催調整中"}),null);
});
test("Saga never advertises an immediate checkout in the recruitment label",()=>{
 assert.equal(calendarDisplayStatus({id:"saga-winter-2026",status:"申込・決済受付中"}),"申込受付中・個別決済案内");
 assert.equal(calendarDisplayStatus({id:"saga-winter-day2-2026",status:"申込・決済受付中"}),"申込受付中・個別決済案内");
 assert.equal(calendarDisplayStatus({id:"saga-winter-2026",status:"新規受付終了"}),"新規受付終了");
});
