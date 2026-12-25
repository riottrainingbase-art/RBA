-- Synthetic data ONLY; run in a disposable PostgreSQL instance in CI.
begin;
do $$
declare
 cap constant jsonb := '{"28am":30,"28pm":30,"28eve":30,"29am":30,"29pm":30}';
 a uuid;
 i integer;
begin
 if has_table_privilege('anon','public.saga_winter_applications','SELECT') or has_table_privilege('authenticated','public.saga_winter_legacy_holds','SELECT') or has_function_privilege('anon','public.reserve_saga_winter_direct(text,text,text[],text,text,text,text,text,integer,jsonb)','EXECUTE') then
  raise exception 'PII or reservation RPC exposed';
 end if;
 a:=public.reserve_saga_winter_direct('ci-block','am',array['28am'],'Synthetic','ci@example.invalid','0000000000','Synthetic','小6',5500,cap);
 if a is not null then raise exception 'cutover must default closed'; end if;
 insert into public.saga_winter_cutover(id,reconciliation_ref,verified_at,ready) values(true,'CI_SYNTHETIC_ONLY',now(),true);
 if public.reserve_saga_winter_direct('ci-old-cap','am',array['28am'],'Synthetic','ci@example.invalid','0000000000','Synthetic','小6',5500,'{"28am":25,"28pm":25,"28eve":25,"29am":25,"29pm":25}'::jsonb) is not null then raise exception 'old 25-slot payload accepted'; end if;
 a:=public.reserve_saga_winter_direct('ci-1','am',array['28am'],'Synthetic','ci@example.invalid','0000000000','Synthetic','小6',4500,cap);
 if a is null then raise exception 'valid early price rejected'; end if;
 update public.saga_winter_applications set status='expired' where id=a;
 if public.reserve_saga_winter_direct('ci-1','daytime',array['28am','28pm'],'Synthetic','ci@example.invalid','0000000000','Synthetic','小6',9900,cap) is not null then raise exception 'expired overlapping hold released'; end if;
 if public.reserve_saga_winter_direct('ci-bad','am',array['28pm'],'Synthetic','ci@example.invalid','0000000000','Synthetic','小6',5500,cap) is not null then raise exception 'wrong slots accepted'; end if;
 if public.reserve_saga_winter_direct('ci-bad','am',array['28am'],'Synthetic','ci@example.invalid','0000000000','Synthetic','小6',1,cap) is not null then raise exception 'wrong amount accepted'; end if;
 insert into public.saga_winter_legacy_holds(source_ref,identity_hash,plan,slots) values('ci-legacy','ci-legacy','am',array['28am']);
 insert into public.saga_winter_legacy_holds(source_ref,identity_hash,plan,slots,release_approved_at,duplicate_of_source_ref,duplicate_evidence_ref)
 values('ci-legacy-alias','ci-legacy-alias','am',array['28am'],now(),'ci-legacy','CI_SYNTHETIC_ONLY');
 if public.reserve_saga_winter_direct('ci-legacy-alias','am',array['28am'],'Synthetic','ci@example.invalid','0000000000','Synthetic','小6',5500,cap) is not null then raise exception 'duplicate name variant permitted a second payment'; end if;
 if public.reserve_saga_winter_direct('ci-legacy','am',array['28am'],'Synthetic','ci@example.invalid','0000000000','Synthetic','小6',5500,cap) is not null then raise exception 'canonical paid hold permitted a second payment'; end if;
 if (select count(*) from public.saga_winter_legacy_holds where '28am'=any(slots) and release_approved_at is null)<>1 then raise exception 'duplicate aliases consume extra capacity'; end if;
 begin
  insert into public.saga_winter_legacy_holds(source_ref,identity_hash,plan,slots,release_approved_at,duplicate_of_source_ref) values('ci-no-evidence','ci-no-evidence','am',array['28am'],now(),'ci-legacy');
  raise exception 'duplicate release without evidence accepted';
 exception when check_violation then null;
 end;

 for i in 2..4 loop
  if public.reserve_saga_winter_direct('ci-'||i,'am',array['28am'],'Synthetic','ci@example.invalid','0000000000','Synthetic','小6',5500,cap) is null then raise exception 'valid capacity rejected'; end if;
 end loop;
 if public.reserve_saga_winter_direct('ci-6','am',array['28am'],'Synthetic','ci@example.invalid','0000000000','Synthetic','小6',5500,cap) is null then raise exception 'obsolete five-per-plan cap still enforced'; end if;
 -- Unknown-plan holds still consume every affected slot.
 for i in 1..23 loop
  insert into public.saga_winter_legacy_holds(source_ref,slots) values('ci-other-'||i,array['28am']);
 end loop;
 if public.reserve_saga_winter_direct('ci-last','full',array['28am','28pm','28eve'],'Synthetic','ci@example.invalid','0000000000','Synthetic','小6',12100,cap) is null then raise exception '30th shared slot should be available'; end if;
 if public.reserve_saga_winter_direct('ci-over','full',array['28am','28pm','28eve'],'Synthetic','ci@example.invalid','0000000000','Synthetic','小6',12100,cap) is not null then raise exception 'shared slot cap exceeded'; end if;
 if public.reserve_saga_winter_direct('ci-sibling','day2am',array['29am'],'Synthetic','ci@example.invalid','0000000000','Synthetic','小6',5500,cap) is null then raise exception 'unrelated slot incorrectly blocked'; end if;
 -- Post-payment outbox is idempotent, and a refund blocks unsent notices.
 select id into a from public.saga_winter_applications where identity_hash='ci-sibling';
 update public.saga_winter_applications set status='paid',stripe_payment_intent_id='pi_synthetic_only',stripe_charge_id='ch_synthetic_only' where id=a;
 if (select count(*) from public.saga_winter_confirmation_outbox where application_id=a and state='pending_review')<>1 then raise exception 'paid review not queued'; end if;
 update public.saga_winter_applications set status='paid' where id=a;
 if (select count(*) from public.saga_winter_confirmation_outbox where application_id=a)<>1 then raise exception 'duplicate notice queued'; end if;
 update public.saga_winter_applications set payment_review_required=true,refunded_amount=1000 where id=a;
 if (select count(*) from public.saga_winter_confirmation_outbox where application_id=a and state='blocked')<>1 then raise exception 'refund did not block notice'; end if;
 if has_table_privilege('anon','public.saga_winter_confirmation_outbox','SELECT') or has_table_privilege('authenticated','public.saga_winter_confirmation_outbox','SELECT') then raise exception 'outbox exposed'; end if;
 raise notice 'Saga isolated reservation and confirmation assertions passed';
end $$;
rollback;

-- Run the independent RIZEHOPE conditional-deposit fixture in the same disposable DB.
begin;
\ir rizehope-conditional-deposit-isolated.sql
rollback;

-- Independent individual-ledger test, using the same disposable CI service.
\ir rizehope-individual-isolated.sql
