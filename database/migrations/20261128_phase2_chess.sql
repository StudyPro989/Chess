-- Phase 2 practice game persistence
create table if not exists public.games (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  mode text not null default 'computer' check (mode in ('computer','local','custom')),
  status text not null default 'in_progress' check (status in ('in_progress','completed','abandoned')),
  result text check (result in ('white','black','draw','aborted')),
  starting_fen text not null default 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
  final_fen text,
  pgn text,
  engine_depth integer,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  completed_at timestamptz
);

create table if not exists public.game_moves (
  id bigint generated always as identity primary key,
  game_id uuid not null references public.games(id) on delete cascade,
  ply integer not null,
  move_san text not null,
  uci text not null,
  fen_before text not null,
  fen_after text not null,
  created_at timestamptz not null default now(),
  unique (game_id, ply)
);

create index if not exists games_user_created_idx on public.games (user_id, created_at desc);
create index if not exists game_moves_game_ply_idx on public.game_moves (game_id, ply);

alter table public.games enable row level security;
alter table public.game_moves enable row level security;

create policy "Users read own games" on public.games for select using (auth.uid() = user_id);
create policy "Users create own games" on public.games for insert with check (auth.uid() = user_id);
create policy "Users update own in-progress games" on public.games for update using (auth.uid() = user_id and status = 'in_progress') with check (auth.uid() = user_id);

create policy "Users read own game moves" on public.game_moves for select using (exists (select 1 from public.games g where g.id = game_id and g.user_id = auth.uid()));
create policy "Users create own game moves" on public.game_moves for insert with check (exists (select 1 from public.games g where g.id = game_id and g.user_id = auth.uid() and g.status = 'in_progress'));
