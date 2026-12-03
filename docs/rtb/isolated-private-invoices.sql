-- Reviewable schema; apply only to the separately provisioned RTB project, after isolated-operations.sql.
-- No RBA HOMECOURT migration. No seed data. Staff binds an existing verified Stripe invoice; this schema never charges.
begin;
create table public.rtb_private_invoices(
 invoice_id text primary key check(invoice_id ~ '^in_[A-Za-z0-9]+$'),
 booking_ref text not null unique check(booking_ref ~ '^[A-Za-z0-9_-]{4,100}$'),
 user_id uuid not null references auth.users(id) on delete restrict,
 customer_id text not null check(customer_id ~ '^cus_[A-Za-z0-9]+$'),
 merchant_account_id text not null check(merchant_account_id='acct_1UGdxZRXDnnSs6XN'),
 offer_id text not null check(offer_id in ('sendai-day','move-check','team-check')),
 amount_jpy integer not null,
 due_at bigint not null check(due_at>0),
 service_at timestamptz not null,
 approved_by uuid not null references auth.users(id) on delete restrict,
 created_at timestamptz not null default now(),
 check((offer_id='sendai-day' and amount_jpy=3300) or (offer_id='move-check' and amount_jpy=11000) or (offer_id='team-check' and amount_jpy=16500))
);
create index rtb_private_invoices_owner on public.rtb_private_invoices(user_id,created_at);
alter table public.rtb_private_invoices enable row level security;
revoke all on public.rtb_private_invoices from public,anon,authenticated;
grant select,insert on public.rtb_private_invoices to service_role;
commit;
