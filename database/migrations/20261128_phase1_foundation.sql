-- Phase 1 foundation migration
-- Run this in Supabase SQL Editor or via supabase db push.

create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text not null unique check (char_length(username) between 3 and 30),
  display_name text,
  avatar_url text,
  country text,
  bio text,
  is_public boolean not null default true,
  role text not null default 'user' check (role in ('user','admin','moderator')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.user_settings (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  theme text not null default 'dark' check (theme in ('dark','light','system')),
  board_theme text not null default 'emerald',
  piece_theme text not null default 'classic',
  sound_enabled boolean not null default true,
  move_animation boolean not null default true,
  coordinates_enabled boolean not null default true,
  move_confirmation boolean not null default false,
  language text not null default 'en',
  privacy_profile boolean not null default true,
  notification_email boolean not null default true,
  updated_at timestamptz not null default now()
);

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
declare candidate text;
begin
  candidate := coalesce(new.raw_user_meta_data->>'username', split_part(coalesce(new.email,''),'@',1), 'player');
  candidate := regexp_replace(lower(candidate), '[^a-z0-9_-]', '', 'g');
  if char_length(candidate) < 3 then candidate := 'player_' || substr(replace(new.id::text,'-',''),1,8); end if;
  insert into public.profiles (id, username)
  values (new.id, candidate)
  on conflict (username) do update set id = public.profiles.id;
  insert into public.user_settings (user_id) values (new.id) on conflict do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
for each row execute procedure public.handle_new_user();

alter table public.profiles enable row level security;
alter table public.user_settings enable row level security;

create policy "Public profiles are visible" on public.profiles for select using (is_public or auth.uid() = id or exists (select 1 from public.profiles p where p.id = auth.uid() and p.role in ('admin','moderator')));
create policy "Users update own profile" on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id and role = 'user');
create policy "Users read own settings" on public.user_settings for select using (auth.uid() = user_id);
create policy "Users update own settings" on public.user_settings for update using (auth.uid() = user_id);
create policy "Users insert own settings" on public.user_settings for insert with check (auth.uid() = user_id);

create index if not exists profiles_username_idx on public.profiles (username);
