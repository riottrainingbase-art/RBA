-- Inactive infrastructure only; preserve all data and leave all release gates closed.
do $guard$
begin
 perform pg_advisory_xact_lock(hashtextextended('saga-winter-2026',0));
 if exists(select 1 from public.saga_winter_cutover where ready) then
  raise exception 'direct checkout is active; stop and reconcile before migration';
 end if;
 if exists(select 1 from public.saga_winter_applications) then
  raise exception 'native registrations exist; review before changing reservation function';
 end if;
end;
$guard$;

-- Retain both original identity variants without consuming a second seat.
alter table public.saga_winter_legacy_holds
 add column duplicate_of_source_ref text references public.saga_winter_legacy_holds(source_ref) on delete restrict,
 add column duplicate_evidence_ref text;
alter table public.saga_winter_legacy_holds add constraint saga_duplicate_hold_evidence_check check (
 (duplicate_of_source_ref is null and duplicate_evidence_ref is null)
 or (duplicate_of_source_ref is not null and duplicate_of_source_ref<>source_ref and release_approved_at is not null and identity_hash is not null and duplicate_evidence_ref is not null and length(trim(duplicate_evidence_ref))>0)
);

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
 or exists(select 1 from public.saga_winter_legacy_holds where identity_hash=p_identity and slots && expected and release_approved_at is null)
 or exists(select 1 from public.saga_winter_legacy_holds alias_hold join public.saga_winter_legacy_holds canonical on canonical.source_ref=alias_hold.duplicate_of_source_ref where alias_hold.identity_hash=p_identity and canonical.release_approved_at is null and canonical.slots && expected) then return null; end if;
 -- Direct checkout uses shared slot capacity only; legacy hosted-link quotas must remain until retired.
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
