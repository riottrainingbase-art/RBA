-- Deployment candidate only; apply after review, before enabling the webhook.
-- The queue contains payment references, not guardian/player personal data.
begin;
create table if not exists public.aichi_direct_payment_review (
 stripe_session_id text primary key,
 stripe_payment_intent_id text not null unique,
 stripe_event_id text not null unique,
 payment_link_id text not null,
 plan text not null,
 amount integer not null,
 currency text not null check(currency='jpy'),
 observed_event_at timestamptz not null,
 late_event boolean not null default false,
 review_state text not null default 'pending' check(review_state in ('pending','review','resolved')),
 created_at timestamptz not null default now(),
 check((payment_link_id='plink_1UgiyTRXDnnSs6XNHu6R5ry4' and plan='am' and amount=6600)
    or (payment_link_id='plink_1UgiyURXDnnSs6XNe8IoVSOJ' and plan='pm' and amount=6600)
    or (payment_link_id='plink_1UgiyVRXDnnSs6XNx5LmR0Uz' and plan='full' and amount=11000))
);
alter table public.aichi_direct_payment_review enable row level security;
revoke all on public.aichi_direct_payment_review from public, anon, authenticated;
grant select,insert,update on public.aichi_direct_payment_review to service_role;
commit;
