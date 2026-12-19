-- Hristalic: job XP split by 10 (2026-12-19). Run once in Supabase SQL Editor after the PR merges.
-- New task XP is 10 / 25 / 40 (repeats 5 / 10 / 20), so any saved value above 40 is from the old scale.
update public.task_attempts set xp = round(xp / 10.0) where xp > 40;
select count(*) as attempts, coalesce(max(xp), 0) as max_xp from public.task_attempts;
