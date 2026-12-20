# Hristalic

Hristalic is a job-practice platform. Learners practice on realistic workplace-style tasks, so they can understand what employers expect and preview the job before they start.

The first field is **data analytics**. It covers foundations such as data thinking, working in a company and privacy, plus tools such as SQL, Excel, Python and Power BI. Practice uses Hristalic Corporation, a fictional online shop.

## Run it

Open `index.html` in a browser, or visit the live site (GitHub Pages). There is no build step: the files below are the source.

- SQL practice runs in the browser with [sql.js](https://sql.js.org) (loaded from jsDelivr).
- Progress is saved in the browser (localStorage). There are no accounts yet.

## Files

- `index.html`: the page shell (top menu and the list of scripts)
- `css/style.css`: all styles
- `js/data.js`: the Hristalic Corporation practice data, the MySQL setup script and the dataset pages
- `js/test-bank.js`: the test question bank (25 Basic + 25 Advanced per live subject) for level tests and the job interview
- `js/catalog.js`: every subject with its lesson list (titles, summaries, levels), tests, logic situations and job tasks, plus the loader for subject content
- `js/core.js`: progress, account and small helpers
- `js/sql-engine.js`: the SQL practice engine (sql.js made to behave like MySQL)
- `js/excel-engine.js`: the Excel formula engine for the practice sheet
- `js/app.js`: the pages, level check, lessons, admin, router and button actions
- `js/sql-colour.js`: SQL syntax colouring
- `js/laptop.js`: the work laptop (Mail, Tasks, Database, Chat, Files, Learn)
- `js/comic.js`: the "See how it works" welcome comic (pop-up on the visitor home page, inline on How it works); panel images in `img/comic/`
- `js/sheets.js`: Spellsheet, the spreadsheet app on the work laptop (spreadsheets with formulas, download as .xlsx)
- `js/jobs.js`: Jobs: the job interview, task mails, tracking, XP and job levels
- `js/tasks-db.js`: the task database (Supabase table `tasks`) and the owner's task form on the Admin page
- `docs/content-structure.md`: the standard structure every subject, lesson and task follows (IDs, levels, main details, blank lesson to copy)
- `tools/check-content.js`: run `node tools/check-content.js` to list anything that breaks that structure
- `tools/build-content-sql.js`: run `node tools/build-content-sql.js` to rebuild `docs/content-database.sql` (subjects, lessons, job roles, study paths, task links) for Supabase
- `docs/tasks-database.sql`: one-time SQL that creates the task table, its access rules and the owner (admin) list
- `content/<subject>.js`: one file per subject with the long lesson texts (explanation, syntax, Try it, quiz) and the worked examples. A subject's file loads only when someone opens that subject.
- `data/shopline_mysql.zip`: the Hristalic Corporation practice dataset as a MySQL script

### Where to change what

- A lesson's title, summary or level: `js/catalog.js`. Its explanation, syntax, Try it, quiz or example: `content/<subject>.js`, under the lesson's id.
- Before you add content, read `docs/content-structure.md`; after, run `node tools/check-content.js`.
- A new lesson needs an entry in both: the short fields in `js/catalog.js` and the long ones in `content/<subject>.js` with the same id. Its "Used for" list (`USE`) is in `js/app.js`.
- Tests and logic situations of a subject: `js/catalog.js`.
- Job tasks: on the live site, in **Admin → tasks** (the owner's form, saved in the Supabase table `tasks`). Live rows there win over the built-in copy in `js/catalog.js` / `js/laptop.js`, which stays as the fallback when the database can't be reached.

All company and customer data in Hristalic Corporation is fictional.

## Online accounts (Supabase)

On the public website, people sign up with an email, a username and a password, and log in with their email.
Account emails (confirm sign-up, reset password) are sent through Resend, set as custom SMTP in Supabase.
Progress is saved per person in a Supabase table `progress` with row level security (each person reads and changes only their own row).
Settings are in `js/config.js`: the project URL and the publishable (anon) key, which are meant to be public.
Never commit the secret or service_role key. The Supabase browser library is vendored in `js/vendor/` (MIT licence).
Inside Claude, the page keeps using the Claude sign-in instead.
