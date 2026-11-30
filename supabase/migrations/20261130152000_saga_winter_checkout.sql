-- Saga guardian roster; never expose to anonymous or authenticated clients.
create table if not exists public.saga_winter_applications (
  id uuid primary key default gen_random_uuid(),
  identity_hash text not null,
  plan text not null,
  slots text[] not null,
  guardian text not null, email text not null, phone text not null, player text not null, grade text not null,
  amount integer not null check (amount>0),
  status text not null default 'creating' check (status in ('creating','open','paid','expired','failed')),
  stripe_session_id text unique, stripe_payment_intent_id text unique,
  created_at timestamptz not null default now(), paid_at timestamptz
);
alter table public.saga_winter_applications enable row level security;
revoke all on public.saga_winter_applications from public, anon, authenticated;
grant select,insert,update on public.saga_winter_applications to service_role;
create index if not exists saga_winter_active_slots on public.saga_winter_applications using gin(slots) where status in ('creating','open','paid');

create or replace function public.reserve_saga_winter(p_identity text,p_plan text,p_slots text[],p_guardian text,p_email text,p_phone text,p_player text,p_grade text,p_amount integer,p_capacity jsonb)
returns uuid language plpgsql security invoker set search_path=public as $$
declare reserved uuid; slot text; max_places integer; expected text[]; regular integer;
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
  if p_slots is distinct from expected or p_amount is null or p_amount not in (regular,regular-1000) or p_capacity is null then return null; end if;
  perform pg_advisory_xact_lock(hashtextextended('saga-winter-2026',0));
  if exists(select 1 from public.saga_winter_applications where identity_hash=p_identity and slots && expected and status in ('creating','open','paid')) then return null; end if;
  foreach slot in array expected loop
    max_places:=(p_capacity->>slot)::integer;
    if max_places is null or max_places<1 or max_places>100 then return null; end if;
    if (select count(*) from public.saga_winter_applications where slot=any(slots) and status in ('creating','open','paid'))>=max_places then return null; end if;
  end loop;
  insert into public.saga_winter_applications(identity_hash,plan,slots,guardian,email,phone,player,grade,amount)
  values(p_identity,p_plan,expected,p_guardian,p_email,p_phone,p_player,p_grade,p_amount) returning id into reserved;
  return reserved;
end; $$;
revoke all on function public.reserve_saga_winter(text,text,text[],text,text,text,text,text,integer,jsonb) from public, anon, authenticated;
grant execute on function public.reserve_saga_winter(text,text,text[],text,text,text,text,text,integer,jsonb) to service_role;
