-- Per-couple RSVP storage keyed by invitation slug
create table public.rsvps (
  id uuid primary key default gen_random_uuid(),
  invitation_slug text not null check (invitation_slug ~ '^[a-z0-9-]+$' and char_length(invitation_slug) between 1 and 80),
  name text not null check (char_length(trim(name)) between 2 and 120),
  guests integer not null default 0 check (guests >= 0 and guests <= 12),
  attending text not null check (attending in ('yes', 'no')),
  message text check (message is null or char_length(message) <= 400),
  theme text check (theme is null or char_length(theme) <= 80),
  submitted_at timestamptz not null default now()
);

create index rsvps_invitation_slug_submitted_at_idx
  on public.rsvps (invitation_slug, submitted_at desc);

alter table public.rsvps enable row level security;

-- Guests may submit an RSVP for a valid invitation slug, but cannot read or delete any records.
create policy "guest submit rsvp" on public.rsvps
  for insert to anon, authenticated
  with check (
    invitation_slug ~ '^[a-z0-9-]+$'
    and char_length(trim(name)) between 2 and 120
  );

-- Only authenticated admins may read or remove RSVP records.
create policy "admin read rsvps" on public.rsvps
  for select to authenticated
  using (true);

create policy "admin delete rsvps" on public.rsvps
  for delete to authenticated
  using (true);
