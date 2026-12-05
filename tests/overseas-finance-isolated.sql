\set ON_ERROR_STOP on
begin;
do $$begin
 if has_table_privilege('anon','public.rba_overseas_finance_quotes_v1','SELECT') or has_table_privilege('authenticated','public.rba_overseas_finance_receipts_v1','SELECT') or has_table_privilege('service_role','public.rba_overseas_finance_receipts_v1','INSERT') or has_function_privilege('service_role','public.rba_overseas_record_verified_receipt_v1(uuid,text,text,text,text,integer,text,text)','EXECUTE') then raise exception 'finance grant leaked'; end if;
end$$;
update public.rba_overseas_intake_programmes_v1 set enabled=true,legacy_reconciled=true where programme='penang-camp-planning';
insert into public.rba_overseas_interests_v1(id,programme,user_id,email,role,age_group,participant_count,locale,consent_version,status)
 values('00000000-0000-4000-8000-000000000010','penang-camp-planning','00000000-0000-4000-8000-000000000011','finance@example.invalid','guardian','U12',1,'ja','overseas-interest-2026-12-05-v1','review');
insert into public.rba_overseas_finance_quotes_v1(id,interest_id,version,total_jpy,evidence,terms_version)
 values('00000000-0000-4000-8000-000000000012','00000000-0000-4000-8000-000000000010','fixture-v1',50001,'{}','fixture-terms');
do $$begin
 if public.rba_overseas_record_verified_receipt_v1('00000000-0000-4000-8000-000000000012','deposit','acct_1UGdxZRXDnnSs6XN','pi_fixtureDeposit','cs_live_fixtureDeposit',25001,'jpy','fixture')<>'not_approved' then raise exception 'draft quote accepted'; end if;
 begin
  update public.rba_overseas_finance_quotes_v1 set status='approved',approval_ref='fixture',approved_at=now(),accepted_terms_at=now() where version='fixture-v1';
  raise exception 'missing evidence accepted';
 exception when check_violation then null; end;
end$$;
update public.rba_overseas_finance_quotes_v1 set evidence='{"host":"fixture","dates":"fixture","venue":"fixture","eligibility":"fixture","capacity":"fixture","supervision":"fixture","safeguarding":"fixture","emergency":"fixture","insurance":"fixture","travel_contract":"fixture","written_terms":"fixture","guardian_consent":"fixture","prior_payments":"fixture"}',status='approved',approval_ref='fixture',approved_at=now(),accepted_terms_at=now() where version='fixture-v1';
do $$declare q uuid:='00000000-0000-4000-8000-000000000012';begin
 if public.rba_overseas_record_verified_receipt_v1(q,'balance','acct_1UGdxZRXDnnSs6XN','pi_fixtureBalance','cs_live_fixtureBalance',25000,'jpy','fixture')<>'deposit_required' then raise exception 'balance before deposit'; end if;
 if public.rba_overseas_record_verified_receipt_v1(q,'deposit','acct_wrong','pi_fixtureDeposit','cs_live_fixtureDeposit',25001,'jpy','fixture')<>'mismatch' then raise exception 'wrong account accepted'; end if;
 if public.rba_overseas_record_verified_receipt_v1(q,'deposit','acct_1UGdxZRXDnnSs6XN','pi_fixtureDeposit','cs_live_fixtureDeposit',25000,'jpy','fixture')<>'mismatch' then raise exception 'wrong amount accepted'; end if;
 if public.rba_overseas_record_verified_receipt_v1(q,'deposit','acct_1UGdxZRXDnnSs6XN','pi_fixtureDeposit','cs_test_fixtureDeposit',25001,'jpy','fixture')<>'mismatch' then raise exception 'test payment accepted'; end if;
 if public.rba_overseas_record_verified_receipt_v1(q,'deposit','acct_1UGdxZRXDnnSs6XN','pi_fixtureDeposit','cs_live_fixtureDeposit',25001,'jpy','fixture')<>'recorded' then raise exception 'deposit failed'; end if;
 if public.rba_overseas_record_verified_receipt_v1(q,'deposit','acct_1UGdxZRXDnnSs6XN','pi_fixtureDeposit','cs_live_fixtureDeposit',25001,'jpy','fixture')<>'existing' then raise exception 'idempotency failed'; end if;
 if public.rba_overseas_record_verified_receipt_v1(q,'deposit','acct_1UGdxZRXDnnSs6XN','pi_fixtureOther','cs_live_fixtureOther',25001,'jpy','fixture')<>'conflict' then raise exception 'double deposit accepted'; end if;
 if public.rba_overseas_record_verified_receipt_v1(q,'balance','acct_1UGdxZRXDnnSs6XN','pi_fixtureBalance','cs_live_fixtureBalance',25000,'jpy','fixture')<>'balance_not_approved' then raise exception 'balance without approval'; end if;
 begin
  update public.rba_overseas_finance_quotes_v1 set total_jpy=51000 where id=q;
  raise exception 'paid quote was mutable';
 exception when raise_exception then if sqlerrm<>'paid quote cannot be altered' then raise; end if; end;
 update public.rba_overseas_finance_quotes_v1 set balance_approval_ref='fixture-release',balance_approved_at=now() where id=q;
 if public.rba_overseas_record_verified_receipt_v1(q,'balance','acct_1UGdxZRXDnnSs6XN','pi_fixtureBalance','cs_live_fixtureBalance',25000,'jpy','fixture')<>'recorded' then raise exception 'balance failed'; end if;
 begin
  delete from public.rba_overseas_finance_receipts_v1 where quote_id=q;
  raise exception 'receipt was deletable';
 exception when raise_exception then if sqlerrm<>'verified receipt is immutable; use separate correction review' then raise; end if; end;
 -- Simulate a superseded quote after receipt; the replacement cannot restart collection.
 update public.rba_overseas_finance_quotes_v1 set status='superseded' where id=q;
 insert into public.rba_overseas_finance_quotes_v1(id,interest_id,version,total_jpy,evidence,terms_version,approval_ref,approved_at,accepted_terms_at,status)
 select '00000000-0000-4000-8000-000000000013',interest_id,'fixture-v2',total_jpy,evidence,terms_version,'fixture-revision',now(),now(),'approved'
 from public.rba_overseas_finance_quotes_v1 where id=q;
 if public.rba_overseas_record_verified_receipt_v1('00000000-0000-4000-8000-000000000013','deposit','acct_1UGdxZRXDnnSs6XN','pi_fixtureRestart','cs_live_fixtureRestart',25001,'jpy','fixture')<>'quote_conflict' then raise exception 'replacement restarted deposit'; end if;
 if (select sum(amount_jpy) from public.rba_overseas_finance_receipts_v1 where quote_id=q)<>50001 then raise exception 'total mismatch'; end if;
 if (select status from public.rba_overseas_interests_v1 where id='00000000-0000-4000-8000-000000000010')<>'review' then raise exception 'admission incorrectly changed'; end if;
end$$;
rollback;
