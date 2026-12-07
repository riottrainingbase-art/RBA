-- REVIEW CANDIDATE ONLY: execute in isolated database first, not production.
-- Keeps legacy source rows, amount/terms records, ACL, RLS, audit and Stripe identifiers.
BEGIN;
ALTER TABLE public.rizehope_2027_united_players DROP CONSTRAINT rizehope_2027_united_players_source_form_id_check;
ALTER TABLE public.rizehope_2027_united_players ADD CONSTRAINT rizehope_2027_united_players_source_form_id_check CHECK (source_form_id IN ('263221266794057','263243952545057'));
CREATE OR REPLACE FUNCTION public.rizehope_2027_united_import_interest(p_form_id text, p_submission_id text, p_submitted_at timestamp with time zone, p_guardian_name text, p_guardian_email text, p_region text)
 RETURNS uuid
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare v_id uuid;
begin
 if not private.is_global_admin() then raise exception 'forbidden' using errcode='42501'; end if;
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
 if v_player.source_form_id='263243952545057' and (p_total_jpy<>24800 or p_deposit_jpy<>12400 or p_balance_jpy<>12400) then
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
COMMIT;
-- Before production: verify grants unchanged; test duplicate submission, unknown form,
-- simultaneous selection of 13 applicants, and 12,400+12,400=24,800.
-- Existing agreed exceptions must use separately reviewed immutable terms; this candidate
-- deliberately does not release a new payment link or change any recorded amount.
-- Formal approval and balance deadline are a separate required gate; do not reopen individual payments yet.
