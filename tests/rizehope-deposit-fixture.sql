-- Disposable database only; schema snapshot of relevant production tables, no production rows or secrets.
CREATE ROLE anon;
CREATE ROLE authenticated;
CREATE ROLE service_role BYPASSRLS;
CREATE SCHEMA private;
CREATE SCHEMA auth;
CREATE FUNCTION private.is_global_admin() RETURNS boolean LANGUAGE sql STABLE AS $$ SELECT current_setting('rba_test.admin',true)='yes' $$;
CREATE FUNCTION auth.uid() RETURNS uuid LANGUAGE sql STABLE AS $$ SELECT '00000000-0000-4000-8000-000000000001'::uuid $$;
CREATE TABLE public.rizehope_2027_capacity (
 "event_key" text NOT NULL,
 "max_teams" smallint DEFAULT 10 NOT NULL,
 "updated_at" timestamp with time zone DEFAULT now() NOT NULL,
 CONSTRAINT "rizehope_2027_capacity_event_key_check" CHECK ((event_key = 'rizehope_japan_2027'::text)),
 CONSTRAINT "rizehope_2027_capacity_max_teams_check" CHECK ((max_teams = 10)),
 CONSTRAINT "rizehope_2027_capacity_pkey" PRIMARY KEY (event_key)
);
ALTER TABLE public.rizehope_2027_capacity ENABLE ROW LEVEL SECURITY;
CREATE TABLE public.rizehope_2027_team_entries (
 "id" uuid DEFAULT gen_random_uuid() NOT NULL,
 "event_key" text DEFAULT 'rizehope_japan_2027'::text NOT NULL,
 "category" text NOT NULL,
 "team_name" text NOT NULL,
 "region" text NOT NULL,
 "team_key" text NOT NULL,
 "adult_representative" text NOT NULL,
 "representative_email" text NOT NULL,
 "source_form_id" text NOT NULL,
 "source_submission_id" text NOT NULL,
 "source_submitted_at" timestamp with time zone NOT NULL,
 "status" text DEFAULT 'inquiry'::text NOT NULL,
 "terms_version" text,
 "terms_accepted_at" timestamp with time zone,
 "stripe_deposit_checkout_session_id" text,
 "stripe_deposit_payment_intent_id" text,
 "stripe_balance_checkout_session_id" text,
 "stripe_balance_payment_intent_id" text,
 "deposit_paid_at" timestamp with time zone,
 "balance_paid_at" timestamp with time zone,
 "accepted_at" timestamp with time zone,
 "updated_at" timestamp with time zone DEFAULT now() NOT NULL,
 "created_at" timestamp with time zone DEFAULT now() NOT NULL,
 CONSTRAINT "rizehope_2027_team_entries_adult_representative_check" CHECK (((char_length(adult_representative) >= 2) AND (char_length(adult_representative) <= 160))),
 CONSTRAINT "rizehope_2027_team_entries_category_check" CHECK ((category = ANY (ARRAY['japan'::text, 'overseas'::text, 'united'::text]))),
 CONSTRAINT "rizehope_2027_team_entries_check" CHECK (((deposit_paid_at IS NULL) OR (stripe_deposit_payment_intent_id IS NOT NULL))),
 CONSTRAINT "rizehope_2027_team_entries_check1" CHECK (((balance_paid_at IS NULL) OR ((deposit_paid_at IS NOT NULL) AND (stripe_balance_payment_intent_id IS NOT NULL)))),
 CONSTRAINT "rizehope_2027_team_entries_event_key_category_team_key_key" UNIQUE (event_key, category, team_key),
 CONSTRAINT "rizehope_2027_team_entries_event_key_check" CHECK ((event_key = 'rizehope_japan_2027'::text)),
 CONSTRAINT "rizehope_2027_team_entries_pkey" PRIMARY KEY (id),
 CONSTRAINT "rizehope_2027_team_entries_region_check" CHECK (((char_length(region) >= 1) AND (char_length(region) <= 120))),
 CONSTRAINT "rizehope_2027_team_entries_representative_email_check" CHECK (((char_length(representative_email) >= 4) AND (char_length(representative_email) <= 250))),
 CONSTRAINT "rizehope_2027_team_entries_source_form_id_source_submission_key" UNIQUE (source_form_id, source_submission_id),
 CONSTRAINT "rizehope_2027_team_entries_status_check" CHECK ((status = ANY (ARRAY['inquiry'::text, 'reviewing'::text, 'waitlisted'::text, 'approved_pending_deposit'::text, 'deposit_paid'::text, 'balance_requested'::text, 'confirmed'::text, 'declined'::text, 'withdrawn'::text, 'cancelled'::text]))),
 CONSTRAINT "rizehope_2027_team_entries_stripe_balance_checkout_session__key" UNIQUE (stripe_balance_checkout_session_id),
 CONSTRAINT "rizehope_2027_team_entries_stripe_balance_payment_intent_id_key" UNIQUE (stripe_balance_payment_intent_id),
 CONSTRAINT "rizehope_2027_team_entries_stripe_deposit_checkout_session__key" UNIQUE (stripe_deposit_checkout_session_id),
 CONSTRAINT "rizehope_2027_team_entries_stripe_deposit_payment_intent_id_key" UNIQUE (stripe_deposit_payment_intent_id),
 CONSTRAINT "rizehope_2027_team_entries_team_key_check" CHECK (((char_length(team_key) >= 2) AND (char_length(team_key) <= 280))),
 CONSTRAINT "rizehope_2027_team_entries_team_name_check" CHECK (((char_length(team_name) >= 2) AND (char_length(team_name) <= 160)))
);
ALTER TABLE public.rizehope_2027_team_entries ENABLE ROW LEVEL SECURITY;
CREATE TABLE public.rizehope_2027_united_players (
 "id" uuid DEFAULT gen_random_uuid() NOT NULL,
 "event_key" text DEFAULT 'rizehope_japan_2027'::text NOT NULL,
 "team_entry_id" uuid,
 "guardian_name" text NOT NULL,
 "guardian_email" text NOT NULL,
 "region" text NOT NULL,
 "source_form_id" text NOT NULL,
 "source_submission_id" text NOT NULL,
 "source_submitted_at" timestamp with time zone NOT NULL,
 "status" text DEFAULT 'interest'::text NOT NULL,
 "terms_version" text,
 "terms_evidence_reference" text,
 "terms_accepted_at" timestamp with time zone,
 "total_jpy" integer,
 "deposit_jpy" integer,
 "balance_jpy" integer,
 "stripe_deposit_checkout_session_id" text,
 "stripe_balance_checkout_session_id" text,
 "stripe_deposit_payment_intent_id" text,
 "stripe_balance_payment_intent_id" text,
 "deposit_paid_at" timestamp with time zone,
 "balance_paid_at" timestamp with time zone,
 "created_at" timestamp with time zone DEFAULT now() NOT NULL,
 "updated_at" timestamp with time zone DEFAULT now() NOT NULL,
 CONSTRAINT "rizehope_2027_united_players_check" CHECK ((((total_jpy IS NULL) AND (deposit_jpy IS NULL) AND (balance_jpy IS NULL)) OR ((total_jpy > 0) AND (deposit_jpy > 0) AND (balance_jpy > 0) AND ((deposit_jpy + balance_jpy) = total_jpy)))),
 CONSTRAINT "rizehope_2027_united_players_check1" CHECK (((deposit_paid_at IS NULL) OR (stripe_deposit_payment_intent_id IS NOT NULL))),
 CONSTRAINT "rizehope_2027_united_players_check2" CHECK (((balance_paid_at IS NULL) OR ((deposit_paid_at IS NOT NULL) AND (stripe_balance_payment_intent_id IS NOT NULL)))),
 CONSTRAINT "rizehope_2027_united_players_event_key_check" CHECK ((event_key = 'rizehope_japan_2027'::text)),
 CONSTRAINT "rizehope_2027_united_players_guardian_email_check" CHECK (((char_length(guardian_email) >= 4) AND (char_length(guardian_email) <= 250))),
 CONSTRAINT "rizehope_2027_united_players_guardian_name_check" CHECK (((char_length(guardian_name) >= 2) AND (char_length(guardian_name) <= 160))),
 CONSTRAINT "rizehope_2027_united_players_pkey" PRIMARY KEY (id),
 CONSTRAINT "rizehope_2027_united_players_region_check" CHECK (((char_length(region) >= 1) AND (char_length(region) <= 120))),
 CONSTRAINT "rizehope_2027_united_players_source_form_id_check" CHECK ((source_form_id = '263221266794057'::text)),
 CONSTRAINT "rizehope_2027_united_players_source_form_id_source_submissi_key" UNIQUE (source_form_id, source_submission_id),
 CONSTRAINT "rizehope_2027_united_players_status_check" CHECK ((status = ANY (ARRAY['interest'::text, 'reviewing'::text, 'selected'::text, 'approved_pending_deposit'::text, 'deposit_paid'::text, 'balance_requested'::text, 'confirmed'::text, 'declined'::text, 'withdrawn'::text, 'cancelled'::text]))),
 CONSTRAINT "rizehope_2027_united_players_stripe_balance_checkout_sessio_key" UNIQUE (stripe_balance_checkout_session_id),
 CONSTRAINT "rizehope_2027_united_players_stripe_balance_payment_intent__key" UNIQUE (stripe_balance_payment_intent_id),
 CONSTRAINT "rizehope_2027_united_players_stripe_deposit_checkout_sessio_key" UNIQUE (stripe_deposit_checkout_session_id),
 CONSTRAINT "rizehope_2027_united_players_stripe_deposit_payment_intent__key" UNIQUE (stripe_deposit_payment_intent_id),
 CONSTRAINT "rizehope_2027_united_players_team_entry_id_fkey" FOREIGN KEY (team_entry_id) REFERENCES rizehope_2027_team_entries(id)
);
ALTER TABLE public.rizehope_2027_united_players ENABLE ROW LEVEL SECURITY;
CREATE TABLE public.rizehope_2027_united_payment_audit (
 "id" bigint GENERATED ALWAYS AS IDENTITY NOT NULL,
 "player_entry_id" uuid NOT NULL,
 "action" text NOT NULL,
 "actor" uuid,
 "stripe_event_id" text,
 "payment_intent_id" text,
 "amount_jpy" integer,
 "details" jsonb DEFAULT '{}'::jsonb NOT NULL,
 "created_at" timestamp with time zone DEFAULT now() NOT NULL,
 CONSTRAINT "rizehope_2027_united_payment_audit_pkey" PRIMARY KEY (id),
 CONSTRAINT "rizehope_2027_united_payment_audit_player_entry_id_fkey" FOREIGN KEY (player_entry_id) REFERENCES rizehope_2027_united_players(id),
 CONSTRAINT "rizehope_2027_united_payment_audit_stripe_event_id_key" UNIQUE (stripe_event_id)
);
ALTER TABLE public.rizehope_2027_united_payment_audit ENABLE ROW LEVEL SECURITY;
CREATE OR REPLACE FUNCTION public.rizehope_2027_united_claim_checkout(p_player_id uuid, p_stage text, p_session_id text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare v_player public.rizehope_2027_united_players;
begin
 if not private.is_global_admin() then raise exception 'forbidden' using errcode='42501'; end if;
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
 if not private.is_global_admin() then raise exception 'forbidden' using errcode='42501'; end if;
 if p_form_id is distinct from '263221266794057' or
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
CREATE OR REPLACE FUNCTION public.rizehope_2027_united_select_player(p_player_id uuid, p_team_entry_id uuid, p_terms_version text, p_total_jpy integer, p_deposit_jpy integer, p_balance_jpy integer)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare v_player public.rizehope_2027_united_players;
        v_team public.rizehope_2027_team_entries;
begin
 if not private.is_global_admin() then raise exception 'forbidden' using errcode='42501'; end if;
 if p_total_jpy is null or p_total_jpy<1 or p_deposit_jpy is null or p_deposit_jpy<1 or
    p_balance_jpy is null or p_balance_jpy<1 or
    p_total_jpy<>p_deposit_jpy+p_balance_jpy or
    coalesce(pg_catalog.length(p_terms_version),0)<5 then
   raise exception 'individual_price_and_terms_required';
 end if;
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
