-- Phase 1: Unify religion list (`tradition`) and keep `region` separate.
-- Matches src/lib/catalog/traditions.ts.

alter table public.invitations
  add column if not exists region text;

-- Migrate any legacy values stored before the shared religion list existed.
update public.invitations
  set tradition = 'muslim'
  where lower(tradition) = 'islamic';

update public.invitations
  set tradition = 'interfaith'
  where lower(tradition) = 'classic';

update public.invitations
  set tradition = 'hindu'
  where lower(tradition) = 'regional';

-- Enforce the unified religion and region lists at the database layer.
alter table public.invitations
  drop constraint if exists invitations_tradition_check;

alter table public.invitations
  add constraint invitations_tradition_check
  check (
    tradition is null or tradition in (
      'hindu',
      'muslim',
      'sikh',
      'christian',
      'jewish',
      'buddhist',
      'jain',
      'interfaith'
    )
  );

alter table public.invitations
  drop constraint if exists invitations_region_check;

alter table public.invitations
  add constraint invitations_region_check
  check (
    region is null or region in (
      'south-indian',
      'bengali',
      'marathi',
      'punjabi',
      'rajasthani',
      'goan',
      'lucknowi',
      'pan-indian',
      'international'
    )
  );
