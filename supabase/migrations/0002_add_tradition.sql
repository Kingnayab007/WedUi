-- 3. Add religious/cultural tradition dimension to invitations.
-- Drives the themed backdrop motif, the animated bride & groom couple
-- illustration in the hero, and the themed card slide-in transitions.
alter table public.invitations
  add column if not exists tradition text;
