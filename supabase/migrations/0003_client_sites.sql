create table public.client_sites (
  slug text primary key,
  design text not null,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.client_sites enable row level security;
create policy "admin write" on public.client_sites for all to authenticated using (true) with check (true);
-- Guests can fetch one invitation by link name, but cannot list all clients.
create function public.get_client_site(p_slug text) returns setof public.client_sites
language sql stable security definer set search_path = public
as $$ select * from public.client_sites where slug = p_slug $$;
grant execute on function public.get_client_site(text) to anon, authenticated;
