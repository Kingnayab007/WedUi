-- Phase 2: Add tier & custom_domain columns with CHECK constraint.
-- Matches src/lib/catalog/tiers.ts.

alter table public.invitations
  add column if not exists tier text not null default 'signature',
  add column if not exists custom_domain text;

alter table public.invitations
  drop constraint if exists invitations_tier_check;

alter table public.invitations
  add constraint invitations_tier_check
  check (tier in ('essential', 'signature', 'royal', 'bespoke'));
