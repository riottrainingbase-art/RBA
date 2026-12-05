-- Review artifact, disposable PostgreSQL QA only. Not a production migration.
-- Owner-only finance records. No public API, no Stripe request, no payment link creation.
begin;
create table public.rba_overseas_finance_quotes_v1(
 id uuid primary key default gen_random_uuid(),
 interest_id uuid not null references public.rba_overseas_interests_v1(id),
 version text not null check(length(trim(version)) between 1 and 80),
 total_jpy integer not null check(total_jpy between 2 and 10000000),
 deposit_jpy integer generated always as ((total_jpy+1)/2) stored,
 balance_jpy integer generated always as (total_jpy-(total_jpy+1)/2) stored,
 -- Reference evidence is internal and must be independently inspected by a director.
 evidence jsonb not null check(jsonb_typeof(evidence)='object'),
 approval_ref text check(approval_ref is null or length(trim(approval_ref)) between 1 and 240),
 approved_at timestamptz,
 terms_version text not null check(length(trim(terms_version)) between 1 and 80),
 accepted_terms_at timestamptz,
 balance_approval_ref text check(balance_approval_ref is null or length(trim(balance_approval_ref)) between 1 and 240),
 balance_approved_at timestamptz,
 check((balance_approval_ref is null)=(balance_approved_at is null)),
 status text not null default 'draft' check(status in ('draft','approved','superseded','cancelled')),
 created_at timestamptz not null default now(),
 unique(interest_id,version),
 unique(id,interest_id),
 check(status<>'approved' or (approval_ref is not null and approved_at is not null and accepted_terms_at is not null
   and evidence ?& array['host','dates','venue','eligibility','capacity','supervision','safeguarding','emergency','insurance','travel_contract','written_terms','guardian_consent','prior_payments']
   and not (evidence @> '{"host":null}'::jsonb)
   and jsonb_typeof(evidence->'host')='string'
   and jsonb_typeof(evidence->'dates')='string'
   and jsonb_typeof(evidence->'venue')='string'
   and jsonb_typeof(evidence->'eligibility')='string'
   and jsonb_typeof(evidence->'capacity')='string'
   and jsonb_typeof(evidence->'supervision')='string'
   and jsonb_typeof(evidence->'safeguarding')='string'
   and jsonb_typeof(evidence->'emergency')='string'
   and jsonb_typeof(evidence->'insurance')='string'
   and jsonb_typeof(evidence->'travel_contract')='string'
   and jsonb_typeof(evidence->'written_terms')='string'
   and jsonb_typeof(evidence->'guardian_consent')='string'
   and jsonb_typeof(evidence->'prior_payments')='string'
   and length(trim(evidence->>'host'))>0 and length(trim(evidence->>'dates'))>0 and length(trim(evidence->>'venue'))>0
   and length(trim(evidence->>'eligibility'))>0 and length(trim(evidence->>'capacity'))>0 and length(trim(evidence->>'supervision'))>0
   and length(trim(evidence->>'safeguarding'))>0 and length(trim(evidence->>'emergency'))>0 and length(trim(evidence->>'insurance'))>0
   and length(trim(evidence->>'travel_contract'))>0 and length(trim(evidence->>'written_terms'))>0
   and length(trim(evidence->>'guardian_consent'))>0 and length(trim(evidence->>'prior_payments'))>0))
);
create unique index rba_overseas_one_approved_quote_v1 on public.rba_overseas_finance_quotes_v1(interest_id) where status='approved';
create table public.rba_overseas_finance_receipts_v1(
 id uuid primary key default gen_random_uuid(),
 quote_id uuid not null,
 interest_id uuid not null,
 foreign key(quote_id,interest_id) references public.rba_overseas_finance_quotes_v1(id,interest_id),
 stage text not null check(stage in ('deposit','balance')),
 stripe_account text not null check(stripe_account='acct_1UGdxZRXDnnSs6XN'),
 payment_intent text not null unique check(payment_intent ~ '^pi_[A-Za-z0-9]+$'),
 checkout_session text not null unique check(checkout_session ~ '^cs_live_[A-Za-z0-9]+$'),
 amount_jpy integer not null check(amount_jpy>0),
 currency text not null check(currency='jpy'),
 -- Explicit human verification; an API event alone does not constitute admission.
 verification_ref text not null check(length(trim(verification_ref)) between 1 and 240),
 verified_at timestamptz not null default now(),
 unique(quote_id,stage), unique(interest_id,stage)
);
alter table public.rba_overseas_finance_quotes_v1 enable row level security;
alter table public.rba_overseas_finance_receipts_v1 enable row level security;
revoke all on public.rba_overseas_finance_quotes_v1,public.rba_overseas_finance_receipts_v1 from public,anon,authenticated,service_role;
-- Guard against stale quotes and concurrent duplicate payments. Reconcile only after
-- independently verifying Stripe live mode, paid checkout, succeeded intent, account,
-- quote version, stage metadata, exact amount and refund/dispute status.
create function public.rba_overseas_record_verified_receipt_v1(
 p_quote uuid,p_stage text,p_account text,p_intent text,p_session text,p_amount integer,p_currency text,p_verification text
) returns text language plpgsql security invoker set search_path='' as $$
declare
 q public.rba_overseas_finance_quotes_v1%rowtype;
 old_receipt public.rba_overseas_finance_receipts_v1%rowtype;
begin
 select * into q from public.rba_overseas_finance_quotes_v1 where id=p_quote for update;
 if not found or q.status<>'approved' then return 'not_approved'; end if;
 if not exists(select 1 from public.rba_overseas_interests_v1 i join public.rba_overseas_intake_programmes_v1 p on p.programme=i.programme
  where i.id=q.interest_id and i.status='review' and p.enabled and p.legacy_reconciled
  and i.programme in ('penang-camp-planning','china-haikou-2027','usa-development-2027')) then return 'not_approved'; end if;
 if p_stage is null or p_stage not in ('deposit','balance') or p_account is distinct from 'acct_1UGdxZRXDnnSs6XN' or p_currency is distinct from 'jpy'
  or p_intent is null or p_intent !~ '^pi_[A-Za-z0-9]+$' or p_session is null or p_session !~ '^cs_live_[A-Za-z0-9]+$'
  or p_verification is null or length(trim(p_verification)) not between 1 and 240
  or p_amount is distinct from (case when p_stage='deposit' then q.deposit_jpy else q.balance_jpy end) then return 'mismatch'; end if;
 select * into old_receipt from public.rba_overseas_finance_receipts_v1 where payment_intent=p_intent or checkout_session=p_session limit 1;
 if found then
  if old_receipt.quote_id=p_quote and old_receipt.stage=p_stage and old_receipt.payment_intent=p_intent and old_receipt.checkout_session=p_session and old_receipt.amount_jpy=p_amount then return 'existing'; end if;
  return 'conflict';
 end if;
 if exists(select 1 from public.rba_overseas_finance_receipts_v1 where interest_id=q.interest_id and quote_id<>p_quote) then return 'quote_conflict'; end if;
 if p_stage='balance' and not exists(select 1 from public.rba_overseas_finance_receipts_v1 where quote_id=p_quote and stage='deposit') then return 'deposit_required'; end if;
 if p_stage='balance' and (q.balance_approved_at is null or q.balance_approval_ref is null) then return 'balance_not_approved'; end if;
 insert into public.rba_overseas_finance_receipts_v1(quote_id,interest_id,stage,stripe_account,payment_intent,checkout_session,amount_jpy,currency,verification_ref)
 values(p_quote,q.interest_id,p_stage,p_account,p_intent,p_session,p_amount,p_currency,p_verification)
 on conflict do nothing;
 if not found then return 'conflict'; end if;
 return 'recorded';
end;
$$;
revoke all on function public.rba_overseas_record_verified_receipt_v1(uuid,text,text,text,text,integer,text,text) from public,anon,authenticated,service_role;
-- Once any receipt is recorded, a quote's financial identity and accepted
-- contract evidence are immutable. Corrections/refunds need a distinct ledger.
create function public.rba_overseas_lock_paid_quote_v1() returns trigger
language plpgsql security invoker set search_path='' as $$
begin
 if exists(select 1 from public.rba_overseas_finance_receipts_v1 where quote_id=old.id) then
  if tg_op='DELETE' then raise exception 'paid quote cannot be deleted'; end if;
  if row(new.id,new.interest_id,new.version,new.total_jpy,new.evidence,new.approval_ref,new.approved_at,new.terms_version,new.accepted_terms_at)
     is distinct from row(old.id,old.interest_id,old.version,old.total_jpy,old.evidence,old.approval_ref,old.approved_at,old.terms_version,old.accepted_terms_at)
    then raise exception 'paid quote cannot be altered'; end if;
  if old.balance_approved_at is not null and row(new.balance_approval_ref,new.balance_approved_at) is distinct from row(old.balance_approval_ref,old.balance_approved_at)
    then raise exception 'balance release cannot be overwritten'; end if;
 end if;
 if tg_op='DELETE' then return old; end if;
 return new;
end;
$$;
revoke all on function public.rba_overseas_lock_paid_quote_v1() from public,anon,authenticated,service_role;
create trigger rba_overseas_lock_paid_quote_v1 before update or delete on public.rba_overseas_finance_quotes_v1 for each row execute function public.rba_overseas_lock_paid_quote_v1();
create function public.rba_overseas_immutable_receipt_v1() returns trigger
language plpgsql security invoker set search_path='' as $$
begin raise exception 'verified receipt is immutable; use separate correction review'; end;
$$;
revoke all on function public.rba_overseas_immutable_receipt_v1() from public,anon,authenticated,service_role;
create trigger rba_overseas_immutable_receipt_v1 before update or delete on public.rba_overseas_finance_receipts_v1 for each row execute function public.rba_overseas_immutable_receipt_v1();
-- No customer confirmation is sent or implied. Finance correction/refund/dispute and
-- final admission must use a separately approved workflow. Do not mutate old receipts.
commit;
