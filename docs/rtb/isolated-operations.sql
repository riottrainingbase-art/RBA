-- RTB isolated project only. Review and apply after separate project is provisioned.
-- Do not run against RBA HOMECOURT. No customer data seeded.
begin;
create table public.rtb_intro_slots(
 id uuid primary key default gen_random_uuid(),
 starts_at timestamptz not null,
 ends_at timestamptz not null,
 coach text not null check(char_length(coach) between 1 and 100),
 published boolean not null default true,
 booked_by uuid references auth.users(id) on delete restrict,
 booked_email text,
 booked_at timestamptz,
 created_at timestamptz not null default now(),
 check(ends_at=starts_at+interval '15 minutes'),
 check((booked_by is null and booked_email is null and booked_at is null) or (booked_by is not null and booked_email is not null and booked_at is not null)),
 check(published or booked_by is null),
 exclude using gist (tstzrange(starts_at,ends_at,'[)') with &&) where (published)
);
create index rtb_intro_slots_owner on public.rtb_intro_slots(booked_by,starts_at);
create table public.rtb_billing_events(
 event_id text primary key,
 event_type text not null,
 subscription_id text not null,
 received_at timestamptz not null default now()
);
create table public.rtb_subscriptions(
 subscription_id text primary key,
 customer_id text not null,
 plan_id text not null check(plan_id in ('base','performance','unrecognized')),
 status text not null,
 cancel_at_period_end boolean not null,
 observed_at timestamptz not null
);
create table public.rtb_member_bindings(
 user_id uuid primary key references auth.users(id) on delete restrict,
 customer_id text not null unique,
 merchant_account_id text not null,
 verified_at timestamptz not null default now()
);
alter table public.rtb_intro_slots enable row level security;
alter table public.rtb_billing_events enable row level security;
alter table public.rtb_subscriptions enable row level security;
alter table public.rtb_member_bindings enable row level security;
revoke all on public.rtb_intro_slots,public.rtb_billing_events,public.rtb_subscriptions,public.rtb_member_bindings from public,anon,authenticated;
grant select,insert,update,delete on public.rtb_intro_slots,public.rtb_billing_events,public.rtb_subscriptions,public.rtb_member_bindings to service_role;

create function public.rtb_book_intro(p_slot uuid,p_user uuid,p_email text)
returns boolean language plpgsql security invoker set search_path='' as $$
begin
 if p_user is null or p_email is null or length(p_email)>254 then return false;end if;
 -- Serialize requests from the same user; the conditional UPDATE locks the selected slot.
 perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(p_user::text,0));
 if exists(select 1 from public.rtb_intro_slots where booked_by=p_user and starts_at>now()) then return false;end if;
 update public.rtb_intro_slots set booked_by=p_user,booked_email=p_email,booked_at=now()
 where id=p_slot and published and booked_by is null and starts_at>=now()+interval '1 hour' and starts_at<=now()+interval '60 days';
 return found;
end;$$;
revoke all on function public.rtb_book_intro(uuid,uuid,text) from public,anon,authenticated;
grant execute on function public.rtb_book_intro(uuid,uuid,text) to service_role;

create function public.rtb_record_billing_event(p_event text,p_type text,p_subscription text,p_customer text,p_plan text,p_status text,p_cancel boolean,p_observed timestamptz)
returns boolean language plpgsql security invoker set search_path='' as $$
begin
 insert into public.rtb_billing_events(event_id,event_type,subscription_id) values(p_event,p_type,p_subscription) on conflict(event_id) do nothing;
 if not found then return false;end if;
 insert into public.rtb_subscriptions(subscription_id,customer_id,plan_id,status,cancel_at_period_end,observed_at)
 values(p_subscription,p_customer,p_plan,p_status,p_cancel,p_observed)
 on conflict(subscription_id) do update set customer_id=excluded.customer_id,plan_id=excluded.plan_id,status=excluded.status,cancel_at_period_end=excluded.cancel_at_period_end,observed_at=excluded.observed_at
 where public.rtb_subscriptions.observed_at<excluded.observed_at;
 return true;
end;$$;
revoke all on function public.rtb_record_billing_event(text,text,text,text,text,text,boolean,timestamptz) from public,anon,authenticated;
grant execute on function public.rtb_record_billing_event(text,text,text,text,text,text,boolean,timestamptz) to service_role;
commit;
