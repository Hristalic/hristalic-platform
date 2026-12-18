-- Hristalic: task database (run once in Supabase -> SQL Editor -> New query -> Run).
-- One row per practice task, with the same fields for every task.
-- Learners (and visitors) can read only LIVE tasks. Only accounts in public.admins can read drafts and save.
-- Safe to run again: it does not delete any task.

create table if not exists public.tasks (
  id           text primary key check (id ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and length(id) <= 40),
  subject      text not null,                      -- subject key, e.g. sql, excel, marketing
  kind         text not null check (kind in ('sql', 'excel', 'number')),  -- how the answer is checked
  level        text not null default 'Basic' check (level in ('Basic', 'Advanced', 'Expert')),
  title        text not null default '',
  manager      text not null default '',           -- who gives the task, e.g. Ana Rotaru
  manager_role text not null default '',           -- e.g. Head of Sales
  status       text not null default 'draft' check (status in ('draft', 'live', 'archived')),
  position     integer not null default 0,         -- order in lists, smaller first
  on_laptop    boolean not null default false,     -- also sent on the work laptop (SQL tasks)
  data         jsonb not null default '{}'::jsonb, -- brief, hints, solution, checks, lessons, skills, tables, laptop mail/chat/QC
  updated_at   timestamptz not null default now(),
  updated_by   uuid default auth.uid()
);

create table if not exists public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade
);

alter table public.tasks  enable row level security;
alter table public.admins enable row level security;

-- true when the logged-in account is in public.admins
create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;
revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

drop policy if exists "read live tasks or all for admins" on public.tasks;
create policy "read live tasks or all for admins" on public.tasks
  for select to anon, authenticated using (status = 'live' or public.is_admin());

drop policy if exists "admins insert tasks" on public.tasks;
create policy "admins insert tasks" on public.tasks for insert to authenticated with check (public.is_admin());
drop policy if exists "admins update tasks" on public.tasks;
create policy "admins update tasks" on public.tasks for update to authenticated using (public.is_admin()) with check (public.is_admin());
drop policy if exists "admins delete tasks" on public.tasks;
create policy "admins delete tasks" on public.tasks for delete to authenticated using (public.is_admin());
-- public.admins has no policies on purpose: nobody can read or change it from the website.

grant select on public.tasks to anon, authenticated;
grant insert, update, delete on public.tasks to authenticated;

-- Who changed a task last, and when.
create or replace function public.tasks_touch() returns trigger language plpgsql set search_path = '' as $$
begin new.updated_at := now(); new.updated_by := auth.uid(); return new; end $$;
drop trigger if exists tasks_touch on public.tasks;
create trigger tasks_touch before insert or update on public.tasks for each row execute function public.tasks_touch();

-- LAST STEP: make your own platform account the owner. Put the email you log in to Hristalic with:
insert into public.admins (user_id)
select id from auth.users where email = 'YOUR-LOGIN-EMAIL-HERE'
on conflict do nothing;
