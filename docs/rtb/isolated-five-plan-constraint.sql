-- Apply only to the dedicated RTB project after verifying the existing constraint.
-- Extends accepted plan identifiers; preserves every existing row.
alter table public.rtb_subscriptions
 drop constraint rtb_subscriptions_plan_id_check,
 add constraint rtb_subscriptions_plan_id_check
 check (plan_id in ('base','performance','athlete-2','athlete-4','athlete-8','unrecognized'));
