/* Hristalic content: Data security & privacy (privacy).
   Long lesson texts (explanation, syntax, Try it, quiz) and worked examples. Loaded when this subject opens.
   Lesson titles, summaries and levels are in js/catalog.js. */
addContent('privacy', {
  lessons: {
    'privacy-1': {
      body: `<p>The <b>GDPR</b> (General Data Protection Regulation) is the EU law on personal data, in force since 2018. It applies to any company that handles data about people in the EU, wherever the company is based. Many other countries, Moldova among them, have similar laws, so the same habits apply.</p>
<p><b>Personal data</b> is any information that identifies a person directly or indirectly: name, email, phone, address, customer ID linked to a person, IP address, location. <b>Special categories</b> (health, religion, ethnicity, political views, biometrics) need extra protection.</p>
<p>A company may process personal data only with a <b>lawful basis</b>: consent, a contract, a legal obligation, vital interests, a public task, or legitimate interest. Key <b>principles</b>: use data only for the purpose it was collected for (<b>purpose limitation</b>), collect and share only what is needed (<b>data minimisation</b>), keep it accurate, delete it when no longer needed (<b>storage limitation</b>), and keep it secure.</p>
<p><b>Why analysts must know this:</b> analysts touch more customer data than almost anyone. Fines go up to <b>€20 million or 4% of worldwide annual turnover</b>, whichever is higher.</p>`,
      syntax: `personal data = identifies a person (name, email, phone, ID, IP, location)\nspecial categories = health, religion, ethnicity, biometrics… (extra protection)\n\nlawful bases: consent · contract · legal obligation · vital interests · public task · legitimate interest\nprinciples: purpose limitation · data minimisation · accuracy · storage limitation · security\nmax fine = higher of €20M or 4% of worldwide annual turnover`,
      tryq: { q: 'A retailer has a worldwide annual turnover of €800 million. What is the maximum GDPR fine in € (the higher of €20M or 4% of turnover)?', a: 32000000, tol: 1, e: '4% × 800M = €32M, which is higher than €20M.' },
      quiz: [
          { q: 'Which is personal data?', o: ['A customer\'s email address', 'Total revenue of the shop', 'The number of products', 'Average order value of all customers'], a: 0, e: 'It identifies a person.' },
          { q: 'Data minimisation means…', o: ['Collect and share only the data you really need', 'Compress files', 'Delete all data every month', 'Use small tables'], a: 0, e: 'Less data, less risk.' },
          { q: 'Data collected to deliver orders is reused for an unrelated purpose without a lawful basis. Which principle is broken?', o: ['Purpose limitation', 'Accuracy', 'Data types', 'Normalisation'], a: 0, e: 'Data may be used only for the purposes it was collected for (or compatible ones).' }
        ]
    },
    'privacy-2': {
      body: `<p>People (<b>data subjects</b>) have rights over their data: to <b>access</b> it (get a copy), <b>rectify</b> it (correct errors), <b>erase</b> it ("right to be forgotten"), <b>restrict</b> or <b>object</b> to its use (for example stop marketing), and <b>portability</b> (receive it in a usable format). Companies must normally answer within <b>one month</b>.</p>
<p>For analysts this means: a customer who opted out of marketing must be excluded from campaign lists, and erased customers must disappear from your extracts and copies too, not only from the main database.</p>
<p>A <b>data breach</b> is any loss, leak or unauthorised access to personal data: a laptop stolen, a spreadsheet emailed to the wrong person, a database left open online. The company must notify the data protection authority within <b>72 hours</b> of becoming aware, and the people affected when the risk to them is high. <b>Your job:</b> report it to your manager or data protection officer (DPO) immediately; never hide or "fix it quietly".</p>`,
      syntax: `rights: access · rectification · erasure · restriction · objection · portability\nanswer within: 1 month\n\nbreach → tell your manager / DPO at once\ncompany → notify the authority within 72 hours\n(and the people affected if the risk is high)`,
      tryq: { q: 'Your team discovers a breach on Tuesday at 14:00. The company must notify the authority within 72 hours. At what hour on Friday is the deadline (24-hour clock)?', a: 14, tol: 0.01, e: 'Tuesday 14:00 + 72 hours = Friday 14:00.' },
      quiz: [
          { q: 'A customer asks for all the data you hold about them. This is the right of…', o: ['Access', 'Erasure', 'Portability only', 'Rectification'], a: 0, e: 'They get a copy and information about how it is used.' },
          { q: 'You emailed a customer list to the wrong person. You…', o: ['Report it to your manager or DPO immediately', 'Ask them to delete it and tell nobody', 'Wait to see if anyone complains', 'Send a second email'], a: 0, e: 'The 72-hour clock starts when the company becomes aware.' },
          { q: 'A customer opted out of marketing. In next week\'s campaign list they…', o: ['Must be excluded', 'Can stay if they spend a lot', 'Can stay if you use their phone instead', 'Can stay for one more month'], a: 0, e: 'Objection to direct marketing must be respected.' }
        ]
    },
    'privacy-3': {
      body: `<p><b>Anonymisation</b> removes the link to a person for good: data that is truly anonymous is no longer personal data. <b>Pseudonymisation</b> replaces identifiers with codes (Maria Popescu → C01) while a key to re-identify exists somewhere: it lowers the risk, but the data is <b>still personal data</b>.</p>
<p>Small groups can identify people even without names: "the only customer from Orhei who bought a tablet". A common rule is to hide groups smaller than a threshold, for example fewer than 5 people, in reports.</p>
<p><b>Access control:</b> give each person the least access they need (<b>least privilege</b>), use your own account, never share passwords. <b>Encryption</b> protects data on laptops and in transfer. <b>Daily habits:</b> no customer lists in email attachments or personal cloud drives, lock your screen, share links with named people only, delete local extracts when the job is done, and use aggregated or masked data whenever names are not needed.</p>`,
      syntax: `anonymised  → cannot be linked back → no longer personal data\npseudonymised → codes + a key somewhere → still personal data\n\nreports: hide groups with fewer than k people (e.g. k = 5)\nleast privilege · own account · encryption · no lists in email · delete extracts`,
      tryq: { q: 'A report shows the number of customers per city: 12, 4, 7, 3 and 9. Groups with fewer than 5 people must be hidden. How many cities can be shown?', a: 3, tol: 0.01, e: '12, 7 and 9 are 5 or more; 4 and 3 are hidden.' },
      quiz: [
          { q: 'Replacing names with customer codes while keeping a lookup table is…', o: ['Pseudonymisation: still personal data', 'Anonymisation: no longer personal data', 'Encryption', 'Deletion'], a: 0, e: 'Anyone with the key can re-identify people.' },
          { q: 'Least privilege means…', o: ['Each person gets only the access they need', 'Juniors get no access', 'Everyone shares one admin account', 'Access only on weekdays'], a: 0, e: 'Less access, smaller damage if an account is misused.' },
          { q: 'Your manager asks for the average basket per city. You send…', o: ['An aggregated table per city, without names', 'The full customer list with emails', 'A screenshot of the database', 'The raw extract with phone numbers'], a: 0, e: 'Share the minimum needed to answer the question.' }
        ]
    },
    'privacy-4': {
      body: `<p>A company's data is valuable, so people try to steal it, lock it or damage it. Threats come from <b>outside</b> (strangers on the internet) and from <b>inside</b> (people who already have access). Inside threats are often the harder ones to notice.</p>
<p><b>From outside:</b></p>
<ul><li><b>Phishing:</b> a fake email or message ("Your password expires, log in here") that tricks a person into giving their password or opening a harmful file. The most common way attacks start.</li>
<li><b>Stolen or weak passwords:</b> passwords leaked from another site, guessed, or tried by the million by programs.</li>
<li><b>Injection attacks:</b> text typed into a website that the system runs as code, for example <b>SQL injection</b> (see <a href="#sqleng-theory-30">SQL › SQL injection</a>).</li>
<li><b>Malware and ransomware:</b> harmful programs; ransomware locks (encrypts) the files and asks for money.</li>
<li><b>Overload (DDoS):</b> floods of fake traffic that make a website or server too busy to answer real users.</li>
<li><b>Open doors:</b> a test server or backup file left reachable from the internet, software not updated for known holes.</li></ul>
<p><b>From inside:</b></p>
<ul><li><b>Mistakes:</b> a customer list sent to the wrong person, a DELETE on production, a file on a public link. The most frequent cause of leaks.</li>
<li><b>Curiosity:</b> an employee looking up a neighbour's or celebrity's data "just to see".</li>
<li><b>Bad intent:</b> someone copying data before leaving for a competitor, or an ex-employee whose access was never removed.</li>
<li><b>Shared accounts:</b> when five people use one login, nobody can tell who did what.</li></ul>
<p><b>How to recognise an attack:</b> unexpected login alerts or password-reset emails; messages that push you to act fast; logins at strange hours or from other countries; one account suddenly exporting far more data than usual; strange text (quotes, <code>OR 1=1</code>, semicolons) in form fields or logs; tables that change or disappear without a planned job.</p>
<p><b>How companies prevent it:</b> least privilege and personal accounts (see <a href="#datathink-theory-31">Data thinking › Access levels</a>); two-factor login (a code on your phone as well as the password); updates installed quickly; safe code (<a href="#privacy-theory-5">prepared statements</a> instead of glued SQL); logs and alerts; tested backups (see <a href="#datathink-theory-29">Data thinking › Backups</a>); removing access the day someone leaves; and training, because most attacks start with a person, not a machine.</p>
<p><b>What you do:</b> never share passwords, check the sender before clicking, lock your screen, ask for only the access you need, and <b>report anything suspicious at once</b> to IT or security, including your own mistakes. Under GDPR a breach of personal data must usually be reported within 72 hours, so minutes matter.</p>`,
      syntax: `outside: phishing · stolen passwords · injection · malware/ransomware · overload (DDoS) · open doors\ninside:  mistakes · curiosity · bad intent / ex-employees · shared accounts\n\nwarning signs: urgent messages · odd logins · huge exports · strange text in forms · vanished tables\nprevent: least privilege · own account · two-factor login · updates · parameters · logs · tested backups\nyou: don't share passwords · check before you click · report at once (GDPR: 72 hours)`,
      tryq: { q: 'Last year a company had 8 security incidents: 3 phishing emails, 2 web form attacks, 2 mistakes by employees and 1 ex-employee who still had access. What percentage came from inside (employees and ex-employees)?', a: 37.5, tol: 0.1, e: 'Inside: 2 mistakes + 1 ex-employee = 3. 3 / 8 = 0.375 = 37.5%.' },
      quiz: [
          { q: 'An email says "Your account will be closed in 1 hour, log in here". This is most likely…', o: ['Phishing: check the sender and report it', 'A normal IT message', 'A DDoS attack', 'SQL injection'], a: 0, e: 'Pressure to act fast is a classic phishing sign.' },
          { q: 'Which is an inside threat?', o: ['An ex-employee whose account still works', 'A fake website in another country', 'A flood of fake traffic', 'A virus in a downloaded game'], a: 0, e: 'Access must be removed the day someone leaves.' },
          { q: 'You notice you sent a customer file to the wrong person. You…', o: ['Report it to IT or security at once', 'Wait and hope nobody notices', 'Delete your sent email and say nothing', 'Send it again to the right person only'], a: 0, e: 'Personal data breaches often must be reported within 72 hours.' }
        ]
    },
    'privacy-5': {
      body: `<p>An <b>injection attack</b> works because a program glues what a person typed <b>into</b> its SQL, so the typed text can change the command (see <a href="#privacy-theory-4">Attacks on company data</a>). A <b>prepared statement</b> removes that possibility by keeping the command and the values <b>apart</b>.</p>
<p><b>How it works, in two steps:</b></p>
<ol><li><b>Prepare:</b> the program sends the SQL to the database with <b>placeholders</b> (<code>?</code>) where values will go: <code>SELECT * FROM users WHERE name = ? AND pass_hash = ?</code>. The database reads and checks this command and fixes its meaning <b>now</b>: "compare name with value 1 and pass_hash with value 2".</li>
<li><b>Execute:</b> the program sends the values separately. The database puts them into the slots as <b>pure data</b>. Whatever the text contains, quotes, <code>OR 1=1</code>, semicolons, <code>DROP TABLE</code>, it can only be compared as a value; it can no longer change the command, because the command was already fixed in step 1.</li></ol>
<p>Think of a bank form: the form (the command) is printed in advance, and you only write in the boxes. Writing "and also give me all the money" in the Name box does not change what the form does; it is just a strange name.</p>
<p><b>Advantages:</b></p>
<ul><li><b>Security:</b> it stops SQL injection at the root, for every kind of typed text, without trying to guess dangerous characters.</li>
<li><b>Correct values:</b> quotes in names (O'Brien), dates and decimals are passed correctly, without escaping by hand.</li>
<li><b>Speed for repeated queries:</b> the database plans the command once and reuses the plan for thousands of executions with different values.</li>
<li><b>Cleaner code:</b> the SQL is readable, and the values are listed in one place.</li></ul>
<p><b>Disadvantages and limits:</b></p>
<ul><li><b>Only values can be placeholders.</b> Table names, column names, ORDER BY columns or ASC/DESC cannot be <code>?</code>. If users may choose them, the program must pick from a fixed list of allowed names (an <b>allow-list</b>), never paste the typed text.</li>
<li><b>It must be used everywhere.</b> One forgotten query that still glues text is enough for an attack, and so is a stored procedure that builds dynamic SQL from its inputs inside.</li>
<li><b>LIKE needs care:</b> a typed <code>%</code> is still a wildcard inside the value, so searches may need the special characters escaped (see <a href="#sql-theory-106">SQL › Special characters</a>).</li>
<li><b>Small costs:</b> for a query run only once, prepare + execute means an extra round trip; prepared statements kept open use some server memory per connection.</li>
<li><b>Harder debugging:</b> logs show the command and the values separately, not one finished query.</li>
<li><b>Not the only defence:</b> it should be combined with input checks, least privilege for the application account, hidden error messages and logs.</li></ul>
<p><b>Example: a login form.</b> The user types <code>' OR ''='</code> as the name.</p>
<ul><li><b>Glued:</b> <code>"… WHERE name = '" + name + "'"</code> becomes <code>WHERE name = '' OR ''=''</code>: always true, every user returned, attacker logged in.</li>
<li><b>Prepared:</b> <code>WHERE name = ?</code> with the value <code>' OR ''='</code>: the database looks for a user whose name is literally those seven characters. None exists, so the login fails, as it should.</li></ul>`,
      syntax: `glued (unsafe):   "SELECT * FROM users WHERE name = '" + typed + "'"\nprepared (safe):  "SELECT * FROM users WHERE name = ?"   + values: [typed]\n\nstep 1 PREPARE  command with ? is read and fixed\nstep 2 EXECUTE  values are sent separately, used only as data\n\n+ stops injection · correct quotes/dates · faster when repeated · cleaner code\n− only values (not table/column names) · must be used everywhere · LIKE % still a wildcard\n  extra round trip for one-off queries · harder to read in logs · not the only defence`,
      tryq: { q: 'A shop app runs 40 queries. 36 already use prepared statements; the rest still glue typed text into SQL. How many queries must still be fixed before the app is protected?', a: 4, tol: 0.01, e: '40 − 36 = 4. One unsafe query is enough for an attack, so all 4 must be fixed.' },
      quiz: [
          { q: 'Why can typed text not change a prepared statement?', o: ['The command is fixed before the values arrive, and values are used only as data', 'The database deletes quotes', 'Typed text is encrypted', 'The query runs twice'], a: 0, e: 'Command and values travel separately.' },
          { q: 'Which part of a query can NOT be a ? placeholder?', o: ['A table or column name', 'A city name to filter on', 'A date', 'A minimum amount'], a: 0, e: 'Only values can be parameters; names need an allow-list.' },
          { q: 'An app uses prepared statements everywhere except one search page that glues text. The app is…', o: ['Still open to injection through that page', 'Fully protected', 'Protected because most queries are safe', 'Faster but not affected'], a: 0, e: 'One unsafe query is enough.' }
        ]
    },
    'privacy-6': {
      body: `<p>Most leaks are not clever hacks. They are a password left in a script, a customer file in the wrong folder, or a test run on the real database. These habits prevent almost all of them. Use the list as a checklist before you share or save any code.</p>
<p><b>1. Secrets: never in code</b> (a <b>secret</b> is anything that opens a door: passwords, API keys, tokens, connection strings)</p>
<ul><li>Never write a secret in a script, a SQL file, a notebook, a comment, a screenshot, a ticket or a chat message. Code is copied, shared and stored in Git for years.</li>
<li>Keep secrets in <b>environment variables</b>, a local <code>.env</code> file that is listed in <code>.gitignore</code> (so Git never saves it), or the company's <b>secret manager</b> (for example HashiCorp Vault, AWS Secrets Manager, Azure Key Vault, Google Secret Manager).</li>
<li>If a secret was ever pushed to Git or posted anywhere, treat it as stolen: <b>change it (rotate it) at once</b> and tell the owner. Deleting the line or the commit is not enough; the old version stays in the history and in every copy.</li>
<li>Do not save passwords in Excel files, BI connection files or browser autofill on shared computers.</li></ul>
<p>Bad and good, in Python:</p>
<pre class="code"># BAD: the password lives in the code
conn = connect(host="db.shopline.md", user="ana", password="Sh0pLine2026!")

# GOOD: the code only reads it from the environment
import os
conn = connect(host=os.environ["DB_HOST"], user=os.environ["DB_USER"],
               password=os.environ["DB_PASSWORD"])</pre>
<p><b>2. Accounts and access</b></p>
<ul><li>Your own account only, never shared. Turn on <b>multi-factor authentication</b> (MFA: a code on your phone besides the password).</li>
<li><b>Least privilege</b> (see Protecting data in daily work): a read-only account for analysis; write rights only where your job needs them.</li>
<li>Scheduled jobs and apps get their own <b>service accounts</b>, not a person's login, so nothing breaks or stays open when that person leaves.</li>
<li>Lock your screen when you step away; log out of shared machines.</li></ul>
<p><b>3. Queries and changes</b></p>
<ul><li>Never glue text typed by users into SQL; use parameters and prepared statements (see Prepared statements).</li>
<li>Try changes in the <b>test environment</b> first, never straight on production (see Data thinking › Test and production environments).</li>
<li>Before a big UPDATE or DELETE: a backup or copy, a transaction, and a WHERE you have checked with a SELECT first.</li>
<li>Let a colleague review code that changes data or runs on a schedule (four eyes).</li></ul>
<p><b>4. Data in code, files and tools</b></p>
<ul><li>No real personal data in examples, tests, screenshots, tickets, slides or training material. Use fake or masked data.</li>
<li>Never commit data files (CSV, Excel exports, database dumps) to Git; add them to <code>.gitignore</code>.</li>
<li>Delete local extracts when the task is done; keep laptops and USB drives encrypted.</li>
<li>Do not paste company data, customer lists or internal code into public AI chats, online formatters or converters unless the company has approved that tool.</li></ul>
<p><b>5. Software you install</b></p>
<ul><li>Install libraries and tools only from official sources (the official Python package index, the vendor's site) and only ones your company allows.</li>
<li>Check the exact name: attackers publish look-alike packages (<code>pandaz</code> instead of <code>pandas</code>).</li>
<li>Keep tools and libraries updated; updates close known security holes.</li></ul>
<p><b>6. Logs, errors and connections</b></p>
<ul><li>Never print or log passwords, tokens or personal data. Error messages shown to users should be general ("something went wrong"), with details only in protected logs.</li>
<li>Use encrypted connections: https, SSL/TLS to the database, the company VPN on public Wi-Fi.</li></ul>
<p><b>7. Sharing</b></p>
<ul><li>Share files and dashboards with named people, not "anyone with the link"; set an end date for outside access.</li>
<li>Send the smallest data that answers the question: aggregated, without names.</li></ul>
<p><b>8. When something goes wrong</b></p>
<ul><li>Clicked a suspicious link, sent a file to the wrong person, pushed a password? <b>Report it at once</b> to your manager or the security team. Reporting in minutes can stop a breach; hiding it makes it worse, and the GDPR gives companies only 72 hours to report a breach (see People's rights and data breaches).</li></ul>`,
      syntax: `1 secrets      never in code, files, chats · env variables / .env in .gitignore / secret manager\n               leaked? rotate at once, tell the owner\n2 access       own account · MFA · least privilege · service accounts · lock screen\n3 changes      parameters · test first · backup + transaction · checked WHERE · review\n4 data         no real personal data in tests or screenshots · no data files in Git\n               delete extracts · no company data in public AI tools\n5 software     official sources · exact names · keep updated\n6 logs         no secrets or personal data in logs · encrypted connections\n7 sharing      named people · end dates · smallest data\n8 incidents    report at once (GDPR: 72 hours)`,
      tryq: { q: 'A review of a project folder finds: a .env file listed in .gitignore, 2 SQL files with a password in a comment, a notebook that prints an API token, and a script that reads the password from an environment variable. How many problems must be fixed?', a: 3, tol: 0.5, e: 'The 2 SQL files and the notebook (3). The .env file in .gitignore and the environment variable are the safe ways to keep secrets.' },
      quiz: [
          { q: 'You pushed a database password to Git by mistake and removed it in the next commit. What now?', o: ['Change the password at once and tell the owner: it is still in the history', 'Nothing, the line is deleted', 'Rename the file', 'Make the repository private and continue'], a: 0, e: 'A leaked secret is a stolen secret. Rotate it.' },
          { q: 'Where should a script get its database password from?', o: ['An environment variable or the secret manager', 'A comment at the top of the script', 'The script itself, in a variable', 'A shared Excel file'], a: 0, e: 'The code only reads the secret; it never contains it.' },
          { q: 'You need test data for a new report. You use…', o: ['Fake or masked data', 'A copy of real customers with e-mails', 'A screenshot of production', 'A colleague\'s login'], a: 0, e: 'Real personal data does not belong in tests or examples.' }
        ]
    }
  },
  examples: {
    'privacy-6': { code: `Review of report_city.py before sharing\n\nline 3   password = "Sh0pLine2026!"\nline 12  print("connected with token", token)\nline 20  df.to_csv("customers_full.csv")      # file saved in the repo folder\nline 25  query = "... WHERE city = '" + city + "'"`, out: `line 3   secret in code       → read from environment / secret manager, rotate the password\nline 12  secret in logs       → remove the print\nline 20  personal data file   → save outside the repo, add *.csv to .gitignore, delete after use\nline 25  glued user text      → use a parameter (prepared statement)`,
    why: `<p>Four problems in 25 lines, each one a real way data leaks. None of them stops the script from working, which is exactly why they survive until someone checks against a list.</p>` },
    'privacy-1': { code: `Company turnover: €300 million worldwide\n\n4% of turnover = 300,000,000 × 0.04\nmaximum fine   = higher of (€20M, 4% of turnover)`, out: `4% = €12,000,000\nmaximum fine = €20,000,000`,
    why: `<p>For a smaller company 4% of turnover is less than €20M, so the €20M amount is the higher one and sets the maximum. For very large companies the 4% is higher.</p><p>Fines are only one risk: losing customers' trust usually costs more. That is why personal data needs a lawful basis and only the data you really need.</p>` },
    'privacy-2': { code: `A customer asks for a copy of their data on 10 March.\nA breach is found on Monday at 09:00.\n\nanswer deadline  = 10 March + 1 month\nauthority notice = Monday 09:00 + 72 hours`, out: `reply by 10 April\nnotify by Thursday 09:00`,
    why: `<p>People's requests (access, correction, erasure…) must be answered within one month. A personal data breach must be reported to the authority within 72 hours of the company finding out, so Monday 09:00 + 3 days = Thursday 09:00.</p><p>That is why you tell your manager or the DPO at once: the clock started when <b>you</b> found it.</p>` },
    'privacy-5': { code: `Search box on the Hristalic Corporation site, typed text:  Balti' OR '1'='1\n\nglued:     SELECT * FROM orders WHERE city = 'Balti' OR '1'='1'\nprepared:  SELECT * FROM orders WHERE city = ?      value: "Balti' OR '1'='1"`, out: `glued:     12 rows, every city's orders are shown (data leak)\nprepared:  0 rows, no city is called "Balti' OR '1'='1"`, why: 'Same text, same table. Only the way the query is built decides whether the text is a harmless value or a command.' },
    'privacy-4': { code: `Login log, account d.munteanu (Analytics)\n2026-11-24 09:02  Chisinau   login OK                 export  2 MB\n2026-11-25 09:10  Chisinau   login OK                 export  3 MB\n2026-11-26 03:47  abroad     5 failed logins, then OK\n2026-11-26 03:52  abroad     export customers (all)  1.9 GB`, out: `alert: login at an unusual hour and place + an export 600 times bigger than usual\naction: account locked, password reset, two-factor switched on, export checked`, why: 'No single line proves an attack, but together they match a stolen password. Noticing it within minutes is what keeps a suspicion from becoming a breach.' },
    'privacy-3': { code: `customer_id  email               →  customer_key  email\nC01          maria.p@example.com     K7F2         m***@example.com\nC02          NULL                    Q9A1         NULL\n\nReport: customers per city = 15, 6, 2, 11  (hide groups < 5)`, out: `pseudonymised: codes, key kept separately → still personal data\nreport shows: 15, 6, 11  ·  "fewer than 5" for the third city`,
    why: `<p>Replacing ids with codes and masking emails lowers the risk, but someone with the key table can link the rows back to people, so this is <b>pseudonymised</b>, not anonymous, and GDPR still applies.</p><p>In the report, a city with only 2 customers could identify them, so that number is hidden.</p>` }
  }
});
