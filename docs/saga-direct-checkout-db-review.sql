-- REVIEW CANDIDATE ONLY. Generate a tracked migration and test in isolated DB before applying.
-- Keep direct checkout disabled until legacy applications and payments are reconciled.
begin;
alter table public.saga_winter_applications add column if not exists guardian_consented_at timestamptz;
alter table public.saga_winter_applications add column if not exists terms_version text;
create or replace function public.reserve_saga_winter_direct(p_identity text,p_plan text,p_slots text[],p_guardian text,p_email text,p_phone text,p_player text,p_grade text,p_amount integer,p_capacity jsonb)
returns uuid language plpgsql security invoker set search_path=public as $$
declare reserved uuid;
begin
 if p_capacity is distinct from '{"28am":25,"28pm":25,"28eve":25,"29am":25,"29pm":25}'::jsonb then return null; end if;
 perform pg_advisory_xact_lock(hashtextextended('saga-winter-2026',0));
 if (select count(*) from public.saga_winter_applications where plan=p_plan and status in ('creating','open','paid'))>=5 then return null; end if;
 reserved:=public.reserve_saga_winter(p_identity,p_plan,p_slots,p_guardian,p_email,p_phone,p_player,p_grade,p_amount,p_capacity);
 if reserved is not null then update public.saga_winter_applications set guardian_consented_at=now(),terms_version='saga-winter-2026-12-01' where id=reserved; end if;
 return reserved;
end; $$;
revoke all on function public.reserve_saga_winter_direct(text,text,text[],text,text,text,text,text,integer,jsonb) from public, anon, authenticated;
grant execute on function public.reserve_saga_winter_direct(text,text,text[],text,text,text,text,text,integer,jsonb) to service_role;
commit;
