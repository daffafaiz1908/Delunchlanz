do $$
begin
  if not exists (select 1 from pg_type where typname = 'registration_type') then
    create type public.registration_type as enum ('GUESTLIST', 'HOSTING');
  end if;

  if not exists (select 1 from pg_type where typname = 'registration_status') then
    create type public.registration_status as enum ('PENDING', 'CONFIRMED', 'CANCELLED');
  end if;
end $$;

-- ---------------------------------------------------------------------------
-- Events
-- ---------------------------------------------------------------------------
create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  venue text not null,
  event_date timestamptz not null,
  poster_url text,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Event tables (hosting inventory)
-- ---------------------------------------------------------------------------
create table if not exists public.event_tables (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references public.events (id) on delete cascade,
  table_name text not null,
  total_quota integer not null default 0 check (total_quota >= 0),
  available_quota integer not null default 0 check (available_quota >= 0),
  min_spend numeric check (min_spend >= 0),
  created_at timestamptz not null default now()
);

create index if not exists event_tables_event_id_idx on public.event_tables (event_id);

-- ---------------------------------------------------------------------------
-- Registrations (guestlist & hosting)
-- ---------------------------------------------------------------------------
create table if not exists public.registrations (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references public.events (id) on delete cascade,
  registration_type public.registration_type not null,
  status public.registration_status not null default 'PENDING',
  full_name text not null,
  ig_username text not null,
  phone_number text not null,
  table_id uuid references public.event_tables (id) on delete set null,
  dp_amount numeric check (dp_amount >= 0),
  notes text,
  checked_in_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists registrations_event_id_idx on public.registrations (event_id);
create index if not exists registrations_table_id_idx on public.registrations (table_id);

-- ---------------------------------------------------------------------------
-- Migration (khusus instalasi lama): tambahkan kolom baru secara idempotent
-- TANPA mengubah tabel yang sudah ada. Dijalankan SEBELUM index `status`
-- dibuat agar instalasi lama tidak error 42703 (column "status" does not exist).
-- ---------------------------------------------------------------------------
alter table public.event_tables
  add column if not exists min_spend numeric check (min_spend >= 0);

alter table public.registrations
  add column if not exists status public.registration_status not null default 'PENDING',
  add column if not exists dp_amount numeric check (dp_amount >= 0),
  add column if not exists notes text,
  add column if not exists checked_in_at timestamptz;

create index if not exists registrations_status_idx on public.registrations (status);

-- ---------------------------------------------------------------------------
-- Row Level Security
-- Public visitors may only READ active events + their table inventory.
-- Writes to registrations go exclusively through the RPC functions below
-- (security definer), so anonymous users never touch tables directly and the
-- service_role key is not required on the public surfaces.
-- ---------------------------------------------------------------------------
alter table public.events enable row level security;
alter table public.event_tables enable row level security;
alter table public.registrations enable row level security;

drop policy if exists events_public_select on public.events;
create policy events_public_select
  on public.events
  for select
  to anon, authenticated
  using (is_active = true);

drop policy if exists event_tables_public_select on public.event_tables;
create policy event_tables_public_select
  on public.event_tables
  for select
  to anon, authenticated
  using (
    exists (
      select 1 from public.events e
      where e.id = event_id
        and e.is_active
    )
  );

-- registrations: no direct select for anon/authenticated.
-- only service_role (admin dashboard) and the security-definer RPCs can write.

revoke all on table public.registrations from anon, authenticated;
revoke all on table public.events from anon, authenticated;
revoke all on table public.event_tables from anon, authenticated;

grant select on public.events to anon, authenticated;
grant select on public.event_tables to anon, authenticated;

-- ---------------------------------------------------------------------------
-- RPC: book_hosting - atomically decrement quota and insert registration.
-- Guarantees no double-booking on the last available table.
-- ---------------------------------------------------------------------------
create or replace function public.book_hosting(
  p_event_id uuid,
  p_table_id uuid,
  p_full_name text,
  p_ig_username text,
  p_phone_number text
)
returns json
language plpgsql
security definer
set search_path = public
as $$
declare
  v_table public.event_tables;
  v_registration_id uuid;
begin
  if not exists (
    select 1 from public.events where id = p_event_id and is_active
  ) then
    return json_build_object('ok', false, 'reason', 'event_not_found');
  end if;

  update public.event_tables
     set available_quota = available_quota - 1
   where id = p_table_id
     and event_id = p_event_id
     and available_quota > 0
  returning * into v_table;

  if not found then
    return json_build_object('ok', false, 'reason', 'sold_out');
  end if;

  insert into public.registrations (
    event_id, registration_type, full_name, ig_username, phone_number, table_id
  )
  values (
    p_event_id, 'HOSTING', p_full_name, p_ig_username, p_phone_number, p_table_id
  )
  returning id into v_registration_id;

  return json_build_object(
    'ok', true,
    'registration_id', v_registration_id,
    'table_name', v_table.table_name,
    'available_quota', v_table.available_quota
  );
end;
$$;

-- ---------------------------------------------------------------------------
-- RPC: update_table_quota - admin adjusts total quota while preserving the
-- number of already-booked seats, flooring available quota at 0.
-- ---------------------------------------------------------------------------
create or replace function public.update_table_quota(
  p_table_id uuid,
  p_total_quota integer
)
returns json
language plpgsql
security invoker
set search_path = ''
as $$
declare
  v_table public.event_tables;
  v_booked integer;
begin
  select * into v_table from public.event_tables where id = p_table_id;

  if v_table.id is null then
    return json_build_object('ok', false, 'reason', 'not_found');
  end if;

  v_booked := v_table.total_quota - v_table.available_quota;

  update public.event_tables
     set total_quota = greatest(p_total_quota, 0),
         available_quota = greatest(p_total_quota - v_booked, 0)
   where id = p_table_id
  returning * into v_table;

  return json_build_object(
    'ok', true,
    'table_name', v_table.table_name,
    'total_quota', v_table.total_quota,
    'available_quota', v_table.available_quota
  );
end;
$$;

-- ---------------------------------------------------------------------------
-- RPC: increment_table_quota - restore one available seat when a HOSTING
-- registration is removed manually by the admin (atomic, clamps at total).
-- ---------------------------------------------------------------------------
create or replace function public.increment_table_quota(
  p_table_id uuid
)
returns json
language plpgsql
security definer
set search_path = public
as $$
declare
  v_table public.event_tables;
begin
  update public.event_tables
     set available_quota = least(available_quota + 1, total_quota)
   where id = p_table_id
  returning * into v_table;

  if v_table.id is null then
    return json_build_object('ok', false, 'reason', 'not_found');
  end if;

  return json_build_object(
    'ok', true,
    'available_quota', v_table.available_quota
  );
end;
$$;

grant execute on function public.increment_table_quota(uuid) to anon, authenticated;

-- ---------------------------------------------------------------------------
-- RPC: book_guestlist - validated, single-step guestlist registration.
-- ---------------------------------------------------------------------------
create or replace function public.book_guestlist(
  p_event_id uuid,
  p_full_name text,
  p_ig_username text,
  p_phone_number text
)
returns json
language plpgsql
security definer
set search_path = public
as $$
declare
  v_event_exists boolean;
  v_phone text := nullif(btrim(p_phone_number), '');
  v_ig text := nullif(btrim(regexp_replace(p_ig_username, '^@', '')), '');
  v_name text := nullif(btrim(p_full_name), '');
begin
  select exists(
    select 1 from public.events where id = p_event_id and is_active
  ) into v_event_exists;

  if not v_event_exists then
    return json_build_object('ok', false, 'reason', 'event_not_found');
  end if;

  if v_name is null
     or char_length(v_name) < 2
     or char_length(v_name) > 120
     or v_ig is null
     or char_length(v_ig) > 60
     or v_phone is null
     or v_phone !~ '^[0-9+][0-9]{7,17}$' then
    return json_build_object('ok', false, 'reason', 'invalid');
  end if;

  insert into public.registrations (
    event_id, registration_type, full_name, ig_username, phone_number
  )
  values (
    p_event_id, 'GUESTLIST', v_name, v_ig, v_phone
  );

  return json_build_object('ok', true);
end;
$$;

-- ---------------------------------------------------------------------------
-- Grants: allow public/anonymous visitors to execute the booking RPCs only.
-- ---------------------------------------------------------------------------
grant execute on function public.book_guestlist(uuid, text, text, text) to anon, authenticated;
grant execute on function public.book_hosting(uuid, uuid, text, text, text) to anon, authenticated;

-- ---------------------------------------------------------------------------
-- Site content (landing page CMS)
-- Key-value JSONB per landing section. Public may read; writes happen through
-- the admin dashboard (service_role), so no direct INSERT/UPDATE policies needed.
-- ---------------------------------------------------------------------------
create table if not exists public.site_settings (
  key text primary key,
  value jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.site_settings enable row level security;

drop policy if exists site_settings_public_select on public.site_settings;
create policy site_settings_public_select
  on public.site_settings
  for select
  to anon, authenticated
  using (true);

revoke all on table public.site_settings from anon, authenticated;
grant select on table public.site_settings to anon, authenticated;

-- ---------------------------------------------------------------------------
-- Site media bucket: images uploaded from the "Konten Website" admin module
-- (hero bg, past event images, gallery photos, etc). Bucket is public-read.
-- ---------------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'site-assets',
  'site-assets',
  true,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/avif']::text[]
)
on conflict (id) do nothing;

drop policy if exists site_assets_public_select on storage.objects;
create policy site_assets_public_select
  on storage.objects
  for select
  to anon, authenticated
  using (bucket_id = 'site-assets');