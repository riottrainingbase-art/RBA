-- Staged SQL only. Do not apply until legacy payment links have been retired
-- and all completed payments reconciled into the same ledger.
-- Preserve the existing RPC signature; the approved plan quotas total 50.
begin;
create or replace function public.reserve_aichi_clinic(
 p_plan text,p_identity text,p_guardian text,p_email text,p_phone text,
 p_player text,p_grade text,p_team text,p_amount integer,p_terms text,p_capacity integer
) returns uuid language plpgsql security invoker set search_path=public as $$
declare reserved uuid; plan_limit integer;
begin
 if p_capacity is distinct from 50 or p_terms is distinct from 'aichi-2027-v1'
    or p_plan is null or p_plan not in ('am','pm','full')
    or p_grade is null or p_grade not in ('小1','小2','小3','小4','小5','小6','中1','中2','中3')
    or p_identity is null or p_identity !~ '^[a-f0-9]{64}$'
    or p_amount is null
    or (p_plan='full' and p_amount not in (11000,13200))
    or (p_plan in ('am','pm') and p_amount not in (6600,7700))
 then return null; end if;
 plan_limit := case when p_plan='full' then 30 else 10 end;
 perform pg_advisory_xact_lock(hashtextextended('aichi-clinic-2027',0));
 if (select count(*) from public.aichi_clinic_applications where status in ('creating','open','paid'))>=50 then return null; end if;
 if (select count(*) from public.aichi_clinic_applications where plan=p_plan and status in ('creating','open','paid'))>=plan_limit then return null; end if;
 insert into public.aichi_clinic_applications(plan,identity_hash,guardian,email,phone,player,grade,team,amount,terms_version)
 values(p_plan,p_identity,p_guardian,p_email,p_phone,p_player,p_grade,p_team,p_amount,p_terms)
 returning id into reserved;
 return reserved;
 exception when unique_violation then return null;
end; $$;
revoke all on function public.reserve_aichi_clinic(text,text,text,text,text,text,text,text,integer,text,integer) from public, anon, authenticated;
grant execute on function public.reserve_aichi_clinic(text,text,text,text,text,text,text,text,integer,text,integer) to service_role;
commit;
