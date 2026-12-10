/* Hristalic content: Git (git).
   Long lesson texts (explanation, syntax, Try it, quiz) and worked examples. Loaded when this subject opens.
   Lesson titles, summaries and levels are in js/catalog.js. */
addContent('git', {
  lessons: {
    'git-1': {
      body: `<p><b>Git</b> is a <b>version control</b> system: it remembers every saved version of the files in a folder, who changed what, when and why. Instead of <code>report_final_v2_REAL.sql</code> you keep one file, and Git keeps its whole history.</p>
<ul><li><b>Repository (repo):</b> a project folder that Git tracks, with a hidden <code>.git</code> folder holding the history. A copy usually lives on a server such as <b>GitHub</b>, <b>GitLab</b> or <b>Bitbucket</b>, so the team shares one version.</li>
<li><b>Commit:</b> a saved snapshot of your changes with a short message: "Add delivered filter to city report". Each commit has an id (a hash like <code>3f9c2ab</code>) and points to the commit before it, so the commits form the <b>history</b>.</li>
<li><b>Three places for a change:</b> your <b>working folder</b> (what you edit) → the <b>staging area</b> (what you choose to include, with <code>git add</code>) → the <b>repository</b> (saved, with <code>git commit</code>).</li></ul>
<p><b>Why analysts use it:</b> SQL for reports, Python notebooks and dbt models are code. Git lets you see why a number changed ("which commit changed the revenue definition?"), undo a bad change, and work on the same files as colleagues without emailing them around.</p>`,
      syntax: `git init                 # start tracking this folder (new project)\ngit clone <url>          # copy an existing repo from GitHub/GitLab\ngit status               # what changed, what is staged\ngit add city_report.sql  # stage a file\ngit commit -m "Add delivered filter to city report"\ngit log --oneline        # history: one line per commit`,
      tryq: { q: 'You edited 3 SQL files and ran git add on 2 of them, then git commit. How many of the edited files are in the new commit?', a: 2, tol: 0.01, e: 'Only staged files go into the commit. The third stays changed in your working folder.' },
      quiz: [
          { q: 'A commit is…', o: ['A saved snapshot of staged changes, with a message', 'A copy of the whole computer', 'A branch', 'A GitHub account'], a: 0, e: 'Commits form the project history.' },
          { q: 'Which command shows what you changed and what is staged?', o: ['git status', 'git clone', 'git push', 'git init'], a: 0, e: 'Run it often.' },
          { q: 'GitHub and GitLab are…', o: ['Servers that host shared copies of Git repositories', 'Other names for Git', 'SQL databases', 'Text editors'], a: 0, e: 'Git is the tool; GitHub hosts repos.' }
        ]
    },
    'git-2': {
      body: `<p>Most days with Git are the same short loop:</p>
<ol><li><code>git pull</code>: get the colleagues' latest commits from the server, so you start from the current version.</li>
<li>Edit your files.</li>
<li><code>git status</code> and <code>git diff</code>: look at exactly what you changed, line by line, before saving it.</li>
<li><code>git add</code> the files that belong together, then <code>git commit -m "…"</code>.</li>
<li><code>git push</code>: send your commits to the server so others can get them.</li></ol>
<p><b>Good commits:</b> <b>small</b> and about one thing ("Fix returned orders in city report", not "changes"); a message that says <b>what and why</b> in the present tense; commit often, push at least at the end of the day. A reviewer should understand the commit from its message and its diff alone.</p>
<p><b>What never goes into Git:</b> passwords, API keys and connection strings (use environment variables or a secrets manager); data files with <b>personal data</b> (customer lists, exports); big data files in general. A <code>.gitignore</code> file lists names Git must ignore, such as <code>*.csv</code>, <code>.env</code> and <code>data/</code>. A secret pushed once stays in the history even after you delete the file, so it must be <b>changed</b>, not just removed.</p>`,
      syntax: `git pull                         # 1 start from the latest version\ngit status                       # 2 what changed?\ngit diff                         #   line by line\ngit add sql/city_report.sql      # 3 stage what belongs together\ngit commit -m "Exclude returned orders from city revenue"\ngit push                         # 4 share\n\n# .gitignore\n.env\n*.csv\ndata/`,
      tryq: { q: 'A colleague pushed 4 commits this morning. You run git pull, make 3 commits and push. How many new commits does the server receive from you?', a: 3, tol: 0.01, e: 'git push sends only your own 3 new commits; the 4 came from the server.' },
      quiz: [
          { q: 'Why run git pull before you start working?', o: ['To start from the latest version and avoid conflicts', 'To delete old commits', 'To publish your work', 'It is never needed'], a: 0, e: 'Pull first, then edit.' },
          { q: 'Which commit message is best?', o: ['"Exclude returned orders from city revenue"', '"changes"', '"final"', '"asdf"'], a: 0, e: 'Say what and why.' },
          { q: 'You pushed a file containing a database password. You…', o: ['Change the password at once, then remove the file and add it to .gitignore', 'Delete the file: that is enough', 'Do nothing, the repo is private', 'Rename the file'], a: 0, e: 'The secret stays in the history; only a new password makes it safe.' }
        ]
    },
    'git-3': {
      body: `<p>The main line of a repo is a branch called <b>main</b> (older repos: master). It should always work, because reports and jobs run from it. So you never change it directly. Instead:</p>
<ol><li><b>Create a branch</b> for your task: <code>git switch -c fix-city-revenue</code>. It starts as a copy of main; your commits go only there.</li>
<li><b>Push the branch</b> and open a <b>pull request</b> (PR; GitLab calls it a merge request): a page that shows your changes and asks to merge them into main.</li>
<li><b>Code review:</b> a colleague reads the diff, asks questions, suggests changes. Automatic checks (tests, SQL linting) often run too.</li>
<li><b>Merge:</b> when approved, the branch is merged into main, and deleted.</li></ol>
<p><b>Why it is worth it:</b> nobody breaks main by accident, every change is reviewed by a second person (who often finds the bug you could not see), and the PR is a record of why the change was made. Short-lived branches (a day or two) cause far fewer problems than branches that live for weeks.</p>
<p><b>Being a good reviewer:</b> check the logic and the numbers, not only the style; ask questions instead of giving orders; approve when it is good enough, not perfect.</p>`,
      syntax: `git switch -c fix-city-revenue   # new branch from where you are\ngit switch main                  # go back to main\ngit branch                       # list branches\ngit push -u origin fix-city-revenue   # first push of a branch\n# then open a pull request on GitHub / GitLab\ngit merge main                   # bring the latest main into your branch\ngit branch -d fix-city-revenue   # delete after merging`,
      tryq: { q: 'A team of 5 analysts. Each pull request needs approval from 2 people other than its author. How many colleagues can approve each PR?', a: 4, tol: 0.01, e: 'Everyone except the author: 5 − 1 = 4 possible reviewers, of whom 2 must approve.' },
      quiz: [
          { q: 'Why work on a branch instead of main?', o: ['Main stays working while your change is reviewed', 'Branches are faster', 'Main is read-only forever', 'Git requires one branch per file'], a: 0, e: 'Merge into main only after review.' },
          { q: 'A pull request is…', o: ['A request to merge your branch, with the changes shown for review', 'A git pull command', 'A way to delete a branch', 'A database query'], a: 0, e: 'GitLab calls it a merge request.' },
          { q: 'Which branch habit causes fewer problems?', o: ['Short branches merged within a day or two', 'One branch per person kept for months', 'Never merging', 'Committing directly to main'], a: 0, e: 'Long branches drift away from main and conflict.' }
        ]
    },
    'git-4': {
      body: `<p><b>Merge conflicts.</b> If you and a colleague changed the <b>same lines</b> of the same file, Git cannot decide which version wins, and stops with a conflict. The file then shows both versions between markers:</p>
<pre class="code">&lt;&lt;&lt;&lt;&lt;&lt;&lt; HEAD
WHERE status = 'Delivered'
=======
WHERE status IN ('Delivered', 'Returned')
&gt;&gt;&gt;&gt;&gt;&gt;&gt; main</pre>
<p>You edit the file to the correct final version (often after asking the colleague), delete the markers, then <code>git add</code> and <code>git commit</code>. Conflicts are normal, not a disaster; small commits and frequent pulls keep them small.</p>
<p><b>Going back, from safest to most dangerous:</b></p>
<ul><li><code>git restore file.sql</code>: throw away your <b>uncommitted</b> edits to a file.</li>
<li><code>git revert &lt;commit&gt;</code>: makes a <b>new</b> commit that undoes an old one. History stays intact, so it is the right way to undo something already pushed and shared.</li>
<li><code>git reset</code>: moves your branch back and can <b>erase</b> commits. Fine for local commits nobody else has; never on shared history.</li>
<li><code>git push --force</code> overwrites the server's history: on main it can destroy colleagues' work. Most teams block it.</li></ul>
<p><code>git log</code> and <code>git blame file.sql</code> (who last changed each line, and in which commit) help find where a wrong number came from.</p>`,
      syntax: `git status                       # shows files in conflict\n# edit the file: keep the right version, delete <<<<<<< ======= >>>>>>>\ngit add city_report.sql\ngit commit                       # finishes the merge\n\ngit restore city_report.sql      # drop uncommitted edits\ngit revert 3f9c2ab               # undo a shared commit with a new commit\ngit reset --soft HEAD~1          # undo my last LOCAL commit, keep the edits\ngit blame city_report.sql        # who changed each line`,
      tryq: { q: 'You need to undo a commit that was pushed to main last week and pulled by 6 colleagues. git revert adds how many new commits to the history?', a: 1, tol: 0.01, e: 'One new commit that undoes the old one; nothing is erased, so the 6 colleagues are not affected.' },
      quiz: [
          { q: 'A merge conflict happens when…', o: ['Two people changed the same lines of a file', 'A file is too big', 'You forgot a commit message', 'The server is down'], a: 0, e: 'Git cannot choose between the two versions.' },
          { q: 'The safe way to undo a commit that is already on the shared main branch is…', o: ['git revert', 'git reset --hard and push --force', 'Delete the repo', 'git restore'], a: 0, e: 'Revert adds a new commit; history is kept.' },
          { q: 'git blame city_report.sql shows…', o: ['Who last changed each line and in which commit', 'Who to blame for bugs automatically', 'Deleted files', 'Branches'], a: 0, e: 'Useful to find when a definition changed.' }
        ]
    },
    'git-5': {
      body: `<p>A typical analytics repository keeps code, not data:</p>
<ul><li><code>sql/</code> report and check queries, named with dates or clear topics (Data thinking › Code standards);</li>
<li><code>models/</code> for <b>dbt</b>, a popular tool that builds warehouse tables from SQL files kept in Git, with tests;</li>
<li><code>notebooks/</code> Python analyses; <code>README.md</code> explaining what the project does and how to run it; <code>.gitignore</code> for data, outputs and secrets.</li></ul>
<p><b>Notebooks and Git:</b> Jupyter notebooks store outputs (tables, charts, sometimes personal data) inside the file. Clear outputs before committing, or use tools that strip them, so diffs stay readable and no data leaks.</p>
<p><b>From Git to production:</b> in many teams, merging to main <b>is</b> the release: an automatic pipeline (<b>CI/CD</b>, continuous integration and delivery) runs tests on every pull request and deploys the SQL, dbt models or procedures after the merge. So "it is in main" means "it runs tonight", one more reason for review.</p>
<p><b>Tags and releases:</b> <code>git tag v1.4</code> marks the version of a report that was sent to the board, so it can be reproduced exactly months later.</p>
<p><b>First week at a new job:</b> ask for repo access, clone it, read the README, run the existing checks, and make your first small change through a branch and a PR. That is how most teams onboard analysts.</p>`,
      syntax: `analytics-repo/\n  README.md          what it is, how to run it\n  .gitignore         .env  *.csv  data/  outputs/\n  sql/               reports and checks\n  models/            dbt models + tests\n  notebooks/         clear outputs before commit\n\ngit tag v1.4 -m "Board report November"   # mark a delivered version\ngit push --tags`,
      tryq: { q: 'A repo has 40 SQL files, 12 notebooks, 25 CSV exports and 1 .env file. Code is committed; data and secrets are ignored. How many of these files belong in Git?', a: 52, tol: 0.01, e: '40 SQL + 12 notebooks = 52. The 25 CSVs and the .env file go into .gitignore.' },
      quiz: [
          { q: 'Which file should be in .gitignore?', o: ['customers_export.csv', 'city_report.sql', 'README.md', 'models/revenue.sql'], a: 0, e: 'Data, especially personal data, stays out of Git.' },
          { q: 'Why clear notebook outputs before committing?', o: ['Outputs can hold data and make diffs unreadable', 'Git cannot store notebooks', 'Outputs slow down Python', 'It is required by GitHub'], a: 0, e: 'Commit the code, not the results.' },
          { q: 'In a team with CI/CD, merging to main usually means…', o: ['The change is tested and deployed automatically', 'Nothing happens', 'The branch is deleted only', 'The database is backed up'], a: 0, e: 'Merge = release, so review matters.' }
        ]
    }
  },
  examples: {
    'git-1': { code: `$ git log --oneline\n3f9c2ab Exclude returned orders from city revenue\n91d0e44 Add Orhei to city targets\n5b7a210 First version of city report`, out: `3 commits, newest first\nquestion "why did Chisinau revenue drop on 3 Nov?" → commit 3f9c2ab changed the definition`, why: 'The history answers "what changed and why" in seconds, which a folder of report_final_v3 files never can.' },
    'git-2': { code: `$ git status\nmodified:   sql/city_report.sql\nUntracked:  data/customers_2026-11.csv\n$ git diff sql/city_report.sql\n- WHERE status <> 'Cancelled'\n+ WHERE status = 'Delivered'`, out: `commit: sql/city_report.sql  ("Count only delivered orders in city report")\nignore: data/customers_2026-11.csv → add data/ to .gitignore`, why: 'Looking at the diff before committing shows exactly what changed, and catches a data file before it reaches the server.' },
    'git-3': { code: `PR #42  fix-city-revenue → main\nFiles changed: sql/city_report.sql (+3 −1)\nChecks: SQL lint ✓  tests ✓\nReviewer comment (Diana): "Should Returned orders also be excluded from the order count?"`, out: `author adds a commit answering the comment → Diana approves → merge → branch deleted\nmain now has the reviewed version; tonight's job uses it`, why: 'The reviewer found a second place the definition mattered. That is the value of a second pair of eyes before main.' },
    'git-4': { code: `<<<<<<< HEAD (your branch)\nWHERE status = 'Delivered'\n=======\nWHERE status IN ('Delivered', 'Returned')\n>>>>>>> main`, out: `agreed with colleague: revenue = Delivered only, returns reported separately\nfinal line: WHERE status = 'Delivered'  → git add + git commit`, why: 'A conflict is a question Git cannot answer alone: which definition is right. The answer comes from the business rule, not from Git.' },
    'git-5': { code: `.gitignore\n.env\ndata/\noutputs/\n*.csv\n*.xlsx\n.ipynb_checkpoints/`, out: `committed: sql/, models/, notebooks/ (outputs cleared), README.md\nnever committed: secrets, data exports, generated files`, why: 'One .gitignore at the start of a project prevents the most common and most expensive Git mistakes.' }
  }
});
