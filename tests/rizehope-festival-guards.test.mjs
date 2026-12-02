import test from "node:test";
import assert from "node:assert/strict";
import {planGuardianInvitations,mediaAllowed,photoDownloadAllowed} from "../lib/rizehope-festival-guards.mjs";
const team={entryId:"team-1",acceptedAt:"2027-01-01",termsVerified:true};
const row={playerId:"player-1",teamEntryId:"team-1",guardianEmail:"guardian@example.invalid",eligibilityVerified:true,contactPermissionVerified:true,permissionEvidence:"fixture"};
test("invite planning requires team approval and permission",()=>{
 assert.equal(planGuardianInvitations({team:{...team,acceptedAt:null},roster:[row],emailReady:true}).ready.length,0);
 assert.equal(planGuardianInvitations({team,roster:[{...row,contactPermissionVerified:false}],emailReady:true}).ready.length,0);
 assert.equal(planGuardianInvitations({team,roster:[row]}).ready.length,0);
});
test("siblings remain separate; retries and duplicate player IDs are held",()=>{
 const r=planGuardianInvitations({team,roster:[row,{...row,playerId:"player-2"}],emailReady:true});
 assert.equal(r.ready.length,2); assert.notEqual(r.ready[0].key,r.ready[1].key);
 assert.equal(planGuardianInvitations({team,roster:[row],alreadyDelivered:[r.ready[0].key],emailReady:true}).ready.length,0);
 assert.equal(planGuardianInvitations({team,roster:[row,row],emailReady:true}).ready.length,0);
});
const consent={playerId:"player-1",scope:"guardian_sale",guardianVerified:true,granted:true,evidenceRef:"fixture",effectiveFrom:"2026-01-01"};
test("all visible players require separate current consent",()=>{
 assert.equal(mediaAllowed({subjects:["player-1"],scope:"guardian_sale",consents:[consent]}),true);
 assert.equal(mediaAllowed({subjects:["player-1","unknown"],scope:"guardian_sale",consents:[consent]}),false);
 assert.equal(mediaAllowed({subjects:["player-1"],scope:"publicity",consents:[consent]}),false);
 assert.equal(mediaAllowed({subjects:["player-1"],scope:"guardian_sale",consents:[{...consent,revokedAt:"2026-02-01"}]}),false);
});
test("download requires verified paid order and buyer entitlement",()=>{
 const input={buyerId:"adult-1",asset:{id:"photo-1",privateStorage:true,reviewed:true,authorizedBuyerIds:["adult-1"]},order:{buyerId:"adult-1",assetIds:["photo-1"],paymentVerified:true,status:"paid",refunded:false,disputed:false},subjects:["player-1"],consents:[consent]};
 assert.equal(photoDownloadAllowed(input),true);
 assert.equal(photoDownloadAllowed({...input,buyerId:"another-adult"}),false);
 assert.equal(photoDownloadAllowed({...input,order:{...input.order,refunded:true}}),false);
 assert.equal(photoDownloadAllowed({...input,asset:{...input.asset,privateStorage:false}}),false);
});
