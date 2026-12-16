"use server";
import {redirect} from "next/navigation";
import {revalidatePath} from "next/cache";
import {ownerDb,issueDeposit,diagnoseDeposit,FORM,PATH,TOTAL,DEPOSIT,BALANCE} from "@/lib/rizehope-individual-ops";
function value(f:FormData,k:string,max=250){const v=f.get(k);if(typeof v!=="string"||!v.trim()||v.length>max)throw Error("invalid_input");return v.trim();}
function confirmed(f:FormData,k:string){if(f.get(k)!=="yes")throw Error("confirmation_required");}
function uuid(f:FormData,k:string){const x=value(f,k,36);if(!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(x))throw Error("invalid_id");return x;}
const allowed=new Set(["青森県","岩手県","宮城県","秋田県","山形県","福島県"]);
export async function operate(f:FormData){
 const {db,user}=await ownerDb();
 let result="ok";
 try{
  const op=value(f,"op",30);
  if(op==="import"){
   confirmed(f,"source_verified");
   const region=value(f,"region",10);if(!allowed.has(region))throw Error("region_ineligible");
   const id=value(f,"submission",32),email=value(f,"email",250),when=value(f,"submitted_at",40);
   if(!/^\d{15,25}$/.test(id)||!/^\S+@[^\s@]+\.[^\s@]+$/.test(email)||!Number.isFinite(Date.parse(when))||!/(Z|[+-]\d\d:\d\d)$/.test(when))throw Error("invalid_source");
   const out=await db.rpc("rizehope_2027_united_import_interest",{p_form_id:FORM,p_submission_id:id,p_submitted_at:new Date(when).toISOString(),p_guardian_name:value(f,"guardian",100),p_guardian_email:email,p_region:region});
   if(out.error)throw Error("import_failed");
  }else if(op==="team"){
   confirmed(f,"team_verified");
   const evidence=value(f,"evidence",160),version=value(f,"terms",80);
   if(evidence.length<12||version.length<5)throw Error("evidence_required");
   const {data:existing,error:ee}=await db.from("rizehope_2027_team_entries").select("id,status,source_submission_id").eq("category","united");
   if(ee||!existing)throw Error("team_lookup_failed");
   if(existing.length>1)throw Error("team_duplicate_review");
   let id=existing[0]?.id;
   if(id&&existing[0].source_submission_id!==evidence)throw Error("existing_team_review");
   if(!id){
    const out=await db.rpc("rizehope_2027_import_entry",{p_category:"united",p_team_name:"RBA UNITED",p_region:"宮城県",p_adult_representative:value(f,"representative",100),p_representative_email:user.email!,p_source_form_id:"internal_RBA_owner_approval",p_source_submission_id:evidence,p_source_submitted_at:new Date().toISOString()});
    if(out.error||typeof out.data!=="string")throw Error("team_import_failed");id=out.data;
   }
   const out=await db.rpc("rizehope_2027_accept_team",{p_entry_id:id,p_terms_version:version});
   if(out.error)throw Error("team_accept_failed");
  }else if(op==="select"){
   confirmed(f,"eligibility_verified");confirmed(f,"safety_verified");
   const version=value(f,"terms",80);if(version.length<5)throw Error("terms_required");
   const player=uuid(f,"player"),team=uuid(f,"team");
   const out=await db.rpc("rizehope_2027_united_select_player",{p_player_id:player,p_team_entry_id:team,p_terms_version:version,p_total_jpy:TOTAL,p_deposit_jpy:DEPOSIT,p_balance_jpy:BALANCE});
   if(out.error)throw Error("selection_failed");
  }else if(op==="consent"){
   confirmed(f,"written_consent");
   const evidence=value(f,"evidence",200);if(evidence.length<10)throw Error("evidence_required");
   const out=await db.rpc("rizehope_2027_united_record_guardian_terms",{p_player_id:uuid(f,"player"),p_terms_version:value(f,"terms",80),p_evidence_reference:evidence});
   if(out.error)throw Error("consent_failed");
  }else if(op==="diagnose"){
   await diagnoseDeposit();result="diagnostic_ready";
  }else if(op==="issue"){
   confirmed(f,"duplicates_verified");confirmed(f,"issue_approved");
   await issueDeposit(uuid(f,"player"));
  }else throw Error("invalid_operation");
 }catch(e){const reason=e instanceof Error?e.message:"unknown";
  // No provider errors, credentials, personal data or payment URL in query strings.
  const safe=new Set(["invalid_input","confirmation_required","invalid_id","region_ineligible","invalid_source","import_failed","evidence_required","team_lookup_failed","team_duplicate_review","existing_team_review","team_import_failed","team_accept_failed","terms_required","selection_failed","consent_failed","missing_player","eligibility_gate","team_gate","release_gate","webhook_gate","stripe_account","price_gate","prior_checkout_review","incomplete_reconciliation","existing_session_review","checkout_mismatch","claim_review"]);
  result=safe.has(reason)||reason==="stripe_config"||/^provider_(account|webhook|price|history|line_items|create)_(permission|limit|request|remote|unknown)$/.test(reason)?reason:"operation_review";
 }
 revalidatePath(PATH);
 redirect(PATH+"?result="+encodeURIComponent(result));
}
