-- Isolated CI only: exact schema/function definitions extracted read-only from production 2026-12-16.
-- No production data or credentials. Synthetic auth.uid uses local fixture identity only.
\set ON_ERROR_STOP on
BEGIN;
create schema if not exists private;
create schema if not exists auth;
create type public.rba_role as enum ('admin','parent','coach','player');
create table public.profiles(id uuid primary key,role public.rba_role not null);
create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('rba.ci_uid',true),'')::uuid $$;
grant usage on schema auth,private to authenticated,service_role;
insert into public.profiles values('00000000-0000-4000-8000-000000000001','admin'),('00000000-0000-4000-8000-000000000002','parent');
CREATE TABLE public.rizehope_2027_capacity (event_key text NOT NULL, max_teams smallint DEFAULT 10 NOT NULL, updated_at timestamp with time zone DEFAULT now() NOT NULL, CONSTRAINT rizehope_2027_capacity_event_key_check CHECK ((event_key = 'rizehope_japan_2027'::text)), CONSTRAINT rizehope_2027_capacity_max_teams_check CHECK ((max_teams = 10)), CONSTRAINT rizehope_2027_capacity_pkey PRIMARY KEY (event_key));
ALTER TABLE public.rizehope_2027_capacity ENABLE ROW LEVEL SECURITY;
GRANT SELECT ON public.rizehope_2027_capacity TO authenticated;
GRANT ALL ON public.rizehope_2027_capacity TO service_role;
CREATE TABLE public.rizehope_2027_team_entries (id uuid DEFAULT gen_random_uuid() NOT NULL, event_key text DEFAULT 'rizehope_japan_2027'::text NOT NULL, category text NOT NULL, team_name text NOT NULL, region text NOT NULL, team_key text NOT NULL, adult_representative text NOT NULL, representative_email text NOT NULL, source_form_id text NOT NULL, source_submission_id text NOT NULL, source_submitted_at timestamp with time zone NOT NULL, status text DEFAULT 'inquiry'::text NOT NULL, terms_version text, terms_accepted_at timestamp with time zone, stripe_deposit_checkout_session_id text, stripe_deposit_payment_intent_id text, stripe_balance_checkout_session_id text, stripe_balance_payment_intent_id text, deposit_paid_at timestamp with time zone, balance_paid_at timestamp with time zone, accepted_at timestamp with time zone, updated_at timestamp with time zone DEFAULT now() NOT NULL, created_at timestamp with time zone DEFAULT now() NOT NULL, CONSTRAINT rizehope_2027_team_entries_adult_representative_check CHECK (((char_length(adult_representative) >= 2) AND (char_length(adult_representative) <= 160))), CONSTRAINT rizehope_2027_team_entries_category_check CHECK ((category = ANY (ARRAY['japan'::text, 'overseas'::text, 'united'::text]))), CONSTRAINT rizehope_2027_team_entries_check CHECK (((deposit_paid_at IS NULL) OR (stripe_deposit_payment_intent_id IS NOT NULL))), CONSTRAINT rizehope_2027_team_entries_check1 CHECK (((balance_paid_at IS NULL) OR ((deposit_paid_at IS NOT NULL) AND (stripe_balance_payment_intent_id IS NOT NULL)))), CONSTRAINT rizehope_2027_team_entries_event_key_category_team_key_key UNIQUE (event_key, category, team_key), CONSTRAINT rizehope_2027_team_entries_event_key_check CHECK ((event_key = 'rizehope_japan_2027'::text)), CONSTRAINT rizehope_2027_team_entries_pkey PRIMARY KEY (id), CONSTRAINT rizehope_2027_team_entries_region_check CHECK (((char_length(region) >= 1) AND (char_length(region) <= 120))), CONSTRAINT rizehope_2027_team_entries_representative_email_check CHECK (((char_length(representative_email) >= 4) AND (char_length(representative_email) <= 250))), CONSTRAINT rizehope_2027_team_entries_source_form_id_source_submission_key UNIQUE (source_form_id, source_submission_id), CONSTRAINT rizehope_2027_team_entries_status_check CHECK ((status = ANY (ARRAY['inquiry'::text, 'reviewing'::text, 'waitlisted'::text, 'approved_pending_deposit'::text, 'deposit_paid'::text, 'balance_requested'::text, 'confirmed'::text, 'declined'::text, 'withdrawn'::text, 'cancelled'::text]))), CONSTRAINT rizehope_2027_team_entries_stripe_balance_checkout_session__key UNIQUE (stripe_balance_checkout_session_id), CONSTRAINT rizehope_2027_team_entries_stripe_balance_payment_intent_id_key UNIQUE (stripe_balance_payment_intent_id), CONSTRAINT rizehope_2027_team_entries_stripe_deposit_checkout_session__key UNIQUE (stripe_deposit_checkout_session_id), CONSTRAINT rizehope_2027_team_entries_stripe_deposit_payment_intent_id_key UNIQUE (stripe_deposit_payment_intent_id), CONSTRAINT rizehope_2027_team_entries_team_key_check CHECK (((char_length(team_key) >= 2) AND (char_length(team_key) <= 280))), CONSTRAINT rizehope_2027_team_entries_team_name_check CHECK (((char_length(team_name) >= 2) AND (char_length(team_name) <= 160))));
ALTER TABLE public.rizehope_2027_team_entries ENABLE ROW LEVEL SECURITY;
GRANT SELECT ON public.rizehope_2027_team_entries TO authenticated;
GRANT ALL ON public.rizehope_2027_team_entries TO service_role;
CREATE TABLE public.rizehope_2027_payment_audit (id bigint GENERATED ALWAYS AS IDENTITY NOT NULL, entry_id uuid NOT NULL, action text NOT NULL, actor uuid, stripe_event_id text, payment_intent_id text, amount_jpy integer, details jsonb DEFAULT '{}'::jsonb NOT NULL, created_at timestamp with time zone DEFAULT now() NOT NULL, CONSTRAINT rizehope_2027_payment_audit_entry_id_fkey FOREIGN KEY (entry_id) REFERENCES rizehope_2027_team_entries(id), CONSTRAINT rizehope_2027_payment_audit_pkey PRIMARY KEY (id), CONSTRAINT rizehope_2027_payment_audit_stripe_event_id_key UNIQUE (stripe_event_id));
ALTER TABLE public.rizehope_2027_payment_audit ENABLE ROW LEVEL SECURITY;
GRANT SELECT ON public.rizehope_2027_payment_audit TO authenticated;
GRANT ALL ON public.rizehope_2027_payment_audit TO service_role;
CREATE TABLE public.rizehope_2027_united_players (id uuid DEFAULT gen_random_uuid() NOT NULL, event_key text DEFAULT 'rizehope_japan_2027'::text NOT NULL, team_entry_id uuid, guardian_name text NOT NULL, guardian_email text NOT NULL, region text NOT NULL, source_form_id text NOT NULL, source_submission_id text NOT NULL, source_submitted_at timestamp with time zone NOT NULL, status text DEFAULT 'interest'::text NOT NULL, terms_version text, terms_evidence_reference text, terms_accepted_at timestamp with time zone, total_jpy integer, deposit_jpy integer, balance_jpy integer, stripe_deposit_checkout_session_id text, stripe_balance_checkout_session_id text, stripe_deposit_payment_intent_id text, stripe_balance_payment_intent_id text, deposit_paid_at timestamp with time zone, balance_paid_at timestamp with time zone, created_at timestamp with time zone DEFAULT now() NOT NULL, updated_at timestamp with time zone DEFAULT now() NOT NULL, final_approved_at timestamp with time zone, final_approval_evidence text, balance_due_at timestamp with time zone, CONSTRAINT rizehope_2027_united_players_check CHECK ((((total_jpy IS NULL) AND (deposit_jpy IS NULL) AND (balance_jpy IS NULL)) OR ((total_jpy > 0) AND (deposit_jpy > 0) AND (balance_jpy > 0) AND ((deposit_jpy + balance_jpy) = total_jpy)))), CONSTRAINT rizehope_2027_united_players_check1 CHECK (((deposit_paid_at IS NULL) OR (stripe_deposit_payment_intent_id IS NOT NULL))), CONSTRAINT rizehope_2027_united_players_check2 CHECK (((balance_paid_at IS NULL) OR ((deposit_paid_at IS NOT NULL) AND (stripe_balance_payment_intent_id IS NOT NULL)))), CONSTRAINT rizehope_2027_united_players_event_key_check CHECK ((event_key = 'rizehope_japan_2027'::text)), CONSTRAINT rizehope_2027_united_players_guardian_email_check CHECK (((char_length(guardian_email) >= 4) AND (char_length(guardian_email) <= 250))), CONSTRAINT rizehope_2027_united_players_guardian_name_check CHECK (((char_length(guardian_name) >= 2) AND (char_length(guardian_name) <= 160))), CONSTRAINT rizehope_2027_united_players_pkey PRIMARY KEY (id), CONSTRAINT rizehope_2027_united_players_region_check CHECK (((char_length(region) >= 1) AND (char_length(region) <= 120))), CONSTRAINT rizehope_2027_united_players_source_form_id_check CHECK ((source_form_id = ANY (ARRAY['263221266794057'::text, '263243952545057'::text]))), CONSTRAINT rizehope_2027_united_players_source_form_id_source_submissi_key UNIQUE (source_form_id, source_submission_id), CONSTRAINT rizehope_2027_united_players_status_check CHECK ((status = ANY (ARRAY['interest'::text, 'reviewing'::text, 'selected'::text, 'approved_pending_deposit'::text, 'deposit_paid'::text, 'balance_requested'::text, 'confirmed'::text, 'declined'::text, 'withdrawn'::text, 'cancelled'::text]))), CONSTRAINT rizehope_2027_united_players_stripe_balance_checkout_sessio_key UNIQUE (stripe_balance_checkout_session_id), CONSTRAINT rizehope_2027_united_players_stripe_balance_payment_intent__key UNIQUE (stripe_balance_payment_intent_id), CONSTRAINT rizehope_2027_united_players_stripe_deposit_checkout_sessio_key UNIQUE (stripe_deposit_checkout_session_id), CONSTRAINT rizehope_2027_united_players_stripe_deposit_payment_intent__key UNIQUE (stripe_deposit_payment_intent_id), CONSTRAINT rizehope_2027_united_players_team_entry_id_fkey FOREIGN KEY (team_entry_id) REFERENCES rizehope_2027_team_entries(id), CONSTRAINT rizehope_united_final_approval_complete CHECK ((((final_approved_at IS NULL) AND (final_approval_evidence IS NULL) AND (balance_due_at IS NULL)) OR ((final_approved_at IS NOT NULL) AND (final_approval_evidence IS NOT NULL) AND (balance_due_at IS NOT NULL) AND (length(final_approval_evidence) >= 10) AND (balance_due_at > final_approved_at)))));
ALTER TABLE public.rizehope_2027_united_players ENABLE ROW LEVEL SECURITY;
GRANT SELECT ON public.rizehope_2027_united_players TO authenticated;
GRANT ALL ON public.rizehope_2027_united_players TO service_role;
CREATE TABLE public.rizehope_2027_united_payment_audit (id bigint GENERATED ALWAYS AS IDENTITY NOT NULL, player_entry_id uuid NOT NULL, action text NOT NULL, actor uuid, stripe_event_id text, payment_intent_id text, amount_jpy integer, details jsonb DEFAULT '{}'::jsonb NOT NULL, created_at timestamp with time zone DEFAULT now() NOT NULL, CONSTRAINT rizehope_2027_united_payment_audit_pkey PRIMARY KEY (id), CONSTRAINT rizehope_2027_united_payment_audit_player_entry_id_fkey FOREIGN KEY (player_entry_id) REFERENCES rizehope_2027_united_players(id), CONSTRAINT rizehope_2027_united_payment_audit_stripe_event_id_key UNIQUE (stripe_event_id));
ALTER TABLE public.rizehope_2027_united_payment_audit ENABLE ROW LEVEL SECURITY;
GRANT SELECT ON public.rizehope_2027_united_payment_audit TO authenticated;
GRANT ALL ON public.rizehope_2027_united_payment_audit TO service_role;
CREATE OR REPLACE FUNCTION private.is_global_admin()
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
  select exists (
    select 1 from public.profiles p
    where p.id = (select auth.uid()) and p.role = 'admin'::public.rba_role
  );
$function$;
CREATE OR REPLACE FUNCTION public.rizehope_2027_accept_prepaid_team(p_entry_id uuid, p_terms_version text, p_evidence_reference text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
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
end $function$;
CREATE OR REPLACE FUNCTION public.rizehope_2027_accept_team(p_entry_id uuid, p_terms_version text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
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
end $function$;
CREATE OR REPLACE FUNCTION public.rizehope_2027_import_entry(p_category text, p_team_name text, p_region text, p_adult_representative text, p_representative_email text, p_source_form_id text, p_source_submission_id text, p_source_submitted_at timestamp with time zone)
 RETURNS uuid
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare
  v_id uuid;
  v_key text;
begin
  if not private.is_global_admin() then raise exception 'forbidden' using errcode='42501'; end if;
  if p_category not in ('japan','overseas','united') then raise exception 'invalid_category'; end if;
  if p_source_submitted_at is null or p_source_submitted_at > now() + interval '5 minutes' then raise exception 'invalid_submission_time'; end if;
  if p_source_form_id is null or char_length(p_source_form_id) < 8 or
     p_source_submission_id is null or char_length(p_source_submission_id) < 8 then
    raise exception 'missing_original_form_reference';
  end if;
  v_key := pg_catalog.regexp_replace(pg_catalog.lower(pg_catalog.btrim(p_team_name || '|' || p_region)),
                                       '[[:space:][:punct:]]+', '', 'g');
  insert into public.rizehope_2027_team_entries(
    category,team_name,region,team_key,adult_representative,representative_email,
    source_form_id,source_submission_id,source_submitted_at
  ) values (
    p_category,pg_catalog.btrim(p_team_name),pg_catalog.btrim(p_region),v_key,
    pg_catalog.btrim(p_adult_representative),pg_catalog.lower(pg_catalog.btrim(p_representative_email)),
    p_source_form_id,p_source_submission_id,p_source_submitted_at
  )
  on conflict (source_form_id,source_submission_id) do nothing
  returning id into v_id;
  if v_id is null then
    select id into v_id from public.rizehope_2027_team_entries
      where source_form_id=p_source_form_id and source_submission_id=p_source_submission_id;
  end if;
  return v_id;
end $function$;
CREATE OR REPLACE FUNCTION public.rizehope_2027_reconcile_provisional_deposit(p_team_name text, p_region text, p_adult_representative text, p_representative_email text, p_source_submission_id text, p_source_submitted_at timestamp with time zone, p_session_id text, p_payment_intent_id text, p_charge_id text, p_paid_at timestamp with time zone, p_amount_jpy integer, p_currency text, p_livemode boolean, p_refunded_amount integer, p_disputed boolean, p_evidence_reference text)
 RETURNS uuid
 LANGUAGE plpgsql
 SET search_path TO ''
AS $function$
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
end $function$;
CREATE OR REPLACE FUNCTION public.rizehope_2027_record_checkout_session(p_entry_id uuid, p_stage text, p_session_id text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare v_entry public.rizehope_2027_team_entries;
begin
  if not private.is_global_admin() then raise exception 'forbidden' using errcode='42501'; end if;
  if coalesce(p_stage,'') not in ('deposit','balance') or
    coalesce(pg_catalog.length(p_session_id),0) < 5 then
    raise exception 'invalid_checkout_session';
  end if;
  select * into v_entry from public.rizehope_2027_team_entries where id=p_entry_id for update;
  if not found or v_entry.category <> 'japan' or v_entry.terms_accepted_at is null then
    raise exception 'team_not_approved_or_terms_not_accepted';
  end if;
  if p_stage='deposit' then
    if v_entry.status <> 'approved_pending_deposit' then raise exception 'not_awaiting_deposit'; end if;
    if v_entry.stripe_deposit_checkout_session_id is not null then
      if v_entry.stripe_deposit_checkout_session_id=p_session_id then
        return pg_catalog.to_jsonb(v_entry);
      end if;
      raise exception 'existing_deposit_checkout_requires_stripe_reconciliation';
    end if;
    update public.rizehope_2027_team_entries
      set stripe_deposit_checkout_session_id=p_session_id,updated_at=now()
      where id=p_entry_id returning * into v_entry;
  else
    if v_entry.status not in ('deposit_paid','balance_requested') then
      raise exception 'deposit_not_paid_or_balance_not_due';
    end if;
    if v_entry.stripe_balance_checkout_session_id is not null then
      if v_entry.stripe_balance_checkout_session_id=p_session_id then
        return pg_catalog.to_jsonb(v_entry);
      end if;
      raise exception 'existing_balance_checkout_requires_stripe_reconciliation';
    end if;
    update public.rizehope_2027_team_entries
      set stripe_balance_checkout_session_id=p_session_id,status='balance_requested',
          updated_at=now()
      where id=p_entry_id returning * into v_entry;
  end if;
  insert into public.rizehope_2027_payment_audit(entry_id,action,actor,details)
    values(p_entry_id,'checkout_created_'||p_stage,auth.uid(),
      pg_catalog.jsonb_build_object('session_id',p_session_id));
  return pg_catalog.to_jsonb(v_entry);
end $function$;
CREATE OR REPLACE FUNCTION public.rizehope_2027_record_terms_acceptance(p_entry_id uuid, p_terms_version text, p_evidence_reference text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare v_entry public.rizehope_2027_team_entries;
begin
  if not private.is_global_admin() then raise exception 'forbidden' using errcode='42501'; end if;
  if coalesce(pg_catalog.length(p_terms_version),0) < 5 or
     coalesce(pg_catalog.length(p_evidence_reference),0) < 10 then
    raise exception 'documented_consent_evidence_required';
  end if;
  select * into v_entry from public.rizehope_2027_team_entries where id=p_entry_id for update;
  if not found or v_entry.status <> 'approved_pending_deposit' or
     v_entry.terms_version is distinct from p_terms_version then
    raise exception 'unapproved_or_terms_mismatch';
  end if;
  if v_entry.terms_accepted_at is not null then
    return pg_catalog.to_jsonb(v_entry);
  end if;
  update public.rizehope_2027_team_entries
    set terms_accepted_at=now(),updated_at=now()
    where id=p_entry_id returning * into v_entry;
  insert into public.rizehope_2027_payment_audit(entry_id,action,actor,details)
    values(p_entry_id,'representative_terms_acceptance_evidence',
           auth.uid(),pg_catalog.jsonb_build_object(
             'terms_version',p_terms_version,'evidence_reference',p_evidence_reference));
  return pg_catalog.to_jsonb(v_entry);
end $function$;
CREATE OR REPLACE FUNCTION public.rizehope_2027_record_verified_payment(p_entry_id uuid, p_stage text, p_session_id text, p_payment_intent_id text, p_stripe_event_id text, p_amount_jpy integer, p_currency text, p_livemode boolean)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare
  v_entry public.rizehope_2027_team_entries;
  v_existing public.rizehope_2027_payment_audit;
begin
  -- EXECUTE is granted only to service_role; security definer runs as its owner.
  if p_livemode is distinct from true or p_amount_jpy is distinct from 33000 or
     coalesce(pg_catalog.lower(p_currency),'') <> 'jpy' or
     coalesce(p_stage,'') not in ('deposit','balance') or
     coalesce(pg_catalog.length(p_session_id),0) < 5 or
     coalesce(pg_catalog.length(p_payment_intent_id),0) < 5 or
     coalesce(pg_catalog.length(p_stripe_event_id),0) < 5 then
    raise exception 'unverified_payment_payload';
  end if;
  select * into v_existing from public.rizehope_2027_payment_audit
    where stripe_event_id=p_stripe_event_id;
  if found then
    if v_existing.entry_id <> p_entry_id then raise exception 'reused_event_for_another_team'; end if;
    select * into v_entry from public.rizehope_2027_team_entries where id=p_entry_id;
    return pg_catalog.to_jsonb(v_entry);
  end if;
  select * into v_entry from public.rizehope_2027_team_entries where id=p_entry_id for update;
  if not found or v_entry.category <> 'japan' then raise exception 'domestic_entry_not_found'; end if;
  if p_stage='deposit' then
    if v_entry.status<>'approved_pending_deposit' or v_entry.stripe_deposit_payment_intent_id is not null then
      raise exception 'deposit_not_expected';
    end if;
    update public.rizehope_2027_team_entries
      set stripe_deposit_checkout_session_id=p_session_id,
          stripe_deposit_payment_intent_id=p_payment_intent_id,
          deposit_paid_at=now(),status='deposit_paid',updated_at=now()
      where id=p_entry_id returning * into v_entry;
  else
    if v_entry.status not in ('deposit_paid','balance_requested') or
       v_entry.stripe_balance_payment_intent_id is not null then
      raise exception 'balance_not_expected';
    end if;
    update public.rizehope_2027_team_entries
      set stripe_balance_checkout_session_id=p_session_id,
          stripe_balance_payment_intent_id=p_payment_intent_id,
          balance_paid_at=now(),status='confirmed',updated_at=now()
      where id=p_entry_id returning * into v_entry;
  end if;
  insert into public.rizehope_2027_payment_audit
    (entry_id,action,stripe_event_id,payment_intent_id,amount_jpy,details)
    values(p_entry_id,'stripe_'||p_stage||'_paid',p_stripe_event_id,
           p_payment_intent_id,p_amount_jpy,
           pg_catalog.jsonb_build_object('stripe_checkout_session',p_session_id));
  return pg_catalog.to_jsonb(v_entry);
end $function$;
CREATE OR REPLACE FUNCTION public.rizehope_2027_united_approve_balance(p_player_id uuid, p_evidence text, p_due timestamp with time zone)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
 DECLARE v public.rizehope_2027_united_players;
 BEGIN
 IF private.is_global_admin() IS DISTINCT FROM TRUE THEN RAISE EXCEPTION 'forbidden' USING ERRCODE='42501'; END IF;
 IF coalesce(length(btrim(p_evidence)),0)<10 OR p_due IS NULL OR p_due<=now() THEN RAISE EXCEPTION 'documented_final_approval_and_due_date_required'; END IF;
 SELECT * INTO v FROM public.rizehope_2027_united_players WHERE id=p_player_id FOR UPDATE;
 IF NOT FOUND OR v.status<>'deposit_paid' OR v.deposit_paid_at IS NULL OR v.stripe_deposit_payment_intent_id IS NULL OR v.terms_accepted_at IS NULL OR v.final_approved_at IS NOT NULL OR v.stripe_balance_checkout_session_id IS NOT NULL THEN RAISE EXCEPTION 'deposit_or_approval_state_invalid'; END IF;
 UPDATE public.rizehope_2027_united_players SET final_approved_at=now(),final_approval_evidence=btrim(p_evidence),balance_due_at=p_due,updated_at=now() WHERE id=p_player_id RETURNING * INTO v;
 INSERT INTO public.rizehope_2027_united_payment_audit(player_entry_id,action,actor,details) VALUES(p_player_id,'final_approval_balance_authorized',auth.uid(),jsonb_build_object('evidence_reference',btrim(p_evidence),'due_at',p_due,'terms_version',v.terms_version));
 RETURN to_jsonb(v);
 END $function$;
CREATE OR REPLACE FUNCTION public.rizehope_2027_united_claim_checkout(p_player_id uuid, p_stage text, p_session_id text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare v_player public.rizehope_2027_united_players;
begin
 if private.is_global_admin() is distinct from true then raise exception 'forbidden' using errcode='42501'; end if;
 if coalesce(p_stage,'') not in ('deposit','balance') or coalesce(pg_catalog.length(p_session_id),0)<5 then
   raise exception 'invalid_checkout_claim';
 end if;
 select * into v_player from public.rizehope_2027_united_players
  where id=p_player_id for update;
 if not found or v_player.terms_accepted_at is null or v_player.team_entry_id is null then
   raise exception 'unaccepted_guardian_or_missing_team';
 end if;
 if p_stage='deposit' then
   if v_player.status<>'approved_pending_deposit' or
      v_player.stripe_deposit_checkout_session_id is not null then
     raise exception 'deposit_not_due_or_checkout_exists';
   end if;
   update public.rizehope_2027_united_players
    set stripe_deposit_checkout_session_id=p_session_id,updated_at=now()
    where id=p_player_id returning * into v_player;
 else
   if v_player.final_approved_at is null or v_player.final_approval_evidence is null or v_player.balance_due_at is null or v_player.balance_due_at<=now() then
     raise exception 'documented_final_approval_and_due_date_required';
   end if;
   if v_player.status not in ('deposit_paid','balance_requested') or
      v_player.stripe_balance_checkout_session_id is not null then
     raise exception 'balance_not_due_or_checkout_exists';
   end if;
   update public.rizehope_2027_united_players
    set stripe_balance_checkout_session_id=p_session_id,
        status='balance_requested',updated_at=now()
    where id=p_player_id returning * into v_player;
 end if;
 insert into public.rizehope_2027_united_payment_audit
  (player_entry_id,action,actor,details)
  values(p_player_id,'checkout_issued_'||p_stage,auth.uid(),
         pg_catalog.jsonb_build_object('checkout_session_id',p_session_id));
 return pg_catalog.to_jsonb(v_player);
end $function$;
CREATE OR REPLACE FUNCTION public.rizehope_2027_united_import_interest(p_form_id text, p_submission_id text, p_submitted_at timestamp with time zone, p_guardian_name text, p_guardian_email text, p_region text)
 RETURNS uuid
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare v_id uuid;
begin
 if private.is_global_admin() is distinct from true then raise exception 'forbidden' using errcode='42501'; end if;
 if coalesce(p_form_id,'') not in ('263221266794057','263243952545057') or
    coalesce(pg_catalog.length(p_submission_id),0)<8 or
    p_submitted_at is null or p_submitted_at>now()+interval '5 minutes' then
    raise exception 'invalid_source';
 end if;
 if pg_catalog.length(pg_catalog.btrim(p_guardian_name))<2 or
    pg_catalog.length(pg_catalog.btrim(p_guardian_email))<4 or
    pg_catalog.length(pg_catalog.btrim(p_region))<1 then
    raise exception 'missing_guardian_info';
 end if;
 insert into public.rizehope_2027_united_players (
  source_form_id,source_submission_id,source_submitted_at,guardian_name,guardian_email,region
 ) values (
  p_form_id,p_submission_id,p_submitted_at,
  pg_catalog.btrim(p_guardian_name),pg_catalog.lower(pg_catalog.btrim(p_guardian_email)),
  pg_catalog.btrim(p_region)
 ) on conflict (source_form_id,source_submission_id) do nothing returning id into v_id;
 if v_id is null then
  select id into v_id from public.rizehope_2027_united_players
   where source_form_id=p_form_id and source_submission_id=p_submission_id;
 end if;
 return v_id;
end $function$;
CREATE OR REPLACE FUNCTION public.rizehope_2027_united_record_guardian_terms(p_player_id uuid, p_terms_version text, p_evidence_reference text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare v_player public.rizehope_2027_united_players;
begin
 if not private.is_global_admin() then raise exception 'forbidden' using errcode='42501'; end if;
 if coalesce(pg_catalog.length(p_evidence_reference),0)<10 then
   raise exception 'documentary_guardian_consent_required';
 end if;
 select * into v_player from public.rizehope_2027_united_players
  where id=p_player_id for update;
 if not found or v_player.status<>'selected' or
    v_player.terms_version is distinct from p_terms_version then
   raise exception 'selection_or_terms_mismatch';
 end if;
 update public.rizehope_2027_united_players
  set status='approved_pending_deposit',terms_evidence_reference=p_evidence_reference,
      terms_accepted_at=now(),updated_at=now()
  where id=p_player_id returning * into v_player;
 insert into public.rizehope_2027_united_payment_audit
  (player_entry_id,action,actor,details) values
  (p_player_id,'guardian_written_terms_accepted',auth.uid(),
   pg_catalog.jsonb_build_object('terms_version',p_terms_version,
                                 'evidence_reference',p_evidence_reference));
 return pg_catalog.to_jsonb(v_player);
end $function$;
CREATE OR REPLACE FUNCTION public.rizehope_2027_united_record_verified_payment(p_player_id uuid, p_stage text, p_session_id text, p_payment_intent_id text, p_stripe_event_id text, p_amount_jpy integer, p_currency text, p_livemode boolean)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare v_player public.rizehope_2027_united_players;
        v_event public.rizehope_2027_united_payment_audit;
begin
 if p_livemode is distinct from true or coalesce(pg_catalog.lower(p_currency),'')<>'jpy' or
    coalesce(p_stage,'') not in ('deposit','balance') or
    coalesce(pg_catalog.length(p_payment_intent_id),0)<5 or
    coalesce(pg_catalog.length(p_session_id),0)<5 or
    coalesce(pg_catalog.length(p_stripe_event_id),0)<5 then
    raise exception 'unverified_payment_payload';
 end if;
 select * into v_event from public.rizehope_2027_united_payment_audit
  where stripe_event_id=p_stripe_event_id;
 if found then
   if v_event.player_entry_id<>p_player_id then
     raise exception 'stripe_event_reused_for_other_player';
   end if;
   select * into v_player from public.rizehope_2027_united_players where id=p_player_id;
   return pg_catalog.to_jsonb(v_player);
 end if;
 select * into v_player from public.rizehope_2027_united_players
  where id=p_player_id for update;
 if not found or v_player.terms_accepted_at is null or v_player.team_entry_id is null then
   raise exception 'unapproved_player';
 end if;
 if p_stage='deposit' then
   if v_player.status<>'approved_pending_deposit' or
      v_player.stripe_deposit_checkout_session_id is distinct from p_session_id or
      p_amount_jpy is distinct from v_player.deposit_jpy or
      v_player.stripe_deposit_payment_intent_id is not null then
      raise exception 'deposit_does_not_match';
   end if;
   update public.rizehope_2027_united_players
    set stripe_deposit_payment_intent_id=p_payment_intent_id,
        deposit_paid_at=now(),status='deposit_paid',updated_at=now()
    where id=p_player_id returning * into v_player;
 else
   if v_player.status not in ('deposit_paid','balance_requested') or
      v_player.deposit_paid_at is null or
      v_player.stripe_balance_checkout_session_id is distinct from p_session_id or
      p_amount_jpy is distinct from v_player.balance_jpy or
      v_player.stripe_balance_payment_intent_id is not null then
      raise exception 'balance_does_not_match';
   end if;
   update public.rizehope_2027_united_players
    set stripe_balance_payment_intent_id=p_payment_intent_id,
        balance_paid_at=now(),status='confirmed',updated_at=now()
    where id=p_player_id returning * into v_player;
 end if;
 insert into public.rizehope_2027_united_payment_audit
  (player_entry_id,action,stripe_event_id,payment_intent_id,amount_jpy,details)
 values(p_player_id,'stripe_'||p_stage||'_paid',p_stripe_event_id,
        p_payment_intent_id,p_amount_jpy,
        pg_catalog.jsonb_build_object('checkout_session_id',p_session_id));
 return pg_catalog.to_jsonb(v_player);
end $function$;
CREATE OR REPLACE FUNCTION public.rizehope_2027_united_select_player(p_player_id uuid, p_team_entry_id uuid, p_terms_version text, p_total_jpy integer, p_deposit_jpy integer, p_balance_jpy integer)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare v_player public.rizehope_2027_united_players;
        v_team public.rizehope_2027_team_entries;
begin
 if private.is_global_admin() is distinct from true then raise exception 'forbidden' using errcode='42501'; end if;
 if p_total_jpy is null or p_total_jpy<1 or p_deposit_jpy is null or p_deposit_jpy<1 or
    p_balance_jpy is null or p_balance_jpy<1 or
    p_total_jpy<>p_deposit_jpy+p_balance_jpy or
    coalesce(pg_catalog.length(p_terms_version),0)<5 then
   raise exception 'individual_price_and_terms_required';
 end if;
 perform 1 from public.rizehope_2027_capacity where event_key='rizehope_japan_2027' for update;
 if not found then raise exception 'missing_event_capacity'; end if;
 select * into v_team from public.rizehope_2027_team_entries
   where id=p_team_entry_id for update;
 if not found or v_team.category<>'united' or v_team.status not in
  ('approved_pending_deposit','deposit_paid','balance_requested','confirmed') then
   raise exception 'united_team_not_approved';
 end if;
 select * into v_player from public.rizehope_2027_united_players
  where id=p_player_id for update;
 if not found or v_player.status not in ('interest','reviewing') then
   raise exception 'player_not_eligible_for_selection';
 end if;
 -- Serialize selections on the event capacity row before counting.
 if v_player.source_form_id='263243952545057' and v_player.source_submitted_at >= timestamptz '2026-12-07 00:00:00+09' and (p_total_jpy<>24800 or p_deposit_jpy<>12400 or p_balance_jpy<>12400) then
   raise exception 'new_standard_price_mismatch';
 end if;
 if (select count(*) from public.rizehope_2027_united_players
     where event_key=v_player.event_key
       and status in ('selected','approved_pending_deposit','deposit_paid','balance_requested','confirmed')) >= 12 then
   raise exception 'united_player_capacity_reached';
 end if;
 update public.rizehope_2027_united_players
  set team_entry_id=p_team_entry_id,status='selected',
      total_jpy=p_total_jpy,deposit_jpy=p_deposit_jpy,balance_jpy=p_balance_jpy,
      terms_version=p_terms_version,updated_at=now()
  where id=p_player_id returning * into v_player;
 insert into public.rizehope_2027_united_payment_audit
  (player_entry_id,action,actor,details) values
  (p_player_id,'selected_without_payment',auth.uid(),
   pg_catalog.jsonb_build_object('terms_version',p_terms_version,'total_jpy',p_total_jpy));
 return pg_catalog.to_jsonb(v_player);
end $function$;
CREATE POLICY admin_read ON public.rizehope_2027_capacity FOR SELECT TO authenticated USING ((SELECT private.is_global_admin()));
CREATE POLICY admin_read ON public.rizehope_2027_payment_audit FOR SELECT TO authenticated USING ((SELECT private.is_global_admin()));
CREATE POLICY admin_read ON public.rizehope_2027_team_entries FOR SELECT TO authenticated USING ((SELECT private.is_global_admin()));
CREATE POLICY admin_read ON public.rizehope_2027_united_payment_audit FOR SELECT TO authenticated USING ((SELECT private.is_global_admin()));
CREATE POLICY admin_read ON public.rizehope_2027_united_players FOR SELECT TO authenticated USING ((SELECT private.is_global_admin()));
REVOKE ALL ON FUNCTION public.rizehope_2027_accept_prepaid_team(uuid,text,text) FROM PUBLIC,anon,authenticated,service_role;
GRANT EXECUTE ON FUNCTION public.rizehope_2027_accept_prepaid_team(uuid,text,text) TO service_role,authenticated;
REVOKE ALL ON FUNCTION public.rizehope_2027_accept_team(uuid,text) FROM PUBLIC,anon,authenticated,service_role;
GRANT EXECUTE ON FUNCTION public.rizehope_2027_accept_team(uuid,text) TO service_role,authenticated;
REVOKE ALL ON FUNCTION public.rizehope_2027_import_entry(text,text,text,text,text,text,text,timestamp with time zone) FROM PUBLIC,anon,authenticated,service_role;
GRANT EXECUTE ON FUNCTION public.rizehope_2027_import_entry(text,text,text,text,text,text,text,timestamp with time zone) TO service_role,authenticated;
REVOKE ALL ON FUNCTION public.rizehope_2027_reconcile_provisional_deposit(text,text,text,text,text,timestamp with time zone,text,text,text,timestamp with time zone,integer,text,boolean,integer,boolean,text) FROM PUBLIC,anon,authenticated,service_role;
GRANT EXECUTE ON FUNCTION public.rizehope_2027_reconcile_provisional_deposit(text,text,text,text,text,timestamp with time zone,text,text,text,timestamp with time zone,integer,text,boolean,integer,boolean,text) TO service_role;
REVOKE ALL ON FUNCTION public.rizehope_2027_record_checkout_session(uuid,text,text) FROM PUBLIC,anon,authenticated,service_role;
GRANT EXECUTE ON FUNCTION public.rizehope_2027_record_checkout_session(uuid,text,text) TO service_role,authenticated;
REVOKE ALL ON FUNCTION public.rizehope_2027_record_terms_acceptance(uuid,text,text) FROM PUBLIC,anon,authenticated,service_role;
GRANT EXECUTE ON FUNCTION public.rizehope_2027_record_terms_acceptance(uuid,text,text) TO service_role,authenticated;
REVOKE ALL ON FUNCTION public.rizehope_2027_record_verified_payment(uuid,text,text,text,text,integer,text,boolean) FROM PUBLIC,anon,authenticated,service_role;
GRANT EXECUTE ON FUNCTION public.rizehope_2027_record_verified_payment(uuid,text,text,text,text,integer,text,boolean) TO service_role;
REVOKE ALL ON FUNCTION public.rizehope_2027_united_approve_balance(uuid,text,timestamp with time zone) FROM PUBLIC,anon,authenticated,service_role;
GRANT EXECUTE ON FUNCTION public.rizehope_2027_united_approve_balance(uuid,text,timestamp with time zone) TO service_role,authenticated;
REVOKE ALL ON FUNCTION public.rizehope_2027_united_claim_checkout(uuid,text,text) FROM PUBLIC,anon,authenticated,service_role;
GRANT EXECUTE ON FUNCTION public.rizehope_2027_united_claim_checkout(uuid,text,text) TO service_role,authenticated;
REVOKE ALL ON FUNCTION public.rizehope_2027_united_import_interest(text,text,timestamp with time zone,text,text,text) FROM PUBLIC,anon,authenticated,service_role;
GRANT EXECUTE ON FUNCTION public.rizehope_2027_united_import_interest(text,text,timestamp with time zone,text,text,text) TO service_role,authenticated;
REVOKE ALL ON FUNCTION public.rizehope_2027_united_record_guardian_terms(uuid,text,text) FROM PUBLIC,anon,authenticated,service_role;
GRANT EXECUTE ON FUNCTION public.rizehope_2027_united_record_guardian_terms(uuid,text,text) TO service_role,authenticated;
REVOKE ALL ON FUNCTION public.rizehope_2027_united_record_verified_payment(uuid,text,text,text,text,integer,text,boolean) FROM PUBLIC,anon,authenticated,service_role;
GRANT EXECUTE ON FUNCTION public.rizehope_2027_united_record_verified_payment(uuid,text,text,text,text,integer,text,boolean) TO service_role;
REVOKE ALL ON FUNCTION public.rizehope_2027_united_select_player(uuid,uuid,text,integer,integer,integer) FROM PUBLIC,anon,authenticated,service_role;
GRANT EXECUTE ON FUNCTION public.rizehope_2027_united_select_player(uuid,uuid,text,integer,integer,integer) TO service_role,authenticated;
INSERT INTO public.rizehope_2027_capacity(event_key) VALUES('rizehope_japan_2027');
-- Set up and test under actual database roles, not superuser.
SET ROLE authenticated;
SET rba.ci_uid='00000000-0000-4000-8000-000000000002';
DO $$ BEGIN
  IF (SELECT count(*) FROM public.rizehope_2027_capacity)<>0 THEN RAISE EXCEPTION 'parent can see admin ledger'; END IF;
  BEGIN PERFORM public.rizehope_2027_united_import_interest('263243952545057','SYNTH00001',now(),'Test Guardian','case@example.invalid','CI'); RAISE EXCEPTION 'parent could import'; EXCEPTION WHEN insufficient_privilege THEN NULL; END;
  IF has_function_privilege('authenticated','public.rizehope_2027_united_record_verified_payment(uuid,text,text,text,text,integer,text,boolean)','EXECUTE') THEN RAISE EXCEPTION 'verified receipt exposed'; END IF;
END $$;
SET rba.ci_uid='00000000-0000-4000-8000-000000000001';
DO $$
DECLARE team uuid; p uuid; p2 uuid; selected_count int; i int;
BEGIN
 team:=public.rizehope_2027_import_entry('united','Synthetic UNITED','CI','Test Owner','owner@example.invalid','internal_RBA_owner_approval','SYNTH_TEAM1',now());
 PERFORM public.rizehope_2027_accept_team(team,'synthetic-v1');
 PERFORM public.rizehope_2027_record_terms_acceptance(team,'synthetic-v1','fixture-team-evidence');
 p:=public.rizehope_2027_united_import_interest('263243952545057','SYNTH00001',now(),'Test Guardian','case@example.invalid','CI');
 IF p<>public.rizehope_2027_united_import_interest('263243952545057','SYNTH00001',now(),'Test Guardian','case@example.invalid','CI') THEN RAISE EXCEPTION 'duplicate import'; END IF;
 BEGIN PERFORM public.rizehope_2027_united_select_player(p,team,'synthetic-v1',24000,12000,12000); RAISE EXCEPTION 'wrong pricing accepted'; EXCEPTION WHEN others THEN IF SQLERRM<>'new_standard_price_mismatch' THEN RAISE; END IF; END;
 PERFORM public.rizehope_2027_united_select_player(p,team,'synthetic-v1',24800,12400,12400);
 BEGIN PERFORM public.rizehope_2027_united_claim_checkout(p,'deposit','cs_fixture_bad'); RAISE EXCEPTION 'claim without consent'; EXCEPTION WHEN others THEN IF SQLERRM<>'unaccepted_guardian_or_missing_team' THEN RAISE; END IF; END;
 BEGIN PERFORM public.rizehope_2027_united_record_guardian_terms(p,'wrong-v1','fixture-guardian-consent'); RAISE EXCEPTION 'wrong version accepted'; EXCEPTION WHEN others THEN IF SQLERRM<>'selection_or_terms_mismatch' THEN RAISE; END IF; END;
 PERFORM public.rizehope_2027_united_record_guardian_terms(p,'synthetic-v1','fixture-guardian-consent');
 PERFORM public.rizehope_2027_united_claim_checkout(p,'deposit','cs_fixture_1');
 BEGIN PERFORM public.rizehope_2027_united_claim_checkout(p,'deposit','cs_fixture_2'); RAISE EXCEPTION 'duplicate checkout created'; EXCEPTION WHEN others THEN IF SQLERRM<>'deposit_not_due_or_checkout_exists' THEN RAISE; END IF; END;
 BEGIN PERFORM public.rizehope_2027_united_claim_checkout(p,'balance','cs_fixture_balance'); RAISE EXCEPTION 'balance premature'; EXCEPTION WHEN others THEN IF SQLERRM<>'documented_final_approval_and_due_date_required' THEN RAISE; END IF; END;
 FOR i IN 2..13 LOOP
   p2:=public.rizehope_2027_united_import_interest('263243952545057','SYNTH000'||lpad(i::text,2,'0'),now(),'Test Guardian','case'||i||'@example.invalid','CI');
   IF i<=11 THEN PERFORM public.rizehope_2027_united_select_player(p2,team,'synthetic-v1',24800,12400,12400); END IF;
 END LOOP;
 SELECT count(*) INTO selected_count FROM public.rizehope_2027_united_players WHERE status IN('selected','approved_pending_deposit');
 IF selected_count<>11 THEN RAISE EXCEPTION 'fixture capacity count %',selected_count; END IF;
END $$;
RESET ROLE;
SET ROLE service_role;
DO $$
DECLARE p uuid; p2 uuid;
BEGIN
 SELECT id INTO p FROM public.rizehope_2027_united_players WHERE source_submission_id='SYNTH00001';
 SELECT id INTO p2 FROM public.rizehope_2027_united_players WHERE source_submission_id='SYNTH00002';
 BEGIN PERFORM public.rizehope_2027_united_record_verified_payment(p,'deposit','cs_fixture_1','pi_fixture_1','evt_fixture_wrong',12400,'jpy',false); RAISE EXCEPTION 'test mode accepted'; EXCEPTION WHEN others THEN IF SQLERRM<>'unverified_payment_payload' THEN RAISE; END IF; END;
 BEGIN PERFORM public.rizehope_2027_united_record_verified_payment(p,'deposit','cs_fixture_1','pi_fixture_1','evt_fixture_wrong',100,'jpy',true); RAISE EXCEPTION 'wrong amount accepted'; EXCEPTION WHEN others THEN IF SQLERRM<>'deposit_does_not_match' THEN RAISE; END IF; END;
 BEGIN PERFORM public.rizehope_2027_united_record_verified_payment(p,'deposit','cs_wrong','pi_fixture_1','evt_fixture_wrong',12400,'jpy',true); RAISE EXCEPTION 'wrong checkout accepted'; EXCEPTION WHEN others THEN IF SQLERRM<>'deposit_does_not_match' THEN RAISE; END IF; END;
 PERFORM public.rizehope_2027_united_record_verified_payment(p,'deposit','cs_fixture_1','pi_fixture_1','evt_fixture_1',12400,'jpy',true);
 PERFORM public.rizehope_2027_united_record_verified_payment(p,'deposit','cs_fixture_1','pi_fixture_1','evt_fixture_1',12400,'jpy',true);
 IF (SELECT count(*) FROM public.rizehope_2027_united_payment_audit WHERE stripe_event_id='evt_fixture_1')<>1 THEN RAISE EXCEPTION 'event replay duplicated'; END IF;
 IF NOT EXISTS(SELECT 1 FROM public.rizehope_2027_united_players WHERE id=p AND status='deposit_paid' AND deposit_paid_at IS NOT NULL AND final_approved_at IS NULL AND balance_paid_at IS NULL) THEN RAISE EXCEPTION 'deposit incorrectly confirmed'; END IF;
 BEGIN PERFORM public.rizehope_2027_united_record_verified_payment(p2,'deposit','cs_fixture_1','pi_fixture_1','evt_fixture_1',12400,'jpy',true); RAISE EXCEPTION 'event reused'; EXCEPTION WHEN others THEN IF SQLERRM<>'stripe_event_reused_for_other_player' THEN RAISE; END IF; END;
END $$;
RESET ROLE;
COMMIT;
-- Real concurrent capacity test using two independent connections to this disposable CI Postgres.
CREATE EXTENSION IF NOT EXISTS dblink;
DO $$
DECLARE a uuid; b uuid; team uuid; r1 int; r2 int; e1 text; e2 text;
BEGIN
 SELECT id INTO a FROM public.rizehope_2027_united_players WHERE source_submission_id='SYNTH00012';
 SELECT id INTO b FROM public.rizehope_2027_united_players WHERE source_submission_id='SYNTH00013';
 SELECT id INTO team FROM public.rizehope_2027_team_entries WHERE source_submission_id='SYNTH_TEAM1';
 PERFORM dblink_connect('cap_a','host=127.0.0.1 dbname=saga_ci user=postgres password=ci_disposable_only');
 PERFORM dblink_connect('cap_b','host=127.0.0.1 dbname=saga_ci user=postgres password=ci_disposable_only');
 PERFORM dblink_exec('cap_a','SET ROLE authenticated'); PERFORM dblink_exec('cap_b','SET ROLE authenticated');
 PERFORM dblink_exec('cap_a','SET rba.ci_uid=''00000000-0000-4000-8000-000000000001'''); PERFORM dblink_exec('cap_b','SET rba.ci_uid=''00000000-0000-4000-8000-000000000001''');
 PERFORM dblink_send_query('cap_a',format('select public.rizehope_2027_united_select_player(%L,%L,%L,24800,12400,12400)::text',a,team,'synthetic-v1'));
 PERFORM dblink_send_query('cap_b',format('select public.rizehope_2027_united_select_player(%L,%L,%L,24800,12400,12400)::text',b,team,'synthetic-v1'));
 SELECT count(*) INTO r1 FROM dblink_get_result('cap_a',false) AS t(result text);
 SELECT count(*) INTO r2 FROM dblink_get_result('cap_b',false) AS t(result text);
 e1:=dblink_error_message('cap_a'); e2:=dblink_error_message('cap_b');
 PERFORM dblink_disconnect('cap_a'); PERFORM dblink_disconnect('cap_b');
 IF r1+r2<>1 OR (e1 NOT LIKE '%united_player_capacity_reached%' AND e2 NOT LIKE '%united_player_capacity_reached%') THEN RAISE EXCEPTION 'parallel cap failed: % % % %',r1,r2,e1,e2; END IF;
 IF (SELECT count(*) FROM public.rizehope_2027_united_players WHERE status IN('selected','approved_pending_deposit','deposit_paid','balance_requested','confirmed'))<>12 THEN RAISE EXCEPTION 'capacity count incorrect'; END IF;
 RAISE NOTICE 'RIZEHOPE isolated individual role, price, consent, checkout, receipt replay and concurrent capacity tests passed';
END $$;
