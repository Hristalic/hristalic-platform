-- Hristalic: ID and level renames of 2026-12-18 (plan task B.13). Run once in Supabase -> SQL Editor -> New query -> Run,
-- right after the pull request "Standard structure for subjects, lessons and tasks" is merged.
-- What it does:
--   1. Task levels become job levels: Basic -> Junior, Harder -> Mid, Expert -> Senior. Task status: Draft or Live (Archived -> Draft).
--   2. Renames 64 lesson IDs and 2 task IDs to the scheme <subject>-<name> / <subject>-t<number>,
--      in the tasks table (id and the lesson list inside data) and in learner_progress.
-- Safe to run again: rows already renamed are left as they are. The site also understands the old IDs,
-- so nothing breaks in the minutes between the merge and running this.

begin;

create temporary table id_map (old_id text primary key, new_id text not null) on commit drop;
insert into id_map values
  ('sql-catalog', 'sqleng-catalog'),
  ('sql-create', 'sqleng-create'),
  ('sql-insert', 'sqleng-insert'),
  ('sql-update', 'sqleng-update'),
  ('sql-delete', 'sqleng-delete'),
  ('sql-alter', 'sqleng-alter'),
  ('sql-truncate', 'sqleng-truncate'),
  ('sql-droptable', 'sqleng-droptable'),
  ('sql-drop', 'sqleng-drop'),
  ('sql-castdeep', 'sqleng-castdeep'),
  ('sql-insertsel', 'sqleng-insertsel'),
  ('sql-upsert', 'sqleng-upsert'),
  ('sql-deletepart', 'sqleng-deletepart'),
  ('sql-trans', 'sqleng-trans'),
  ('sql-backup', 'sqleng-backup'),
  ('sql-index', 'sqleng-index'),
  ('sql-explain', 'sqleng-explain'),
  ('sql-constraints', 'sqleng-constraints'),
  ('sql-cons-keys', 'sqleng-cons-keys'),
  ('sql-cons-check', 'sqleng-cons-check'),
  ('sql-alterview', 'sqleng-alterview'),
  ('sql-set', 'sqleng-set'),
  ('sql-proc', 'sqleng-proc'),
  ('sql-sproc', 'sqleng-sproc'),
  ('sql-alterproc', 'sqleng-alterproc'),
  ('sql-execcall', 'sqleng-execcall'),
  ('sql-func', 'sqleng-func'),
  ('sql-jobs', 'sqleng-jobs'),
  ('sql-grant', 'sqleng-grant'),
  ('sql-inject', 'sqleng-inject'),
  ('sql-inj-1eq1', 'sqleng-inj-1eq1'),
  ('sql-inj-or', 'sqleng-inj-or'),
  ('sql-inj-batch', 'sqleng-inj-batch'),
  ('sql-prepared', 'sqleng-prepared'),
  ('sql-trigger', 'sqleng-trigger'),
  ('sql-json', 'sqleng-json'),
  ('bq-1', 'bigquery-1'),
  ('bq-2', 'bigquery-2'),
  ('bq-3', 'bigquery-3'),
  ('bq-4', 'bigquery-4'),
  ('bq-5', 'bigquery-5'),
  ('dv-what', 'dataviz-what'),
  ('dv-question', 'dataviz-question'),
  ('dv-bar', 'dataviz-bar'),
  ('dv-line', 'dataviz-line'),
  ('dv-kpi', 'dataviz-kpi'),
  ('dv-table', 'dataviz-table'),
  ('dv-design', 'dataviz-design'),
  ('dv-scatter', 'dataviz-scatter'),
  ('dv-heatmap', 'dataviz-heatmap'),
  ('dv-bullet', 'dataviz-bullet'),
  ('dv-stacked', 'dataviz-stacked'),
  ('dv-waterfall', 'dataviz-waterfall'),
  ('dv-hist', 'dataviz-hist'),
  ('dv-box', 'dataviz-box'),
  ('dv-care', 'dataviz-care'),
  ('dv-pie', 'dataviz-pie'),
  ('dv-dashboard', 'dataviz-dashboard'),
  ('dv-trap-axis', 'dataviz-trap-axis'),
  ('dv-trap-3d', 'dataviz-trap-3d'),
  ('dv-trap-colour', 'dataviz-trap-colour'),
  ('economics-1', 'micro-1'),
  ('economics-3', 'macro-2'),
  ('economics-2', 'bizecon-1'),
  ('bq-t1', 'bigquery-t1'),
  ('economics-t1', 'bizecon-t1');

-- 1. Task complexity = job level (Junior, Mid, Senior) and task status Draft or Live only
alter table public.tasks drop constraint if exists tasks_level_check;
update public.tasks set level = case level when 'Basic' then 'Junior' when 'Harder' then 'Mid' when 'Advanced' then 'Mid' when 'Expert' then 'Senior' else level end;
alter table public.tasks alter column level set default 'Junior';
alter table public.tasks add constraint tasks_level_check check (level in ('Junior', 'Mid', 'Senior'));
alter table public.tasks drop constraint if exists tasks_status_check;
update public.tasks set status = 'draft' where status = 'archived';
alter table public.tasks add constraint tasks_status_check check (status in ('draft', 'live'));
update public.learner_progress set level = case level when 'Basic' then 'Junior' when 'Harder' then 'Mid' when 'Advanced' then 'Mid' when 'Expert' then 'Senior' else level end
where item_type in ('task', 'laptop_task');

-- 2a. Task IDs (skip if a row with the new ID already exists)
update public.tasks t set id = m.new_id
from id_map m
where t.id = m.old_id and not exists (select 1 from public.tasks x where x.id = m.new_id);

-- 2b. Lesson IDs listed inside each task's data.lessons
update public.tasks t set data = jsonb_set(t.data, '{lessons}', (
  select coalesce(jsonb_agg(to_jsonb(coalesce(m.new_id, l.v)) order by l.n), '[]'::jsonb)
  from jsonb_array_elements_text(t.data->'lessons') with ordinality as l(v, n)
  left join id_map m on m.old_id = l.v))
where jsonb_typeof(t.data->'lessons') = 'array'
  and exists (select 1 from jsonb_array_elements_text(t.data->'lessons') v join id_map m on m.old_id = v);

-- 2c. Learner progress: drop an old-ID row when the same learner already has the new-ID row, then rename the rest
delete from public.learner_progress o
using id_map m
where o.item_id = m.old_id
  and exists (select 1 from public.learner_progress n
              where n.user_id = o.user_id and n.item_type = o.item_type and n.item_id = m.new_id);
update public.learner_progress p set item_id = m.new_id
from id_map m
where p.item_id = m.old_id;

commit;

-- Check: both counts should be 0.
select (select count(*) from public.tasks where level not in ('Junior', 'Mid', 'Senior') or id in ('bq-t1', 'economics-t1')) as old_tasks,
       (select count(*) from public.learner_progress where item_id ~ '^(bq|dv|economics)-' or (item_type in ('task', 'laptop_task') and level not in ('Junior', 'Mid', 'Senior'))) as old_progress_rows;
