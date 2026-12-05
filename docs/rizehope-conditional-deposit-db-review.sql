-- Review candidate only. Apply to production only after isolated DB tests and explicit migration approval.
-- Preserve the old approved-before-deposit flow, while reserving verified provisional deposits without acceptance.
create or replace function public.rizehope_2027_reconcile_provisional_deposit(
 p_team_name text,p_region text,p_adult_representative text,p_representative_email text,
 p_source_submission_id text,p_source_submitted_at timestamptz,p_session_id text,p_payment_intent_id text,
 p_charge_id text,p_paid_at timestamptz,p_amount_jpy integer,p_currency text,p_livemode boolean,
 p_refunded_amount integer,p_disputed boolean,p_evidence_reference text
) returns uuid language plpgsql security invoker set search_path='' as $body$
declare v public.rizehope_2027_team_entries; v_key text;
begin
 if p_amount_jpy is distinct from 33000 or p_currency is distinct from 'jpy' or p_livemode is distinct from true
    or p_refunded_amount is distinct from 0 or p_disputed is distinct from false
    or coalesce(p_source_submission_id,'') !~ '^[0-9]{8,32}$'
    or coalesce(p_session_id,'') !~ '^cs_live_[A-Za-z0-9_]+$'
    or coalesce(p_payment_intent_id,'') !~ '^pi_[A-Za-z0-9_]+$'
    or coalesce(p_charge_id,'') !~ '^ch_[A-Za-z0-9_]+$'
    or p_paid_at is null or p_paid_at>now()+interval '5 minutes'
    or p_source_submitted_at is null or p_source_submitted_at>now()+interval '5 minutes'
    or coalesce(length(p_evidence_reference),0)<10 then raise exception 'unverified_provisional_payment'; end if;
 -- Caller must have independently checked the Stripe account, current settled charge, original submission and correspondence.
 perform 1 from public.rizehope_2027_capacity where event_key='rizehope_japan_2027' for update;
 if not found then raise exception 'capacity_unavailable'; end if;
 v_key:=pg_catalog.regexp_replace(pg_catalog.lower(pg_catalog.btrim(p_team_name||'|'||p_region)),'[[:space:][:punct:]]+','','g');
 select * into v from public.rizehope_2027_team_entries where source_form_id='263223566035050' and source_submission_id=p_source_submission_id for update;
 if found then
  if v.category<>'japan' or v.team_key is distinct from v_key or v.representative_email is distinct from pg_catalog.lower(pg_catalog.btrim(p_representative_email)) then raise exception 'source_identity_conflict'; end if;
  if v.stripe_deposit_payment_intent_id=p_payment_intent_id and v.stripe_deposit_checkout_session_id=p_session_id and v.deposit_paid_at is not null then return v.id; end if;
  if v.status not in ('inquiry','reviewing','waitlisted') or v.accepted_at is not null or v.deposit_paid_at is not null or v.stripe_deposit_payment_intent_id is not null or (v.stripe_deposit_checkout_session_id is not null and v.stripe_deposit_checkout_session_id<>p_session_id) then raise exception 'existing_entry_requires_review'; end if;
  update public.rizehope_2027_team_entries set status='reviewing',stripe_deposit_checkout_session_id=p_session_id,stripe_deposit_payment_intent_id=p_payment_intent_id,deposit_paid_at=p_paid_at,updated_at=now() where id=v.id returning * into v;
 else
  insert into public.rizehope_2027_team_entries(category,team_name,region,team_key,adult_representative,representative_email,source_form_id,source_submission_id,source_submitted_at,status,stripe_deposit_checkout_session_id,stripe_deposit_payment_intent_id,deposit_paid_at)
  values('japan',pg_catalog.btrim(p_team_name),pg_catalog.btrim(p_region),v_key,pg_catalog.btrim(p_adult_representative),pg_catalog.lower(pg_catalog.btrim(p_representative_email)),'263223566035050',p_source_submission_id,p_source_submitted_at,'reviewing',p_session_id,p_payment_intent_id,p_paid_at) returning * into v;
 end if;
 -- This is historical reconciliation, not a synthetic webhook event or final acceptance.
 insert into public.rizehope_2027_payment_audit(entry_id,action,payment_intent_id,amount_jpy,details)
 values(v.id,'verified_provisional_deposit_reconciled',p_payment_intent_id,p_amount_jpy,pg_catalog.jsonb_build_object('stripe_checkout_session',p_session_id,'stripe_charge',p_charge_id,'evidence_reference',p_evidence_reference,'source_submission_id',p_source_submission_id,'final_acceptance',false));
 return v.id;
end $body$;

revoke all on function public.rizehope_2027_reconcile_provisional_deposit(text,text,text,text,text,timestamptz,text,text,text,timestamptz,integer,text,boolean,integer,boolean,text) from public,anon,authenticated;
grant execute on function public.rizehope_2027_reconcile_provisional_deposit(text,text,text,text,text,timestamptz,text,text,text,timestamptz,integer,text,boolean,integer,boolean,text) to service_role;

-- Keep the existing admin-only approval function and explicitly prevent old-path recharging of a paid review row.
create or replace function public.rizehope_2027_accept_team(p_entry_id uuid,p_terms_version text)
 returns jsonb language plpgsql security definer set search_path='' as $body$
declare v public.rizehope_2027_team_entries; v_max int; v_held int;
begin
 if private.is_global_admin() is distinct from true then raise exception 'forbidden' using errcode='42501'; end if;
 if p_terms_version is null or pg_catalog.char_length(p_terms_version)<5 then raise exception 'terms_version_required'; end if;
 select max_teams into v_max from public.rizehope_2027_capacity where event_key='rizehope_japan_2027' for update;
 if not found then raise exception 'capacity_unavailable'; end if;
 select * into v from public.rizehope_2027_team_entries where id=p_entry_id for update;
 if not found then raise exception 'entry_not_found'; end if;
 if v.status='approved_pending_deposit' then return pg_catalog.to_jsonb(v); end if;
 if v.deposit_paid_at is not null then raise exception 'already_paid_use_prepaid_approval'; end if;
 if v.status not in ('inquiry','reviewing','waitlisted') then raise exception 'invalid_transition'; end if;
 select count(*) into v_held from public.rizehope_2027_team_entries where status in ('approved_pending_deposit','deposit_paid','balance_requested','confirmed') or deposit_paid_at is not null;
 if v_held>=v_max then raise exception 'ten_team_capacity_full'; end if;
 update public.rizehope_2027_team_entries set status='approved_pending_deposit',terms_version=p_terms_version,accepted_at=now(),updated_at=now() where id=p_entry_id returning * into v;
 insert into public.rizehope_2027_payment_audit(entry_id,action,actor,details) values(p_entry_id,'accepted_pending_deposit',auth.uid(),pg_catalog.jsonb_build_object('terms_version',p_terms_version));
 return pg_catalog.to_jsonb(v);
end $body$;

-- Final approval still requires the existing global-admin identity and documentary evidence of final terms.
create or replace function public.rizehope_2027_accept_prepaid_team(p_entry_id uuid,p_terms_version text,p_evidence_reference text)
 returns jsonb language plpgsql security definer set search_path='' as $body$
declare v public.rizehope_2027_team_entries; v_max int; v_held int;
begin
 if private.is_global_admin() is distinct from true then raise exception 'forbidden' using errcode='42501'; end if;
 if coalesce(length(p_terms_version),0)<5 or coalesce(length(p_evidence_reference),0)<10 then raise exception 'documented_final_consent_required'; end if;
 select max_teams into v_max from public.rizehope_2027_capacity where event_key='rizehope_japan_2027' for update;
 if not found then raise exception 'capacity_unavailable'; end if;
 select * into v from public.rizehope_2027_team_entries where id=p_entry_id for update;
 if not found then raise exception 'entry_not_found'; end if;
 if v.status='deposit_paid' and v.accepted_at is not null and v.terms_version=p_terms_version then return pg_catalog.to_jsonb(v); end if;
 if v.category<>'japan' or v.status not in ('reviewing','waitlisted') or v.deposit_paid_at is null or v.stripe_deposit_payment_intent_id is null or v.accepted_at is not null then raise exception 'prepaid_review_required'; end if;
 select count(*) into v_held from public.rizehope_2027_team_entries where id<>p_entry_id and (status in ('approved_pending_deposit','deposit_paid','balance_requested','confirmed') or deposit_paid_at is not null);
 if v_held>=v_max then raise exception 'ten_team_capacity_full'; end if;
 update public.rizehope_2027_team_entries set status='deposit_paid',terms_version=p_terms_version,terms_accepted_at=now(),accepted_at=now(),updated_at=now() where id=p_entry_id returning * into v;
 insert into public.rizehope_2027_payment_audit(entry_id,action,actor,details) values(p_entry_id,'accepted_after_provisional_deposit',auth.uid(),pg_catalog.jsonb_build_object('terms_version',p_terms_version,'evidence_reference',p_evidence_reference));
 return pg_catalog.to_jsonb(v);
end $body$;
revoke all on function public.rizehope_2027_accept_prepaid_team(uuid,text,text) from public,anon;
grant execute on function public.rizehope_2027_accept_prepaid_team(uuid,text,text) to authenticated;
