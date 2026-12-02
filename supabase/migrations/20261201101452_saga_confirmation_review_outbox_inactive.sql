-- Saga post-payment confirmation queue. This is an internal review queue, not permission to send mail.
-- Apply only after isolated database verification; no existing application is modified.
create table if not exists public.saga_winter_confirmation_outbox (
 application_id uuid primary key references public.saga_winter_applications(id),
 state text not null default 'pending_review' check(state in ('pending_review','blocked','approved','sent')),
 queued_at timestamptz not null default now(),
 approved_at timestamptz,
 sent_at timestamptz,
 gmail_message_id text unique,
 check(state not in ('approved','sent') or approved_at is not null),
 check(state<>'sent' or (sent_at is not null and gmail_message_id is not null))
);
alter table public.saga_winter_confirmation_outbox enable row level security;
revoke all on public.saga_winter_confirmation_outbox from public, anon, authenticated;
grant select,insert,update on public.saga_winter_confirmation_outbox to service_role;
create or replace function public.saga_queue_confirmation()
returns trigger language plpgsql security invoker set search_path=public as $$
begin
 if new.status='paid' and new.stripe_payment_intent_id is not null and new.stripe_charge_id is not null
 and new.guardian_consented_at is not null and new.terms_version='saga-winter-2026-12-01'
 and not new.payment_review_required and new.refunded_amount=0 and new.release_approved_at is null then
  insert into public.saga_winter_confirmation_outbox(application_id) values(new.id) on conflict(application_id) do nothing;
 else
  update public.saga_winter_confirmation_outbox set state='blocked' where application_id=new.id and state in ('pending_review','approved');
 end if;
 return new;
end; $$;
revoke all on function public.saga_queue_confirmation() from public, anon, authenticated;
grant execute on function public.saga_queue_confirmation() to service_role;
create trigger saga_queue_confirmation_after_update
after update of status,stripe_payment_intent_id,stripe_charge_id,payment_review_required,refunded_amount,release_approved_at on public.saga_winter_applications
for each row execute function public.saga_queue_confirmation();
