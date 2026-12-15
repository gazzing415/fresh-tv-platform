-- FRESH TV v1 database schema. Run in Supabase SQL Editor.
create extension if not exists pgcrypto;

create table if not exists public.profiles (
 id uuid primary key references auth.users(id) on delete cascade,
 full_name text not null default '',
 role text not null default 'reseller' check (role in ('admin','reseller')),
 created_at timestamptz not null default now()
);
create table if not exists public.credit_wallets (
 user_id uuid primary key references public.profiles(id) on delete cascade,
 balance bigint not null default 0 check (balance >= 0),
 updated_at timestamptz not null default now()
);
create table if not exists public.credit_transactions (
 id uuid primary key default gen_random_uuid(),
 user_id uuid not null references public.profiles(id) on delete cascade,
 amount bigint not null check (amount <> 0),
 description text,
 created_by uuid references public.profiles(id),
 created_at timestamptz not null default now()
);
create table if not exists public.clients (
 id uuid primary key default gen_random_uuid(),
 reseller_id uuid not null references public.profiles(id) on delete cascade,
 name text not null,
 email text,
 notes text,
 created_at timestamptz not null default now()
);
create table if not exists public.activations (
 id uuid primary key default gen_random_uuid(),
 reseller_id uuid not null references public.profiles(id) on delete cascade,
 client_id uuid references public.clients(id) on delete set null,
 service_type text not null check(service_type in ('app','iptv')),
 device_identifier text,
 provider_reference text,
 status text not null default 'demo' check(status in ('demo','pending','active','failed','expired','suspended')),
 expires_at timestamptz,
 created_at timestamptz not null default now()
);
create table if not exists public.subscriptions (
 id uuid primary key default gen_random_uuid(),
 reseller_id uuid not null references public.profiles(id) on delete cascade,
 client_id uuid references public.clients(id) on delete set null,
 provider_name text,
 plan_name text not null,
 status text not null default 'demo' check(status in ('demo','pending','active','failed','expired','suspended')),
 expires_at timestamptz,
 created_at timestamptz not null default now()
);

-- New signups are always resellers with zero credits. Admin role must be assigned manually
-- by the project owner in Supabase SQL Editor; never accept a role from signup metadata.
create or replace function public.handle_new_user() returns trigger language plpgsql security definer set search_path=public as $$
begin
 insert into public.profiles(id,full_name,role) values(new.id,coalesce(new.raw_user_meta_data->>'full_name',''),'reseller');
 insert into public.credit_wallets(user_id,balance) values(new.id,0);
 return new;
end; $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute procedure public.handle_new_user();

alter table public.profiles enable row level security;
alter table public.credit_wallets enable row level security;
alter table public.credit_transactions enable row level security;
alter table public.clients enable row level security;
alter table public.activations enable row level security;
alter table public.subscriptions enable row level security;

create policy "profile read own" on public.profiles for select to authenticated using(id=auth.uid());
create policy "wallet read own" on public.credit_wallets for select to authenticated using(user_id=auth.uid());
create policy "ledger read own" on public.credit_transactions for select to authenticated using(user_id=auth.uid());
create policy "clients own rows" on public.clients for select to authenticated using(reseller_id=auth.uid());
create policy "clients insert own" on public.clients for insert to authenticated with check(reseller_id=auth.uid());
create policy "clients update own" on public.clients for update to authenticated using(reseller_id=auth.uid()) with check(reseller_id=auth.uid());
create policy "clients delete own" on public.clients for delete to authenticated using(reseller_id=auth.uid());
create policy "activations read own" on public.activations for select to authenticated using(reseller_id=auth.uid());
create policy "activations insert own demo" on public.activations for insert to authenticated with check(reseller_id=auth.uid() and status='demo' and provider_reference='DEMO-NOT-A-REAL-ACTIVATION');
create policy "subscriptions read own" on public.subscriptions for select to authenticated using(reseller_id=auth.uid());

-- RPC: atomic admin-only credit addition. Wallet and immutable ledger are updated together.
create or replace function public.admin_add_credits(target_email text, credit_amount bigint, credit_description text)
returns jsonb language plpgsql security definer set search_path=public as $$
declare target_id uuid; actor_role text; new_balance bigint;
begin
 select role into actor_role from public.profiles where id=auth.uid();
 if actor_role is distinct from 'admin' then raise exception 'Admin access required'; end if;
 if credit_amount is null or credit_amount <= 0 or credit_amount > 100000 then raise exception 'Invalid credit amount'; end if;
 select id into target_id from auth.users where lower(email)=lower(target_email);
 if target_id is null then raise exception 'Reseller not found'; end if;
 if not exists(select 1 from public.profiles where id=target_id and role='reseller') then raise exception 'Target is not a reseller'; end if;
 insert into public.credit_wallets(user_id,balance) values(target_id,0) on conflict(user_id) do nothing;
 update public.credit_wallets set balance=balance+credit_amount,updated_at=now() where user_id=target_id returning balance into new_balance;
 insert into public.credit_transactions(user_id,amount,description,created_by) values(target_id,credit_amount,left(credit_description,120),auth.uid());
 return jsonb_build_object('balance',new_balance);
end; $$;
revoke all on function public.admin_add_credits(text,bigint,text) from public;
grant execute on function public.admin_add_credits(text,bigint,text) to authenticated;

-- Set your own account to admin after registering:
-- update public.profiles set role='admin' where id=(select id from auth.users where email='YOUR_EMAIL');
