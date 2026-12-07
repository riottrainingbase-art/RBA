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

ALTER TABLE public.rizehope_2027_united_players
 ADD COLUMN final_approved_at timestamptz,
 ADD COLUMN final_approval_evidence text,
 ADD COLUMN balance_due_at timestamptz,
 ADD CONSTRAINT rizehope_united_final_approval_complete CHECK (
 (final_approved_at IS NULL AND final_approval_evidence IS NULL AND balance_due_at IS NULL)
 OR (final_approved_at IS NOT NULL AND final_approval_evidence IS NOT NULL AND balance_due_at IS NOT NULL AND length(final_approval_evidence)>=10 AND balance_due_at>final_approved_at));
CREATE FUNCTION public.rizehope_2027_united_approve_balance(p_player_id uuid,p_evidence text,p_due timestamptz)
 RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path TO '' AS $$
 DECLARE v public.rizehope_2027_united_players;
 BEGIN
 IF private.is_global_admin() IS DISTINCT FROM TRUE THEN RAISE EXCEPTION 'forbidden' USING ERRCODE='42501'; END IF;
 IF coalesce(length(btrim(p_evidence)),0)<10 OR p_due IS NULL OR p_due<=now() THEN RAISE EXCEPTION 'documented_final_approval_and_due_date_required'; END IF;
 SELECT * INTO v FROM public.rizehope_2027_united_players WHERE id=p_player_id FOR UPDATE;
 IF NOT FOUND OR v.status<>'deposit_paid' OR v.deposit_paid_at IS NULL OR v.stripe_deposit_payment_intent_id IS NULL OR v.terms_accepted_at IS NULL OR v.final_approved_at IS NOT NULL OR v.stripe_balance_checkout_session_id IS NOT NULL THEN RAISE EXCEPTION 'deposit_or_approval_state_invalid'; END IF;
 UPDATE public.rizehope_2027_united_players SET final_approved_at=now(),final_approval_evidence=btrim(p_evidence),balance_due_at=p_due,updated_at=now() WHERE id=p_player_id RETURNING * INTO v;
 INSERT INTO public.rizehope_2027_united_payment_audit(player_entry_id,action,actor,details) VALUES(p_player_id,'final_approval_balance_authorized',auth.uid(),jsonb_build_object('evidence_reference',btrim(p_evidence),'due_at',p_due,'terms_version',v.terms_version));
 RETURN to_jsonb(v);
 END $$;
REVOKE ALL ON FUNCTION public.rizehope_2027_united_approve_balance(uuid,text,timestamptz) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.rizehope_2027_united_approve_balance(uuid,text,timestamptz) TO authenticated;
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
COMMIT;
