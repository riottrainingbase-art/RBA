-- REVIEW ONLY: apply to verified staging project first; not executed by this commit.
begin;
create table public.chiba_league_applications (
 id uuid primary key default gen_random_uuid(),
 created_at timestamptz not null default now(),
 team text not null check (char_length(trim(team)) between 1 and 100),
 representative text not null check (char_length(trim(representative)) between 1 and 100),
 email text not null check (char_length(email) between 3 and 254),
 phone text not null check (char_length(phone) between 8 and 30),
 category text not null check (category in ('U12','U10')),
 division text not null check (division in ('男子','女子','男女混合')),
 player_count integer not null check ((category='U12' and player_count between 5 and 20) or (category='U10' and player_count between 4 and 16)),
 referee text not null check (referee in ('yes','consult')),
 note text not null default '' check (char_length(note)<=500),
 terms_version text not null check (terms_version='chiba-development-league-2027-v1'),
 fee_jpy integer not null default 3000 check (fee_jpy=3000),
 status text not null default 'pending_review' check (status in ('pending_review','waitlist','payment_pending','confirmed','declined','cancelled')),
 payment_reference text unique,
 check (status<>'confirmed' or payment_reference is not null)
);
create unique index chiba_league_unique_active_team on public.chiba_league_applications (lower(trim(team)),lower(trim(email)),category,division) where status not in ('declined','cancelled');
alter table public.chiba_league_applications enable row level security;
revoke all on public.chiba_league_applications from public, anon, authenticated;
grant select,insert,update on public.chiba_league_applications to service_role;
commit;
