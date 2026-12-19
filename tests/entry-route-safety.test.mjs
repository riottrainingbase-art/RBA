import test from 'node:test';
import assert from 'node:assert/strict';
import { eventEntry, unitedEvents } from '../lib/united-2027.ts';
import { entryRoute, getEntryEvent, entryPath, quickEntries, paymentPriority } from '../lib/united-entry.ts';
const now = new Date('2026-12-19T00:00:00+09:00');
// Fixture start/end dates checked against a3e8219 lib/united-2027.ts; preserve existing expected routes.
// This tests route logic only; no checkout, DB, customer or payment provider.
const rows = [
 ['kansai-guam','2027-01-05','2027-01-08','国内交流','無料意向','interest','https://form.jotform.com/263188088558069'],
 ['incheon','2027-01-29','2027-01-31','中止','中止','closed',null],
 ['shizugawa','2027-02-06','2027-02-07','育成準備','公式受付確認','full','/ja/events/shizugawa-united-2027/payment?programme=shizugawa'],
 ['shenzhen','2027-02-11','2027-02-16','国内交流','見積調整','interest','https://form.jotform.com/263237260217048'],
 ['rizehope','2027-02-27','2027-02-28','国内交流','無料意向','interest','https://form.jotform.com/263243952545057'],
 ['volterra','2027-03-25','2027-03-29','中止','中止','closed',null],
 ['fukuoka','2027-04-24','2027-04-25','国内交流','無料意向','interest','/ja/my-homecourt/fukuoka-u13-2027'],
 ['haikou','2027-05-13','2027-05-16','海外遠征','見積調整','consult','/ja/contact'],
 ['italy-world','2027-06-29','2027-07-03','海外遠征','見積調整','consult','/ja/contact'],
 ['okinawa-summer','2027-07-29','2027-08-01','育成準備','構想','consult','/ja/contact'],
 ['ohio','2027-08-02','2027-08-08','海外遠征','見積調整','consult','/ja/contact'],
 ['europe-watch','2027-06-01','2027-07-31','候補','構想','consult','/ja/contact'],
 ['asia-watch','2027-12-01','2027-12-31','候補','構想','consult','/ja/contact'],
];
const events=rows.map(([id,start,end,kind,stage])=>({id,start,end,kind,stage}));
const event=id=>events.find(e=>e.id===id);
test('13 existing events retain exact approved route mapping',()=>{
 for(const [id,,,,,kind,href] of rows){const r=entryRoute(event(id),now);assert.equal(r.kind,kind,id);assert.equal(r.href,href,id);}
});
test('actual date cutoff uses JST midnight, not UTC or browser locale',()=>{
 for(const e of events.filter(e=>e.kind!=='候補'&&e.stage!=='中止')){const cutoff=Date.parse(e.start+'T00:00:00+09:00');assert.notEqual(entryRoute(e,new Date(cutoff-1)).kind,'closed',e.id);assert.equal(entryRoute(e,new Date(cutoff)).kind,'closed',e.id);assert.equal(entryRoute(e,new Date(cutoff+1)).href,null,e.id);}
});
test('quick entries are disjoint and remove cutoff-expired events',()=>{
 assert.deepEqual(quickEntries(events,now).map(x=>x.event.id),['shizugawa','kansai-guam','shenzhen','rizehope','fukuoka']);
 assert.deepEqual(quickEntries(events,new Date('2027-01-05T00:00:00+09:00')).map(x=>x.event.id),['shizugawa','shenzhen','rizehope','fukuoka']);
 assert.equal(quickEntries(events,new Date('2027-04-24T00:00:00+09:00')).length,0);
});
test('direct payment, conditional deposit and pending routes are never conflated',()=>{
 for(const e of events){const r=entryRoute(e,now);const p=paymentPriority(e,r);assert.equal(p,e.id==='shizugawa'?'pay-now':['kansai-guam','rizehope'].includes(e.id)?'quote-deposit':'pending',e.id);if(r.kind==='interest')assert.doesNotMatch(r.href,/stripe|\/api\/commerce|263263903074052/);}
});
test('malformed IDs and query arrays do not resolve to a programme',()=>{
 for(const id of [null,undefined,{},['rizehope'],'__proto__','constructor','unknown','RIZEHOPE'])assert.equal(getEntryEvent(events,id),undefined);
 assert.equal(getEntryEvent(events,'rizehope'),event('rizehope'));
 assert.equal(entryPath('a&b?c'),'/ja/united/apply?event=a%26b%3Fc');
});
test('new synthetic safety: a paid programme moved back to planning cannot advertise immediate payment',()=>{
 for(const stage of ['構想','見積調整','無料意向']){const r=entryRoute({...event('shizugawa'),stage},now);assert.notEqual(r.kind,'full',stage);assert.doesNotMatch(r.href??'',/\/payment\?|stripe/);}
});
test('new synthetic safety: planning stage disables old interest links',()=>{
 for(const id of ['kansai-guam','rizehope','shenzhen','fukuoka']){const e={...event(id),stage:'構想'};const r=entryRoute(e,now);assert.notEqual(r.kind,'interest',id);assert.equal(r.href,'/ja/contact');}
});
test('new synthetic safety: missing, invalid and impossible dates fail closed',()=>{
 for(const start of ['',undefined,'not-a-date','2027-02-30','2027-2-6','2027-13-01']){for(const id of ['shizugawa','rizehope']){const r=entryRoute({...event(id),start},now);assert.equal(r.kind,'closed',`${id} ${start}`);assert.equal(r.href,null);}}
 assert.equal(entryRoute(event('shizugawa'),new Date('invalid')).kind,'closed');
});

test('missing, impossible or reversed end dates fail closed on all five actionable routes',()=>{
 for(const e of events.filter(e=>['full','interest'].includes(entryRoute(e,now).kind))){
  for(const end of [undefined,null,'','2027-02-30','2027-02-29','2027-13-01','2027-2-7','2026-12-18',42]){
   const input={...e,end}; const r=entryRoute(input,now);
   assert.equal(r.kind,'closed',`${e.id} ${end}`);assert.equal(r.href,null);
   assert.equal(paymentPriority(input,r),'pending');assert.deepEqual(quickEntries([input],now),[]);
  }
 }
});
test('valid same-day and leap-day ranges remain eligible',()=>{
 for(const [start,end] of [['2027-02-06','2027-02-06'],['2028-02-29','2028-02-29']]){
  assert.equal(entryRoute({...event('shizugawa'),start,end},now).kind,'full');
 }
});


test('legacy event detail route rejects malformed ranges, cancellation and invalid clocks',()=>{
 const sample={...event('rizehope'),href:'/ja/example'};
 for(const bad of [undefined,null,'','2027-02-29','2027-02-30','2027-13-01','2027-2-01',42]){
  for(const key of ['start','end'])assert.equal(eventEntry({...sample,[key]:bad},now),null);
 }
 assert.equal(eventEntry({...sample,start:'2027-02-28',end:'2027-02-27'},now),null);
 assert.equal(eventEntry(sample,new Date(NaN)),null);
 for(const key of ['stage','kind'])assert.equal(eventEntry({...sample,[key]:'中止'},now),null);
});
test('legacy detail route retains all 13 real programme decisions and JST cutoff',()=>{
 for(const e of unitedEvents){
  const expected=e.stage==='中止'?null:(e.href??null);
  assert.equal(eventEntry(e,now),expected,e.id);
  if(e.kind!=='候補'&&e.kind!=='中止'){
   const cut=Date.parse(e.start+'T00:00:00+09:00');
   assert.equal(eventEntry(e,new Date(cut-1)),expected,e.id);
   assert.equal(eventEntry(e,new Date(cut)),null,e.id);
  }
 }
 const sample={...event('rizehope'),href:'/ja/example'};
 for(const [start,end] of [['2027-02-27','2027-02-27'],['2028-02-29','2028-02-29']])assert.equal(eventEntry({...sample,start,end},now),sample.href);
});
