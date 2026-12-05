-- Isolated CI database only: synthetic records, no live keys or customer data.
create schema if not exists private;
create schema if not exists auth;
create function private.is_global_admin() returns boolean language sql stable as $$select current_setting('rba.ci_admin', true)='yes'$$;
create function auth.uid() returns uuid language sql stable as $$select null::uuid$$;
create table public.rizehope_2027_capacity(event_key text primary key,max_teams integer not null);
insert into public.rizehope_2027_capacity values('rizehope_japan_2027',2);
create table public.rizehope_2027_team_entries(
 id uuid primary key default gen_random_uuid(),event_key text not null default 'rizehope_japan_2027',category text not null,
 team_name text not null,region text not null,team_key text not null,adult_representative text not null,representative_email text not null,
 source_form_id text not null,source_submission_id text not null,source_submitted_at timestamptz not null,status text not null default 'inquiry',
 terms_version text,terms_accepted_at timestamptz,stripe_deposit_checkout_session_id text unique,stripe_deposit_payment_intent_id text unique,
 stripe_balance_checkout_session_id text unique,stripe_balance_payment_intent_id text unique,deposit_paid_at timestamptz,balance_paid_at timestamptz,accepted_at timestamptz,
 updated_at timestamptz not null default now(),created_at timestamptz not null default now(),unique(source_form_id,source_submission_id),unique(event_key,category,team_key)
);
create table public.rizehope_2027_payment_audit(id bigint generated always as identity primary key,entry_id uuid not null references public.rizehope_2027_team_entries(id),action text not null,actor uuid,stripe_event_id text unique,payment_intent_id text,amount_jpy integer,details jsonb not null default '{}',created_at timestamptz not null default now());
alter table public.rizehope_2027_team_entries enable row level security;
alter table public.rizehope_2027_payment_audit enable row level security;
alter table public.rizehope_2027_capacity enable row level security;
grant select,insert,update on public.rizehope_2027_team_entries,public.rizehope_2027_payment_audit to service_role;
grant select,update on public.rizehope_2027_capacity to service_role;
grant usage,select on sequence public.rizehope_2027_payment_audit_id_seq to service_role;
\ir ../docs/rizehope-conditional-deposit-db-review.sql
do $$
begin
 if has_function_privilege('anon','public.rizehope_2027_reconcile_provisional_deposit(text,text,text,text,text,timestamptz,text,text,text,timestamptz,integer,text,boolean,integer,boolean,text)','EXECUTE') or has_function_privilege('authenticated','public.rizehope_2027_reconcile_provisional_deposit(text,text,text,text,text,timestamptz,text,text,text,timestamptz,integer,text,boolean,integer,boolean,text)','EXECUTE') then raise exception 'provisional reconciliation exposed'; end if;
end $$;
set role service_role;
do $$
declare a uuid; b uuid;
begin
 a:=public.rizehope_2027_reconcile_provisional_deposit('Synthetic Team A','CI','Synthetic Adult','a@example.invalid','1234567890',now(),'cs_live_syntheticA','pi_syntheticA','ch_syntheticA',now(),33000,'jpy',true,0,false,'ci-evidence-A');
 b:=public.rizehope_2027_reconcile_provisional_deposit('Synthetic Team A','CI','Synthetic Adult','a@example.invalid','1234567890',now(),'cs_live_syntheticA','pi_syntheticA','ch_syntheticA',now(),33000,'jpy',true,0,false,'ci-evidence-A');
 if a<>b or (select count(*) from public.rizehope_2027_payment_audit where entry_id=a)<>1 then raise exception 'provisional replay duplicated'; end if;
 if not exists(select 1 from public.rizehope_2027_team_entries where id=a and status='reviewing' and deposit_paid_at is not null and accepted_at is null and terms_accepted_at is null) then raise exception 'provisional payment incorrectly accepted'; end if;
 begin
  perform public.rizehope_2027_reconcile_provisional_deposit('Synthetic Team B','CI','Synthetic Adult','b@example.invalid','1234567891',now(),'cs_live_syntheticB','pi_syntheticB','ch_syntheticB',now(),33000,'jpy',true,100,false,'ci-evidence-B');
  raise exception 'refunded payment incorrectly accepted';
 exception when others then if sqlerrm<>'unverified_provisional_payment' then raise; end if; end;
 begin
  perform public.rizehope_2027_reconcile_provisional_deposit('Synthetic Team B','CI','Synthetic Adult','b@example.invalid','1234567891',now(),'cs_live_syntheticA','pi_syntheticA','ch_syntheticA',now(),33000,'jpy',true,0,false,'ci-evidence-B');
  raise exception 'duplicate intent incorrectly accepted';
 exception when unique_violation then null; end;
end $$;
reset role;
do $$
declare a uuid; b uuid; c uuid;
begin
 select id into a from public.rizehope_2027_team_entries where source_submission_id='1234567890';
 insert into public.rizehope_2027_team_entries(category,team_name,region,team_key,adult_representative,representative_email,source_form_id,source_submission_id,source_submitted_at) values('japan','Team B','CI','team-b','Synthetic Adult','b@example.invalid','263223566035050','1234567891',now()) returning id into b;
 insert into public.rizehope_2027_team_entries(category,team_name,region,team_key,adult_representative,representative_email,source_form_id,source_submission_id,source_submitted_at) values('japan','Team C','CI','team-c','Synthetic Adult','c@example.invalid','263223566035050','1234567892',now()) returning id into c;
 perform set_config('rba.ci_admin','no',true);
 begin perform public.rizehope_2027_accept_prepaid_team(a,'ci-final-v1','ci-final-evidence');raise exception 'non-admin approval';exception when insufficient_privilege then null;end;
 perform set_config('rba.ci_admin','yes',true);
 begin perform public.rizehope_2027_accept_team(a,'ci-final-v1');raise exception 'old path could request duplicate deposit';exception when others then if sqlerrm<>'already_paid_use_prepaid_approval' then raise;end if;end;
 perform public.rizehope_2027_accept_team(b,'ci-final-v1');
 begin perform public.rizehope_2027_accept_team(c,'ci-final-v1');raise exception 'provisional deposit ignored by capacity';exception when others then if sqlerrm<>'ten_team_capacity_full' then raise;end if;end;
 perform public.rizehope_2027_accept_prepaid_team(a,'ci-final-v1','ci-final-evidence');
 if not exists(select 1 from public.rizehope_2027_team_entries where id=a and status='deposit_paid' and accepted_at is not null and terms_accepted_at is not null and balance_paid_at is null) then raise exception 'prepaid approval transition invalid'; end if;
end $$;
