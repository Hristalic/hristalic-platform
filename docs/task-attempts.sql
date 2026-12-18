-- Hristalic: task tracking (plan B.20). Run once in Supabase -> SQL Editor -> New query -> Run.
-- One row per learner per job task attempt: when it was taken, the deadline, when it was delivered, active time
-- (counted only while the task is open and visible), tries, hints opened, XP, and feedback
-- (Ada's automatic check plus the learner's ratings of clarity and difficulty, 1 to 5).
-- A recurring task done again gets a new row with the next repeat_no.
-- Each learner reads and changes only their own rows; admins (public.admins) read all rows.
-- Needs docs/tasks-database.sql first (public.admins, public.is_admin()). Safe to run again.

-- 1. Task levels (2026-12-19): Junior, Mid or Challenge (the hardest Mid tasks); no Senior on the platform.
alter table public.tasks drop constraint if exists tasks_level_check;
update public.tasks set level = 'Challenge' where level = 'Senior';
update public.tasks set level = 'Challenge' where id = 'sql-t2';
update public.tasks set level = 'Junior' where id = 'excel-t2';
update public.tasks set level = 'Mid' where id in ('sql-t3', 'sqleng-t1', 'dataeng-t1', 'bizecon-t3');
alter table public.tasks add constraint tasks_level_check check (level in ('Junior', 'Mid', 'Challenge'));
update public.learner_progress set level = 'Challenge' where item_type in ('task', 'laptop_task') and level = 'Senior';

-- 2. Task attempts

create table if not exists public.task_attempts (
  id              bigint generated always as identity primary key,
  user_id         uuid not null default auth.uid() references auth.users (id) on delete cascade,
  task_id         text not null check (length(task_id) <= 80),
  role_id         text check (length(role_id) <= 40),
  repeat_no       integer not null default 1 check (repeat_no >= 1),
  level           text check (level in ('Junior', 'Mid', 'Challenge')),
  status          text not null default 'progress' check (status in ('progress', 'done')),
  taken_at        timestamptz not null default now(),
  deadline_at     timestamptz,
  submitted_at    timestamptz,
  active_seconds  integer not null default 0 check (active_seconds >= 0),
  tries           integer not null default 0 check (tries >= 0),
  hints_opened    integer not null default 0 check (hints_opened >= 0),
  xp              integer not null default 0 check (xp >= 0),
  on_time         boolean,
  ada_feedback    jsonb not null default '{}'::jsonb check (length(ada_feedback::text) <= 2000),
  clarity         smallint check (clarity between 1 and 5),
  difficulty      smallint check (difficulty between 1 and 5),
  comment         text check (length(comment) <= 1000),
  updated_at      timestamptz not null default now(),
  unique (user_id, task_id, repeat_no)
);
alter table public.task_attempts drop constraint if exists task_attempts_level_check;
alter table public.task_attempts add constraint task_attempts_level_check check (level in ('Junior', 'Mid', 'Challenge'));
create index if not exists task_attempts_task on public.task_attempts (task_id);

alter table public.task_attempts enable row level security;
drop policy if exists "own attempts" on public.task_attempts;
create policy "own attempts" on public.task_attempts for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());
drop policy if exists "admins read attempts" on public.task_attempts;
create policy "admins read attempts" on public.task_attempts for select to authenticated using (public.is_admin());

-- Per task: how many people did it, average time, tries, ratings (admins see everyone, learners only themselves).
create or replace view public.task_attempt_stats with (security_invoker = true) as
select task_id, count(*) filter (where status = 'done') as done, count(*) filter (where status = 'progress') as in_progress,
       round(avg(active_seconds) filter (where status = 'done') / 60.0, 1) as avg_minutes,
       round(avg(tries) filter (where status = 'done'), 1) as avg_tries,
       round(avg(clarity), 1) as avg_clarity, round(avg(difficulty), 1) as avg_difficulty,
       round(100.0 * avg(case when on_time then 1 else 0 end) filter (where status = 'done'), 0) as on_time_pct
from public.task_attempts group by task_id;

-- Check: task levels (only Junior, Mid, Challenge), then attempts (0 rows the first time).
select level, count(*) from public.tasks group by level order by level;
select * from public.task_attempt_stats limit 5;
