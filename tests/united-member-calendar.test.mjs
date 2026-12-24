import { test } from 'node:test';
import assert from 'node:assert/strict';
import { unitedCalendar, eventsOnDay, eventsInMonth, eventsNeedingDateReview, actionFor, registrationLabel } from '../lib/united-calendar-2027.ts';
test('unique ids and valid ranges',()=>{assert.equal(new Set(unitedCalendar.map(e=>e.id)).size,unitedCalendar.length); for(const e of unitedCalendar){assert.equal(Boolean(e.start),Boolean(e.end)); if(e.start){assert.match(e.start,/^2027-\d\d-\d\d$/);assert.ok(e.end>=e.start);} }});
test('Kobe 3 days, no Jan 9; concurrent Australia retained',()=>{assert.ok(eventsOnDay('2027-01-08').some(e=>e.id==='kobe-guam'));assert.ok(!eventsOnDay('2027-01-09').some(e=>e.id==='kobe-guam'));assert.equal(eventsOnDay('2027-01-07').length,2)});
test('Kobe calendar keeps the existing Jan 5 JST intake cutoff',()=>{const k=unitedCalendar.find(e=>e.id==='kobe-guam');assert.ok(actionFor(k,'2027-01-04'));assert.equal(actionFor(k,'2027-01-05'),null);assert.equal(actionFor(k,'2027-01-06'),null);});
test('cross-month Okinawa camp',()=>{for(const m of ['2027-07','2027-08'])assert.ok(eventsInMonth(m).some(e=>e.id==='okinawa-summer'));});
test('no links for cancelled, uncertain or expired',()=>{for(const e of unitedCalendar){if(e.state!=='参加意向')assert.equal(actionFor(e,'2026-12-18'),null);assert.equal(actionFor(e,'2028-01-01'),null);if(e.href)assert.ok(e.href.startsWith('/ja/')||e.href.startsWith('https://form.jotform.com/'));}assert.ok(actionFor(unitedCalendar.find(e=>e.id==='rizehope'),'2026-12-18'));});

test('calendar label agrees with intake cutoff without marking events cancelled',()=>{const k=unitedCalendar.find(e=>e.id==='kobe-guam');assert.equal(registrationLabel(k,'2027-01-04'),'参加意向・条件未確定');assert.equal(registrationLabel(k,'2027-01-05'),'受付終了・案内確認');assert.equal(registrationLabel(k,'2027-01-06'),'日程経過・案内確認');const r=unitedCalendar.find(e=>e.id==='rizehope');assert.equal(registrationLabel(r,'2027-02-26'),'参加意向・条件未確定');assert.equal(registrationLabel(r,'2027-02-27'),'日程経過・案内確認');for(const e of unitedCalendar.filter(e=>e.state!=='参加意向'))assert.equal(registrationLabel(e,'2026-12-18'),e.state);});

test('March Volterra closure does not misidentify the distinct June Italy World Games candidate',()=>{const v=unitedCalendar.find(e=>e.id==='volterra');assert.match(v.title,/VOLTERRA INTERNATIONAL/);assert.doesNotMatch(v.title,/ITALY WORLD GAMES/i);assert.match(v.period,/3\/25〜29/);assert.match(v.note,/6\/29〜7\/3のITALY WORLD GAMES候補とは別企画/);assert.equal(v.state,'中止');assert.equal(actionFor(v,'2026-12-19'),null);assert.ok(!eventsInMonth('2027-03').some(e=>e.id==='volterra'));});

test('malformed calendar dates and reversed ranges suppress all intake CTAs',()=>{
 const r=unitedCalendar.find(e=>e.id==='rizehope');
 for(const bad of ['',undefined,'2027-02-30','2027-13-01','2027-2-07','not-a-date']){
  for(const e of [{...r,start:bad},{...r,end:bad}]){
   assert.equal(actionFor(e,'2026-12-19'),null);
   assert.equal(registrationLabel(e,'2026-12-19'),'日程要確認・受付なし');
  }
  assert.equal(actionFor(r,bad),null);
  assert.equal(registrationLabel(r,bad),'日程要確認・受付なし');
 }
 const reversed={...r,start:'2027-02-28',end:'2027-02-27'};
 assert.equal(actionFor(reversed,'2026-12-19'),null);
 assert.equal(registrationLabel(reversed,'2026-12-19'),'日程要確認・受付なし');
});
test('all current programme CTA decisions remain unchanged at the editorial snapshot',()=>{
 const open=unitedCalendar.filter(e=>actionFor(e,'2026-12-19')).map(e=>e.id);
 assert.deepEqual(open,['kobe-guam','shizugawa','shenzhen','rizehope','fukuoka']);
 for(const e of unitedCalendar.filter(e=>e.state==='中止'))assert.equal(actionFor(e,'2026-12-19'),null);
});

test('calendar listings reject invalid query dates and invalid or reversed event ranges',()=>{
 const r=unitedCalendar.find(e=>e.id==='rizehope');
 for(const bad of [undefined,null,'','2027-02-29','2027-02-30','2027-13-01','2027-2-01','not-a-date',42]){
  assert.deepEqual(eventsOnDay(bad,[r]),[]);
  for(const e of [{...r,start:bad},{...r,end:bad}]){
   assert.deepEqual(eventsOnDay('2027-02-27',[e]),[]);assert.deepEqual(eventsInMonth('2027-02',[e]),[]);
   assert.equal(actionFor(e,'2026-12-20'),null);
  }
 }
 const reversed={...r,start:'2027-02-28',end:'2027-02-27'};
 assert.deepEqual(eventsInMonth('2027-02',[reversed]),[]);
 for(const bad of [undefined,null,'','2027-00','2027-13','2027-2','2027-02-01',42])assert.deepEqual(eventsInMonth(bad,[r]),[]);
});
test('valid single-day and leap-day events remain visible, cancelled events remain hidden',()=>{
 const r=unitedCalendar.find(e=>e.id==='rizehope');
 const leap={...r,start:'2028-02-29',end:'2028-02-29'};
 assert.deepEqual(eventsOnDay('2028-02-29',[leap]),[leap]);assert.deepEqual(eventsInMonth('2028-02',[leap]),[leap]);
 assert.deepEqual(eventsOnDay('2028-02-29',[{...leap,state:'中止'}]),[]);
});
test('all 365 days and 12 months retain current editorial membership',()=>{
 for(let i=0;i<365;i++){
  const day=new Date(Date.UTC(2027,0,1+i)).toISOString().slice(0,10);
  const expected=unitedCalendar.filter(e=>e.state!=='中止'&&e.start&&e.end&&e.start<=day&&day<=e.end);
  assert.deepEqual(eventsOnDay(day),expected,day);
 }
 for(let i=1;i<=12;i++){
  const month=`2027-${String(i).padStart(2,'0')}`;
  const expected=unitedCalendar.filter(e=>e.state!=='中止'&&e.start&&e.end&&e.start<=month+'-31'&&e.end>=month+'-01');
  assert.deepEqual(eventsInMonth(month),expected,month);
 }
});

test('date-review group preserves incomplete and malformed events without intake or double listing',()=>{
 const r=unitedCalendar.find(e=>e.id==='rizehope');
 const cases=[{...r,id:'missing-start',start:undefined},{...r,id:'missing-end',end:undefined},{...r,id:'bad-date',start:'2027-02-30'},{...r,id:'reversed',start:'2027-03-01'},{...r,id:'undated',start:undefined,end:undefined},{...r,id:'valid'},{...r,id:'cancelled',state:'中止',start:undefined}];
 assert.deepEqual(eventsNeedingDateReview(cases).map(e=>e.id),['missing-start','missing-end','bad-date','reversed','undated']);
 for(const e of eventsNeedingDateReview(cases)){assert.equal(actionFor(e,'2026-12-20'),null);assert.deepEqual(eventsOnDay('2027-02-27',[e]),[]);assert.deepEqual(eventsInMonth('2027-02',[e]),[]);}
 assert.deepEqual(eventsNeedingDateReview().map(e=>e.id),unitedCalendar.filter(e=>!e.start&&e.state!=='中止').map(e=>e.id));
});

// Keep the annual member calendar aligned with the existing programme registry, without inventing dates or opening intake.
test('Italy World Games appears across June and July, independent of cancelled Volterra',()=>{
 const e=unitedCalendar.find(x=>x.id==='italy-world');assert.ok(e);assert.equal(e.state,'条件調整');assert.equal(e.href,undefined);
 for(const m of ['2027-06','2027-07'])assert.ok(eventsInMonth(m).includes(e));
 for(const d of ['2027-06-29','2027-07-03'])assert.ok(eventsOnDay(d).includes(e));
 for(const d of ['2027-06-28','2027-07-04'])assert.ok(!eventsOnDay(d).includes(e));
 assert.equal(actionFor(e,'2026-12-20'),null);
});
test('undated Europe and Asia watch plans remain informational and are not fake calendar bookings',()=>{
 for(const id of ['europe-watch','asia-watch']){const e=unitedCalendar.find(x=>x.id===id);assert.ok(e);assert.equal(e.state,'構想');assert.ok(eventsNeedingDateReview().includes(e));assert.equal(actionFor(e,'2026-12-20'),null);for(let m=1;m<=12;m++)assert.ok(!eventsInMonth('2027-'+String(m).padStart(2,'0')).includes(e));}
});
