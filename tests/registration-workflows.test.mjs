import test from "node:test";
import assert from "node:assert/strict";
import {workflows,workflowMode,quickKindAllowed,reviewedWorkflows} from "../lib/registration-workflows.ts";
import {registrationEntries,paymentQuickEntries} from "../lib/rba-registration-directory.ts";
test("every public programme has an explicit route; no generic payment fallback",()=>{
 assert.deepEqual(Object.keys(workflows).sort(),registrationEntries.map(x=>x.id).sort());
 assert.equal(workflowMode("unknown"),null);assert.equal(workflowMode("shinjo-nd"),null);
 assert.equal(quickKindAllowed("unknown","integrated"),false);
 for(const row of paymentQuickEntries(Date.parse("2026-12-16T00:00:00+09:00")))assert.ok(quickKindAllowed(row.id,row.kind));
 for(const id of ["host","partner","school","gream","united","rizehope","saga","backbone","shinjo-nd"])assert.equal(quickKindAllowed(id,"integrated"),false,id);
});
test("review and restricted routes cannot expose shared payment links",()=>{
 for(const item of Object.values(reviewedWorkflows)){assert.equal(item.review,true);assert.equal(item.publicSharedLink,false);}
 assert.equal(reviewedWorkflows["rizehope-balance"].stage,"balance");
 assert.equal(reviewedWorkflows["shinjo-nd"].stage,"full");
});
