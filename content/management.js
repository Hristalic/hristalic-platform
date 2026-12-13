/* Hristalic content: Management (management).
   Long lesson texts (explanation, syntax, Try it, quiz) and worked examples. Loaded when this subject opens.
   Lesson titles, summaries and levels are in js/catalog.js. */
addContent('management', {
  lessons: {
    'management-1': {
      body: `<p>A <b>SMART</b> goal is Specific, Measurable, Achievable, Relevant and Time-bound. "Sell more" is not SMART. "Reach 400 delivered orders in November" is.</p>
<p>A <b>KPI</b> (key performance indicator) is the number that shows whether you are on track for the goal. Good KPIs are few, owned by someone and checked on a fixed rhythm.</p>
<p><b>At work:</b> analysts build the KPI reports managers steer by. Knowing the goal behind a number tells you what the manager really needs.</p>`,
      syntax: `S  Specific      what exactly?\nM  Measurable    which number?\nA  Achievable    realistic with our resources?\nR  Relevant      does it serve the strategy?\nT  Time-bound    by when?\n\n% of target = actual / target × 100`,
      tryq: { q: 'Hristalic Corporation\'s target is 400 delivered orders in November. On November 20 there are 300. What percent of the target is reached?', a: 75, tol: 0.01, e: '300 / 400 × 100 = 75%. With 2/3 of the month gone (20 of 30 days), the team is ahead of a straight-line pace of 67%.' },
      quiz: [
          { q: 'Which goal is SMART?', o: ['Cut average delivery time from 4 to 3 days by March 31', 'Make customers happier', 'Be the best shop in Moldova', 'Work harder on delivery'], a: 0, e: 'It names a number, a starting point and a deadline.' },
          { q: 'What makes a number a KPI rather than just a metric?', o: ['It is tied to a key goal and someone acts on it', 'It is very large', 'It comes from Excel', 'It changes every day'], a: 0, e: 'Every KPI is a metric, but only the few that track key goals are KPIs.' },
          { q: 'The T in SMART stands for…', o: ['Time-bound', 'Team-based', 'Tested', 'Tracked'], a: 0, e: 'A goal needs a deadline.' }
        ]
    },
    'management-2': {
      body: `<p>The <b>Eisenhower matrix</b> sorts tasks by urgent and important: do (both), schedule (important, not urgent), delegate (urgent, not important), drop (neither).</p>
<p><b>MoSCoW</b> labels requirements Must, Should, Could and Won't have (this time). <b>RICE</b> scores ideas: Reach × Impact × Confidence ÷ Effort. A higher score means do it sooner.</p>
<p><b>At work:</b> a junior analyst gets requests from several managers. Prioritizing openly, and saying why, is a skill employers look for.</p>`,
      syntax: `Eisenhower: urgent + important → do now\n            important only    → schedule\n            urgent only       → delegate\n            neither           → drop\n\nRICE = Reach × Impact × Confidence / Effort`,
      tryq: { q: 'An idea reaches 500 customers, has impact 2, confidence 0.8 and needs 4 person-weeks. What is its RICE score?', a: 200, tol: 0.01, e: '500 × 2 × 0.8 / 4 = 800 / 4 = 200.' },
      quiz: [
          { q: 'A task is urgent but not important. Eisenhower says…', o: ['Delegate it', 'Do it yourself now', 'Schedule it for later', 'Drop it'], a: 0, e: 'Someone else can handle it, so your time goes to important work.' },
          { q: 'In MoSCoW, "W" means…', o: ['Won\'t have this time', 'Wanted', 'Weekly', 'Worth it'], a: 0, e: 'It is agreed to be out of scope for now.' },
          { q: 'Two ideas have RICE scores of 120 and 200. Which goes first?', o: ['The one with 200', 'The one with 120', 'Both at once', 'Neither, RICE is not for ranking'], a: 0, e: 'A higher score means more value per unit of effort.' }
        ]
    },
    'management-3': {
      body: `<p>Break the project into tasks, estimate each one and note its <b>dependencies</b> (what must finish first).</p>
<p>The <b>critical path</b> is the longest chain of dependent tasks. Its length is the shortest possible project duration. A delay on it delays the whole project.</p>
<p>Tasks off the critical path have <b>slack</b>: days they can slip without moving the end date.</p>`,
      syntax: `earliest finish = earliest start + duration\nearliest start  = latest finish of all tasks it depends on\nproject length  = length of the longest path\nslack           = project length − longest path through that task`,
      tryq: { q: 'A takes 3 days. B (5 days) and C (2 days) both start after A. D (4 days) starts after both B and C. What is the shortest project duration in days?', a: 12, tol: 0.01, e: 'Path A→B→D = 3 + 5 + 4 = 12 days. Path A→C→D = 9 days. The longest path, 12, sets the duration.' },
      quiz: [
          { q: 'The critical path is…', o: ['The longest chain of dependent tasks', 'The list of the most important tasks', 'The cheapest way to finish', 'The tasks the manager does'], a: 0, e: 'Its length is the project\'s minimum duration.' },
          { q: 'A task on the critical path is 2 days late. The project…', o: ['Finishes 2 days later, unless something else is sped up', 'Is not affected', 'Finishes 1 day later', 'Must restart'], a: 0, e: 'Critical tasks have zero slack.' },
          { q: 'A task has 3 days of slack. This means…', o: ['It can slip 3 days without delaying the project', 'It takes 3 days', 'It is 3 days late', 'It must start in 3 days'], a: 0, e: 'Slack is spare time.' }
        ]
    }
  },
  examples: {
    'management-1': { code: `Goal: "Raise the share of delivered orders\n       from 75% to 85% by 31 December."\n\nTarget: 85%   Now (15 Dec): 80%\n% of target = 80 / 85 × 100`, out: `% of target ≈ 94%`,
    why: `<p>The goal is SMART: <b>specific</b> (delivered share), <b>measurable</b> (a %), <b>achievable</b> (+10 points), <b>relevant</b> (returns cost money) and <b>time-bound</b> (31 December).</p><p>At 80% the team has reached about 94% of the target. The KPI to track every week is the delivered share itself.</p>` },
    'management-2': { code: `Idea A: reach 2,000 · impact 1 · confidence 0.5 · effort 2\nIdea B: reach 300   · impact 3 · confidence 0.9 · effort 1\n\nRICE A = 2000 × 1 × 0.5 / 2\nRICE B = 300 × 3 × 0.9 / 1`, out: `RICE A = 500\nRICE B = 810   → do B first`,
    why: `<p>Idea A reaches far more people, but its impact is small, the team is unsure about it and it takes twice the work. Idea B reaches fewer people but with a bigger, surer effect for half the effort, so it scores higher.</p><p>RICE turns a debate of opinions into numbers everyone can question.</p>` },
    'management-3': { code: `A  get data       2 days\nB  clean data     3 days   (after A)\nC  design report  1 day    (after A)\nD  build report   2 days   (after B and C)\n\npath A→B→D = 2 + 3 + 2\npath A→C→D = 2 + 1 + 2`, out: `A→B→D = 7 days   ← critical path\nA→C→D = 5 days   (C has 2 days of slack)`,
    why: `<p>D can only start when both B and C are done, so it waits for the slower one, B. The longest path, 7 days, sets the project length. Any delay on A, B or D delays the whole project.</p><p>C could slip by up to 2 days without changing the end date: that is its slack.</p>` }
  }
});
