# Database Schema & TypeScript Contracts — AuraInvite

## 1. Entity Relationship Overview
- **`admin_profiles`** (1) ── creates ──> (N) **`invitations`**
- **`invitations`** (1) ── contains ──> (N) **`invitation_events`** (ordered by `sort_order`)

## 2. PostgreSQL (Supabase) DDL

```sql
-- Enable UUID extension
create extension if not exists "pgcrypto";

-- Enums
create type invitation_category as enum (
  'wedding',
  'milestone',       -- Birthday, Anniversary, Baby Shower
  'social_festive',  -- Engagement, Housewarming, Festive
  'corporate'        -- Corporate, Gala, Product Launch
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

  -- Background & Hero styling
  hero_image_url    text,
  motif_style       text not null default 'none', -- 'none' | 'floral' | 'geometric' | 'confetti' | 'minimal-frame'
  custom_tokens     jsonb,                        -- Optional validated hex overrides

  -- Localization config
  default_locale    text not null default 'en',
  supported_locales text[] not null default array['en'],

  -- Localized hero content: { "en": { ... }, "hi": { ... }, "bn": { ... } }
  localized_content jsonb not null,

  -- WhatsApp / Open Graph preview settings
  og_config         jsonb not null default '{}'::jsonb,

  -- Access & Audit
  preview_token     uuid not null default gen_random_uuid(),
  created_by        uuid references auth.users(id) on delete set null,
  published_at      timestamptz,
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now()
);

-- 2. Invitation Events Table (Multi-Event Schedule)
create table public.invitation_events (
  id                uuid primary key default gen_random_uuid(),
  invitation_id     uuid not null references public.invitations(id) on delete cascade,
  sort_order        integer not null default 0,
  event_type        text not null,                -- e.g., 'haldi', 'mehendi', 'ceremony', 'keynote'

  -- Schedule
  start_at          timestamptz not null,
  end_at            timestamptz,
  timezone          text not null default 'Asia/Kolkata',

  -- Location & Maps
  venue_address     text,
  maps_url          text,
  latitude          double precision,
  longitude         double precision,

  -- Per-Event Contrast Styling
  contrast_preset   text not null default 'inherit', -- 'inherit' | 'haldi-marigold' | 'mehendi-emerald' | ...
  card_image_url    text,
  custom_palette    jsonb,                           -- Optional custom surface/ink override

  -- Localized event details: { "en": { "title": "...", "venue_name": "...", "dress_code": "...", "notes": "..." } }
  localized_details jsonb not null,

  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now()
);

-- Indexes
create index idx_invitations_slug on public.invitations(slug);
create index idx_invitations_status on public.invitations(status);
create index idx_events_invitation_order on public.invitation_events(invitation_id, sort_order);

-- Auto-update updated_at trigger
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

-- Public guests can read ONLY published invitations & their events
create policy "Public read published invitations"
  on public.invitations for select
  using (status = 'published');

create policy "Public read events of published invitations"
  on public.invitation_events for select
  using (
    exists (
      select 1 from public.invitations i
      where i.id = invitation_events.invitation_id
      and i.status = 'published'
    )
  );

-- Authenticated Admins have full CRUD
create policy "Admins full access invitations"
  on public.invitations for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

create policy "Admins full access events"
  on public.invitation_events for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');
```

## 3. Core TypeScript Interfaces (`src/types/invitation.ts`)

```ts
export type LocaleCode = 'en' | 'hi' | 'bn';

export type MasterThemeId =
  | 'minimalist-luxury'
  | 'royal-traditional'
  | 'modern-dark'
  | 'vibrant-playful';

export type ContrastPresetId =
  | 'inherit'
  | 'haldi-marigold'
  | 'mehendi-emerald'
  | 'sangeet-midnight'
  | 'crimson-ceremony'
  | 'ivory-elegance'
  | 'pastel-blush'
  | 'pastel-sky'
  | 'corporate-slate';

export interface LocalizedHeroContent {
  eyebrow?: string;        // e.g., "Together with their families" / "Annual Summit 2026"
  title: string;           // e.g., "Aarav & Meera"
  subtitle?: string;       // e.g., "Invite you to celebrate their wedding"
  host_line?: string;      // e.g., "Hosted by the Sharma & Sen Families"
  welcome_note?: string;   // Short warm invitation message
  date_summary: string;    // e.g., "December 12–14, 2026 • Kolkata"
}

export interface LocalizedEventDetails {
  title: string;           // e.g., "Haldi Ceremony"
  subtitle?: string;       // e.g., "A morning of turmeric, marigolds & music"
  venue_name: string;      // e.g., "The Courtyard Lawn, Taj Bengal"
  dress_code?: string;     // e.g., "Shades of Yellow & Ivory"
  notes?: string;          // e.g., "Valet parking available at Gate 2"
}

export interface InvitationEvent {
  id: string;
  invitation_id: string;
  sort_order: number;
  event_type: string;
  start_at: string;        // ISO-8601 UTC timestamp
  end_at?: string | null;
  timezone: string;        // IANA timezone e.g. "Asia/Kolkata"
  venue_address?: string | null;
  maps_url?: string | null;
  latitude?: number | null;
  longitude?: number | null;
  contrast_preset: ContrastPresetId;
  card_image_url?: string | null;
  localized_details: Partial<Record<LocaleCode, LocalizedEventDetails>>;
}
```

## 4. Sample Multi-Event Multi-Language Payload

```json
{
  "slug": "aarav-and-meera",
  "category": "wedding",
  "status": "published",
  "master_theme": "minimalist-luxury",
  "default_locale": "en",
  "supported_locales": ["en", "hi", "bn"],
  "localized_content": {
    "en": {
      "eyebrow": "Together with their families",
      "title": "Aarav & Meera",
      "subtitle": "Cordially invite you to celebrate their wedding",
      "date_summary": "December 12–14, 2026 • Kolkata"
    },
    "hi": {
      "eyebrow": "परिवार सहित सादर आमंत्रण",
      "title": "आरव एवं मीरा",
      "subtitle": "के शुभ विवाह उत्सव में पधारने का स्नेहभरा निमंत्रण",
      "date_summary": "12–14 दिसंबर 2026 • कोलकाता"
    },
    "bn": {
      "eyebrow": "সপরিবারে সাদর আমন্ত্রণ",
      "title": "আরভ ও মীরা",
      "subtitle": "এর শুভ বিবাহ অনুষ্ঠানে আপনার উপস্থিতি একান্ত কাম্য",
      "date_summary": "১২–১৪ ডিসেম্বর ২০২৬ • কলকাতা"
    }
  },
  "events": [
    {
      "sort_order": 1,
      "event_type": "haldi",
      "start_at": "2026-12-12T04:30:00Z",
      "end_at": "2026-12-12T07:30:00Z",
      "timezone": "Asia/Kolkata",
      "contrast_preset": "haldi-marigold",
      "maps_url": "https://maps.google.com/?q=Taj+Bengal+Kolkata",
      "localized_details": {
        "en": {
          "title": "Haldi & Gaye Holud",
          "venue_name": "Poolside Courtyard, Taj Bengal",
          "dress_code": "Shades of Yellow & Ivory"
        },
        "bn": {
          "title": "গায়ে হলুদ",
          "venue_name": "পুলসাইড কোর্টইয়ার্ড, তাজ বেঙ্গল",
          "dress_code": "হলুদ ও সাদা ঐতিহ্যবাহী পোশাক"
        }
      }
    },
    {
      "sort_order": 2,
      "event_type": "reception",
      "start_at": "2026-12-14T13:30:00Z",
      "end_at": "2026-12-14T17:30:00Z",
      "timezone": "Asia/Kolkata",
      "contrast_preset": "sangeet-midnight",
      "maps_url": "https://maps.google.com/?q=ITC+Royal+Bengal+Kolkata",
      "localized_details": {
        "en": {
          "title": "Grand Reception",
          "venue_name": "Bengal Ballroom, ITC Royal Bengal",
          "dress_code": "Formal Ethnic or Black Tie"
        }
      }
    }
  ]
}
```
