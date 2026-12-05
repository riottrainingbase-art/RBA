\set ON_ERROR_STOP on
begin;
do $$begin
 if has_table_privilege('anon','public.rba_overseas_interests_v1','SELECT') or has_table_privilege('authenticated','public.rba_overseas_interests_v1','INSERT') or has_table_privilege('authenticated','public.rba_overseas_interests_v1','SELECT') or has_table_privilege('authenticated','public.rba_overseas_interests_v1','UPDATE') or has_table_privilege('authenticated','public.rba_overseas_interests_v1','DELETE') then raise exception 'client table grant'; end if;
 if has_function_privilege('anon','public.rba_overseas_register_interest_v1(uuid,text,text,text,text,integer,text,text,text)','EXECUTE') or has_function_privilege('authenticated','public.rba_overseas_register_interest_v1(uuid,text,text,text,text,integer,text,text,text)','EXECUTE') then raise exception 'client RPC grant'; end if;
end$$;
set local role service_role;
do $$begin
 if public.rba_overseas_register_interest_v1('00000000-0000-4000-8000-000000000001','fixture@example.invalid','penang-camp-planning','guardian','U12',1,null,'ja','overseas-interest-2026-12-05-v1')<>'closed' then raise exception 'enabled before approval'; end if;
 if public.rba_overseas_register_interest_v1('00000000-0000-4000-8000-000000000001','fixture@example.invalid','korea-iyibs-2027','guardian','U12',1,null,'ja','overseas-interest-2026-12-05-v1')<>'closed' then raise exception 'IYIBS reopened'; end if;
end$$;
reset role;
update public.rba_overseas_intake_programmes_v1 set legacy_reconciled=true,enabled=true where programme='penang-camp-planning';
insert into public.rba_overseas_legacy_refs_v1 values('jotform','fixture-1','penang-camp-planning','legacy@example.invalid');
set local role service_role;
do $$begin
 if public.rba_overseas_register_interest_v1('00000000-0000-4000-8000-000000000001','fixture@example.invalid','penang-camp-planning','guardian','U12',1,null,'ja','overseas-interest-2026-12-05-v1')<>'received' then raise exception 'first registration failed'; end if;
 if public.rba_overseas_register_interest_v1('00000000-0000-4000-8000-000000000001','fixture@example.invalid','penang-camp-planning','guardian','U12',2,null,'ja','overseas-interest-2026-12-05-v1')<>'existing' then raise exception 'duplicate account'; end if;
 if public.rba_overseas_register_interest_v1('00000000-0000-4000-8000-000000000002','fixture@example.invalid','penang-camp-planning','guardian','U12',1,null,'ja','overseas-interest-2026-12-05-v1')<>'existing' then raise exception 'duplicate email'; end if;
 if public.rba_overseas_register_interest_v1('00000000-0000-4000-8000-000000000003','legacy@example.invalid','penang-camp-planning','guardian','U12',1,null,'ja','overseas-interest-2026-12-05-v1')<>'existing' then raise exception 'legacy duplicate'; end if;
 if (select count(*) from public.rba_overseas_interests_v1)<>1 then raise exception 'duplicate persisted'; end if;
 if (select participant_count from public.rba_overseas_interests_v1)<>1 then raise exception 'duplicate overwrote original'; end if;
end$$;
reset role;
rollback;
