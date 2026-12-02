-- REVIEW CANDIDATE ONLY. Do not apply to production until isolated migration tests and reconciliation pass.
-- Holds preserve capacity without manufacturing an application or a payment.
begin;
alter table public.saga_winter_applications add column if not exists guardian_consented_at timestamptz;
alter table public.saga_winter_applications add column if not exists terms_version text;
alter table public.saga_winter_applications add column if not exists release_approved_at timestamptz;
alter table public.saga_winter_applications add column if not exists stripe_charge_id text;
alter table public.saga_winter_applications add column if not exists payment_review_required boolean not null default false;
alter table public.saga_winter_applications add column if not exists refunded_amount integer not null default 0 check (refunded_amount>=0);
create unique index if not exists saga_winter_charge_unique on public.saga_winter_applications(stripe_charge_id) where stripe_charge_id is not null;

-- One row per real legacy reservation or unresolved payment hold; source_ref is an internal opaque record reference.
-- Do not insert a legacy hold for a record already represented in the native ledger.
create table if not exists public.saga_winter_legacy_holds (
 source_ref text primary key check(length(source_ref)>0),
 identity_hash text,
 plan text check(plan is null or plan in ('am','pm','evening','daytime','full','day2am','day2pm','day2full','bothdaytime','bothfull')),
 slots text[] not null check(cardinality(slots)>0 and slots <@ array['28am','28pm','28eve','29am','29pm']::text[]),
 created_at timestamptz not null default now(),
 release_approved_at timestamptz
);
alter table public.saga_winter_legacy_holds enable row level security;
revoke all on public.saga_winter_legacy_holds from public, anon, authenticated;
grant select,insert,update on public.saga_winter_legacy_holds to service_role;
-- The reconciled marker is set ONLY after actual source coverage and legacy holds are independently verified.
create table if not exists public.saga_winter_cutover (
 id boolean primary key default true check(id),
 reconciliation_ref text not null check(length(reconciliation_ref)>0),
 verified_at timestamptz not null,
 ready boolean not null default false
);
alter table public.saga_winter_cutover enable row level security;
revoke all on public.saga_winter_cutover from public, anon, authenticated;
grant select,insert,update on public.saga_winter_cutover to service_role;

create or replace function public.reserve_saga_winter_direct(p_identity text,p_plan text,p_slots text[],p_guardian text,p_email text,p_phone text,p_player text,p_grade text,p_amount integer,p_capacity jsonb)
returns uuid language plpgsql security invoker set search_path=public as $$
declare reserved uuid; slot text; expected text[]; regular integer;
begin
 case p_plan
    when 'am' then expected:=array['28am']; regular:=5500;
    when 'pm' then expected:=array['28pm']; regular:=5500;
    when 'evening' then expected:=array['28eve']; regular:=4400;
    when 'daytime' then expected:=array['28am','28pm']; regular:=9900;
    when 'full' then expected:=array['28am','28pm','28eve']; regular:=12100;
    when 'day2am' then expected:=array['29am']; regular:=5500;
    when 'day2pm' then expected:=array['29pm']; regular:=5500;
    when 'day2full' then expected:=array['29am','29pm']; regular:=9900;
    when 'bothdaytime' then expected:=array['28am','28pm','29am','29pm']; regular:=18700;
    when 'bothfull' then expected:=array['28am','28pm','28eve','29am','29pm']; regular:=20900;
    else return null;
 end case;
 if p_slots is distinct from expected or p_amount is null or p_amount not in (regular,regular-1000) or p_identity is null or p_identity='' then return null; end if;
 if p_capacity is distinct from '{"28am":25,"28pm":25,"28eve":25,"29am":25,"29pm":25}'::jsonb then return null; end if;
 perform pg_advisory_xact_lock(hashtextextended('saga-winter-2026',0));
 if not exists(select 1 from public.saga_winter_cutover where id and ready) then return null; end if;
 -- Expired or failed checkout is not cancellation. Only documented release frees a hold.
 if exists(select 1 from public.saga_winter_applications where identity_hash=p_identity and slots && expected and release_approved_at is null)
 or exists(select 1 from public.saga_winter_legacy_holds where identity_hash=p_identity and slots && expected and release_approved_at is null) then return null; end if;
 if ((select count(*) from public.saga_winter_applications where plan=p_plan and release_approved_at is null)
 + (select count(*) from public.saga_winter_legacy_holds where plan=p_plan and release_approved_at is null))>=5 then return null; end if;
 foreach slot in array expected loop
  if ((select count(*) from public.saga_winter_applications where slot=any(slots) and release_approved_at is null)
  + (select count(*) from public.saga_winter_legacy_holds where slot=any(slots) and release_approved_at is null))>=25 then return null; end if;
 end loop;
 insert into public.saga_winter_applications(identity_hash,plan,slots,guardian,email,phone,player,grade,amount,guardian_consented_at,terms_version)
 values(p_identity,p_plan,expected,p_guardian,p_email,p_phone,p_player,p_grade,p_amount,now(),'saga-winter-2026-12-01') returning id into reserved;
 return reserved;
end; $$;
revoke all on function public.reserve_saga_winter_direct(text,text,text[],text,text,text,text,text,integer,jsonb) from public, anon, authenticated;
grant execute on function public.reserve_saga_winter_direct(text,text,text[],text,text,text,text,text,integer,jsonb) to service_role;
commit;
