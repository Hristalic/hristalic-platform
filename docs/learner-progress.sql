-- Hristalic: learner progress table (run once in Supabase -> SQL Editor -> New query -> Run).
-- One row per learner per item (a lesson quiz, a level test, a logic question, a practice task, a work laptop task, a drill).
-- The kind of item is in the column item_type, so every kind shares the same columns and the same rules.
-- Each learner can read and change only their own rows. Accounts in public.admins (see docs/tasks-database.sql)
-- can read everyone's rows, so the Admin page can show how many people passed or failed each item.
-- Needs docs/tasks-database.sql to have been run first (it creates public.admins and public.is_admin()).
-- Safe to run again: it does not delete any row.

create table if not exists public.learner_progress (
  user_id           uuid not null default auth.uid() references auth.users (id) on delete cascade,
  item_type         text not null check (item_type in ('lesson', 'level_test', 'logic', 'task', 'laptop_task', 'drill')),
  item_id           text not null check (length(item_id) <= 80),   -- the lesson, test or task id used in the site, e.g. sql-t2
  subject           text not null check (length(subject) <= 40),   -- subject key, e.g. sql, excel
  level             text check (length(level) <= 40),              -- e.g. Basic, Advanced, Expert (empty when the item has none)
  status            text not null check (status in ('passed', 'failed')),  -- passed once = stays passed
  attempts          integer not null default 1 check (attempts >= 0),
  fails_before_pass integer not null default 0 check (fails_before_pass >= 0),
  best_score        numeric,
  last_score        numeric,
  max_score         numeric,
  first_attempt_at  timestamptz not null default now(),
  first_passed_at   timestamptz,
  last_attempt_at   timestamptz not null default now(),
  details           jsonb not null default '{}'::jsonb check (length(details::text) <= 2000),  -- small extras, e.g. stars, error
  primary key (user_id, item_type, item_id)
);
create index if not exists learner_progress_item on public.learner_progress (item_type, item_id);

alter table public.learner_progress enable row level security;

drop policy if exists "read own progress rows or all for admins" on public.learner_progress;
create policy "read own progress rows or all for admins" on public.learner_progress
  for select to authenticated using (user_id = auth.uid() or public.is_admin());
drop policy if exists "insert own progress rows" on public.learner_progress;
create policy "insert own progress rows" on public.learner_progress
  for insert to authenticated with check (user_id = auth.uid());
drop policy if exists "update own progress rows" on public.learner_progress;
create policy "update own progress rows" on public.learner_progress
  for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
drop policy if exists "delete own progress rows" on public.learner_progress;
create policy "delete own progress rows" on public.learner_progress
  for delete to authenticated using (user_id = auth.uid());

revoke all on public.learner_progress from anon;
grant select, insert, update, delete on public.learner_progress to authenticated;

-- One try at an item. The site calls this after each check: it adds the row the first time, then counts the tries.
create or replace function public.record_progress(
  p_type text, p_item text, p_subject text, p_level text, p_passed boolean,
  p_score numeric default null, p_max numeric default null, p_details jsonb default '{}'::jsonb
) returns void language sql security invoker set search_path = '' as $$
  insert into public.learner_progress as lp
    (user_id, item_type, item_id, subject, level, status, attempts, fails_before_pass, best_score, last_score, max_score, first_passed_at, details)
  values
    (auth.uid(), p_type, p_item, p_subject, nullif(p_level, ''), case when p_passed then 'passed' else 'failed' end, 1,
     case when p_passed then 0 else 1 end, p_score, p_score, p_max, case when p_passed then now() end, coalesce(p_details, '{}'::jsonb))
  on conflict (user_id, item_type, item_id) do update set
    status            = case when lp.status = 'passed' or p_passed then 'passed' else 'failed' end,
    attempts          = lp.attempts + 1,
    fails_before_pass = lp.fails_before_pass + case when lp.status <> 'passed' and not p_passed then 1 else 0 end,
    best_score        = greatest(lp.best_score, p_score),
    last_score        = p_score,
    max_score         = coalesce(p_max, lp.max_score),
    first_passed_at   = coalesce(lp.first_passed_at, case when p_passed then now() end),
    last_attempt_at   = now(),
    level             = coalesce(nullif(p_level, ''), lp.level),
    details           = (lp.details - 'error') || coalesce(p_details, '{}'::jsonb);
$$;
revoke all on function public.record_progress(text, text, text, text, boolean, numeric, numeric, jsonb) from public;
grant execute on function public.record_progress(text, text, text, text, boolean, numeric, numeric, jsonb) to authenticated;

-- Numbers per item for the Admin page. security_invoker: the rules above still apply,
-- so an admin sees everyone and a learner sees only their own rows.
create or replace view public.progress_by_item with (security_invoker = true) as
select item_type, item_id, subject, max(level) as level,
       count(*)                                          as learners,
       count(*) filter (where status = 'passed')         as passed,
       count(*) filter (where status <> 'passed')        as not_passed,
       sum(fails_before_pass)                            as fails_before_pass,
       round(avg(attempts), 1)                           as avg_attempts,
       max(last_attempt_at)                              as last_activity
from public.learner_progress
group by item_type, item_id, subject;

-- Per learner, per subject and level: how many items of each kind they passed (for "who finished SQL Basic").
create or replace view public.progress_by_level with (security_invoker = true) as
select user_id, subject, coalesce(level, '') as level, item_type,
       count(*)                                  as started,
       count(*) filter (where status = 'passed') as passed,
       max(last_attempt_at)                      as last_activity
from public.learner_progress
group by user_id, subject, coalesce(level, ''), item_type;

revoke all on public.progress_by_item, public.progress_by_level from anon;
grant select on public.progress_by_item, public.progress_by_level to authenticated;
