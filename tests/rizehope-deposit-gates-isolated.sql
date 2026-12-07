-- Synthetic identities only; disposable PostgreSQL.
SET rba_test.admin='yes';
INSERT INTO public.rizehope_2027_capacity(event_key) VALUES ('rizehope_japan_2027');
INSERT INTO public.rizehope_2027_team_entries(id,category,team_name,region,team_key,adult_representative,representative_email,source_form_id,source_submission_id,source_submitted_at,status)
VALUES ('10000000-0000-4000-8000-000000000001','united','Fixture UNITED','Miyagi','fixture-united','Test Adult','adult@example.invalid','fixture-team','fixture-team-001',now(),'approved_pending_deposit');
DO $$
DECLARE v uuid; w uuid; t uuid:='10000000-0000-4000-8000-000000000001'; n int; 
BEGIN
 v:=public.rizehope_2027_united_import_interest('263243952545057','fixture-001',now(),'Test Adult','adult1@example.invalid','Miyagi');
 w:=public.rizehope_2027_united_import_interest('263243952545057','fixture-001',now(),'Test Adult','adult1@example.invalid','Miyagi');
 IF v<>w THEN RAISE EXCEPTION 'duplicate import'; END IF;
 PERFORM public.rizehope_2027_united_import_interest('263221266794057','fixture-old',now(),'Test Adult','old@example.invalid','Miyagi');
 BEGIN PERFORM public.rizehope_2027_united_import_interest('unknown','fixture-other',now(),'Test Adult','other@example.invalid','Miyagi'); RAISE EXCEPTION 'unknown accepted'; EXCEPTION WHEN OTHERS THEN IF SQLERRM<>'invalid_source' THEN RAISE; END IF; END;
 BEGIN PERFORM public.rizehope_2027_united_claim_checkout(v,'deposit','cs_fixture_before'); RAISE EXCEPTION 'unapproved checkout'; EXCEPTION WHEN OTHERS THEN IF SQLERRM<>'unaccepted_guardian_or_missing_team' THEN RAISE; END IF; END;
 BEGIN PERFORM public.rizehope_2027_united_select_player(v,t,'test-v1',20000,10000,10000); RAISE EXCEPTION 'wrong amount accepted'; EXCEPTION WHEN OTHERS THEN IF SQLERRM<>'new_standard_price_mismatch' THEN RAISE; END IF; END;
 PERFORM public.rizehope_2027_united_select_player(v,t,'test-v1',24800,12400,12400);
 PERFORM public.rizehope_2027_united_record_guardian_terms(v,'test-v1','fixture-written-consent');
 PERFORM public.rizehope_2027_united_claim_checkout(v,'deposit','cs_fixture_deposit');
 BEGIN PERFORM public.rizehope_2027_united_claim_checkout(v,'deposit','cs_fixture_duplicate'); RAISE EXCEPTION 'duplicate checkout'; EXCEPTION WHEN OTHERS THEN IF SQLERRM<>'deposit_not_due_or_checkout_exists' THEN RAISE; END IF; END;
 -- A synthetic paid row stands in for the already-existing signed payment reconciliation path.
 UPDATE public.rizehope_2027_united_players SET status='deposit_paid',deposit_paid_at=now(),stripe_deposit_payment_intent_id='pi_fixture_deposit' WHERE id=v;
 BEGIN PERFORM public.rizehope_2027_united_claim_checkout(v,'balance','cs_fixture_before_approval'); RAISE EXCEPTION 'balance before final approval'; EXCEPTION WHEN OTHERS THEN IF SQLERRM<>'documented_final_approval_and_due_date_required' THEN RAISE; END IF; END;
 BEGIN PERFORM public.rizehope_2027_united_approve_balance(v,'fixture-approval-evidence',now()-interval '1 day'); RAISE EXCEPTION 'expired deadline accepted'; EXCEPTION WHEN OTHERS THEN IF SQLERRM<>'documented_final_approval_and_due_date_required' THEN RAISE; END IF; END;
 PERFORM public.rizehope_2027_united_approve_balance(v,'fixture-approval-evidence',now()+interval '10 days');
 PERFORM public.rizehope_2027_united_claim_checkout(v,'balance','cs_fixture_balance');
 FOR n IN 2..11 LOOP
  w:=public.rizehope_2027_united_import_interest('263243952545057','fixture-player-'||n,now(),'Test Adult','adult'||n||'@example.invalid','Miyagi');
  PERFORM public.rizehope_2027_united_select_player(w,t,'test-v1',24800,12400,12400);
 END LOOP;
 IF has_function_privilege('anon','public.rizehope_2027_united_approve_balance(uuid,text,timestamptz)','EXECUTE') THEN RAISE EXCEPTION 'anon privilege'; END IF;
 IF NOT has_function_privilege('authenticated','public.rizehope_2027_united_approve_balance(uuid,text,timestamptz)','EXECUTE') THEN RAISE EXCEPTION 'missing admin entry grant'; END IF;
END $$;
SET rba_test.admin='no';
DO $$ BEGIN
 BEGIN PERFORM public.rizehope_2027_united_import_interest('263243952545057','fixture-blocked',now(),'Test Adult','blocked@example.invalid','Miyagi'); RAISE EXCEPTION 'non-admin accepted'; EXCEPTION WHEN insufficient_privilege THEN NULL; END;
END $$;
SET rba_test.admin='yes';
SELECT public.rizehope_2027_united_import_interest('263243952545057','fixture-race-a',now(),'Test Adult','race-a@example.invalid','Miyagi');
SELECT public.rizehope_2027_united_import_interest('263243952545057','fixture-race-b',now(),'Test Adult','race-b@example.invalid','Miyagi');
