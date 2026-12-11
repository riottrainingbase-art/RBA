import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const read = p => readFileSync(new URL("../"+p, import.meta.url),"utf8");
const p=JSON.parse(read("lib/kobe-games-2027-plan.json"));
const minutes = s => Number(s.split(":")[0])*60+Number(s.split(":")[1]);
test("all Kobe Games pairings remain provisional, age matched, and payment locked",()=>{
  assert.equal(p.status,"provisional");assert.equal(p.venueStatus,"provisional");assert.equal(p.paymentEnabled,false);
  assert.equal(p.timezone,"Asia/Tokyo");assert.equal(p.matches.length,9);
  assert.equal(new Set(p.matches.map(m=>m.id)).size,p.matches.length);
  for(const m of p.matches){assert.equal(m.status,"provisional");assert.notEqual(m.home,m.away);assert.equal(p.teams[m.home].category,m.category);assert.equal(p.teams[m.away].category,m.category);assert.equal(p.teams[m.home].status,"provisional");assert.equal(p.teams[m.away].status,"provisional");}
  assert.equal(p.u11.requiresSuitableHoop,true);assert.equal(p.u11.confirmedSlot,null);assert.equal(p.matches.some(m=>m.category==="U11"),false);
});
test("no court or team collisions, all slots within hold, rest and workload",()=>{
  for(const d of p.days){const list=p.matches.filter(m=>m.date===d.date);
    for(const m of list){assert.ok(minutes(m.start)>=minutes(d.start));assert.ok(minutes(m.end)<=minutes(d.end));assert.equal(minutes(m.end)-minutes(m.start),p.format.slotMinutes);}
    for(let i=0;i<list.length;i++)for(let j=i+1;j<list.length;j++){const a=list[i],b=list[j];const gap=Math.max(minutes(a.start),minutes(b.start))-Math.min(minutes(a.end),minutes(b.end));const same=[a.home,a.away].some(t=>[b.home,b.away].includes(t));if(a.court===b.court)assert.ok(gap>=0);if(same)assert.ok(gap>=p.format.minimumRecoveryMinutes);}
    for(const id of Object.keys(p.teams))assert.ok(list.filter(m=>m.home===id||m.away===id).length<=p.format.maxGamesPerTeamPerDay);
  }
  assert.equal(p.matches.filter(m=>m.home==="GU14"||m.away==="GU14").length,5);
  assert.equal(p.matches.filter(m=>m.priority==="core").length,3);
  assert.ok(p.format.maxPlayerGameMinutesPerDay*p.format.minimumAvailablePlayersForTwoGames>=5*p.format.quarters*p.format.minutesPerQuarter*2);
});
test("both existing landing pages share one fixture component, no new intake",()=>{
 for(const path of ["app/ja/events/kobe-boys-u14-exchange-2027/page.tsx","app/events/kobe-boys-u14-exchange-2027/page.tsx"])assert.match(read(path),/<KobeGamesProvisionalSchedule locale="(ja|en)"\s*\/>/);
 assert.doesNotMatch(read("components/kobe-games-provisional-schedule.tsx"),/stripe|checkout\.sessions|jotform\.com/i);
});
