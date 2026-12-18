import { test } from 'node:test';
import assert from 'node:assert/strict';
import { unitedCalendar, eventsOnDay, eventsInMonth, actionFor } from '../lib/united-calendar-2027.ts';
test('unique ids and valid ranges',()=>{assert.equal(new Set(unitedCalendar.map(e=>e.id)).size,unitedCalendar.length); for(const e of unitedCalendar){assert.equal(Boolean(e.start),Boolean(e.end)); if(e.start){assert.match(e.start,/^2027-\d\d-\d\d$/);assert.ok(e.end>=e.start);} }});
test('Kobe 3 days, no Jan 9; concurrent Australia retained',()=>{assert.ok(eventsOnDay('2027-01-08').some(e=>e.id==='kobe-guam'));assert.ok(!eventsOnDay('2027-01-09').some(e=>e.id==='kobe-guam'));assert.equal(eventsOnDay('2027-01-07').length,2)});
test('cross-month Okinawa camp',()=>{for(const m of ['2027-07','2027-08'])assert.ok(eventsInMonth(m).some(e=>e.id==='okinawa-summer'));});
test('no links for cancelled, uncertain or expired',()=>{for(const e of unitedCalendar){if(e.state!=='参加意向')assert.equal(actionFor(e,'2026-12-18'),null);assert.equal(actionFor(e,'2028-01-01'),null);if(e.href)assert.ok(e.href.startsWith('/ja/')||e.href.startsWith('https://form.jotform.com/'));}assert.ok(actionFor(unitedCalendar.find(e=>e.id==='rizehope'),'2026-12-18'));});
