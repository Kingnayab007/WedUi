-- AuraInvite Initial Schema (Matches aurainvite-docs/04-DATA-SCHEMA.md)

create extension if not exists "pgcrypto";

create type invitation_category as enum (
  'wedding',
  'milestone',
  'social_festive',
  'corporate'
);

create type invitation_status as enum ('draft', 'published', 'archived');

create type master_theme_id as enum (
  'minimalist-luxury',
  'royal-traditional',
  'modern-dark',
  'vibrant-playful'
);

-- 1. Invitations Table
create table public.invitations (
  id                uuid primary key default gen_random_uuid(),
  slug              text not null unique,
  category          invitation_category not null default 'wedding',
  status            invitation_status not null default 'draft',
  master_theme      master_theme_id not null default 'minimalist-luxury',

  hero_image_url    text,
  motif_style       text not null default 'none',
  custom_tokens     jsonb,

  default_locale    text not null default 'en',
  supported_locales text[] not null default array['en'],
  localized_content jsonb not null,
  og_config         jsonb not null default '{}'::jsonb,

  preview_token     uuid not null default gen_random_uuid(),
  created_by        uuid references auth.users(id) on delete set null,
  published_at      timestamptz,
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now()
);

-- 2. Invitation Events Table
create table public.invitation_events (
  id                uuid primary key default gen_random_uuid(),
  invitation_id     uuid not null references public.invitations(id) on delete cascade,
  sort_order        integer not null default 0,
  event_type        text not null,

  start_at          timestamptz not null,
  end_at            timestamptz,
  timezone          text not null default 'Asia/Kolkata',

  venue_address     text,
  maps_url          text,
  latitude          double precision,
  longitude         double precision,

  contrast_preset   text not null default 'inherit',
  card_image_url    text,
  custom_palette    jsonb,

  localized_details jsonb not null,

  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now()
);

create index idx_invitations_slug on public.invitations(slug);
create index idx_invitations_status on public.invitations(status);
create index idx_events_invitation_order on public.invitation_events(invitation_id, sort_order);

create or replace function update_updated_at_column()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger trg_invitations_updated_at
  before update on public.invitations
  for each row execute function update_updated_at_column();

create trigger trg_events_updated_at
  before update on public.invitation_events
  for each row execute function update_updated_at_column();

-- Row-Level Security (RLS)
alter table public.invitations enable row level security;
alter table public.invitation_events enable row level security;

create policy "Public read published invitations"
  on public.invitations for select
  using (status in ('published', 'archived'));

create policy "Public read events of published invitations"
  on public.invitation_events for select
  using (
    exists (
      select 1 from public.invitations i
      where i.id = invitation_events.invitation_id
      and i.status in ('published', 'archived')
    )
  );

create policy "Admins full access invitations"
  on public.invitations for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

create policy "Admins full access events"
  on public.invitation_events for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

-- Storage bucket for hero & event card images
insert into storage.buckets (id, name, public)
values ('invitation-media', 'invitation-media', true)
on conflict (id) do nothing;

create policy "Public read invitation media"
  on storage.objects for select
  using (bucket_id = 'invitation-media');

create policy "Admins upload invitation media"
  on storage.objects for insert
  with check (bucket_id = 'invitation-media' and auth.role() = 'authenticated');

create policy "Admins update invitation media"
  on storage.objects for update
  using (bucket_id = 'invitation-media' and auth.role() = 'authenticated');

create policy "Admins delete invitation media"
  on storage.objects for delete
  using (bucket_id = 'invitation-media' and auth.role() = 'authenticated');
