-- Mon Petit GP - Supabase starter schema
-- Target: accounts, leagues, predictions, scores, skins.
-- Run in Supabase SQL editor or as a migration, then review policies before production.

create extension if not exists pgcrypto;

-- ---------- helpers ----------

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ---------- core tables ----------

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null check (char_length(display_name) between 2 and 32),
  avatar_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger profiles_set_updated_at
before update on public.profiles
for each row execute function public.set_updated_at();

create table if not exists public.leagues (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles(id) on delete cascade,
  name text not null check (char_length(name) between 2 and 48),
  join_code text not null unique check (join_code ~ '^[A-Z0-9]{4,10}$'),
  visibility text not null default 'private' check (visibility in ('private', 'public_unlisted', 'public')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger leagues_set_updated_at
before update on public.leagues
for each row execute function public.set_updated_at();

create table if not exists public.league_members (
  league_id uuid not null references public.leagues(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  role text not null default 'member' check (role in ('owner', 'admin', 'member')),
  joined_at timestamptz not null default now(),
  primary key (league_id, user_id)
);

create table if not exists public.races (
  id text primary key,
  season int not null,
  round int not null,
  slug text not null unique,
  name text not null,
  short_name text not null,
  country_code text,
  circuit text,
  race_at timestamptz,
  lock_at timestamptz,
  status text not null default 'scheduled' check (status in ('scheduled', 'open', 'locked', 'finished', 'cancelled')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (season, round)
);

create trigger races_set_updated_at
before update on public.races
for each row execute function public.set_updated_at();

create table if not exists public.drivers (
  id uuid primary key default gen_random_uuid(),
  season int not null,
  driver_number int not null,
  code text not null,
  given_name text,
  family_name text not null,
  team_name text not null,
  team_color text,
  active boolean not null default true,
  created_at timestamptz not null default now(),
  unique (season, driver_number)
);

create table if not exists public.predictions (
  id uuid primary key default gen_random_uuid(),
  race_id text not null references public.races(id) on delete cascade,
  league_id uuid not null references public.leagues(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  p1_driver_id uuid references public.drivers(id),
  p2_driver_id uuid references public.drivers(id),
  p3_driver_id uuid references public.drivers(id),
  pole_driver_id uuid references public.drivers(id),
  fastest_lap_driver_id uuid references public.drivers(id),
  status text not null default 'draft' check (status in ('draft', 'submitted', 'locked')),
  submitted_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (race_id, league_id, user_id),
  check (p1_driver_id is null or p2_driver_id is null or p1_driver_id <> p2_driver_id),
  check (p1_driver_id is null or p3_driver_id is null or p1_driver_id <> p3_driver_id),
  check (p2_driver_id is null or p3_driver_id is null or p2_driver_id <> p3_driver_id)
);

create trigger predictions_set_updated_at
before update on public.predictions
for each row execute function public.set_updated_at();

create table if not exists public.official_results (
  race_id text primary key references public.races(id) on delete cascade,
  p1_driver_id uuid references public.drivers(id),
  p2_driver_id uuid references public.drivers(id),
  p3_driver_id uuid references public.drivers(id),
  pole_driver_id uuid references public.drivers(id),
  fastest_lap_driver_id uuid references public.drivers(id),
  source text not null default 'manual',
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger official_results_set_updated_at
before update on public.official_results
for each row execute function public.set_updated_at();

create table if not exists public.scores (
  prediction_id uuid primary key references public.predictions(id) on delete cascade,
  race_id text not null references public.races(id) on delete cascade,
  league_id uuid not null references public.leagues(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  points_total int not null default 0,
  points_breakdown jsonb not null default '{}'::jsonb,
  rank_in_league int,
  calculated_at timestamptz not null default now()
);

create table if not exists public.skin_products (
  id text primary key,
  name text not null,
  description text,
  kind text not null check (kind in ('theme', 'badge', 'share_frame', 'league_theme', 'animation')),
  price_cents int,
  currency text default 'eur',
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.user_entitlements (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  product_id text not null references public.skin_products(id) on delete cascade,
  source text not null default 'free' check (source in ('free', 'stripe', 'promo', 'admin')),
  stripe_checkout_session_id text,
  granted_at timestamptz not null default now(),
  unique (user_id, product_id)
);

-- ---------- indexes ----------

create index if not exists idx_league_members_user on public.league_members(user_id);
create index if not exists idx_predictions_user on public.predictions(user_id);
create index if not exists idx_predictions_league_race on public.predictions(league_id, race_id);
create index if not exists idx_scores_league_race on public.scores(league_id, race_id, points_total desc);
create index if not exists idx_drivers_season_number on public.drivers(season, driver_number);

-- ---------- security helper functions ----------

create or replace function public.is_league_member(target_league_id uuid, target_user_id uuid default auth.uid())
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.league_members lm
    where lm.league_id = target_league_id
      and lm.user_id = target_user_id
  );
$$;

create or replace function public.is_league_admin(target_league_id uuid, target_user_id uuid default auth.uid())
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.league_members lm
    where lm.league_id = target_league_id
      and lm.user_id = target_user_id
      and lm.role in ('owner', 'admin')
  );
$$;

create or replace function public.is_race_locked(target_race_id text)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select coalesce((select r.lock_at <= now() from public.races r where r.id = target_race_id), false)
     or exists (select 1 from public.official_results o where o.race_id = target_race_id and o.published_at is not null);
$$;

-- ---------- RPC functions ----------

create or replace function public.create_league(league_name text, desired_code text default null)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  new_league_id uuid;
  final_code text;
begin
  if auth.uid() is null then
    raise exception 'auth required';
  end if;

  final_code := upper(regexp_replace(coalesce(desired_code, substr(replace(gen_random_uuid()::text, '-', ''), 1, 6)), '[^A-Z0-9]', '', 'g'));
  if char_length(final_code) < 4 then
    final_code := upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 6));
  end if;

  insert into public.leagues(owner_id, name, join_code)
  values (auth.uid(), trim(league_name), final_code)
  returning id into new_league_id;

  insert into public.league_members(league_id, user_id, role)
  values (new_league_id, auth.uid(), 'owner');

  return new_league_id;
end;
$$;

create or replace function public.join_league_by_code(input_code text)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  target_league_id uuid;
begin
  if auth.uid() is null then
    raise exception 'auth required';
  end if;

  select id into target_league_id
  from public.leagues
  where join_code = upper(trim(input_code));

  if target_league_id is null then
    raise exception 'invalid league code';
  end if;

  insert into public.league_members(league_id, user_id, role)
  values (target_league_id, auth.uid(), 'member')
  on conflict (league_id, user_id) do nothing;

  return target_league_id;
end;
$$;

-- ---------- RLS ----------

alter table public.profiles enable row level security;
alter table public.leagues enable row level security;
alter table public.league_members enable row level security;
alter table public.races enable row level security;
alter table public.drivers enable row level security;
alter table public.predictions enable row level security;
alter table public.official_results enable row level security;
alter table public.scores enable row level security;
alter table public.skin_products enable row level security;
alter table public.user_entitlements enable row level security;

-- profiles
create policy profiles_read_own_or_shared_league on public.profiles
for select using (
  id = auth.uid()
  or exists (
    select 1
    from public.league_members mine
    join public.league_members theirs on theirs.league_id = mine.league_id
    where mine.user_id = auth.uid()
      and theirs.user_id = profiles.id
  )
);

create policy profiles_insert_own on public.profiles
for insert with check (id = auth.uid());

create policy profiles_update_own on public.profiles
for update using (id = auth.uid()) with check (id = auth.uid());

-- leagues
create policy leagues_read_members on public.leagues
for select using (public.is_league_member(id));

create policy leagues_update_admins on public.leagues
for update using (public.is_league_admin(id)) with check (public.is_league_admin(id));

-- league_members
create policy league_members_read_same_league on public.league_members
for select using (public.is_league_member(league_id));

create policy league_members_insert_self_member on public.league_members
for insert with check (user_id = auth.uid() and role = 'member');

create policy league_members_update_admins on public.league_members
for update using (public.is_league_admin(league_id)) with check (public.is_league_admin(league_id));

create policy league_members_delete_self_or_admin on public.league_members
for delete using (user_id = auth.uid() or public.is_league_admin(league_id));

-- public reference data
create policy races_read_all on public.races for select using (true);
create policy drivers_read_all on public.drivers for select using (true);
create policy official_results_read_all on public.official_results for select using (true);
create policy skin_products_read_active on public.skin_products for select using (is_active = true);

-- predictions
create policy predictions_read_own_or_visible_to_league on public.predictions
for select using (
  user_id = auth.uid()
  or (
    public.is_league_member(league_id)
    and status in ('submitted', 'locked')
    and public.is_race_locked(race_id)
  )
);

create policy predictions_insert_own_before_lock on public.predictions
for insert with check (
  user_id = auth.uid()
  and public.is_league_member(league_id)
  and not public.is_race_locked(race_id)
);

create policy predictions_update_own_before_lock on public.predictions
for update using (
  user_id = auth.uid()
  and not public.is_race_locked(race_id)
) with check (
  user_id = auth.uid()
  and public.is_league_member(league_id)
  and not public.is_race_locked(race_id)
);

create policy predictions_delete_own_draft_before_lock on public.predictions
for delete using (
  user_id = auth.uid()
  and status = 'draft'
  and not public.is_race_locked(race_id)
);

-- scores
create policy scores_read_members on public.scores
for select using (public.is_league_member(league_id));

-- entitlements
create policy user_entitlements_read_own on public.user_entitlements
for select using (user_id = auth.uid());

-- Client should not insert/update/delete official results, scores or entitlements.
-- Use Supabase service role from server routes or SQL admin operations.

-- ---------- seed minimal skins ----------

insert into public.skin_products(id, name, description, kind, price_cents, is_active)
values
  ('founder-badge', 'Badge fondateur', 'Badge offert aux premiers testeurs.', 'badge', null, true),
  ('carbon-red-theme', 'Theme carbone rouge', 'Theme historique Mon Petit GP.', 'theme', null, true)
on conflict (id) do nothing;
