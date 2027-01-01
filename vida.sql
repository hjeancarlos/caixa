-- Bigo$ · Tarefas, Agenda e Notas
-- Rode uma vez no SQL Editor do projeto financas-marca_particular.

create table if not exists public.tasks (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  title text not null,
  notes text,
  due_date date,
  period text check (period in ('manha','tarde','noite')),
  scope text not null default 'casa' check (scope in ('casa','marca')),
  project text,
  done boolean not null default false,
  done_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  title text not null,
  ev_date date not null,
  ev_time text,
  kind text not null default 'outro' check (kind in ('live','video','casa','pessoal','outro')),
  notes text,
  created_at timestamptz not null default now()
);

create table if not exists public.notes (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  title text not null,
  body text,
  tags text[] not null default '{}',
  pinned boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists tasks_owner_due on public.tasks (owner_id, done, due_date);
create index if not exists events_owner_date on public.events (owner_id, ev_date);
create index if not exists notes_owner_upd on public.notes (owner_id, updated_at desc);

alter table public.tasks enable row level security;
alter table public.events enable row level security;
alter table public.notes enable row level security;

do $$
declare t text;
begin
  foreach t in array array['tasks','events','notes'] loop
    execute format('drop policy if exists "dono_%1$s" on public.%1$s', t);
    execute format('create policy "dono_%1$s" on public.%1$s for all to authenticated using (owner_id = (select auth.uid())) with check (owner_id = (select auth.uid()))', t);
  end loop;
end $$;

-- Permissões (necessárias nesse projeto)
grant select, insert, update, delete on public.tasks, public.events, public.notes to authenticated;
revoke all on public.tasks, public.events, public.notes from anon;
notify pgrst, 'reload schema';

-- Conteúdo (pipeline) e Placar semanal do Plano 2027
create table if not exists public.content (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  title text not null,
  kind text not null default 'outro' check (kind in ('video','short','live_especial','serie','widget','projeto','outro')),
  stage text not null default 'ideia' check (stage in ('ideia','roteiro','gravando','editando','pronto','publicado')),
  platforms text[] not null default '{}',
  priority text check (priority in ('alta','media','baixa')),
  due_date date, link text, notes text,
  created_at timestamptz not null default now()
);
create table if not exists public.scoreboard (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  week_start date not null,
  avg_viewers numeric, short_views numeric, new_followers integer, lives_done integer,
  lives_goal integer not null default 5, income_brl numeric, notes text,
  created_at timestamptz not null default now(),
  unique (owner_id, week_start)
);
alter table public.content enable row level security;
alter table public.scoreboard enable row level security;
do $$
declare t text;
begin
  foreach t in array array['content','scoreboard'] loop
    execute format('drop policy if exists "dono_%1$s" on public.%1$s', t);
    execute format('create policy "dono_%1$s" on public.%1$s for all to authenticated using (owner_id = (select auth.uid())) with check (owner_id = (select auth.uid()))', t);
  end loop;
end $$;
grant select, insert, update, delete on public.content, public.scoreboard to authenticated;
revoke all on public.content, public.scoreboard from anon;
notify pgrst, 'reload schema';

-- BigoFlix
create table if not exists public.movies (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  title text not null,
  kind text not null default 'filme' check (kind in ('filme','serie','anime')),
  year int, genre text, streaming text,
  status text not null default 'fila' check (status in ('fila','visto')),
  session_date date,
  rating int check (rating between 1 and 5),
  suggested_by text, notes text,
  created_at timestamptz not null default now()
);
alter table public.movies enable row level security;
drop policy if exists "dono_movies" on public.movies;
create policy "dono_movies" on public.movies for all to authenticated using (owner_id = (select auth.uid())) with check (owner_id = (select auth.uid()));
grant select, insert, update, delete on public.movies to authenticated;
revoke all on public.movies from anon;
notify pgrst, 'reload schema';

-- BigoFlix: capa e informações (TMDB) e configurações do dono
alter table public.movies add column if not exists poster text, add column if not exists overview text, add column if not exists runtime int, add column if not exists tmdb_id int;
create table if not exists public.settings (
  owner_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  key text not null, value text not null, primary key (owner_id, key)
);
alter table public.settings enable row level security;
drop policy if exists "dono_settings" on public.settings;
create policy "dono_settings" on public.settings for all to authenticated using (owner_id = (select auth.uid())) with check (owner_id = (select auth.uid()));
grant select, insert, update, delete on public.settings to authenticated;
revoke all on public.settings from anon;
notify pgrst, 'reload schema';

-- tarefas que se repetem (25/12/2026)
alter table public.tasks
  add column if not exists repetir text check (repetir in ('dia','util','semana','mes')),
  add column if not exists gerada_de uuid references public.tasks(id) on delete set null;
create or replace function public.tarefa_repetir() returns trigger language plpgsql security invoker set search_path = public as $$
declare hoje date := (now() at time zone 'America/Sao_Paulo')::date; base date; prox date; n int := 1;
begin
  if new.done and not coalesce(old.done,false) and new.repetir is not null then
    if exists (select 1 from tasks where gerada_de = new.id) then return new; end if;
    base := coalesce(new.due_date, hoje);
    if new.repetir = 'dia' then prox := greatest(base, hoje) + 1;
    elsif new.repetir = 'util' then
      prox := greatest(base, hoje) + 1;
      while extract(isodow from prox) > 5 loop prox := prox + 1; end loop;
    elsif new.repetir = 'semana' then
      prox := base + 7; while prox <= hoje loop prox := prox + 7; end loop;
    else
      prox := (base + interval '1 month')::date;
      while prox <= hoje loop n := n + 1; prox := (base + make_interval(months => n))::date; end loop;
    end if;
    insert into tasks (owner_id,title,notes,due_date,period,scope,project,repetir,gerada_de)
    values (new.owner_id,new.title,new.notes,prox,new.period,new.scope,new.project,new.repetir,new.id);
  elsif not new.done and coalesce(old.done,false) then
    delete from tasks where gerada_de = new.id and not done;
  end if;
  return new;
end $$;
drop trigger if exists tarefa_repetir on public.tasks;
create trigger tarefa_repetir after update of done on public.tasks for each row execute function public.tarefa_repetir();

-- Twitch mês a mês (histórico do painel da Twitch)
create table if not exists public.twitch_months (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  month date not null,
  avg_viewers numeric,
  new_followers integer,
  total_followers integer,
  subs integer,
  revenue_usd numeric,
  stream_minutes integer,
  created_at timestamptz not null default now(),
  unique (owner_id, month)
);
alter table public.twitch_months enable row level security;
drop policy if exists dono_twitch_months on public.twitch_months;
create policy dono_twitch_months on public.twitch_months for all to authenticated
  using (owner_id = (select auth.uid())) with check (owner_id = (select auth.uid()));
revoke all on public.twitch_months from anon, authenticated;
grant select, insert, update, delete on public.twitch_months to authenticated;

-- TikTok e YouTube mês a mês
create table if not exists public.social_months (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  platform text not null,
  month date not null,
  views integer,
  total_followers integer,
  profile_views integer,
  likes integer,
  comments integer,
  shares integer,
  watch_minutes integer,
  created_at timestamptz not null default now(),
  unique (owner_id, platform, month)
);
alter table public.social_months enable row level security;
drop policy if exists dono_social_months on public.social_months;
create policy dono_social_months on public.social_months for all to authenticated
  using (owner_id = (select auth.uid())) with check (owner_id = (select auth.uid()));
revoke all on public.social_months from anon, authenticated;
grant select, insert, update, delete on public.social_months to authenticated;
alter table public.social_months add column if not exists avg_viewers numeric, add column if not exists stream_minutes integer, add column if not exists lives integer, add column if not exists new_followers integer, add column if not exists chat_messages integer;
