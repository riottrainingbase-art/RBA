-- REVIEW ONLY: execute in disposable QA, never apply to production without approval.
begin;
create table public.rba_overseas_intake_programmes_v1 (
 programme text primary key,
 enabled boolean not null default false,
 legacy_reconciled boolean not null default false,
 check (not enabled or legacy_reconciled),
 check (programme in ('korea-future-exchange','penang-camp-planning','taiwan-exchange-planning','other-overseas-enquiry','malaysia-kl-exchange','china-haikou-2027','usa-development-2027','philippines-development','guam-development','southeast-asia-development','hong-kong-development','oceania-development','uae-development','brazil-development','europe-development'))
);
insert into public.rba_overseas_intake_programmes_v1(programme) values
 ('korea-future-exchange'),('penang-camp-planning'),('taiwan-exchange-planning'),('other-overseas-enquiry'),('malaysia-kl-exchange'),('china-haikou-2027'),('usa-development-2027'),('philippines-development'),('guam-development'),('southeast-asia-development'),('hong-kong-development'),('oceania-development'),('uae-development'),('brazil-development'),('europe-development');
create table public.rba_overseas_legacy_refs_v1 (
 source text not null check(source in ('jotform','gmail')),
 source_id text not null check(length(source_id) between 1 and 240),
 programme text not null references public.rba_overseas_intake_programmes_v1(programme),
 email text not null check(email=lower(trim(email)) and length(email) between 3 and 254),
 primary key(source,source_id,programme)
);
create index rba_overseas_legacy_email_v1 on public.rba_overseas_legacy_refs_v1(programme,email);
create table public.rba_overseas_interests_v1 (
 id uuid primary key default gen_random_uuid(),
 programme text not null references public.rba_overseas_intake_programmes_v1(programme),
 user_id uuid not null,
 email text not null check(email=lower(trim(email)) and length(email) between 3 and 254),
 role text not null check(role in ('guardian','adult-player','team-representative','coach')),
 age_group text not null check(age_group in ('U8','U10','U12','U15','U18','adult','mixed','undecided')),
 participant_count integer not null check(participant_count between 1 and 100),
 preferred_month text check(preferred_month is null or preferred_month ~ '^20[2-9][0-9]-(0[1-9]|1[0-2])$'),
 locale text not null check(locale in ('ja','en','zh-tw','ko')),
 consent_version text not null check(consent_version='overseas-interest-2026-12-05-v1'),
 consent_at timestamptz not null default now(),
 status text not null default 'interest' check(status in ('interest','review','withdrawn')),
 created_at timestamptz not null default now(),
 unique(programme,user_id), unique(programme,email)
);
alter table public.rba_overseas_intake_programmes_v1 enable row level security;
alter table public.rba_overseas_legacy_refs_v1 enable row level security;
alter table public.rba_overseas_interests_v1 enable row level security;
revoke all on public.rba_overseas_intake_programmes_v1,public.rba_overseas_legacy_refs_v1,public.rba_overseas_interests_v1 from public,anon,authenticated;
grant select on public.rba_overseas_intake_programmes_v1,public.rba_overseas_legacy_refs_v1 to service_role;
grant select,insert on public.rba_overseas_interests_v1 to service_role;
create function public.rba_overseas_register_interest_v1(p_user uuid,p_email text,p_programme text,p_role text,p_age text,p_count integer,p_month text,p_locale text,p_consent text)
returns text language plpgsql security invoker set search_path='' as $$
declare added uuid;
begin
 -- Operations must freeze legacy-source writes during reconciliation and activation.
 if not exists(select 1 from public.rba_overseas_intake_programmes_v1 where programme=p_programme and enabled and legacy_reconciled) then return 'closed'; end if;
 if p_user is null or p_email is null or p_email<>lower(trim(p_email)) then raise exception 'invalid identity'; end if;
 if exists(select 1 from public.rba_overseas_legacy_refs_v1 where programme=p_programme and email=p_email) then return 'existing'; end if;
 insert into public.rba_overseas_interests_v1(programme,user_id,email,role,age_group,participant_count,preferred_month,locale,consent_version)
 values(p_programme,p_user,p_email,p_role,p_age,p_count,p_month,p_locale,p_consent)
 on conflict do nothing returning id into added;
 if added is null then return 'existing'; end if;
 return 'received';
end;
$$;
revoke all on function public.rba_overseas_register_interest_v1(uuid,text,text,text,text,integer,text,text,text) from public,anon,authenticated;
grant execute on function public.rba_overseas_register_interest_v1(uuid,text,text,text,text,integer,text,text,text) to service_role;
commit;
