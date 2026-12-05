import assert from "node:assert/strict";
import {test} from "node:test";
import {readFileSync} from "node:fs";
import {isNagoRegistrationOpen,NAGO_REGISTRATION_END,NAGO_REGISTRATION_PATH} from "../lib/nago-clinic-2026.ts";
import {registrationEntries} from "../lib/rba-registration-directory.ts";
const read=p=>readFileSync(new URL("../"+p,import.meta.url),"utf8");
test("one Nago cutoff is enforced across all four event pages and all public discovery surfaces",()=>{
 const item=registrationEntries.find(x=>x.id==="nago");
 assert.equal(item.href,NAGO_REGISTRATION_PATH);
 assert.equal(item.until,NAGO_REGISTRATION_END);
 assert.equal(isNagoRegistrationOpen(Date.parse(NAGO_REGISTRATION_END)-1),true);
 assert.equal(isNagoRegistrationOpen(Date.parse(NAGO_REGISTRATION_END)),false);
 for(const path of ["app/ja/events/okinawa-unify-clinic-2026-12-21/page.tsx","components/localized-nago-clinic.tsx","components/japanese-calendar-data.ts","components/public-programme-catalogue.ts"])assert.match(read(path),/isNagoRegistrationOpen/);
 assert.match(read("components/japanese-calendar-data.ts"),/registrationClosed:!nagoOpen,infoOnly:!nagoOpen/);
 assert.match(read("components/clinic-entry-list.tsx"),/cutoff:NAGO_REGISTRATION_END/);
});
test("filter edits keep campaign attribution and hash without sending URL parameters to analytics",()=>{
 const s=read("components/opportunity-explorer.tsx");
 assert.match(s,/new URLSearchParams\(location.search\); for\(const key of \["region","age","kind","program"\]\)q.delete\(key\)/);
 assert.ok(s.includes("${location.hash}"));
 const tracker=read("components/growth-click-tracking.tsx");
 assert.match(tracker,/trackedClicks.has\(event\)/);
 assert.match(tracker,/trackedClicks.add\(event\)/);
 assert.match(tracker,/data: \{ cta: id \}/);
 assert.doesNotMatch(tracker,/location\.search|location\.href|FormData/);
 assert.match(read("components/quick-actions.tsx"),/data-growth-id=\{"quick-"\+locale/);
});
