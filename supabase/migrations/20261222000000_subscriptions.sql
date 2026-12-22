-- Subscriptions module.
-- Paste this whole file into the Supabase SQL editor and press Run.
-- It only adds things, and running it twice is harmless.

create table if not exists public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  name text not null check (char_length(btrim(name)) between 1 and 100),
  category text not null default '' check (char_length(category) <= 50),
  amount_cents integer not null check (amount_cents between 0 and 100000000),
  period text not null check (period in ('monthly', 'yearly')),
  notes text not null default '' check (char_length(notes) <= 1000),
  is_sample boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists subscriptions_user_id_idx on public.subscriptions (user_id);

-- Row-level security: the database itself refuses to show or change
-- a record unless it belongs to the person who is signed in.
alter table public.subscriptions enable row level security;

revoke all on public.subscriptions from anon, authenticated;
grant select, insert, update, delete on public.subscriptions to authenticated;

drop policy if exists "Owners manage their own subscriptions" on public.subscriptions;
create policy "Owners manage their own subscriptions"
  on public.subscriptions
  for all
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
