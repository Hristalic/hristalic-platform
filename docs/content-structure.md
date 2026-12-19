# Content structure: subjects, lessons and tasks

Plan task B.13. Hristalic has three categories: **Foundations** and **Tools** teach (subjects with lessons), **Jobs** practises (job roles with tasks). Every item has the same main details and follows one ID scheme, so tasks link to the lessons they use and everything can move into a database later.

Diagram: Foundations / Tools: Subject → Lessons. Jobs: Job role → Tasks. A task lists the lessons it uses; a job role lists the subjects in its study path.

Check it any time with:

```
node tools/check-content.js        # summary
node tools/check-content.js --all  # every item
```

The check lists any item that misses a main detail or breaks the ID scheme. It should print "everything follows the structure".

## IDs

| Item | Scheme | Example |
| --- | --- | --- |
| Subject | short key, lowercase letters and digits | `sql`, `excel`, `datathink` |
| Lesson | `<subject>-<name>`, lowercase words or numbers joined by `-` | `sql-where`, `git-1` |
| Job role | lowercase words joined by `-` | `data-analyst` |
| Task | `<main tool>-t<number>` (existing IDs are kept) | `sql-t1`, `excel-t3` |

An ID never changes once learners use it: progress, the learner progress table and the tasks table all store it. If one has to change, add the old ID to the old-to-new map so saved progress moves with it.

## Levels

Two separate scales:

- **Lesson level** (how far into a subject): **Basic**, **Advanced**, **Expert**, plus **Bonus** for extra lessons that do not count in progress. Every subject shows all four; a level with no lessons shows "0 · none yet". One level test per level (no Bonus test, plan B.16).
- **Task complexity**: **Junior**, **Mid** or **Mid · Challenge** (stored as `Challenge`: the hardest Mid tasks, extra XP). No Senior on the platform (Hristina 2026-12-19). It is not the lesson level: a Mid task can use only Basic lessons.

## Status

- Subjects: `status: 'live'` in `js/catalog.js` is open; anything else is "Coming soon": grey and closed for learners, open for the admin (owner) to check. Live now: `sql`, `excel`, `datathink`, `math`.
- Lessons: `status: 'soon'` closes one lesson the same way.
- Job roles: `status: 'live'` in `ROLES` (`js/app.js`). Live now: `data-analyst`.
- A missing part inside a live item shows "In progress, to be added" (for example the category intro videos, an empty section).
- Tasks in the database: Draft or Live.

## Subject

| Detail | Where | Notes |
| --- | --- | --- |
| ID | `js/catalog.js`, key in `TRACKS` | |
| Category | `js/app.js`, `CATS.foundations` or `CATS.tools` | each subject in exactly one |
| Name | `name` | |
| Intro | `intro` | one short paragraph |
| Level tests | `levels` (topic tests, 5 questions each) | Each topic test belongs to a lesson level (`TEST_TIERS` in catalog.js); the site joins them into one test per level (Basic, Advanced, Expert, only levels that have lessons). Add questions for a level that has none in `EXTRA_TESTS`; until then it shows "In progress, to be added". Question bank (`js/test-bank.js`, Dec 19): every live subject has 25 Basic + 25 Advanced questions, each with a topic group `g`. A level test draws 10 questions (`TEST_SIZE`), the job interview 5 + 5, spread across topics (`testDraw`). Stars (from the drawn questions): all correct 3, 80% 2, 60% 1; 2 stars unlock the next level. |
| Level guide | `levelsGuide` (optional) | turns on the level picker above the lessons |

## Lesson

Short details in `js/catalog.js` (in the subject's `lessons` list), long sections in `content/<subject>.js` under the same ID.

| Detail | Field | Required |
| --- | --- | --- |
| ID | `id` | yes |
| Level | `tier` | yes: Basic, Advanced, Expert or Bonus |
| Title | `title` | yes |
| Summary | `sum` | yes, one sentence |
| Repeat first | `before` | a lesson (often in another subject) to do first; shown as "Repeat first" |
| Kind | `kind` | Bonus lessons only: Trap, Data issue, Recipe, Extra function |
| Status | `status` | `soon` = closed for learners, admin can open; leave out when live |

The five sections, always in this order:

| Section | Field | File |
| --- | --- | --- |
| 1. Explanation | `body` | `content/<subject>.js` |
| 2. Used for | `USE['<id>']` | `js/app.js` |
| 3. Example (syntax + worked example) | `syntax` (+ `examples['<id>']`) | `content/<subject>.js` |
| 4. Try it, optional | `tryit` (SQL / Excel) or `tryq` (question) | `content/<subject>.js`; hidden when empty or when the subject has `noTry: true` (Data thinking) |
| 5. Quiz | `quiz` | `content/<subject>.js` |

A live lesson with an empty required section still opens: that section shows "In progress, to be added". The check still lists it, so it gets written.

### Blank lesson to copy

In `js/catalog.js`, inside the subject's `lessons: [ … ]`:

```js
{ id: 'sql-newname', tier: 'Basic', title: 'Lesson title', sum: 'One sentence on what the learner can do after it.' },
```

In `content/sql.js`, inside `lessons: { … }`:

```js
'sql-newname': {
  body: `<p>Explanation, with a real example and its result.</p>`,
  syntax: `SELECT …`,
  tryit: `SELECT …`,            // SQL/Excel subjects; others use tryq: { q: '…', a: 42 } or { q: '…', o: ['right', 'wrong', …] }
  quiz: [
    { q: 'Question?', o: ['Right answer first', 'Wrong', 'Wrong', 'Wrong'], a: 0, e: 'Why it is right.' }
  ]
},
```

In `js/app.js`, in `USE`:

```js
'sql-newname': ['Where you use it at work', 'Another place', 'A third one'],
```

Writing rules: no term before it has been explained, a concrete example in every explanation, MySQL only in SQL lessons.

### Lesson building blocks (Hristina 2026-12-19)

On top of the required lesson parts (title, summary, level, explanation, used for, example, quiz), a lesson can have these **optional** blocks in `content/<subject>.js`. Each shows only when filled. `node tools/check-content.js --blocks` counts how many live lessons have each; the check fails only when a block is filled in the wrong shape.

| Block | Field | Where it shows | Shape |
| --- | --- | --- | --- |
| In short | `short` | top of Explanation | one plain sentence, under 200 characters |
| Interactive visual | `visual` | Try it, above the exercise | a step-by-step visual defined in `js/visuals.js` as `VIS.<name>` (one engine: query lines, Next/Back, a table per step, optional tabs); it registers itself in `LESSON_VISUALS` |
| Common mistake | `mistake` | end of Explanation | `{ wrong, result, fix, why }` (wrong and fix required) |
| Business story | `story` | end of Explanation | `{ kind: 'comic' or 'video', title, url }` (https link) |
| Request at work | `atWork` | Used for | a short manager request in plain text |
| Before → after table | `beforeAfter` | Example | `{ before: { title, cols, rows }, after: { … }, note }` |

Priority when writing or updating a lesson: In short and Common mistake first (cheap, big help), then Before → after for every function, Request at work, Interactive visual for the hard topics (JOINs, GROUP BY, window functions…), Business story last (needs images or video). Example: `sql-where`.

### Last updated (Hristina 2026-12-19)

Every lesson shows **"Updated YYYY-MM-DD"** next to "Lesson N of M"; every subject shows its newest lesson's date at the top right. Dates live in `js/updated.js`, which is **generated** from git history by `node tools/build-updated.js` (the newest commit that changed the lesson's lines in `content/<subject>.js` or its entry in `js/catalog.js`). Run it after changing content; `tools/check-content.js` fails if a lesson has no date. Tasks have no date.

## Job role (Jobs category)

In `js/app.js`, `ROLES`.

| Detail | Field | Required |
| --- | --- | --- |
| ID | `id` | yes |
| Name | `name` | yes |
| What the job does | `what` | yes |
| What employers expect | `expect` | yes |
| Status | `status` | `live` or left out (coming soon) |
| Study path | `required`, `recommended` (subject keys) | yes; `learn` is both, built automatically |
| Tasks | `tasks` (task IDs) | yes, every task is in at least one role |
| Hiring manager | `JOB_MANAGERS[<role id>]` in `js/jobs.js` (name, initials, job title, no company) | yes for a live role |

### Standard parts of every role page

Every job has the same parts, in this order, built by shared code (nothing per role):

1. **About the role**: what the job does, what employers expect, study path (Required + Recommended).
2. **Job interview card** (`interviewCard`): take it, or see the result per tool and retake it.
3. **Job level card** (`jobLevelCard`, after the interview): the level pill, total XP, the 5 level steps and a progress bar. Top right an **ⓘ** opens a pop-up (`jobXpInfo`, closes with ✕ or Escape) listing XP per task type (with repeats) and what each level needs, with "you are here" and the Role mastered badge, with a second tab "What levels mean" (Junior, Mid, why no Senior: it comes only from real work). Scroll only as a backup on small screens. No XP cost line under the bar: the numbers live only in the pop-up. Shows "Would you like to grow?" and "Needs a refresh" when they apply.
4. **Tasks** (`jobTasksSection`, after the interview only): In progress, New for you, locked lines, Completed summary.
5. **Make your own project** (placeholder).

## Task

Tasks belong to Jobs, not to a subject: a task practises a job and can use several tools. They live in the Supabase table `tasks` (Admin → tasks on the live site); the built-in copy in `js/catalog.js` is the fallback.

| Detail | Column / field | Required |
| --- | --- | --- |
| ID | `id` | yes |
| Job roles | listed in the role's `tasks` | yes |
| Complexity | `level` | Junior (default), Mid or Challenge (shown as "Mid · Challenge") |
| Title | `title` | yes |
| Manager | `manager`, `manager_role` | yes |
| Brief | `data.brief` | yes |
| Solution and check | `data.solution` + `expect`/`fields` | yes |
| Main tool | `subject` | yes (where the practice page sits and how the answer is checked) |
| Clue lessons | `data.lessons` (lesson IDs; built-in: `TASK_HELP`) | yes, shown as "Clues: lessons that help" |
| Skills | `data.skills` | later (B.14) |
| Status | `status` | draft or live |

## What we record about learners

| Item | Record | Feedback |
| --- | --- | --- |
| Lessons, level tests, logic questions, drills | Light: one row per learner per item in `learner_progress` (passed or failed, attempts, fails before pass, scores, dates) | none needed |
| Tasks (practice page and work laptop) | Detailed (planned, table `task_attempts`): where, taken at, deadline, submitted at, on time or late, active working time (paused when the tab is hidden or the laptop closed), tries until QC passed, hints opened, Chat questions asked, status | 1. Ada's automatic check · 2. manager's written review (V.2) · 3. learner's rating of clarity and difficulty (1 to 5) + comment |

Tasks get two new details for this: **expected time** and **deadline** (for example 2 hours, due in 1 working day).

## Database tables

Diagram: Technical documentation → Content structure and standards. Every table has a hidden automatic `id` plus the readable `code`; the hierarchy lives in columns (`subject_id`, `role_id`), never inside the number.

| Group | Tables | Setup script |
|---|---|---|
| Content | `subjects`, `lessons` (→ subjects), `lesson_prereqs`, `level_tests` (→ subjects), `job_roles`, `role_subjects` (Required / Recommended), `task_roles`, `task_lessons` (clues) | `docs/content-database.sql` |
| Tasks | `tasks` (→ main subject; level, type one-off / recurring, manager, brief and answer data) | `docs/tasks-database.sql` |
| Learner records | `learner_progress` (one row per learner per item), `task_attempts` (one row per job task attempt: time, tries, hints, XP, on time, feedback) | `docs/learner-progress.sql`, `docs/task-attempts.sql` |
| Accounts and lists | `progress` (one row per person: profile + the progress bundle the site runs on), `admins` (who can edit and read all), `ref_lists` (country, city, profession, industry; "Other" values arrive as suggested) | Supabase setup (PR 3), `docs/tasks-database.sql`, `docs/ref-lists.sql` |
| Planned, not created yet | `task_summary`, `job_progress` (plan B.20, B.21) | none yet |

`docs/content-database.sql` is generated: run `node tools/build-content-sql.js` after changing content, then run the file again in Supabase; it is safe to run again and updates rows by code. Everyone can read the content tables; only admins can change them. Small per-learner settings with no table of their own live inside the `progress` bundle, for example `jobs` and `guide.jobs` (which of Ada's Jobs tips were seen, plan B.27). For now the site still reads content from the code files; the tables are the shared copy that admin pages, reports and later per-user access (B.17) build on.

Task links (`task_roles`, `task_lessons`) are written only for tasks already saved in Admin → tasks, so run the file again after adding a task there.

## Job interview (plan B.19, `js/jobs.js`)

"Take the role" starts a short interview by the role's hiring manager (`JOB_MANAGERS`). For each Required subject: "Have you worked with it?" Yes → 5 random questions from its Basic test (4 or 5 correct = ready); No → to learn. Everyone starts as Junior. Role tasks stay locked until the interview is done, and a task stays locked while its subject is "to learn"; it opens after a retake with a pass, or after 2 stars in that subject's Basic test. Solved tasks always stay open. Saved in the progress bundle as `P.jobs[<role id>].interview` (date, answers per subject). Admin sees every task open.

## Workplace tasks (plan B.19, B.20, `js/jobs.js`)

"Start task" on a role task sends the task as a mail to the work laptop and opens it. Laptop tasks (`LT_TASKS`) use their own mail, chat and QC. Every other task arrives as a mail with the full brief, the deadline (Junior 2, Mid 3, Mid · Challenge 5 working days), the clue lessons, and for Junior tasks the manager's tips; "Open the work file" opens it on the subject's Practice page. When it is solved, the result mail and the manager's thanks appear. At most 5 tasks can be in progress (`JOB_MAX_OPEN`). Saved as `P.jobs[<role id>].taken[<task id>]` = { at, due, done }.

## Task tracking, XP and job level (plan B.20, B.21, `js/jobs.js`, `docs/task-attempts.sql`)

Each role task started keeps an attempt record (`P.jobs[<role id>].taken[<task id>]`): taken and due time, active seconds (only while the task is open and the page is visible), tries, hints opened, delivery time, on time or late, XP, and feedback. A copy goes to the Supabase table `task_attempts` (one row per learner, task and repeat). After a task is solved, Ada gives automatic feedback (tries, time, hints, deadline) and the learner rates clarity and difficulty (1 to 5) with an optional comment.
XP (split by 10 on 2026-12-19): Junior 10, Mid 25, Mid · Challenge 40; a repeat of a recurring task (`recurring: true` or `task_type = 'recurring'`) gives a fixed 5 / 10 / 20 XP (Junior / Mid / Challenge). Job levels, five steps, no Senior: about 10, 15, 25 and 35 tasks per step (Hristina 2026-12-19): Junior · New (start), Junior · Experienced (100 XP), Mid · Starter (250 XP + 3 Mid tasks done), Mid · Experienced (900 XP + 15 Mid tasks), Mid · Progressive (1,800 XP + 30 Mid tasks); Mid and Challenge tasks both count. After the top level, about 50 more tasks earn the "Role mastered" badge (3,000 XP + 80 Mid tasks, `JOB_MASTER`). The learner is asked "Would you like to grow?" and can say Not now. Levels never go down: after 30 days without a finished task a Mid level shows "Needs a refresh" until the next task is done.

## Test out of a level, and the subject grade (plan B.24)

Passing a level test with 2 stars or more marks every lesson of that level done (`P.lessons[id] = 'test'`, shown as "Passed by test"; lessons already passed by their quiz stay as they were). The subject grade is the highest lesson level whose lessons, and all lower levels' lessons, are done (`subjectGrade(k)`): shown next to the subject name, on My progress and on the test result. Tests and lessons never give job XP. Learning points or coins for lessons and tests: open, Hristina to decide.

## Spellsheet: the spreadsheet app on the work laptop (plan B.23, `js/sheets.js`)

- A spreadsheet app on the laptop. Formulas use the same engine as the Excel lessons (`js/excel-engine.js`), so every function taught there works. Cells keep what the learner typed; formulas are calculated on screen. A formula that returns many values shows the first one (the formula bar says so).
- Workbooks are saved in the learner's progress (`P.laptop.books`) and count in the 15-file limit of Files, together with saved results and uploads.
- New workbook from: a blank sheet, the company data (Orders, Products, Customers, OrderItems, Import, Raw), a saved SQL result, an upload, or the current result in Database ("Open in Spellsheet").
- Excel tasks with one number as the answer have the attachment `orders_october.xlsx` in their mail. "Open in Spellsheet" opens it in Spellsheet; the learner writes a formula in any cell and presses "Ada, check cell". The answer must be a formula. A right answer completes the task, gives the XP, and the reply mail shows the workbook, the cell and the formula, plus Ada's feedback and the rating. The Practice page stays as a second way.
- "Download Excel" gives a real .xlsx with every sheet, the values and the formulas.
- Workbooks can be attached to laptop SQL tasks like saved results.
- Charts: In Spellsheet, "Insert chart" adds a bar, line or pie chart to the sheet (up to 6 per sheet, 50 points each). Spellsheet guesses the Labels and Values ranges; the learner can change them (also from another sheet, like `Orders!C2:C13`), the type and the title. Ada adds a short note when the chart doesn't fit the data: a pie with negative numbers or more than 5 slices, a line chart for categories, a long time series as bars, or a title that doesn't say the message. Charts download as an image (.svg); "Download Excel" has the data and formulas. Charts travel with the workbook when it is attached to a task.
- Next (optional): upload a real Excel file for Ada to check; tasks whose answer is a chart.

## Role page and task offers (plan B.28, `js/jobs.js`)

- Learners never see the full task list. A role page shows: **In progress** (up to 5), **New for you** (3 tasks picked by `jobOffers`: open subjects, not done, not in progress, not locked; Junior tasks first for Junior levels, Mid and Challenge first for Mid levels), locked tasks as one line per tool ("3 more tasks open when you know Excel…"), and **Completed** as a summary (tasks done, XP) with the list folded.
- The 3 offers also arrive as manager mails on the work laptop ("New task: …", `jobOfferMails`) with a **Take this task** button. A laptop task whose own mail already arrived is not offered twice.
- No tasks show before the job interview: logged-out visitors and learners who have not taken it see one line ("Your tasks appear here after the job interview"). The "By subject" list of all tasks and tasks in the Jobs search are for admins only; the full list is in Admin → tasks.


## Standard lists and dates (plan B.29)

- **Dates** are written YYYY-MM-DD everywhere on the site (lesson dates, quiz dates, task deadlines).
- **Date of birth** is three dropdowns, Year first, then Month and Day, saved as YYYY-MM-DD.
- **Lists** for profile fields live in `js/ref-lists.js` and in ONE Supabase table, `public.ref_lists`
  (`list`, `code`, `label`, `parent`, `sort`, `status` active / suggested / hidden, `merged_into`):
  - country: ISO 3166-1 alpha-2 codes (MD, RO, …)
  - city: main cities per country, `parent` = country code; any other city can be typed
  - profession (current job title and the job you want): ESCO-based, `parent` = ISCO-08 unit group;
    Hristalic job roles use their role id as code
  - industry: the 21 NACE Rev. 2 sections
- Profiles keep the label and the code: `country` + `country_code`, `city` + `city_code`, `job_title` + `job_title_code`,
  `wanted_job` + `wanted_job_code`, `industry` + `industry_code`.
- **Other**: a typed value that is not in the list is saved as typed (standard capitalization) and sent to `ref_lists`
  as `suggested` (rpc `suggest_ref_value`). Admin → New values: **Approve** (joins the list) or **Merge** into an
  existing value (rpc `merge_ref_value` moves every learner who used it).
- After a list changes: `node tools/build-ref-lists-sql.js`, then run `docs/ref-lists.sql` in Supabase.
