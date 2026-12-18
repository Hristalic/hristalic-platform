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

- **Lesson level** (how far into a subject): **Basic**, **Advanced**, **Expert**, plus **Bonus** for extra lessons that do not count in progress.
- **Task complexity** (how hard the work request is): its own 3-step scale, see Task below. It is not the lesson level: a hard task can use only Basic lessons.

## Subject

| Detail | Where | Notes |
| --- | --- | --- |
| ID | `js/catalog.js`, key in `TRACKS` | |
| Category | `js/app.js`, `CATS.foundations` or `CATS.tools` | each subject in exactly one |
| Name | `name` | |
| Intro | `intro` | one short paragraph |
| Level tests | `levels` | 3 levels × 5 questions |
| Level guide | `levelsGuide` (optional) | turns on the level picker above the lessons |

## Lesson

Short details in `js/catalog.js` (in the subject's `lessons` list), long sections in `content/<subject>.js` under the same ID.

| Detail | Field | Required |
| --- | --- | --- |
| ID | `id` | yes |
| Level | `tier` | yes: Basic, Advanced, Expert or Bonus |
| Title | `title` | yes |
| Summary | `sum` | yes, one sentence |
| Prerequisite | `before` | when a lesson in another subject must come first |
| Kind | `kind` | Bonus lessons only: Trap, Data issue, Recipe, Extra function |
| Status | `status` | `soon` hides the sections and shows "Coming soon"; leave out when live |

The five sections, always in this order:

| Section | Field | File |
| --- | --- | --- |
| 1. Explanation | `body` | `content/<subject>.js` |
| 2. Used for | `USE['<id>']` | `js/app.js` |
| 3. Syntax (+ example) | `syntax` (+ `examples['<id>']`) | `content/<subject>.js` |
| 4. Try it | `tryit` (SQL / Excel) or `tryq` (question) | `content/<subject>.js` |
| 5. Quiz | `quiz` | `content/<subject>.js` |

A live lesson with an empty section still opens: that section shows "coming soon" instead of breaking. The check still lists it, so it gets written.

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

## Job role (Jobs category)

In `js/app.js`, `ROLES`.

| Detail | Field | Required |
| --- | --- | --- |
| ID | `id` | yes |
| Name | `name` | yes |
| What the job does | `what` | yes |
| What employers expect | `expect` | yes |
| Study path (subjects) | `learn` | yes |
| Tasks | `tasks` (task IDs) | yes, every task is in at least one role |

## Task

Tasks belong to Jobs, not to a subject: a task practises a job and can use several tools. They live in the Supabase table `tasks` (Admin → tasks on the live site); the built-in copy in `js/catalog.js` is the fallback.

| Detail | Column / field | Required |
| --- | --- | --- |
| ID | `id` | yes |
| Job roles | listed in the role's `tasks` | yes |
| Complexity | `level` | yes, task scale |
| Title | `title` | yes |
| Manager | `manager`, `manager_role` | yes |
| Brief | `data.brief` | yes |
| Solution and check | `data.solution` + `expect`/`fields` | yes |
| Main tool | `subject` | yes (where the practice page sits and how the answer is checked) |
| Lessons it uses | `data.lessons` (lesson IDs; built-in: `TASK_HELP`) | yes |
| Skills | `data.skills` | later (B.14) |
| Status | `status` | draft, live or archived |

## What we record about learners

| Item | Record | Feedback |
| --- | --- | --- |
| Lessons, level tests, logic questions, drills | Light: one row per learner per item in `learner_progress` (passed or failed, attempts, fails before pass, scores, dates) | none needed |
| Tasks (practice page and work laptop) | Detailed (planned, table `task_attempts`): where, taken at, deadline, submitted at, on time or late, active working time (paused when the tab is hidden or the laptop closed), tries until QC passed, hints opened, Chat questions asked, status | 1. Ada's automatic check · 2. manager's written review (V.2) · 3. learner's rating of clarity and difficulty (1 to 5) + comment |

Tasks get two new details for this: **expected time** and **deadline** (for example 2 hours, due in 1 working day).
