/* Hristalic: privacy policy and terms of use pages (#privacy, #terms).
   Plain English, kept short. Update LEGAL_UPDATED whenever the text changes. */
const LEGAL_UPDATED = '18 December 2026';
const legalContact = () => {
  const c = (window.HRISTALIC_CONFIG || {}).contactEmail;
  return c ? `<a href="mailto:${c}">${c}</a>` : '<i>(contact email to be added)</i>';
};
function viewPrivacy() {
  return `<article class="stack legal" style="max-width:760px">
<h1>Privacy policy</h1>
<p class="small muted">Last updated: ${LEGAL_UPDATED}</p>
<p class="lede">Hristalic keeps only what it needs to run your account: your email, a username, a password you choose, the profile details you give us, and your learning progress. We don't show ads and we don't sell data.</p>

<h2>Who is responsible</h2>
<p>Hristalic is a learning platform run by its founder in the Republic of Moldova. Contact for any privacy question or request: ${legalContact()}.</p>

<h2>What we keep</h2>
<div class="tbl-wrap"><table class="data"><thead><tr><th>Data</th><th>Why</th><th>Where</th></tr></thead><tbody>
<tr><td>Your email address</td><td>To log you in, confirm your account and send you a link if you forget your password. Never shown to other learners, never used for marketing</td><td>Supabase (EU, Ireland). Emails are sent through Resend</td></tr>
<tr><td>Your username</td><td>To log you in and greet you</td><td>Supabase (EU, Ireland)</td></tr>
<tr><td>Your profile: first and last name, work status, job title and industry, the job you want, work experience, your goal. Optional: date of birth, country, city, education, LinkedIn link, how you heard about us, your SQL and Excel level, time for practice each week</td><td>To put your name on certificates, suggest practice that fits your work and goal, and understand who uses Hristalic so we can improve it. Never shown to other learners</td><td>Supabase (EU, Ireland)</td></tr>
<tr><td>Your choice about news emails (only if you tick the box)</td><td>To send you occasional news about Hristalic. Only with your consent; untick the box in Edit my details to stop</td><td>Supabase (EU, Ireland)</td></tr>
<tr><td>Your password</td><td>To log you in. It is stored scrambled (hashed): nobody, including us, can read it</td><td>Supabase (EU, Ireland)</td></tr>
<tr><td>Your learning progress: lessons finished, quiz dates, stars, solved tasks, your chosen subjects, and a record of each try at a quiz, test or task (date, score, passed or not, number of tries); for job tasks also your interview answers, when you took and delivered each task, the time it was open on your screen, hints opened, XP and your feedback on the task</td><td>To show your progress on any device, and to see which lessons and tasks are hard so we can improve them. Only the platform owner sees other learners' results</td><td>Supabase (EU, Ireland), and a copy in your browser</td></tr>
<tr><td>Sign-in records: time, IP address and browser of each login</td><td>To keep accounts safe from attacks</td><td>Supabase (EU, Ireland)</td></tr>
</tbody></table></div>
<p>Without an account, your progress is saved only in your own browser and never sent to us.</p>

<h2>Legal basis</h2>
<p>We keep your email, username, profile and progress because you ask us to run an account for you (the service you sign up for), and with the consent you give when you create the account. Sign-in records are kept for our legitimate interest in keeping accounts secure.</p>

<h2>Who else handles the data</h2>
<ul>
<li><b>Supabase</b> stores accounts and progress on servers in the EU (Ireland), under a data processing agreement.</li>
<li><b>Resend</b> sends the account emails (confirmation and password reset). It receives your email address only to deliver them.</li>
<li><b>GitHub Pages</b> serves the website. Like every web server, it receives your IP address when you open a page.</li>
<li><b>Google Fonts</b> and <b>jsDelivr</b> send the page's fonts and the SQL practice engine. They also receive your IP address.</li>
</ul>
<p>We use no analytics, no advertising and no tracking cookies. The site saves your progress and your login in your browser's local storage so you stay logged in.</p>

<h2>How long we keep it</h2>
<p>Until you delete your account. Deleting it removes your email, username, password, profile and progress at once. Sign-in records are kept by Supabase for a short time for security and then removed.</p>

<h2>Your rights</h2>
<ul>
<li><b>See and download your data:</b> My progress → Download my data.</li>
<li><b>Delete your data:</b> My progress → Delete my account.</li>
<li><b>Change your profile details:</b> My progress → Edit my details. <b>Change your password:</b> My progress → My account. <b>Change your email:</b> write to us at the address below.</li>
<li><b>Correct, restrict or object:</b> write to ${legalContact()}.</li>
<li><b>Complain:</b> to the National Centre for Personal Data Protection of the Republic of Moldova, <a href="https://datepersonale.md" target="_blank" rel="noopener">datepersonale.md</a>, or to the data protection authority of your EU country.</li>
</ul>

<h2>Age</h2>
<p>Hristalic is meant for people aged 16 and over.</p>

<h2>If something goes wrong</h2>
<p>If a data breach puts your data at risk, we tell the National Centre for Personal Data Protection within 72 hours and tell you if you are affected.</p>

<h2>Changes</h2>
<p>If this policy changes, the new version appears here with a new date.</p>
</article>`;
}
function viewTerms() {
  return `<article class="stack legal" style="max-width:760px">
<h1>Terms of use</h1>
<p class="small muted">Last updated: ${LEGAL_UPDATED}</p>
<p class="lede">Hristalic is a free practice platform, still a prototype. Use it to learn, be fair to others, and keep your password safe.</p>

<h2>The service</h2>
<p>Hristalic gives lessons, tests and practice tasks that imitate real workplace work. All company data in the tasks (such as Hristalic Corporation) is made up. Hristalic is free during the prototype and may change, pause or stop at any time.</p>

<h2>Your account</h2>
<ul>
<li>One account per person. Choose a username that is not offensive and does not pretend to be someone else.</li>
<li>Keep your password safe. If you forget it, use "Forgot your password?" to get a reset link by email.</li>
<li>You can delete your account at any time under My progress.</li>
<li>We may close accounts that abuse the platform, for example by attacking it or creating accounts in bulk.</li>
</ul>

<h2>Fair use</h2>
<p>Don't try to break, overload or get around the platform's security, and don't copy the lessons to publish them elsewhere.</p>

<h2>No guarantee</h2>
<p>Lessons and tasks are made with care but may contain mistakes. Hristalic helps you practise; it does not promise a job, a grade or a certificate.</p>

<h2>Privacy</h2>
<p>How we handle your data is in the <a href="#privacy">privacy policy</a>.</p>

<h2>Contact</h2>
<p>${legalContact()}</p>
</article>`;
}
