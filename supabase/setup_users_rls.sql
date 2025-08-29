-- Run this in the SQL editor of your Supabase project.

-- 1) Ensure the 'users' table exists as you provided
create table if not exists public.users (
  id uuid primary key,
  email text unique not null,
  name text
);

-- 2) Keep public.users in sync with auth.users
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.users (id, email)
  values (new.id, new.email)
  on conflict (id) do update set email = excluded.email;
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- 3) Core tables
create table if not exists public.bonds (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  rating text not null,
  face_value numeric not null,
  interest_rate numeric not null,
  maturity_date date not null
);

create table if not exists public.transactions (
  id uuid primary key default uuid_generate_v4(),
  buyer_id uuid references public.users(id),
  seller_id uuid references public.users(id),
  bond_id uuid references public.bonds(id),
  price numeric not null,
  timestamp timestamptz default now()
);

create table if not exists public.holdings (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references public.users(id),
  bond_id uuid references public.bonds(id),
  quantity int not null
);

-- 4) Enable RLS
alter table public.users enable row level security;
alter table public.holdings enable row level security;
alter table public.transactions enable row level security;
alter table public.bonds enable row level security;

-- 5) Policies
-- Anyone authenticated can read list of bonds
create policy if not exists "Read bonds"
on public.bonds for select
to authenticated
using (true);

-- Users can read/update their own profile row
create policy if not exists "Read own user"
on public.users for select
to authenticated
using (auth.uid() = id);

create policy if not exists "Update own user"
on public.users for update
to authenticated
using (auth.uid() = id)
with check (auth.uid() = id);

-- Users can read their own holdings and transactions
create policy if not exists "Read own holdings"
on public.holdings for select
to authenticated
using (auth.uid() = user_id);

create policy if not exists "Modify own holdings"
on public.holdings for insert, update, delete
to authenticated
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

create policy if not exists "Read own transactions"
on public.transactions for select
to authenticated
using (auth.uid() = buyer_id or auth.uid() = seller_id);

create policy if not exists "Insert own transactions"
on public.transactions for insert
to authenticated
with check (auth.uid() = buyer_id or auth.uid() = seller_id);
