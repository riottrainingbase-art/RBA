import assert from "node:assert/strict";
import {test} from "node:test";
import {readFileSync} from "node:fs";
import {chibaDevelopmentLeague as league,leagueEnquiryOpen} from "../lib/chiba-development-league.ts";
import {registrationEntries,isRegistrationEntryVisible} from "../lib/rba-registration-directory.ts";
const read=p=>readFileSync(new URL("../"+p,import.meta.url),"utf8");
test("Chiba pilot is a separate team-entry programme with source-backed terms",()=>{
  assert.equal(league.teamFee,3000);
  assert.deepEqual(league.divisions.map(d=>[d.name,d.teamsPerGender,d.format]),[["U12",3,"5対5"],["U10",3,"4対4"]]);
  assert.equal(league.organizers,"RBA千葉・HBC Wolves");
  assert.equal(league.receiptMode,"review-before-payment");
  assert.equal(league.registrationForm,"https://form.jotform.com/263378275104055");
  const entry=registrationEntries.find(e=>e.id===league.id);
  assert.equal(entry?.mode,"review");assert.equal(entry?.href,league.path);
  for(const id of ["backbone","chiba"])assert.notEqual(registrationEntries.find(e=>e.id===id)?.href,league.path);
});
test("league consultation closes consistently, with no unverified payment route",()=>{
  const end=Date.parse(league.start);
  assert.equal(leagueEnquiryOpen(end-1),true);assert.equal(leagueEnquiryOpen(end),false);
  assert.equal(isRegistrationEntryVisible(league.id,end-1),true);assert.equal(isRegistrationEntryVisible(league.id,end),false);
  const page=read("app"+league.path+"/page.tsx");
  assert.match(page,/全員が必ず1ピリオド以上出場/);assert.match(page,/オールコートプレス/);assert.match(page,/スポーツ傷害保険/);
  assert.match(page,/申込時の決済は不要/);assert.match(page,/league\.registrationForm/);assert.doesNotMatch(page,/buy\.stripe\.com|\/api\/commerce\/checkout/);
  assert.match(read("components/japanese-calendar-data.ts"),/event\(league\.id/);
  assert.match(read("components/public-programme-catalogue.ts"),/localized\(league\.id/);
  assert.ok(read("app/sitemap.ts").includes(league.path));
});
test("all four league locales have live source routes and identical receipt gates",()=>{
  for(const prefix of ["","/ja","/zh-tw","/ko"]){
    const route=prefix+"/events/chiba-development-league-2027-01-24";
    assert.ok(read("app"+route+"/page.tsx"));assert.ok(read("app/sitemap.ts").includes('"'+route+'"'));
  }
  const component=read("components/chiba-league-localized.tsx");
  assert.match(component,/leagueEnquiryOpen/);assert.match(component,/league\.registrationForm/);assert.doesNotMatch(component,/buy\.stripe\.com|\/api\/commerce\/checkout/);
  assert.match(component,/JPY 3,000 per team per division/);assert.match(component,/每組別每隊3,000日圓/);assert.match(component,/부문별 팀당 3,000엔/);
});
