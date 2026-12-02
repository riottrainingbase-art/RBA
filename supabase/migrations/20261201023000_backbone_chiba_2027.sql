-- Dedicated private ledger. Apply only after review and historical payment reconciliation.
create table if not exists public.backbone_chiba_2027_registrations (
 id uuid primary key default gen_random_uuid(),
 identity_key text not null unique check(length(identity_key)=64),
 guardian_email text not null,
 guardian_name text not null,
 guardian_phone text not null,
 player_name text not null,
 player_kana text not null,
 grade text not null,
 terms_version text not null,
 amount_jpy integer not null default 6600 check(amount_jpy=6600),
 status text not null default 'creating' check(status in ('creating','checkout_open','paid','expired','refunded','payment_review','cancelled')),
 checkout_session_id text unique,
 payment_intent_id text unique,
 paid_at timestamptz,
 created_at timestamptz not null default now()
);
alter table public.backbone_chiba_2027_registrations enable row level security;
revoke all on public.backbone_chiba_2027_registrations from anon, authenticated, public;
grant select,insert,update on public.backbone_chiba_2027_registrations to service_role;
create or replace function public.reserve_backbone_chiba_2027(p_key text,p_email text,p_guardian text,p_phone text,p_player text,p_kana text,p_grade text,p_terms text,p_capacity integer)
returns text language plpgsql security invoker set search_path=public as $$
declare reserved uuid;
begin
 if p_capacity<>60 or length(p_key)<>64 or length(p_terms)=0 then raise exception 'invalid configuration'; end if;
 perform pg_advisory_xact_lock(hashtextextended('backbone_chiba_2027_round1',0));
 if exists(select 1 from public.backbone_chiba_2027_registrations where identity_key=p_key) then return 'duplicate'; end if;
 if (select count(*) from public.backbone_chiba_2027_registrations where status not in ('expired','cancelled'))>=p_capacity then return 'full'; end if;
 insert into public.backbone_chiba_2027_registrations(identity_key,guardian_email,guardian_name,guardian_phone,player_name,player_kana,grade,terms_version)
 values(p_key,p_email,p_guardian,p_phone,p_player,p_kana,p_grade,p_terms) returning id into reserved;
 return reserved::text;
end;
$$;
revoke all on function public.reserve_backbone_chiba_2027(text,text,text,text,text,text,text,text,integer) from public,anon,authenticated;
grant execute on function public.reserve_backbone_chiba_2027(text,text,text,text,text,text,text,text,integer) to service_role;
