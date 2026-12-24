/* Hristalic: every subject with its lessons (titles, summaries, levels), tests, logic situations and job tasks.
   The long lesson texts (explanation, syntax, Try it, quiz) are in content/<subject>.js and load when the subject opens. */
/* ---------------- Content ---------------- */
const TRACKS = {
  sql: {
    status: 'live',
    setup: viewSetupSql,
    datasets: viewDatasets,
    sqlEngine: true,
    name: 'SQL for analysis', color: 'var(--sql)', tag: 't-sql',
    intro: 'Ask questions of a database: the SQL that analysts, reporting and business people use every day. You will work with Hristalic Corporation\'s real-looking orders and customers tables. This subject works with tables that <b>already exist</b>: you read, filter, combine and total their data. Creating tables and changing data (CREATE TABLE, INSERT, UPDATE, DELETE), servers, procedures, security and performance live in <a href="#sqleng-theory">SQL for engineering</a>.',
    levelsGuide: [
      ['Basic', 'Read data: tables and types, SELECT, filters, sorting, number functions, totals, NULL, GROUP BY and HAVING. Enough for most everyday questions.'],
      ['Advanced', 'Combine and decide: IF and CASE, totals with a condition, COALESCE and NULLIF, CAST, keys and every kind of JOIN, text and date functions, pivots, UNION, subqueries, CTEs and team style.'],
      ['Expert', 'Patterns and analysis across rows: rates and shares, REGEX, EXISTS, window functions, ranking, top N per group, LAG/LEAD, running totals, dates, temporary tables, views and parameters.'],
      ['Bonus', 'Extra lessons, each marked with its type: <b>Trap</b> (queries that run but are wrong), <b>Data issue</b> (messy data that gives wrong answers), <b>Recipe</b> (ready patterns for common analyses) and <b>Extra function</b> (additional functions for special cases), in that order of importance. Filter by type after choosing Bonus. Bonus lessons do not count in your progress.']
    ],
    lessons: [
      { id: 'sql-intro', tier: 'Basic', title: 'What is SQL?', sum: 'What SQL means, what it is used for and which systems speak it.',
        ahead: [['SELECT and FROM', 'sql-1'], ['COUNT', 'sql-agg'], ['AS', 'sql-as']] },
      { id: 'sql-data', tier: 'Basic', title: 'Table, value and NULL', sum: 'What a table is made of, before you write any query.',
        ahead: [['SELECT and FROM', 'sql-1']] },
      { id: 'sql-types', tier: 'Basic', title: 'Data types', sum: 'Each column holds one type of value. The type decides what you can do with it, and how much space it takes.',
        ahead: [['SELECT and FROM', 'sql-1'], ['LIMIT', 'sql-limit']] },
      { id: 'sql-struct', tier: 'Basic', title: 'Server, database, schema and table', sum: 'Where tables live, and why data is organised in levels.',
        ahead: [['SELECT and FROM', 'sql-1'], ['AS', 'sql-as'], ['WHERE', 'sql-where']] },
      { id: 'sql-keywords', tier: 'Basic', title: 'Keywords and syntax: how SQL is written', sum: 'What a keyword, a statement and syntax are, how to read the syntax boxes, and why other databases write a few things differently.',
        ahead: [['SELECT and FROM', 'sql-1'], ['WHERE', 'sql-where'], ['ORDER BY', 'sql-2'], ['LIMIT', 'sql-limit'], ['COUNT', 'sql-agg']] },
      { id: 'sql-explore', tier: 'Basic', title: 'Exploring an unknown database: which tables and columns exist?', sum: 'Your first hour with a new database: list the tables, read their columns, look at a few rows, then count.',
        ahead: [['SELECT and FROM', 'sql-1'], ['WHERE', 'sql-where'], ['LIKE', 'sql-like'], ['LIMIT', 'sql-limit'], ['ORDER BY', 'sql-2'], ['AS', 'sql-as'], ['COUNT, MIN, MAX', 'sql-agg'], ['DISTINCT', 'sql-uniq']],
        before: { k: 'datathink', i: 23, why: 'What metadata is (data about data), its three kinds and where to find it are explained in Data thinking. This lesson shows how to read it with SQL.' } },
      { id: 'sql-1', tier: 'Basic', title: 'SELECT and FROM', sum: 'Choose the table and the columns you want back.' },
      { id: 'sql-comment', tier: 'Basic', title: 'Comments: explain your code', sum: 'Notes inside a query for people, which the database ignores.' },
      { id: 'sql-limit', tier: 'Basic', title: 'LIMIT: return only some rows', sum: 'Ask for just the first rows, a top list, or one page of results.' },
      { id: 'sql-as', tier: 'Basic', title: 'Naming with AS (Alias)', sum: 'Give columns and tables a short, clear second name: an alias.' },
      { id: 'sql-uniq', tier: 'Basic', title: 'DISTINCT: unique rows, and why it can hide data', sum: 'Remove repeated rows from a result, and understand what you lose when you choose only some columns.' },
      { id: 'sql-2', tier: 'Basic', title: 'ORDER BY: simple and multi-column sorting', sum: 'Sort rows by one column, or by several in priority order.' },
      { id: 'sql-where', tier: 'Basic', title: 'WHERE: keep rows with one simple condition', sum: 'Keep only the rows where one comparison is true: equal, not equal, bigger or smaller.',
        before: { k: 'datathink', i: 7, why: 'WHERE keeps the rows where a condition is true. What a condition is, true, false and the third answer "unknown" are explained in Data thinking (about 10 minutes).' } },
      { id: 'sql-ops', tier: 'Basic', title: 'Combining conditions: AND, OR, NOT, XOR', sum: 'Put several conditions into one WHERE, exactly the way the request means it.',
        before: { k: 'math', i: 3, why: 'This lesson uses true/false logic. Learn how AND, OR, NOT and XOR work in the Math lesson first (about 10 minutes), then come back: the SQL will make much more sense.' } },
      { id: 'sql-in', tier: 'Basic', title: 'IN: match any value from a list', sum: 'A short way to write several OR conditions on the same column.' },
      { id: 'sql-between', tier: 'Basic', title: 'BETWEEN: values in a range', sum: 'Keep values from a lower limit to an upper limit, both included.' },
      { id: 'sql-like', tier: 'Basic', title: 'LIKE: search text by a pattern', sum: 'Find values that start with, end with or contain some text, with % and _ in any position.' },
      { id: 'sql-isnull', tier: 'Basic', title: 'NULL in filters: IS NULL and IS NOT NULL', sum: 'Find empty values correctly, and avoid the = NULL mistake.' },
      { id: 'sql-calc', tier: 'Basic', title: 'Calculations with columns: + - * /', sum: 'Multiply, add, subtract and divide columns to create a new number on every row.' },
      { id: 'sql-divtrap', tier: 'Basic', title: 'The division trap: whole numbers and dividing by zero', sum: 'Get percentages that do not turn into 0, and know what happens when you divide by zero.' },
      { id: 'sql-num', tier: 'Basic', title: 'Number functions: ROUND, CEIL, FLOOR, MOD and more', sum: 'Round the way a report needs, find remainders, and pick the bigger or smaller value in a row.' },
      { id: 'sql-dims', tier: 'Basic', title: 'Dimensions and metrics', sum: 'Tell apart the columns you group by from the numbers you calculate.' },
      { id: 'sql-agg', tier: 'Basic', title: 'Total metrics: SUM, COUNT, AVG, MIN, MAX',
        before: { k: 'datathink', i: 38, why: 'What aggregation means, the level of aggregation, and which numbers may be added up again are explained once in Data thinking. This lesson shows how SQL does it.' }, sum: 'Summarise a whole table into one line of totals.' },
      { id: 'sql-3', tier: 'Basic', title: 'GROUP BY and total metrics', sum: 'The same total metrics, split into one line per group.' },
      { id: 'sql-gbsteps', tier: 'Basic', title: 'GROUP BY step by step: how the result is calculated', sum: 'See the buckets GROUP BY builds and how each total is worked out.' },
      { id: 'sql-gborder', tier: 'Basic', title: 'GROUP BY and ORDER BY: sorting grouped results', sum: 'Sort the grouped rows by the group, by a total\'s new name, or by several keys, and make top lists.' },
      { id: 'sql-distinct', tier: 'Basic', title: 'DISTINCT vs GROUP BY', sum: 'Both can give one row per value. When to use which, and the trap to avoid.' },
      { id: 'sql-having', tier: 'Basic', title: 'HAVING: filter the groups', sum: 'Keep only the groups whose totals pass a condition.' },
      { id: 'sql-hw', tier: 'Basic', title: 'HAVING and WHERE together', sum: 'Filter rows first, then filter the totals.' },
      { id: 'sql-exec', tier: 'Advanced', title: 'Order of execution: how SQL reads your query', sum: 'You write SELECT first, but the database runs FROM first. Why that matters.' },
      { id: 'sql-if', tier: 'Advanced', title: 'IF: a quick two-way decision', sum: 'One condition, two possible results: the short form of CASE.' },
      { id: 'sql-logic', tier: 'Advanced', title: 'CASE: set a value with one condition', sum: 'Learn the CASE syntax with a single WHEN: one condition, one value, and ELSE for everything else.' },
      { id: 'sql-casegroup', tier: 'Advanced', title: 'CASE with several conditions: build your own groups', sum: 'Use several WHEN lines for three or more outcomes, then group, count and sort by the new label.' },
      { id: 'sql-condsum', tier: 'Advanced', title: 'Totals with a condition 1: SUM, AVG, MIN and MAX with CASE', sum: 'Add up, average or find the smallest and biggest value of only some rows, next to the normal totals.' },
      { id: 'sql-condcount', tier: 'Advanced', title: 'Totals with a condition 2: COUNT and COUNT DISTINCT with CASE', sum: 'Count only the rows that meet a condition, and the different customers among them.' },
      { id: 'sql-null', tier: 'Advanced', title: 'COALESCE: fill empty values with a default', sum: 'Show a value you choose instead of an empty cell, in lists and in totals.' },
      { id: 'sql-nullif', tier: 'Advanced', title: 'NULLIF: turn a value into empty on purpose', sum: 'Make a chosen value NULL: for safe division, and to stop placeholder values from spoiling totals.' },
      { id: 'sql-cast', tier: 'Advanced', title: 'CAST: change a value\'s data type', sum: 'Turn text into a number or a date, and set how many decimals a number has.' },
      { id: 'sql-keys', tier: 'Advanced', title: 'Keys: primary key and foreign key', sum: 'How SQL defines the links between tables, before you JOIN them.',
        before: { k: 'datathink', i: 9, why: 'The idea of keys and how tables connect is explained in Data thinking (Tables: ordered data that connects, and Keys and clean data). Read them first if you have not; this lesson adds only the SQL side.' } },
      { id: 'sql-join', tier: 'Advanced', title: 'JOIN: the idea of combining tables', sum: 'Why we combine tables, and the three things every connection needs.' },
      { id: 'sql-jointypes', tier: 'Advanced', ahead: [['UNION', 'sql-union']], title: 'JOIN types: INNER, LEFT, RIGHT, FULL, CROSS', sum: 'What happens to rows that find no partner, shown on two tiny tables, and which table is LEFT and which is RIGHT.' },
      { id: 'sql-joinrel', tier: 'Advanced', title: 'Relationships: one-to-one, one-to-many, many-to-many', sum: 'How many rows on each side can match, and why a JOIN can multiply rows and totals.' },
      { id: 'sql-selfjoin', tier: 'Advanced', title: 'Self join: a table joined to itself', sum: 'Connect rows of the same table: employees with their managers, and pairs of orders by the same customer.' },
      { id: 'sql-joinmulti', tier: 'Advanced', title: 'JOIN several tables: follow the path of keys', sum: 'Combine three or four tables in one query, one JOIN at a time, and know what one row means afterwards.' },
      { id: 'sql-joingroup', tier: 'Advanced', title: 'JOIN and GROUP BY together: totals by another table', sum: 'Total per category or per customer name: join for the label, group by it, sum at the right grain and keep the zeros.' },
      { id: 'sql-str', tier: 'Advanced', title: 'Text functions 1: what they are, capitals and length', sum: 'What string functions do, UPPER and LOWER to make text comparable, and LENGTH vs CHAR_LENGTH.' },
      { id: 'sql-strcut', tier: 'Advanced', title: 'Text functions 2: LEFT and RIGHT', sum: 'Take the first or the last characters of a text, and use LOCATE to cut at a space: first name and last name.' },
      { id: 'sql-substr', tier: 'Advanced', title: 'Text functions 3: SUBSTRING, a piece from the middle', sum: 'Take any piece of a text by its start position and length, or everything before or after a character.' },
      { id: 'sql-strsplit', tier: 'Advanced', title: 'Text functions 4: splitting text, LEFT, RIGHT and SUBSTRING together', sum: 'Combine the cutting functions to split a full name, clean the capitals, and check the rows that do not fit.' },
      { id: 'sql-strjoin', tier: 'Advanced', title: 'Text functions 5: CONCAT and CONCAT_WS, join text', sum: 'Build one readable value from several columns, and handle empty values when joining.' },
      { id: 'sql-strclean', tier: 'Advanced', title: 'Text functions 6: cleaning text with TRIM and REPLACE', sum: 'Remove extra spaces and unwanted characters, swap pieces of text, and combine functions into a cleaning recipe.' },
      { id: 'sql-ymd', tier: 'Advanced', title: 'YEAR, MONTH and DAY: take parts of a date', sum: 'Get the year, the month and the day out of a date as numbers, to group, filter and compare.' },
      { id: 'sql-dates', tier: 'Advanced', title: 'Add and subtract dates: DATE_ADD, DATE_SUB and INTERVAL', sum: "Move a date forward or back by days, weeks, months or years, and use today's date." },
      { id: 'sql-datediff', tier: 'Advanced', title: 'Count days and periods between two dates: DATEDIFF and TIMESTAMPDIFF', sum: 'Measure the days, weeks, months or years between two dates, and remember which date goes first.' },
      { id: 'sql-dateshow', tier: 'Advanced', title: 'Change how a date looks: DATE_FORMAT and month start and end', sum: 'Show a date as 05.10.2026 or Oct 2026, and find the first and last day of its month.' },
      { id: 'sql-gbcalc', tier: 'Advanced', title: 'GROUP BY calculated columns', sum: 'Group by the result of a calculation (a date part, part of a text, a CASE label) instead of a stored column.' },
      { id: 'sql-pivot', tier: 'Advanced', title: 'Pivot: turn rows into columns', sum: 'Build the cross-table managers expect (cities down, categories across) with SUM(CASE …), and turn it back with UNION ALL.' },
      { id: 'sql-unionall', tier: 'Advanced', title: 'UNION ALL: stack results under each other', sum: 'Put the rows of two queries into one result, one under the other.' },
      { id: 'sql-union', tier: 'Advanced', title: 'UNION: stack results and remove duplicates', sum: 'Like UNION ALL, but identical rows appear once. When that helps, and when it loses data.' },
      { id: 'sql-subq', tier: 'Advanced', title: 'Subqueries 1: a query that returns one value or a list', sum: 'Use the answer of one SELECT inside another: one number to compare with, or a list for IN.' },
      { id: 'sql-subqfrom', tier: 'Advanced', title: 'Subqueries 2: a table in FROM, join first and select from the result', sum: 'Build a temporary table inside FROM (with a join or GROUP BY), then filter, sort or total it again.' },
      { id: 'sql-cte', tier: 'Advanced', title: 'CTE: build a query in steps', sum: 'Name a query with WITH and use its result like a table.' },
      { id: 'sql-style', tier: 'Advanced', title: 'SQL style: writing queries others can read', sum: 'The common SQL style rules: capitals, names, layout, aliases, comments and CTEs.',
        before: { k: 'datathink', i: 32, why: 'Why code standards matter and the naming styles (snake_case and others) are explained once in Data thinking. This lesson adds only the SQL rules.' } },
      { id: 'sql-debug', tier: 'Advanced', before: { k: 'datathink', i: 34, why: 'The general method for finding a mistake (expect, split into blocks, check each output) is explained in Data thinking. This lesson shows how to do it in SQL.' }, title: 'Debug a query block by block', sum: 'Find where a wrong number comes from: run each CTE on its own, count rows after every join, switch lines off with comments.' },
      { id: 'sql-rates', tier: 'Expert', title: 'Rates and shares in SQL: divide one total by another', sum: 'Return rate per city, the overall rate, and each city\'s share of the total, with the right base.',
        before: { k: 'datathink', i: 39, why: 'What a rate and a share are, and why the whole (the base) changes the answer, are explained once in Data thinking. This lesson shows how to calculate them in SQL.' } },
      { id: 'sql-rx', tier: 'Expert', title: 'Regular expressions (REGEX): describe a text pattern', sum: 'A small language for describing what a text should look like: digits, letters, start, end, how many.' },
      { id: 'sql-rxlike', tier: 'Expert', title: 'REGEXP and REGEXP_LIKE: filter rows by a pattern', sum: 'Keep only the rows whose text matches a pattern, or exactly the ones that break it.' },
      { id: 'sql-rxrep', tier: 'Expert', title: 'REGEXP_REPLACE: clean and change text', sum: 'Replace every part of a text that matches a pattern: remove symbols, fix spaces, reorder words.' },
      { id: 'sql-rxsub', tier: 'Expert', title: 'REGEXP_SUBSTR: pull out part of a text', sum: 'Return the piece of a text that matches a pattern: an order number from a note, a domain from an email.' },
      { id: 'sql-joincond', tier: 'Expert', title: 'JOIN with extra rules: dates and conditions in ON', sum: 'Match rows by a rule, not only by equal keys: last 30 days, after a date, and ON vs WHERE.' },
      { id: 'sql-joinrange', tier: 'Expert', title: 'JOIN on periods, CASE codes and LIKE patterns', sum: 'Match a date to the period it falls in, a calculated code to a lookup table, or text to a pattern.' },
      { id: 'sql-join11', tier: 'Expert', title: '1=1 and 1=0: always-true and always-false conditions', sum: 'Conditions that are always true or always false, and the real jobs they do in JOIN, WHERE and table copies.' },
      { id: 'sql-exists', tier: 'Expert', title: 'EXISTS, NOT EXISTS and IF EXISTS', sum: 'Ask "is there at least one matching row?", find what is missing, and write scripts that are safe to run twice.' },
      { id: 'sql-recursive', tier: 'Expert', title: 'Recursive CTE: org charts and lists of dates', sum: 'A CTE that refers to itself, to walk down a hierarchy level by level or to generate every day of a month.' },
      { id: 'sql-window', tier: 'Expert', title: 'Window functions: what they are', sum: 'Calculate across related rows with OVER, while keeping every row.' },
      { id: 'sql-rownum', tier: 'Expert', title: 'ROW_NUMBER: a unique number for every row', sum: 'Number rows 1, 2, 3 in your chosen order, restarting per group if you want.' },
      { id: 'sql-rankfn', tier: 'Expert', title: 'RANK: shared places with gaps', sum: 'Tied rows share a place, and the next place is skipped, like in a sports race.' },
      { id: 'sql-dense', tier: 'Expert', title: 'DENSE_RANK: shared places without gaps', sum: 'Tied rows share a place and the next place follows directly: levels, not positions.' },
      { id: 'sql-rank', tier: 'Expert', title: 'ROW_NUMBER, RANK and DENSE_RANK together', sum: 'The three numbering functions side by side: how they differ on ties and how to choose.' },
      { id: 'sql-topn', tier: 'Expert', title: 'Top N per group and the latest row per group', sum: 'The top 3 products in each category, or each customer\'s latest order: number the rows per group, then keep the first ones.' },
      { id: 'sql-lag', tier: 'Expert', title: 'LAG and LEAD: previous and next row', sum: 'Compare each row with the one before or after it.' },
      { id: 'sql-running', tier: 'Expert', title: 'Running totals and moving averages', sum: 'Add up as you go, and smooth daily numbers with a frame.' },
      { id: 'sql-winmore', tier: 'Expert', title: 'More window functions: share of total, NTILE, FIRST_VALUE and LAST_VALUE', sum: 'Put totals next to every row for percentages, split rows into equal groups, and take the first or last value of a group.' },
      { id: 'sql-rollup', tier: 'Expert', title: 'Subtotals and grand totals: WITH ROLLUP', sum: 'Add subtotal rows and a grand total to a GROUP BY, like the totals in an Excel pivot table.' },
      { id: 'sql-datefmt', tier: 'Expert', title: 'Formatted dates are text: sorting traps and reading dates from files', sum: 'Why a formatted date sorts and compares wrongly, and how to turn dates written as text back into real dates.', before: { k: 'sql', i: 54, why: 'DATE_FORMAT and its codes (%d, %m, %Y…) are taught in the Advanced lesson Change how a date looks. This lesson shows the traps and the way back from text to a date.' } },
      { id: 'sql-datetime', tier: 'Expert', title: 'Date and time together: hours and the last-day trap', sum: 'DATETIME columns, the parts of a time, and why BETWEEN misses the last day of a period.' },
      { id: 'sql-calendar', tier: 'Expert', title: 'A calendar of dates: show the days with zero sales', sum: 'GROUP BY only shows days that have data. Join to a list of all dates to see the empty days too.' },
      { id: 'sql-temp', tier: 'Expert', title: 'Temporary tables: keep a result for your session', sum: 'Store an in-between result, reuse it in several queries, and let it disappear when you leave.' },
      { id: 'sql-view', tier: 'Expert', title: 'Views: save a query under a name', sum: 'Save a query once and let everyone read it like a table, always with fresh numbers.' },
      { id: 'sql-params', tier: 'Expert', title: 'Parameters: write a query once, run it for any value', sum: 'Put the values that change (month, city, limit) in one place as parameters, instead of editing them inside the query every time.' },
      { id: 'sql-fast', tier: 'Expert', title: 'Fast queries for analysts: habits that save the server', sum: 'Seven habits that make your queries faster and cheaper, without being a database engineer.' },
      { id: 'sql-trapfan', tier: 'Bonus', kind: 'Trap', title: 'JOIN trap 1: totals that double (fan-out)', sum: 'Why a total grows after a JOIN, and how to fix it by summing before you join.' },
      { id: 'sql-trapmiss', tier: 'Bonus', kind: 'Trap', title: 'JOIN trap 2: rows that silently disappear', sum: 'NULL keys and keys written differently never match, so INNER JOIN drops those rows without a word.' },
      { id: 'sql-trapcheck', tier: 'Bonus', kind: 'Trap', title: 'JOIN trap 3: check every join in four steps', sum: 'A short habit that catches fan-out and lost rows before your manager does.' },
      { id: 'sql-trapdistinct', tier: 'Bonus', kind: 'Trap', title: 'JOIN trap 4: DISTINCT that hides duplicates', sum: 'A JOIN gives repeated rows and DISTINCT makes them look fine. Why that hides the real problem, and what to do instead.',
        before: { k: 'sql', i: 26, why: 'What DISTINCT does, and how it differs from GROUP BY, is explained in DISTINCT vs GROUP BY.' } },
      { id: 'sql-andor', tier: 'Bonus', kind: 'Trap', title: 'Logic trap: AND and OR without brackets', sum: 'AND is worked out before OR, so a filter without brackets can let extra rows in without any error.' },
      { id: 'sql-notin', tier: 'Bonus', kind: 'Trap', title: 'Logic trap: NOT IN and one NULL return nothing', sum: 'Why NOT IN with a subquery can return no rows at all, and why NOT EXISTS is safer.' },
      { id: 'sql-ties', tier: 'Bonus', kind: 'Trap', title: 'Logic trap: top N without a tie-breaker', sum: 'When two rows have the same value, ORDER BY … LIMIT picks one of them by chance, so the same query can return different rows.' },
      { id: 'sql-dedup', tier: 'Bonus', kind: 'Data issue', title: 'Data issue: duplicates, find them and keep one', sum: 'Find keys that appear more than once with GROUP BY and HAVING, then keep exactly one row per key with ROW_NUMBER.',
        before: { k: 'datathink', i: 11, why: 'What duplicates are and how to decide which copy is right is explained in Data thinking › Duplicates. This lesson shows only the SQL.' } },
      { id: 'sql-fakenull', tier: 'Bonus', kind: 'Data issue', title: 'Data issue: fake missing values (N/A, -, 0, 1900-01-01)', sum: 'Missing values written as text or as a "special" number are not NULL, so COUNT, AVG and IS NULL miss them.',
        before: { k: 'datathink', i: 13, why: 'Why placeholders are a problem and how to decide what they mean is in Data thinking › Missing values. This lesson shows the SQL.' } },
      { id: 'sql-numtext', tier: 'Bonus', kind: 'Data issue', title: 'Data issue: numbers stored as text', sum: '\'€120\', \'1.250,00\' and \'45 EUR\' in a text column: why they sort, sum and convert wrongly, and how to clean them.',
        before: { k: 'datathink', i: 14, why: 'Why numbers end up as text and what decimal commas do is in Data thinking › Wrong types and formats. This lesson shows the SQL.' } },
      { id: 'sql-testdata', tier: 'Bonus', kind: 'Data issue', title: 'Data issue: test and staff orders mixed with real ones', sum: 'Test orders, QA accounts and staff purchases sit in the same tables as customers. Find them, flag them, and decide once how to treat them.',
        before: { k: 'datathink', i: 16, why: 'How to tell test data and errors from real extremes is in Data thinking › Impossible and suspicious values. This lesson shows the SQL.' } },
      { id: 'sql-invisible', tier: 'Bonus', kind: 'Data issue', title: 'Invisible characters: find them and clean them', sum: 'Spaces, line breaks and hidden symbols that make equal values look different, and how REGEX removes them.' },
      { id: 'sql-fmtissue', tier: 'Bonus', kind: 'Data issue', title: 'Format issue: dates stored as text, and the 31st-day trap', sum: 'Dates in mixed text formats sort and filter wrongly, and hard-coded month ends break in short months.',
        before: { k: 'datathink', i: 14, why: 'Why wrong types and formats cause silent mistakes is explained in Data thinking › Wrong types and formats. This lesson shows the SQL side for dates.' } },
      { id: 'sql-tzissue', tier: 'Bonus', kind: 'Data issue', title: 'Time zone issue: convert before you group', sum: 'Times stored in UTC put late-evening orders into the wrong day and month. Convert first, then group.',
        before: { k: 'datathink', i: 15, why: 'UTC, local time and summer time are explained in Data thinking › Time zones. This lesson shows only the SQL.' } },
      { id: 'sql-special', tier: 'Bonus', kind: 'Data issue', title: "Special characters in searches: ' % _ and \\", sum: 'Some characters have a technical meaning in SQL. How to search for them as normal text.' },
      { id: 'sql-encoding', tier: 'Bonus', kind: 'Data issue', title: 'Character sets and encodings: ASCII, UTF-8 and broken letters', sum: 'How text is stored as numbers, which encodings exist, and why ș sometimes shows as È™.' },
      { id: 'sql-rcp-checks', tier: 'Bonus', kind: 'Recipe', title: 'Recipe: data checks before you send a report', sum: 'Five quick queries that catch duplicates, missing values, orphan rows, gaps and totals that do not reconcile.' },
      { id: 'sql-rcp-reconcile', tier: 'Bonus', kind: 'Recipe', title: 'Recipe: reconcile two sources', sum: 'Compare two tables that should hold the same records: what is missing, what is extra, and what differs.' },
      { id: 'sql-rcp-periods', tier: 'Bonus', kind: 'Recipe', title: 'Recipe: compare periods (week over week, month over month, year over year)', sum: 'Put each period next to the previous one and calculate the change, the request behind almost every management report.' },
      { id: 'sql-rcp-newret', tier: 'Bonus', kind: 'Recipe', title: 'Recipe: new and returning customers', sum: 'Label every order as a customer\'s first or a repeat, then count new and returning customers per period.',
        before: { k: 'datathink', i: 42, why: 'New and returning customers, retention and churn are explained in Data thinking › Metrics part 3. This recipe shows the SQL.' } },
      { id: 'sql-rcp-funnel', tier: 'Bonus', kind: 'Recipe', title: 'Recipe: a conversion funnel from events', sum: 'Count how many people reach each step (visit, product, cart, order) and where they drop off.' },
      { id: 'sql-rcp-cohort', tier: 'Bonus', kind: 'Recipe', title: 'Recipe: cohorts and retention', sum: 'Group customers by when they first bought, then follow how many come back in later periods.',
        before: { k: 'datathink', i: 42, why: 'New and returning customers, retention, churn and cohorts are explained in Data thinking › Metrics part 3. This recipe shows the SQL.' } },
      { id: 'sql-rcp-buckets', tier: 'Bonus', kind: 'Recipe', title: 'Recipe: distribution buckets (a histogram in SQL)', sum: 'Count how many orders fall into each amount range, with equal-width buckets or business ranges.' },
      { id: 'sql-rcp-rfm', tier: 'Bonus', kind: 'Recipe', title: 'Recipe: RFM customer segments', sum: 'Calculate Recency, Frequency and Money per customer, score them with NTILE and name the segments.',
        before: { k: 'datathink', i: 43, why: 'What RFM is, how scores work and what the segments mean is explained in Data thinking › Metrics part 4. This recipe shows only the SQL.' } },
      { id: 'sql-rcp-abc', tier: 'Bonus', kind: 'Recipe', title: 'Recipe: ABC / Pareto product classes', sum: 'Revenue per product, a running total with a window function, and A, B, C labels from the cumulative share.',
        before: { k: 'datathink', i: 44, why: 'The Pareto principle and how A, B and C are defined are explained in Data thinking › Metrics part 5. This recipe shows only the SQL.' } },
      { id: 'sql-rcp-basket', tier: 'Bonus', kind: 'Recipe', title: 'Recipe: products bought together', sum: 'Pair the products inside each order with a self-join and count how often each pair appears: the base of "customers also bought".' },
      { id: 'sql-rcp-outliers', tier: 'Bonus', kind: 'Recipe', title: 'Recipe: flag outliers with the IQR rule', sum: 'Find Q1 and Q3 with window functions, compute the fences, and list the rows outside them.',
        before: { k: 'datathink', i: 45, why: 'Quartiles, the IQR and the fences are explained in Data thinking › Metrics part 6. This recipe shows only the SQL.' } },
      { id: 'sql-rcp-islands', tier: 'Bonus', kind: 'Recipe', title: 'Recipe: gaps and islands, finding streaks', sum: 'Find runs of consecutive days (islands) and the breaks between them (gaps) with one ROW_NUMBER trick.' },
      { id: 'sql-median', tier: 'Bonus', kind: 'Extra function', title: 'Median and percentiles in SQL', sum: 'Find the middle value and the 90th percentile, which describe skewed data better than the average, even in databases without a MEDIAN function.' },
      { id: 'sql-grpconcat', tier: 'Bonus', kind: 'Extra function', title: 'GROUP_CONCAT: many rows into one cell', sum: 'List the values of a group in one cell: the products of an order, the categories of a city.' },
      { id: 'sql-rxinstr', tier: 'Bonus', kind: 'Extra function', title: 'REGEXP_INSTR: find where a pattern starts', sum: 'Return the position of the first match, to check, compare or cut text at the right place.' },
      { id: 'sql-intersect', tier: 'Bonus', kind: 'Extra function', title: 'INTERSECT and EXCEPT: rows in both results, or only in one', sum: 'Compare two lists: which customers are in both, and which are in the first but missing from the second.' },
      { id: 'sql-anyall', tier: 'Bonus', kind: 'Extra function', title: 'ANY and ALL: compare with a whole list', sum: 'Bigger than at least one value, or than every value, of a subquery list, and the simpler forms to use instead.' },
      { id: 'sql-rand', tier: 'Bonus', kind: 'Extra function', title: 'RAND(): random numbers and random samples', sum: 'Make random numbers, pick a random sample of rows to check, and split customers into random test groups.' },
      { id: 'sql-pad', tier: 'Bonus', kind: 'Extra function', title: 'LPAD, RPAD and REPEAT: fill text to a length', sum: 'Give codes a fixed length with leading zeros, align text, and repeat a character.' }
    ],
    levels: [
      { name: 'SELECT, WHERE and logic', qs: [
        { q: 'Which keyword picks the columns you want?', o: ['SELECT', 'FROM', 'WHERE', 'PICK'], a: 0, e: 'SELECT lists columns.' },
        { q: 'Which query returns orders above 300?', o: ['SELECT * FROM orders WHERE amount > 300', 'SELECT * FROM orders IF amount > 300', 'SELECT amount > 300 FROM orders', 'SELECT * WHERE amount > 300 FROM orders'], a: 0, e: 'SELECT, then FROM, then WHERE.' },
        { q: "Orders from Chisinau XOR above €300 on this site (SQLite):", o: ["WHERE (city = 'Chisinau') <> (amount > 300)", "WHERE city = 'Chisinau' AND amount > 300", "WHERE city = 'Chisinau' OR amount > 300", "WHERE NOT city = 'Chisinau'"], a: 0, e: 'XOR means exactly one is true; in MySQL write XOR.' },
        { q: "Which keeps orders that are NOT cancelled?", o: ["WHERE status <> 'Cancelled'", "WHERE status = NOT 'Cancelled'", "WHERE NOT status 'Cancelled'", "WHERE status != Cancelled"], a: 0, e: '<> (or !=) means not equal, and text needs quotes.' },
        { q: 'Which column is a dimension?', o: ['city', 'amount', 'qty', 'salary'], a: 0, e: 'Dimensions describe; metrics are numbers you calculate with.' }
      ] },
      { name: 'Sort, group and HAVING', qs: [
        { q: 'Sort by city, and inside each city newest orders first:', o: ['ORDER BY city, order_date DESC', 'ORDER BY order_date DESC, city', 'ORDER BY city DESC', 'GROUP BY city, order_date'], a: 0, e: 'The first column has priority.' },
        { q: 'customers: 8 rows, 2 NULL emails. COUNT(*) and COUNT(email) give…', o: ['8 and 6', '8 and 8', '6 and 6', '6 and 8'], a: 0, e: 'COUNT(*) counts rows; COUNT(column) skips NULLs.' },
        { q: 'Delivered orders only, cities with revenue above €500:', o: ["WHERE status = 'Delivered' GROUP BY city HAVING SUM(amount) > 500", "GROUP BY city WHERE SUM(amount) > 500", "WHERE SUM(amount) > 500 AND status = 'Delivered'", 'HAVING city > 500'], a: 0, e: 'Rows in WHERE, totals in HAVING.' },
        { q: 'Revenue per category, biggest first. What is missing?\nSELECT category, SUM(amount) AS rev FROM orders ___ ORDER BY rev DESC', o: ['GROUP BY category', 'WHERE category', 'HAVING category', 'DISTINCT category'], a: 0, e: 'Aggregates per category need GROUP BY.' },
        { q: 'Which part of a query does the database run first?', o: ['FROM', 'SELECT', 'ORDER BY', 'LIMIT'], a: 0, e: 'Order: FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY, LIMIT.' }
      ] },
      { name: 'Decisions and joins', qs: [
        { q: 'Show each order with the customer name from customers. Use…', o: ['JOIN customers ON orders.customer_id = customers.customer_id', 'UNION customers', 'GROUP BY customers', 'WHERE customers'], a: 0, e: 'JOIN … ON matches rows by a key.' },
        { q: 'Keep all orders even when the customer is missing:', o: ['LEFT JOIN', 'INNER JOIN', 'CROSS JOIN', 'SELF JOIN'], a: 0, e: 'LEFT JOIN keeps every row from the left table.' },
        { q: 'Find customers with no email:', o: ['WHERE email IS NULL', 'WHERE email = NULL', "WHERE email = ''", 'WHERE email IS EMPTY'], a: 0, e: 'NULL is checked with IS NULL, never = NULL.' },
        { q: "Label orders 'Large' when amount >= 300, otherwise 'Small':", o: ["CASE WHEN amount >= 300 THEN 'Large' ELSE 'Small' END", "IF amount >= 300 'Large'", "SWITCH(amount, 300, 'Large')", "WHERE amount >= 300 AS 'Large'"], a: 0, e: 'CASE WHEN is SQL\'s if/else.' },
        { q: "Show 'no email' instead of an empty email:", o: ["COALESCE(email, 'no email')", "NULLIF(email, 'no email')", "email OR 'no email'", "WHERE email = NULL"], a: 0, e: 'COALESCE returns the first value that is not NULL.' }
      ] }
    ],
    logic: [
      { s: '"How many orders did we get on each day last week?"', o: ['COUNT(*) with GROUP BY order_date', 'SUM(amount) with no grouping', 'ORDER BY order_date LIMIT 7', 'SELECT DISTINCT order_date'], a: 0, e: 'One count per day means grouping by the date.' },
      { s: '"Send me the 10 biggest orders."', o: ['ORDER BY amount DESC LIMIT 10', 'WHERE amount > 10', 'GROUP BY amount LIMIT 10', 'MAX(amount)'], a: 0, e: 'Sort largest first, then cut to 10.' },
      { s: '"How many customers have an email address?"', o: ['COUNT(email)', 'COUNT(*)', 'SUM(email)', 'MAX(email)'], a: 0, e: 'COUNT(column) skips NULLs, so it counts only filled emails.' },
      { s: '"Which categories brought more than €1,000?"', o: ['GROUP BY category + HAVING SUM(amount) > 1000', 'WHERE amount > 1000', 'ORDER BY category DESC', 'COUNT(category) > 1000'], a: 0, e: 'The €1,000 is a total per category, so filter after grouping.' },
      { s: '"Put the customer\'s name next to each order."', o: ['JOIN orders with customers on customer_id', 'GROUP BY customer_id', 'UNION the two tables', 'SELECT DISTINCT name'], a: 0, e: 'Data from two tables, matched by a key, is a JOIN.' },
      { s: '"Delivered revenue per city, but only cities above €500."', o: ["WHERE status = 'Delivered' + GROUP BY city + HAVING SUM(amount) > 500", 'HAVING only', 'WHERE SUM(amount) > 500', 'ORDER BY revenue LIMIT 500'], a: 0, e: 'Filter rows first, then the totals.' },
      { s: '"Orders that are big OR from Chisinau, but not both: I want the unusual ones."', o: ['XOR: (city = Chisinau) <> (amount > 300)', 'AND', 'OR', 'NOT'], a: 0, e: 'Exactly one of two conditions is XOR.' },
      { s: '"Label each order Large, Medium or Small."', o: ['CASE WHEN … THEN … ELSE … END', 'GROUP BY amount', 'WHERE amount IN (…)', 'COALESCE(amount)'], a: 0, e: 'A label per row is a decision function.' }
    ],
    task: {
      id: 'sql-t1', from: 'Ana Rotaru', role: 'Head of Sales', init: 'AR', time: 'Mon 09:12',
      title: 'Top cities for the October review',
      brief: `Hi! For tomorrow's sales review I need the <b>top 3 cities by revenue in October</b>. Only <b>Delivered</b> orders count, returns and cancellations don't. Please send city and revenue, biggest first. Thanks!`,
      hints: ['Start from the orders table and filter on status.', 'You need one row per city with a total: GROUP BY and SUM.', 'Sort by the total, largest first, and keep 3 rows.'],
      solution: `SELECT city, SUM(amount) AS revenue\nFROM orders\nWHERE status = 'Delivered'\nGROUP BY city\nORDER BY revenue DESC\nLIMIT 3;`,
      ordered: true,
      starter: `-- Write your query here\nSELECT *\nFROM orders\nLIMIT 5;`,
      okMsg: 'Correct! This is exactly what Ana needs. Compare your query with the model solution below.'
    },
    moreTasks: [
      { id: 'sql-t2', from: 'Diana Munteanu', role: 'Analytics Lead', init: 'DM', time: 'Tue 10:02', level: 'Challenge',
        title: 'Customer summary for the CRM team',
        brief: `The CRM team wants to send personal offers. For <b>every customer with at least one Delivered order</b>, give me: <b>name</b>, <b>number of delivered orders</b>, <b>total delivered spend</b> and their <b>favourite category</b> (the category where they spent the most on delivered orders; if two are tied, take the one first in the alphabet). Sort by spend, highest first.`,
        hints: ['Start with delivered orders only. Returned and cancelled orders don\'t count anywhere.', 'In one CTE, total spend per customer and category. In another, rank the categories per customer with ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY spend DESC, category).', 'Join the per-customer totals, the rank-1 category and customers (for the name).'],
        solution: `WITH delivered AS (\n  SELECT * FROM orders WHERE status = 'Delivered'\n),\ntotals AS (\n  SELECT customer_id, COUNT(*) AS orders, SUM(amount) AS spend\n  FROM delivered\n  GROUP BY customer_id\n),\ncat AS (\n  SELECT customer_id, category,\n         ROW_NUMBER() OVER (PARTITION BY customer_id\n                            ORDER BY SUM(amount) DESC, category) AS rn\n  FROM delivered\n  GROUP BY customer_id, category\n)\nSELECT c.name, t.orders, t.spend, cat.category AS favourite_category\nFROM totals t\nJOIN customers c ON c.customer_id = t.customer_id\nJOIN cat ON cat.customer_id = t.customer_id AND cat.rn = 1\nORDER BY t.spend DESC;`,
        ordered: true,
        starter: `-- Tip: build it step by step with WITH … AS ( … )\nSELECT *\nFROM orders\nWHERE status = 'Delivered';`,
        okMsg: 'Correct! Diana can hand this straight to the CRM team. Compare your query with the model solution below.' },
      { id: 'sql-t3', from: 'Ion Bivol', role: 'Category Manager', init: 'IB', time: 'Thu 15:47', level: 'Mid',
        title: 'Electronics range review',
        brief: `For the range review I need <b>every Electronics product in our catalogue</b>, including the ones that never sold, with: <b>units sold</b> in Delivered orders, <b>units returned</b> (orders with status Returned) and <b>revenue</b> from delivered units. Show 0, not empty, where there is nothing. Sort by revenue, highest first, then by product name A to Z.`,
        hints: ['Start from products (so unsold products stay in), then LEFT JOIN order_items and orders.', 'SUM(CASE WHEN o.status = \'Delivered\' THEN oi.qty ELSE 0 END) counts delivered units. Do the same for Returned.', 'Wrap the sums in COALESCE(…, 0): products with no order lines give NULL otherwise.'],
        solution: `SELECT p.name,\n  COALESCE(SUM(CASE WHEN o.status = 'Delivered' THEN oi.qty END), 0) AS units_sold,\n  COALESCE(SUM(CASE WHEN o.status = 'Returned'  THEN oi.qty END), 0) AS units_returned,\n  COALESCE(SUM(CASE WHEN o.status = 'Delivered' THEN oi.qty * oi.unit_price END), 0) AS revenue\nFROM products p\nLEFT JOIN order_items oi ON oi.product_id = p.product_id\nLEFT JOIN orders o ON o.order_id = oi.order_id\nWHERE p.category = 'Electronics'\nGROUP BY p.product_id, p.name\nORDER BY revenue DESC, p.name;`,
        ordered: true,
        starter: `-- Start from the catalogue so nothing gets lost\nSELECT *\nFROM products\nWHERE category = 'Electronics';`,
        okMsg: 'Correct! The smart watch leads, but it also has the only return. Ion has what he needs for the review.' },
      { id: 'sql-t4', from: 'Radu Ceban', role: 'Sales Representative', init: 'RC', time: 'Mon 10:20',
        title: 'Customers we cannot email',
        brief: `Hi! We are sending the November newsletter by email. Before that I need to call the customers who have <b>no email address</b> saved. Can you send me <b>their names, A to Z</b>? Thanks!`,
        hints: ['All you need is in the customers table.', 'An empty email is NULL. NULL is not found with = NULL, you need IS NULL.', 'Sort by name with ORDER BY.'],
        solution: `SELECT name\nFROM customers\nWHERE email IS NULL\nORDER BY name;`,
        ordered: true,
        starter: `-- Write your query here\nSELECT *\nFROM customers;`,
        okMsg: 'Correct! Two customers: Andrei Rusu and Irina Moraru. Radu can call them today.' },
      { id: 'sql-t5', from: 'Victoria Popa', role: 'Head of Operations', init: 'VP', time: 'Tue 08:55',
        title: 'Order statuses in October',
        brief: `Good morning! For the operations meeting I need a small table: for <b>each order status</b>, the <b>number of orders</b> and their <b>total amount</b> in October. Most orders first, please.`,
        hints: ['One row per status means GROUP BY status.', 'COUNT(*) counts the orders, SUM(amount) adds up their amount.', 'Sort by the count, largest first: ORDER BY … DESC.'],
        solution: `SELECT status, COUNT(*) AS orders, SUM(amount) AS amount\nFROM orders\nGROUP BY status\nORDER BY orders DESC;`,
        ordered: true,
        starter: `-- Write your query here\nSELECT *\nFROM orders\nLIMIT 5;`,
        okMsg: 'Correct! 9 delivered (€2,150), 2 returned (€340) and 1 cancelled (€45). Victoria has her table for the meeting.' },
      { id: 'sql-t6', from: 'Ana Rotaru', role: 'Head of Sales', init: 'AR', time: 'Wed 11:30', level: 'Mid',
        title: 'Who came back to buy again?',
        brief: `We want to thank our repeat customers with a small gift. Find every customer with <b>at least 2 Delivered orders</b> in October. Send me their <b>name</b>, the <b>number of delivered orders</b> and their <b>total delivered spend</b>, the biggest spender first. Returned and cancelled orders don't count.`,
        hints: ['Names are in customers, orders are in orders: JOIN them on customer_id.', 'Filter Delivered orders with WHERE before grouping.', 'Group by customer, then keep the groups with HAVING COUNT(*) >= 2.'],
        solution: `SELECT c.name, COUNT(*) AS delivered_orders, SUM(o.amount) AS spend\nFROM orders o\nJOIN customers c ON c.customer_id = o.customer_id\nWHERE o.status = 'Delivered'\nGROUP BY c.customer_id, c.name\nHAVING COUNT(*) >= 2\nORDER BY spend DESC;`,
        ordered: true,
        starter: `-- Tip: start with the delivered orders, then add the names\nSELECT *\nFROM orders\nWHERE status = 'Delivered';`,
        okMsg: 'Correct! Dan Cojocaru (2 orders, €590) and Victor Lungu (2 orders, €405). Maria Popescu also has 2 orders, but one was returned, so she is not on the list.' },
      { id: 'sql-t7', from: 'Mihai Grosu', role: 'CEO', init: 'MG', time: 'Thu 09:40', level: 'Mid',
        title: 'How much does each category bring?',
        brief: `For the board I need to show how much each category brings. Give me the <b>Delivered revenue per category</b> and its <b>share of all Delivered revenue in %</b>, rounded to 1 decimal. Biggest category first.`,
        hints: ['Revenue per category: WHERE status = \'Delivered\', GROUP BY category, SUM(amount).', 'The share needs the total of all delivered orders. A subquery in the SELECT can give it: (SELECT SUM(amount) FROM orders WHERE status = \'Delivered\').', 'Share = 100 * revenue / total, then ROUND(…, 1).'],
        solution: `SELECT category,\n       SUM(amount) AS revenue,\n       ROUND(100 * SUM(amount) /\n         (SELECT SUM(amount) FROM orders WHERE status = 'Delivered'), 1) AS share_pct\nFROM orders\nWHERE status = 'Delivered'\nGROUP BY category\nORDER BY revenue DESC;\n\n-- Also correct, with a window function:\n-- ROUND(100 * SUM(amount) / SUM(SUM(amount)) OVER (), 1) AS share_pct`,
        ordered: true,
        starter: `-- Write your query here\nSELECT category, SUM(amount) AS revenue\nFROM orders\nGROUP BY category;`,
        okMsg: 'Correct! Electronics brings 76.3% of delivered revenue, Home 15.3% and Fashion 8.4%. The shares add up to 100%.' },
      { id: 'sql-t8', from: 'Diana Munteanu', role: 'Analytics Lead', init: 'DM', time: 'Fri 10:45', level: 'Challenge',
        title: 'How fast did we move toward the target?',
        brief: `Management wants to see how October went day by day against the <b>€2,500 target</b>. For <b>every day with Delivered orders</b> give me: the <b>date</b>, that day's <b>revenue</b>, the <b>running total</b> since the start of the month, and the running total as a <b>% of the target</b>, rounded to 1 decimal. Oldest day first.`,
        hints: ['First get one row per day: WHERE status = \'Delivered\', GROUP BY order_date, SUM(amount).', 'A running total is a window function: SUM(SUM(amount)) OVER (ORDER BY order_date).', '% of target = ROUND(100 * running total / 2500, 1). You can repeat the window expression, or put the daily totals in a CTE first.'],
        solution: `SELECT order_date,\n       SUM(amount) AS day_revenue,\n       SUM(SUM(amount)) OVER (ORDER BY order_date) AS running_total,\n       ROUND(100 * SUM(SUM(amount)) OVER (ORDER BY order_date) / 2500, 1) AS pct_of_target\nFROM orders\nWHERE status = 'Delivered'\nGROUP BY order_date\nORDER BY order_date;`,
        ordered: true,
        starter: `-- Tip: daily totals first, then the running total\nSELECT order_date, SUM(amount) AS day_revenue\nFROM orders\nWHERE status = 'Delivered'\nGROUP BY order_date;`,
        okMsg: 'Correct! Delivered revenue reached €2,150 by 30 October: 86% of the target. Diana can show the board exactly when growth slowed down.' }
    ]
  },
  sqleng: {
    setup: viewSetupSql,
    datasets: viewDatasets,
    sqlEngine: true,
    name: 'SQL for engineering', color: 'var(--sqleng)', tag: 't-sqleng',
    intro: 'The SQL that builds, changes, protects and automates databases: for data engineers, developers and database administrators, and for analysts who want to go deeper. <b>Learn first:</b> the Basic level of <a href="#sql-theory">SQL for analysis</a> (SELECT, filters, totals, GROUP BY), because every lesson here builds on it.',
    levelsGuide: [
      ['Basic', 'Create tables and change data safely: CREATE TABLE, INSERT, UPDATE and DELETE, ALTER TABLE, TRUNCATE, DROP TABLE and IF EXISTS.'],
      ['Advanced', 'Move and protect data: INSERT … SELECT, precise deletes, backups and indexes.'],
      ['Expert', 'Rules and automation: constraints, changing views, SET, procedures, EXEC and CALL, and jobs.'],
      ['Bonus', 'Security: SQL injection in its main forms, and prepared statements that stop it.']
    ],
    lessons: [
      { id: 'sqleng-catalog', tier: 'Basic', title: 'The system catalog: everything the database knows about itself', sum: 'Read information_schema and the SHOW commands to see schemas, tables, columns, keys, indexes, views, procedures, sizes and rights.' },
      { id: 'sqleng-create', tier: 'Basic', title: 'CREATE TABLE: make a new table', sum: 'Give a new table a name, columns and a data type for each column.',
        before: { k: 'sql', i: 2, why: 'Every column needs a data type; the types are explained in SQL for analysis.' } },
      { id: 'sqleng-insert', tier: 'Basic', title: 'INSERT: add rows', sum: 'Put new rows into a table with INSERT INTO … VALUES.' },
      { id: 'sqleng-update', tier: 'Basic', title: 'UPDATE: change rows safely', sum: 'Change values with UPDATE … SET … WHERE, and check before you keep it.',
        before: { k: 'sql', i: 12, why: 'UPDATE and DELETE pick their rows with WHERE, and you check them first with SELECT.' } },
      { id: 'sqleng-delete', tier: 'Basic', title: 'DELETE: remove rows safely', sum: 'Remove rows with DELETE … WHERE, and know when not to delete at all.',
        before: { k: 'sql', i: 12, why: 'UPDATE and DELETE pick their rows with WHERE, and you check them first with SELECT.' } },
      { id: 'sqleng-alter', tier: 'Basic', title: 'ALTER TABLE: change a table without losing its data', sum: 'Add, rename, change or remove columns and rename tables, and when changing is better than rebuilding.' },
      { id: 'sqleng-truncate', tier: 'Basic', title: 'TRUNCATE: empty a whole table, and how it differs from DELETE', sum: 'Remove all rows at once, fast, and know what you give up compared with DELETE.' },
      { id: 'sqleng-droptable', tier: 'Basic', title: 'DROP TABLE: delete a whole table, with care', sum: 'What DROP TABLE removes, why it is dangerous, why administrators usually do not allow it, and how to practise it safely on your own server.' },
      { id: 'sqleng-drop', tier: 'Basic', title: 'IF EXISTS: drop and create safely in scripts', sum: 'Make scripts safe to run twice with IF EXISTS and IF NOT EXISTS, and drop views, indexes, procedures and other objects.' },
      { id: 'sqleng-castdeep', tier: 'Advanced', title: 'Data types and conversions in depth', sum: 'CAST and CONVERT, hidden conversions that change results, and fixing the type of a column for good.',
        before: { k: 'sql', i: 37, why: 'The everyday CAST (text to number, text to date, decimals) is in SQL for analysis. This lesson adds what engineers need on top.' } },
      { id: 'sqleng-insertsel', tier: 'Advanced', title: 'INSERT … SELECT and SELECT INTO: fill a table from a query', sum: 'Copy the result of a query into a table instead of typing values: report tables, snapshots and archives.' },
      { id: 'sqleng-upsert', tier: 'Advanced', title: 'UPSERT: insert a row, or update it if it already exists', sum: 'Load data again and again without creating duplicates: ON DUPLICATE KEY UPDATE, ON CONFLICT and MERGE.' },
      { id: 'sqleng-deletepart', tier: 'Advanced', title: 'Deleting only some rows: by rules, other tables and duplicates', sum: 'Precise deletes: several conditions, rows chosen through another table, extra copies only, and big deletes in batches.' },
      { id: 'sqleng-trans', tier: 'Advanced', title: 'Transactions: COMMIT, ROLLBACK and locks', sum: 'Make several changes succeed together or not at all, undo a mistake before it is saved, and understand why other people sometimes have to wait.' },
      { id: 'sqleng-backup', tier: 'Advanced', title: 'Backups in SQL: BACKUP DATABASE, mysqldump and quick table copies', sum: 'How a whole database is backed up and restored, and how you copy one table before you change it.',
        before: { k: 'datathink', i: 28, why: 'What a backup is, the kinds of backups and why they must be tested are explained once in Data thinking. This lesson shows only how it is done in SQL.' } },
      { id: 'sqleng-index', tier: 'Advanced', title: 'Indexes: faster filters', sum: 'How an index helps WHERE find rows fast, and what it costs.' },
      { id: 'sqleng-explain', tier: 'Advanced', title: 'Reading a query plan with EXPLAIN', sum: 'Ask the database how it will run your query, spot full scans, and rewrite filters so indexes can be used.' },
      { id: 'sqleng-constraints', tier: 'Expert', title: 'Constraints: rules a table enforces by itself', sum: 'What a constraint is, why it is better to refuse bad data at the door than to clean it later, and the types you will meet.' },
      { id: 'sqleng-cons-keys', tier: 'Expert', title: 'Keys, NULL, auto-numbering and index types', sum: 'NOT NULL, PRIMARY KEY, UNIQUE and AUTO_INCREMENT, and the kinds of indexes that sit behind them.' },
      { id: 'sqleng-cons-check', tier: 'Expert', title: 'CHECK, DEFAULT and FOREIGN KEY: rules for values', sum: 'Limit what values are allowed, fill in missing ones, and make sure a row points to something that exists.' },
      { id: 'sqleng-alterview', tier: 'Expert', title: 'Changing a view: ALTER VIEW, CREATE OR REPLACE, or DROP and CREATE', sum: 'Three ways to change a saved query, and why replacing in place is usually better than dropping it first.' },
      { id: 'sqleng-set', tier: 'Expert', title: 'SET: one word, three jobs', sum: 'SET gives new values in UPDATE, stores values in variables, and changes settings of your connection.' },
      { id: 'sqleng-proc', tier: 'Expert', title: 'Procedures: steps, variables and decisions', sum: 'What goes inside a procedure: a block of SQL steps, inputs, variables and IF checks.' },
      { id: 'sqleng-sproc', tier: 'Expert', title: 'Stored procedures: save, run and manage them', sum: 'Store a procedure in the database, call it, find it, change it and control who may run it.' },
      { id: 'sqleng-alterproc', tier: 'Expert', title: 'Changing a procedure: replace it or alter it', sum: 'How a stored procedure\'s code is changed in MySQL, and how to do it without breaking the jobs that call it.' },
      { id: 'sqleng-execcall', tier: 'Expert', title: 'CALL: running procedures and SQL text', sum: 'Run a procedure with inputs and get values back, run SQL built as text, and control who may run what.' },
      { id: 'sqleng-func', tier: 'Expert', title: 'User functions: CREATE FUNCTION, and how it differs from a procedure', sum: 'Write your own function that returns one value and use it inside any query, like ROUND or UPPER.' },
      { id: 'sqleng-jobs', tier: 'Expert', title: 'Jobs: schedule and run SQL automatically', sum: 'Create a job that runs a procedure on a schedule, then check that it really ran.' },
      { id: 'sqleng-grant', tier: 'Expert', title: 'Users and permissions: CREATE USER, GRANT and REVOKE', sum: 'Give each person exactly the access they need, using roles, and take it away when they no longer need it.',
        before: { k: 'datathink', i: 30, why: 'Why companies separate view-only, change and administrator access is explained once in Data thinking. This lesson shows the SQL that sets it up.' } },
      { id: 'sqleng-inject', tier: 'Bonus', kind: 'Security', title: 'SQL injection: when typed text becomes code', sum: 'How a website or app can be tricked into running SQL that an attacker typed, what it can do, and how it is prevented.',
        before: { k: 'privacy', i: 3, why: 'The kinds of attacks on company data, from outside and inside, and how to recognise them are explained in Data security and privacy. This lesson looks closely at one of them: SQL injection.' } },
      { id: 'sqleng-inj-1eq1', tier: 'Bonus', kind: 'Security', title: 'Injection based on 1=1: one row becomes all rows', sum: 'How typing OR 1=1 turns a query for one row into a query for every row.' },
      { id: 'sqleng-inj-or', tier: 'Bonus', kind: 'Security', title: 'Injection based on OR ""="": logging in without a password', sum: 'How a login form that glues the name and password into SQL can be opened by typing " or ""=" in both boxes.' },
      { id: 'sqleng-inj-batch', tier: 'Bonus', kind: 'Security', title: 'Injection from batched statements: ; DROP TABLE', sum: 'How a semicolon lets an attacker add a whole new statement, such as DROP TABLE, after the real query.' },
      { id: 'sqleng-prepared', tier: 'Bonus', kind: 'Security', title: 'Prepared statements in SQL: PREPARE, EXECUTE, DEALLOCATE', sum: 'Write a prepared statement directly in MySQL, see the attack text fail, and know where they are used in practice.',
        before: { k: 'privacy', i: 4, why: 'How prepared statements stop injection, with their advantages and limits, is explained once in Data security and privacy. This lesson shows the SQL itself.' } },
      { id: 'sqleng-trigger', tier: 'Bonus', kind: 'Extra function', title: 'Triggers: SQL that runs by itself when rows change', sum: 'Run a small piece of SQL automatically before or after every INSERT, UPDATE or DELETE: audit logs, timestamps and checks.' },
      { id: 'sqleng-json', tier: 'Bonus', kind: 'Extra function', title: 'JSON in SQL: read and build nested data', sum: 'Store flexible attributes in a JSON column, pull values out of it, and turn rows into JSON for an app or API.' }
    ],
    levels: [
      { name: 'Changing tables and data', qs: [
        { q: 'You need a new column in a table with 2 years of orders. You use…', o: ['ALTER TABLE … ADD COLUMN', 'DROP TABLE and CREATE TABLE', 'TRUNCATE', 'UPDATE'], a: 0, e: 'ALTER keeps every existing row.' },
        { q: 'TRUNCATE TABLE report_city…', o: ['Empties the whole table fast, with no WHERE', 'Deletes only some rows', 'Removes the table itself', 'Makes a backup'], a: 0, e: 'It removes all rows but keeps the table.' },
        { q: 'INSERT INTO archive SELECT * FROM orders WHERE … does what?', o: ['Copies the rows found by the query into archive', 'Moves the table', 'Creates a view', 'Deletes the orders'], a: 0, e: 'The SELECT supplies the rows to insert.' },
        { q: 'Before a big UPDATE on production you first…', o: ['Copy the table (or check the last backup) and test on the test server', 'Run it twice to be sure', 'Drop the indexes', 'Turn off the server'], a: 0, e: 'Make the change undoable before you make it.' },
        { q: 'MySQL has no BACKUP DATABASE command. A full backup is made with…', o: ['mysqldump or Workbench Data Export', 'SELECT * FROM every table', 'TRUNCATE', 'CREATE VIEW'], a: 0, e: 'BACKUP DATABASE is SQL Server.' }
      ] },
      { name: 'Rules and speed', qs: [
        { q: 'A PRIMARY KEY column is automatically…', o: ['Unique and NOT NULL', 'Optional', 'A foreign key', 'Text'], a: 0, e: 'It identifies each row.' },
        { q: 'FOREIGN KEY (customer_id) REFERENCES customers stops…', o: ['Orders for customers that do not exist', 'Two orders per customer', 'NULL amounts', 'Slow queries'], a: 0, e: 'It prevents orphan rows.' },
        { q: 'An index makes which queries faster?', o: ['Filters and joins on the indexed column', 'Every INSERT', 'Queries on other columns only', 'None'], a: 0, e: 'Inserts get a little slower, lookups much faster.' },
        { q: 'CHECK (amount >= 0) on a table that already has amount = -5…', o: ['Cannot be added until the bad row is fixed', 'Deletes the bad row', 'Changes it to 0', 'Is ignored'], a: 0, e: 'Existing data must already follow the rule.' },
        { q: 'CREATE OR REPLACE VIEW is better than DROP VIEW + CREATE VIEW on a shared server because…', o: ['The view never disappears and its permissions stay', 'It stores data', 'It is shorter to type', 'It is required'], a: 0, e: 'Dashboards keep working during the change.' }
      ] },
      { name: 'Procedures, jobs and security', qs: [
        { q: 'In MySQL you run a stored procedure with…', o: ['CALL', 'EXEC', 'RUN', 'START'], a: 0, e: 'EXEC is SQL Server.' },
        { q: 'To change the steps of a MySQL procedure you…', o: ['DROP it and CREATE it again, then re-grant EXECUTE', 'ALTER PROCEDURE with new steps', 'UPDATE PROCEDURE', 'TRUNCATE it'], a: 0, e: 'MySQL ALTER PROCEDURE changes only characteristics.' },
        { q: 'A MySQL event (job) exists but never runs. Check first…', o: ['That the event scheduler is ON', 'The indexes', 'The view', 'The column names'], a: 0, e: 'SET GLOBAL event_scheduler = ON (administrators).' },
        { q: 'Typing 105 OR 1=1 into an order-number field returns every order. This is…', o: ['SQL injection', 'A slow query', 'A deadlock', 'A backup'], a: 0, e: 'The text became part of the SQL.' },
        { q: 'The main defence against SQL injection is…', o: ['Prepared statements with ? placeholders', 'Longer passwords', 'More indexes', 'Running queries at night'], a: 0, e: 'Values are sent separately and never run as code.' }
      ] }
    ],
    logic: [
      { s: '"Add a phone column to customers, and do not lose anything."', o: ['ALTER TABLE customers ADD COLUMN phone …', 'DROP TABLE and CREATE TABLE', 'TRUNCATE customers', 'CREATE VIEW'], a: 0, e: 'ALTER changes the structure and keeps the rows.' },
        { s: '"The report table must be empty before tonight\'s reload."', o: ['TRUNCATE TABLE (or DELETE FROM) report_city', 'DROP DATABASE', 'ALTER TABLE', 'ROLLBACK'], a: 0, e: 'Empty the table, keep its structure.' },
      { s: '"Nobody may ever save an order with a negative amount."', o: ['CHECK (amount >= 0)', 'An index on amount', 'A view', 'ORDER BY amount'], a: 0, e: 'A constraint refuses bad rows at the door.' },
      { s: '"Refresh the city report every night at 02:00 without anyone pressing a button."', o: ['A stored procedure called by a scheduled job (MySQL event)', 'A view', 'A temporary table', 'A trigger on SELECT'], a: 0, e: 'The procedure holds the steps, the job holds the timing.' },
      { s: '"Searching by order_date on 50 million rows is slow."', o: ['An index on order_date, and filters that use the column directly', 'SELECT *', 'More GROUP BY', 'A bigger LIMIT'], a: 0, e: 'Indexes speed up filters on that column.' },
      { s: '"Our search box must be safe from attackers."', o: ['Prepared statements with ? placeholders', 'Gluing the text into SQL', 'Hiding the search box', 'Using UPPER()'], a: 0, e: 'The typed text is sent as a value, never as code.' }
    ],
    task: {
      id: 'sqleng-t1', level: 'Mid', from: 'Victoria Popa', role: 'Operations Director', init: 'VP', time: 'Wed 08:40',
      title: 'Morning row-count check',
      brief: `Before the nightly jobs are changed, engineering wants a simple health check to run every morning: <b>one row per table</b> (customers, employees, order_items, orders, products) with the <b>table name</b> and its <b>number of rows</b>, sorted by table name A to Z. If a number suddenly drops, we will know a job deleted too much.`,
      hints: ['One SELECT per table: SELECT \'orders\' AS table_name, COUNT(*) AS row_count FROM orders.', 'Stack the five results with UNION ALL.', 'One ORDER BY at the very end sorts the whole stacked result.'],
      solution: `SELECT 'customers' AS table_name, COUNT(*) AS row_count FROM customers\nUNION ALL SELECT 'employees', COUNT(*) FROM employees\nUNION ALL SELECT 'order_items', COUNT(*) FROM order_items\nUNION ALL SELECT 'orders', COUNT(*) FROM orders\nUNION ALL SELECT 'products', COUNT(*) FROM products\nORDER BY table_name;`,
      ordered: true,
      starter: `-- One row per table: name and row count\nSELECT 'orders' AS table_name, COUNT(*) AS row_count FROM orders;`,
      okMsg: 'Correct! Saved as a morning check, this catches a job that deleted too much before anyone builds a report on it.'
    }
  },

  git: {
    name: 'Git', color: 'var(--git)', tag: 't-git', num: true, logicQ: 'Which Git step fits?',
    intro: 'Version control for SQL, Python and notebooks: save every change with a message, work on branches, review each other\'s code and go back when something breaks. Usually met in the first weeks of a real job.',
    lessons: [
      { id: 'git-1', tier: 'Basic', title: 'What Git is: repository, commit and history', sum: 'Why teams keep code in Git instead of files called final_v2, and the three ideas everything else builds on.',
        before: { k: 'datathink', i: 33, why: 'Why teams use version control, good comments and code review is explained once in Data thinking. This subject goes into the Git commands and daily practice.' } },
      { id: 'git-2', tier: 'Basic', title: 'Daily work: pull, commit, push', sum: 'The everyday loop: get the latest version, make small commits with good messages, and share them.' },
      { id: 'git-3', tier: 'Advanced', title: 'Branches and pull requests: work without breaking main', sum: 'Make changes on your own branch, ask for a review with a pull request, and merge when it is approved.' },
      { id: 'git-4', tier: 'Advanced', title: 'Merge conflicts and undoing changes', sum: 'What a conflict is and how to fix one, and the safe ways to go back: restore, revert and reset.' },
      { id: 'git-5', tier: 'Advanced', title: 'Git for analysts in practice: project layout, SQL and notebooks', sum: 'How an analytics repo is organised, what to commit, and how Git fits with dbt, scheduled jobs and notebooks.' }
    ],
    levels: [
      { name: 'Commits and history', qs: [
        { q: 'Which command saves staged changes with a message?', o: ['git commit -m "…"', 'git add', 'git push', 'git save'], a: 0, e: 'add stages, commit saves, push shares.' },
        { q: 'git add puts a change into…', o: ['The staging area', 'The server', 'A new branch', 'The trash'], a: 0, e: 'Then commit saves it.' },
        { q: 'git log --oneline shows…', o: ['The history, one commit per line', 'Only conflicts', 'The files in .gitignore', 'Branches on GitHub'], a: 0, e: 'Hash and message per commit.' },
        { q: 'git clone <url>…', o: ['Copies an existing repo to your computer', 'Creates a branch', 'Deletes the repo', 'Uploads your work'], a: 0, e: 'Use it once per project.' },
        { q: 'A good commit is…', o: ['Small, about one thing, with a clear message', 'All changes of the month', 'Without a message', 'Only README edits'], a: 0, e: 'Easy to review and to undo.' }
      ] },
      { name: 'Branches and teamwork', qs: [
        { q: 'git switch -c new-report…', o: ['Creates a branch and switches to it', 'Deletes main', 'Merges two branches', 'Commits all files'], a: 0, e: '-c = create.' },
        { q: 'Why is main protected in most teams?', o: ['Reports and jobs run from it, so changes go through review', 'Git requires it', 'It is faster', 'Only admins can read it'], a: 0, e: 'Pull requests guard main.' },
        { q: 'You get a merge conflict. You…', o: ['Edit the file to the right version, remove the markers, add and commit', 'Delete the repo', 'Force push', 'Ignore it'], a: 0, e: 'Talk to the colleague if unsure.' },
        { q: 'Which undo is safe on shared history?', o: ['git revert', 'git reset --hard + push --force', 'Deleting .git', 'git restore on main'], a: 0, e: 'Revert adds a commit; history stays.' },
        { q: 'GitLab calls a pull request a…', o: ['Merge request', 'Push request', 'Commit request', 'Branch order'], a: 0, e: 'Same idea, different name.' }
      ] },
      { name: 'Safe practice', qs: [
        { q: 'What belongs in .gitignore?', o: ['.env, data exports, outputs', 'SQL files', 'README.md', '.gitignore itself'], a: 0, e: 'Secrets and data stay out.' },
        { q: 'You pushed an API key by mistake. The most important step is…', o: ['Revoke or change the key immediately', 'Delete the commit', 'Rename the file', 'Make the repo private'], a: 0, e: 'The old key must stop working.' },
        { q: 'git blame helps you…', o: ['Find which commit last changed a line', 'Undo a commit', 'Delete history', 'Create a tag'], a: 0, e: 'Great for "when did this definition change?".' },
        { q: 'dbt keeps warehouse models as…', o: ['SQL files in a Git repository, with tests', 'Excel files', 'Screenshots', 'Database backups'], a: 0, e: 'Analytics engineering is built on Git.' },
        { q: 'git tag v1.4 is used to…', o: ['Mark a version, e.g. the report sent to the board', 'Create a branch', 'Ignore files', 'Merge'], a: 0, e: 'So it can be reproduced later.' }
      ] }
    ],
    logic: [
      { s: '"I changed the city report and want Diana to check it before it goes live."', o: ['Branch + pull request with Diana as reviewer', 'Commit directly to main', 'Email her the file', 'git reset'], a: 0, e: 'Review happens in the pull request.' },
      { s: '"Last week\'s commit broke the revenue numbers, and everyone has pulled it."', o: ['git revert that commit', 'git reset --hard and force push', 'Delete the repo', 'git restore'], a: 0, e: 'Undo shared history with a new commit.' },
      { s: '"Since when does the report exclude returned orders?"', o: ['git log / git blame on the SQL file', 'git push', 'git switch', '.gitignore'], a: 0, e: 'History answers "when" and "why".' },
      { s: '"I don\'t want the customer export to end up on GitHub."', o: ['Add it to .gitignore (and keep it outside the repo)', 'git commit it with a warning', 'Rename it .sql', 'git tag it'], a: 0, e: 'Data never goes into Git.' },
      { s: '"My colleague and I edited the same WHERE line."', o: ['Resolve the merge conflict together', 'Delete one of the branches', 'git push --force', 'Start a new repo'], a: 0, e: 'Choose the right version and commit.' }
    ],
    task: {
      id: 'git-t1', from: 'Diana Munteanu', role: 'Analytics Lead', init: 'DM', time: 'Tue 09:30',
      title: 'Clean up before your first pull request',
      brief: `Welcome to the team! Before you open your first pull request, check what <code>git status</code> shows below. Tell me <b>how many files should be committed</b> and <b>how many must go into .gitignore</b> instead (data, outputs and secrets).`,
      table: () => `<pre class="code">Changes not staged for commit:\n  modified:   sql/city_report.sql\n  modified:   README.md\nUntracked files:\n  sql/returns_check.sql\n  notebooks/retention.ipynb   (outputs cleared)\n  data/customers_2026-11.csv\n  .env\n  outputs/city_report.xlsx</pre>`,
      hints: ['Code and documentation go into Git.', 'Data exports, generated outputs and files with passwords do not.', 'There are 7 files in total.'],
      solution: `commit: sql/city_report.sql, README.md, sql/returns_check.sql, notebooks/retention.ipynb  → 4\n.gitignore: data/customers_2026-11.csv, .env, outputs/city_report.xlsx  → 3`,
      fields: [{ id: 'commit', label: 'Files to commit', a: 4, tol: 0.01 }, { id: 'ignore', label: 'Files for .gitignore', a: 3, tol: 0.01 }],
      okMsg: 'Correct! Clean commits, no data, no secrets. Open the model solution to compare.',
      badHint: 'Data (CSV), generated outputs (XLSX) and .env never go into Git.'
    }
  },

  ga4: {
    name: 'GA4', color: 'var(--ga4)', tag: 't-ga4', num: true, logicQ: 'Which GA4 concept fits?',
    intro: 'Google Analytics 4: how websites and apps measure what visitors do, from events and sessions to conversions, traffic sources and funnels. The main source of web data for marketing and product analysts.',
    lessons: [
      { id: 'ga4-1', tier: 'Basic', title: 'What GA4 is: properties, data streams and events', sum: 'How GA4 collects data from a website or app, and why everything in it is an event.' },
      { id: 'ga4-2', tier: 'Basic', title: 'Events in detail: automatic, recommended, custom and key events', sum: 'Which events GA4 collects by itself, which you should add, and how a purchase becomes a key event (conversion).' },
      { id: 'ga4-3', tier: 'Basic', title: 'Users, sessions and engagement', sum: 'How GA4 counts users and sessions, what an engaged session is, and why bounce rate changed meaning.' },
      { id: 'ga4-4', tier: 'Advanced', title: 'Traffic sources, UTM tags and attribution', sum: 'Where visitors come from, how campaign links are tagged, and which channel gets the credit for a sale.' },
      { id: 'ga4-5', tier: 'Advanced', title: 'Reports, explorations, consent and the BigQuery export', sum: 'Standard reports vs explorations like funnels, how consent changes the numbers, and when to go to BigQuery.' }
    ],
    levels: [
      { name: 'Events and data', qs: [
        { q: 'In GA4, what is the basic unit of data?', o: ['The event', 'The session', 'The page', 'The cookie'], a: 0, e: 'Everything is an event.' },
        { q: 'purchase, add_to_cart and view_item are…', o: ['Recommended e-commerce events', 'Automatic events', 'Custom events', 'Reports'], a: 0, e: 'You send them with the exact names.' },
        { q: 'transaction_id on purchase helps to…', o: ['Remove duplicate purchases', 'Count users', 'Tag campaigns', 'Set consent'], a: 0, e: 'Reloads of the thank-you page would double revenue.' },
        { q: 'Key events were previously called…', o: ['Conversions', 'Goals only', 'Sessions', 'Streams'], a: 0, e: 'Renamed in 2024.' },
        { q: 'Which must never be sent in an event parameter?', o: ['A customer email address', 'A product id', 'The order value', 'The currency'], a: 0, e: 'No personal data in GA4.' }
      ] },
      { name: 'Users, sessions and sources', qs: [
        { q: 'A session ends after how many minutes without activity (default)?', o: ['30', '10', '60', '5'], a: 0, e: 'Adjustable in settings.' },
        { q: 'Which session is engaged?', o: ['One with 2 page views in 6 seconds', 'One page view, 4 seconds, no key event', 'A session with no events', 'None'], a: 0, e: '≥ 2 page views is enough.' },
        { q: 'Engagement rate 70% means bounce rate is…', o: ['30%', '70%', '0%', '100%'], a: 0, e: 'Bounce = 1 − engagement.' },
        { q: 'utm_source tells GA4…', o: ['Where the visit came from, e.g. newsletter', 'Which product was bought', 'The visitor age', 'The session length'], a: 0, e: 'Medium = how, campaign = which.' },
        { q: 'GA4\'s default attribution model is…', o: ['Data-driven', 'First click', 'Linear', 'Time decay'], a: 0, e: 'Last click is still available.' }
      ] },
      { name: 'Analysis and privacy', qs: [
        { q: 'A path exploration shows…', o: ['What users do before or after an event', 'Only revenue', 'Campaign costs', 'Server logs'], a: 0, e: 'Useful to find unexpected journeys.' },
        { q: 'Thresholding means GA4…', o: ['Hides rows with very few users to protect privacy', 'Deletes old data', 'Counts only purchases', 'Samples every report'], a: 0, e: 'Use BigQuery for exact counts.' },
        { q: 'Consent Mode…', o: ['Adjusts and models data for visitors who decline cookies', 'Blocks all tracking', 'Sends emails', 'Replaces UTM tags'], a: 0, e: 'So totals are partly estimates.' },
        { q: 'GA4 shows 8% fewer purchases than the orders table for months. This is…', o: ['A normal gap from consent and blockers, if it stays stable', 'Proof GA4 is broken', 'Duplicate purchases', 'A UTM problem'], a: 0, e: 'Watch for sudden changes, not a stable gap.' },
        { q: 'The BigQuery export gives you…', o: ['Raw events you can query with SQL', 'Faster GA4 reports', 'A new data stream', 'More users'], a: 0, e: 'Free daily export for standard properties.' }
      ] }
    ],
    logic: [
      { s: '"Which channel brought the most buyers last month?"', o: ['Acquisition report with purchases / key events by session default channel group', 'Path exploration', 'Data stream settings', 'Realtime report'], a: 0, e: 'Acquisition + key events, and state the attribution model.' },
      { s: '"Our newsletter clicks show up as Direct."', o: ['Add UTM tags to the newsletter links', 'Turn off enhanced measurement', 'Create a new property', 'Increase session timeout'], a: 0, e: 'UTMs tell GA4 the source.' },
      { s: '"Where do people leave between cart and payment?"', o: ['Funnel exploration', 'Engagement rate', 'User-ID', 'Data retention'], a: 0, e: 'Step-by-step drop-off.' },
      { s: '"Revenue in GA4 doubled overnight, but orders did not."', o: ['Check for duplicate purchase events (transaction_id, thank-you page)', 'Celebrate', 'Change attribution model', 'Delete the property'], a: 0, e: 'Tracking errors before business conclusions.' },
      { s: '"I need every event of last year, joined with our orders table."', o: ['Query the GA4 BigQuery export with SQL', 'Free form exploration', 'Standard reports', 'Export a PDF'], a: 0, e: 'Raw events and joins live in BigQuery.' }
    ],
    task: {
      id: 'ga4-t1', from: 'Elena Rusu', role: 'CRM Manager', init: 'ER', time: 'Mon 10:05',
      title: 'Did the Black Friday email work?',
      brief: `Here is the GA4 data for sessions that came from our Black Friday email (utm_campaign=black_friday_2026). Give me the <b>engagement rate</b> and the <b>session conversion rate</b> (sessions with a purchase ÷ sessions), both in %.`,
      table: () => `<pre class="code">source / medium:        newsletter / email\ncampaign:               black_friday_2026\nsessions:               4,000\nengaged sessions:       2,600\nsessions with purchase:   180\npurchase revenue:      €21,600</pre>`,
      hints: ['Engagement rate = engaged sessions ÷ sessions.', 'Session conversion rate = sessions with a purchase ÷ sessions.', 'Multiply by 100 for %.'],
      solution: `engagement rate = 2,600 / 4,000 = 65%\nsession conversion rate = 180 / 4,000 = 4.5%\n(average order = €21,600 / 180 = €120)`,
      fields: [{ id: 'eng', label: 'Engagement rate (%)', a: 65, tol: 0.1 }, { id: 'conv', label: 'Session conversion rate (%)', a: 4.5, tol: 0.05 }],
      okMsg: 'Correct! 4.5% is a strong conversion for email. Open the model solution to compare.',
      badHint: 'Divide by all 4,000 sessions in both cases.'
    }
  },

  bigquery: {
    name: 'BigQuery', color: 'var(--bq)', tag: 't-bq', num: true, logicQ: 'Which BigQuery practice fits?',
    intro: 'Google\'s cloud data warehouse: SQL on billions of rows without managing a server. Learn how it is organised, how it is billed, how to keep queries cheap and fast, its SQL extras, and how to query the GA4 export. <b>Learn first:</b> <a href="#sql-theory">SQL for analysis</a>, Basic level.',
    lessons: [
      { id: 'bigquery-1', tier: 'Basic', title: 'What BigQuery is: projects, datasets and tables', sum: 'A serverless, column-based warehouse: how it is organised and how it differs from MySQL.',
        before: { k: 'datathink', i: 20, why: 'What a data warehouse is, compared with an operational database and a data lake, is explained once in Data thinking. This subject shows one warehouse in practice.' } },
      { id: 'bigquery-2', tier: 'Basic', title: 'Cost: how BigQuery bills queries, and how to keep them cheap', sum: 'On-demand pricing per data scanned, the free tier, dry runs and the habits that cut a bill by 90%.' },
      { id: 'bigquery-3', tier: 'Advanced', title: 'Partitioning and clustering', sum: 'Split a big table by date so queries read only the days they need, and sort it inside by the columns you filter most.' },
      { id: 'bigquery-4', tier: 'Advanced', title: 'BigQuery SQL extras: QUALIFY, SAFE_DIVIDE, dates, arrays and structs', sum: 'The Google SQL features you will use most, and the small differences from MySQL.' },
      { id: 'bigquery-5', tier: 'Advanced', title: 'Querying the GA4 export in BigQuery', sum: 'The events_ tables, nested event parameters, and the queries analysts write most often on web data.' }
    ],
    levels: [
      { name: 'Basics and cost', qs: [
        { q: 'BigQuery tables are named…', o: ['project.dataset.table', 'server.database.table', 'dataset only', 'file.csv'], a: 0, e: 'In backticks.' },
        { q: 'On-demand queries are billed by…', o: ['Data scanned', 'Rows returned', 'Query length', 'Number of users'], a: 0, e: 'Hence: fewer columns, partition filters.' },
        { q: 'Which is free?', o: ['The table preview', 'SELECT * LIMIT 10 on-demand', 'Every query', 'Nothing'], a: 0, e: 'Preview does not scan.' },
        { q: 'BigQuery stores data…', o: ['By column', 'By row like MySQL', 'In Excel files', 'In memory only'], a: 0, e: 'Only named columns are read.' },
        { q: 'The BigQuery sandbox lets you…', o: ['Practise for free without a credit card', 'Run unlimited paid queries', 'Install BigQuery locally', 'Edit GA4 settings'], a: 0, e: 'With limits on storage and features.' }
      ] },
      { name: 'Speed and structure', qs: [
        { q: 'Partitioning by date helps queries that…', o: ['Filter on that date column', 'Use SELECT *', 'Sort by name', 'Have no filter'], a: 0, e: 'Only matching partitions are read.' },
        { q: 'Clustering sorts data…', o: ['Inside partitions by up to 4 columns', 'Across projects', 'By row number', 'Alphabetically by table name'], a: 0, e: 'Helps filters on those columns.' },
        { q: 'events_* with _TABLE_SUFFIX is used for…', o: ['Querying several day-sharded tables at once', 'Partitioning', 'Deleting tables', 'Clustering'], a: 0, e: 'Typical for the GA4 export.' },
        { q: 'BigQuery has indexes like MySQL.', o: ['False: partitioning and clustering do that job', 'True', 'Only on Fridays', 'Only for GA4'], a: 0, e: 'No CREATE INDEX for normal tables.' },
        { q: 'require_partition_filter on a table…', o: ['Refuses queries without a filter on the partition column', 'Deletes old partitions', 'Speeds up inserts', 'Adds a column'], a: 0, e: 'A guard against scanning everything.' }
      ] },
      { name: 'GoogleSQL and GA4 data', qs: [
        { q: 'QUALIFY lets you…', o: ['Filter on a window function result directly', 'Rename a table', 'Unnest arrays', 'Set a budget'], a: 0, e: 'No CTE needed for top N.' },
        { q: 'SELECT * EXCEPT (email) returns…', o: ['All columns except email', 'Only email', 'Rows without email', 'An error'], a: 0, e: 'Handy for removing personal data.' },
        { q: 'DATE_TRUNC(order_date, MONTH) returns…', o: ['The first day of the month', 'The month name', 'The number of days', 'The year'], a: 0, e: 'Group by it for monthly totals.' },
        { q: 'In the GA4 export, event_params is…', o: ['An array of key/value records', 'A single text column', 'A separate table', 'Always empty'], a: 0, e: 'Read it with UNNEST.' },
        { q: 'GA4 interface and BigQuery export numbers differ slightly because…', o: ['The interface models and thresholds; the export is raw', 'BigQuery loses data', 'GA4 is always wrong', 'They never differ'], a: 0, e: 'Name the source of each number.' }
      ] }
    ],
    logic: [
      { s: '"Show me what is in this 3 TB table."', o: ['Use the table preview (free), not SELECT *', 'SELECT * LIMIT 100', 'Export it to Excel', 'Copy the table'], a: 0, e: 'Preview costs nothing.' },
      { s: '"Our daily revenue query scans the whole 5-year table every morning."', o: ['Partition the table by date and filter on it', 'Add LIMIT', 'Add ORDER BY', 'Run it at night'], a: 0, e: 'Read only the needed days.' },
      { s: '"Latest status per order, in one query, without a CTE."', o: ['QUALIFY ROW_NUMBER() … = 1', 'GROUP BY order_id', 'LIMIT 1', 'UNNEST'], a: 0, e: 'QUALIFY filters window results.' },
      { s: '"Each order row has a list of items; I need units per product."', o: ['UNNEST(items) then GROUP BY product', 'SELECT items', 'SAFE_DIVIDE', 'DATE_TRUNC'], a: 0, e: 'Arrays become rows first.' },
      { s: '"Page views per page for October from GA4, exact, no sampling."', o: ['Query the GA4 export: events_* with _TABLE_SUFFIX and UNNEST(event_params)', 'Standard GA4 report', 'Funnel exploration', 'Ask Google'], a: 0, e: 'Raw events in BigQuery.' }
    ],
    task: {
      id: 'bigquery-t1', from: 'Mihai Grosu', role: 'CEO', init: 'MG', time: 'Thu 16:20',
      title: 'Why is our BigQuery bill so high?',
      brief: `Finance flagged our BigQuery bill. The morning dashboard runs the query below <b>30 times a month</b>. The orders table is <b>3 TB</b>, partitioned by day over 1,000 days of equal size, and the query reads every column. Assume $6.25 per TiB and ignore the free tier (treat 1 TB as 1 TiB). Tell me <b>what it costs per month now</b>, and <b>what it would cost</b> if it read only the last 30 days and only 4 of the table's 20 equally sized columns.`,
      table: () => `<pre class="code">SELECT *\nFROM \`shopline.sales.orders\`\nORDER BY order_date DESC\nLIMIT 1000;</pre>`,
      hints: ['Now: every run scans all 3 TB. 30 runs a month.', 'Last 30 days: 30 of 1,000 days = 3% of the data. 4 of 20 columns = 20% of that.', 'Multiply TB scanned per month by $6.25.'],
      solution: `now:   3 TB × 30 runs = 90 TB × $6.25 = $562.50 per month\nbetter: 3 TB × 30/1,000 days × 4/20 columns = 0.018 TB per run\n       0.018 × 30 runs = 0.54 TB × $6.25 = $3.375 ≈ $3.38 per month`,
      fields: [{ id: 'now', label: 'Cost per month now ($)', a: 562.5, tol: 0.5 }, { id: 'after', label: 'Cost per month after the fix ($)', a: 3.375, tol: 0.02 }],
      okMsg: 'Correct! The same dashboard for under 1% of the cost. Open the model solution to compare.',
      badHint: 'LIMIT does not reduce what is scanned; only columns and partitions do.'
    }
  },

  excel: {
    status: 'live',
    name: 'Excel', color: 'var(--excel)', tag: 't-excel',
    intro: 'Work with Excel the way analysts do every day: clean tables, formulas, lookups, pivots and reports. The practice sheet holds Hristalic Corporation\'s October data on four sheets (Orders, Products, Customers, OrderItems) and calculates real formulas, nested functions included. <b>About the tools:</b> to simulate real work, Hristalic uses its own tools that work like Excel or Google Sheets: this practice sheet, and Spellsheet on the work laptop. They are not Microsoft Excel. The formulas you learn work the same way in Excel (Microsoft 365) and almost always in Google Sheets, so feel free to try them on your own laptop too.',
    levelsGuide: [
      ['Basic', 'From an empty sheet to a small summary: cells and ranges, data types, clean tables, formulas and references, SUM to MAX, sort and filter, formats, percentages, rounding, IF, AND/OR, COUNTIF to SUMIFS, text, dates, a first chart and reading errors.'],
      ['Advanced', 'What a mid-level analyst uses every week: Excel Tables, IFS and IFERROR, VLOOKUP, XLOOKUP and INDEX/MATCH, cleaning text, dates for reports, UNIQUE, FILTER and SORT, SUMPRODUCT, PivotTables, conditional formatting, dropdowns, report charts and checking your numbers.'],
      ['Expert', 'Reports and models others rely on: named ranges, LET and LAMBDA, array functions, multi-key lookups, Power Query, the data model and DAX measures, what-if analysis, forecasting, statistics, dashboards, a monthly report model and fast files.'],
      ['Bonus', 'Common Excel traps, each marked with its type: <b>Trap</b> (a formula that works but gives a wrong answer) and <b>Data issue</b> (messy data that breaks formulas). Bonus lessons do not count in your progress.']
    ],
    lessons: [
      { id: 'excel-cells', tier: 'Basic', title: "Workbook, sheet, cell and range", sum: "The parts of an Excel file, and how to name any cell or block of cells.",
        ahead: [["Your first formula", "excel-formula"]] },
      { id: 'excel-types', tier: 'Basic', title: "Types of data in a cell", sum: "Numbers, text, dates and TRUE/FALSE behave differently. How to see which one a cell really holds." },
      { id: 'excel-table', tier: 'Basic', title: "A sheet as a table", sum: "One header row, one row per record, no gaps: the shape that makes every formula, filter and pivot work.",
        before: { k: 'datathink', i: 1, why: "This lesson uses the idea of a table: rows, columns and what one row means. It is explained in Data thinking (about 10 minutes)." } },
      { id: 'excel-formula', tier: 'Basic', title: "Your first formula", sum: "Start with =, point to cells, use + − * / and brackets, and know the order Excel calculates in." },
      { id: 'excel-rel', tier: 'Basic', title: "Copying formulas: relative references", sum: "Write a formula once and copy it to thousands of rows. Why E2 becomes E3." },
      { id: 'excel-abs', tier: 'Basic', title: "Fixed references with the dollar sign", sum: "Lock a cell with $ so it does not move when the formula is copied: rates, targets and totals." },
      { id: 'excel-1', tier: 'Basic', title: "SUM, AVERAGE, COUNT, MIN and MAX", sum: "The five functions behind most quick answers: total, average, how many, smallest and largest." },
      { id: 'excel-sort', tier: 'Basic', title: "Sort and filter", sum: "Put rows in order and show only the rows you need, without changing the data.",
        ahead: [["A sheet as a table", "excel-table"]] },
      { id: 'excel-fmt', tier: 'Basic', title: "Number formats", sum: "Show money, percent and dates correctly, and know that a format changes the look, never the value." },
      { id: 'excel-pct', tier: 'Basic', title: "Percentages and change", sum: "Share of total, change from last month and margin: the three percentage formulas every report uses.",
        before: { k: 'datathink', i: 38, why: "This lesson uses shares and rates. What \"a part of which whole\" means is explained in Data thinking (about 10 minutes)." } },
      { id: 'excel-round', tier: 'Basic', title: "ROUND, ROUNDUP and ROUNDDOWN", sum: "Really change a number to fewer decimals, and know when to round and when to only format." },
      { id: 'excel-2', tier: 'Basic', title: "IF: one condition", sum: "Return one value when a test is TRUE and another when it is FALSE.",
        before: { k: 'datathink', i: 7, why: "IF gives one value when a condition is true and another when it is false. What conditions, true and false are is explained in Data thinking (about 10 minutes)." } },
      { id: 'excel-andor', tier: 'Basic', title: "AND, OR and NOT", sum: "Check two or more conditions at once inside IF.",
        before: { k: 'math', i: 3, why: "AND, OR and NOT follow Boolean logic. Truth tables are explained in Math (about 10 minutes)." } },
      { id: 'excel-countif', tier: 'Basic', title: "COUNTIF and SUMIF", sum: "Count and total only the rows that match one condition." },
      { id: 'excel-3', tier: 'Basic', title: "COUNTIFS, SUMIFS and AVERAGEIFS", sum: "Count, add up or average only the rows that pass several conditions at once." },
      { id: 'excel-text', tier: 'Basic', title: "Joining and cutting text", sum: "Build codes and labels with &, and take parts of text with LEFT, RIGHT, MID, LEN and TRIM." },
      { id: 'excel-dates', tier: 'Basic', title: "Dates as numbers", sum: "Why a date is a number, and how to get the year, the month and the days between two dates." },
      { id: 'excel-chart', tier: 'Basic', title: "Your first chart", sum: "Pick a column, line or pie chart for the question you are answering, and give it a clear title.",
        before: { k: 'dataviz', i: 1, why: "Which chart answers which question, for every chart type, is explained once in Data visualization (about 10 minutes). This lesson shows how to build the chart in Excel." } },
      { id: 'excel-errors', tier: 'Basic', title: "Reading formula errors", sum: "What #DIV/0!, #VALUE!, #NAME?, #REF! and #N/A mean, and how to fix each one." },
      { id: 'excel-tables', tier: 'Advanced', title: "Excel Tables", sum: "Turn a range into a named Table that grows by itself, and read formulas like Orders[Amount]." },
      { id: 'excel-ifs', tier: 'Advanced', title: "Several outcomes: nested IF and IFS", sum: "Put rows into three or more groups without a tangle of brackets." },
      { id: 'excel-iferror', tier: 'Advanced', title: "Catching errors: IFERROR and IFNA", sum: "Show a clear value instead of an error, and know when hiding an error is wrong." },
      { id: 'excel-vlookup', tier: 'Advanced', title: "VLOOKUP", sum: "Bring a value from another table by a key, like a product's price by its ID, and know its limits.",
        before: { k: 'datathink', i: 9, why: "A lookup matches rows by a key, like a product ID. What keys are and why they must be clean is explained in Data thinking (about 10 minutes)." } },
      { id: 'excel-xlookup', tier: 'Advanced', title: "XLOOKUP", sum: "The modern lookup: any direction, a built-in \"not found\" value, and no column numbers to break." },
      { id: 'excel-index', tier: 'Advanced', title: "INDEX and MATCH", sum: "The lookup that works in every Excel version: MATCH finds the position, INDEX returns the value." },
      { id: 'excel-bands', tier: 'Advanced', title: "Lookups in bands", sum: "Find the right band, price tier or discount for an amount with an approximate match." },
      { id: 'excel-clean', tier: 'Advanced', title: "Cleaning text", sum: "UPPER, LOWER, PROPER, SUBSTITUTE, FIND, SEARCH and TEXTSPLIT for messy exports.",
        before: { k: 'datathink', i: 12, why: "Cleaning text means making different forms of the same value equal. Why that matters is explained in Data thinking (about 10 minutes)." } },
      { id: 'excel-textfn', tier: 'Advanced', title: "Showing values as text: TEXT", sum: "Build labels like \"October 2026: 2,535 EUR\" with exactly the format you want." },
      { id: 'excel-datesrep', tier: 'Advanced', title: "Dates for reports", sum: "Month ends, a month later, weekdays, working days and age: EOMONTH, EDATE, WEEKDAY, NETWORKDAYS and DATEDIF." },
      { id: 'excel-unique', tier: 'Advanced', title: "Duplicates and UNIQUE", sum: "Find, count and remove duplicate rows, and list unique values with a formula.",
        before: { k: 'datathink', i: 11, why: "A duplicate is the same thing recorded twice. Why duplicates appear and how they distort totals is explained in Data thinking (about 10 minutes)." } },
      { id: 'excel-filter', tier: 'Advanced', title: "Results that spill: FILTER, SORT and SORTBY", sum: "Get a live list of the rows that match a rule, sorted, from one formula." },
      { id: 'excel-sumproduct', tier: 'Advanced', title: "SUMPRODUCT", sum: "Multiply row by row and add, with conditions SUMIFS cannot handle: revenue from quantity × price, weighted averages." },
      { id: 'excel-pivot', tier: 'Advanced', title: "PivotTables: the basics", sum: "Build a summary of revenue by city, category or month in a minute, and refresh it when data changes." },
      { id: 'excel-pivot2', tier: 'Advanced', title: "PivotTables for reports", sum: "Group dates by month, show % of total, add a calculated field, and filter with slicers." },
      { id: 'excel-cf', tier: 'Advanced', title: "Conditional formatting", sum: "Colour cells and whole rows by rules: late orders, top 10, values above target." },
      { id: 'excel-valid', tier: 'Advanced', title: "Dropdown lists and input checks", sum: "Use data validation so others can only type allowed values: dropdowns, number limits and dates." },
      { id: 'excel-chart2', tier: 'Advanced', title: "Charts for reports", sum: "Combine columns and a line, add a second axis, and put sparklines in a table." },
      { id: 'excel-check', tier: 'Advanced', title: "Checking your own numbers", sum: "Trace where a number comes from, step through a formula, and match totals with the source before you send.",
        before: { k: 'datathink', i: 34, why: "Checking work block by block is a general method. It is explained in Data thinking (about 10 minutes)." } },
      { id: 'excel-names', tier: 'Expert', title: "Named ranges", sum: "Give a cell or range a name like VAT_rate, so formulas read like sentences and inputs live in one place." },
      { id: 'excel-let', tier: 'Expert', title: "LET: naming steps inside a formula", sum: "Write long formulas once, readable and faster, by naming each step." },
      { id: 'excel-lambda', tier: 'Expert', title: "LAMBDA: your own functions", sum: "Save a calculation such as margin % as your own function and reuse it everywhere." },
      { id: 'excel-arrays', tier: 'Expert', title: "Reshaping with array functions", sum: "SEQUENCE, CHOOSECOLS, TAKE, DROP, VSTACK and HSTACK: build whole report blocks from one formula." },
      { id: 'excel-2key', tier: 'Expert', title: "Lookups with two or more keys", sum: "Find a value by product and month, or by two columns at once." },
      { id: 'excel-pq1', tier: 'Expert', title: "Power Query: import and clean", sum: "Load a CSV, fix types, trim and split columns as saved steps that rerun with one click." },
      { id: 'excel-pq2', tier: 'Expert', title: "Power Query: merge and append", sum: "Join two tables (like SQL JOIN) and stack monthly files (like UNION) without formulas." },
      { id: 'excel-pq3', tier: 'Expert', title: "Power Query: unpivot and group", sum: "Turn a wide report back into a table, and total by group before loading." },
      { id: 'excel-model', tier: 'Expert', title: "Data model: relationships", sum: "Connect Orders, Products and Customers without VLOOKUP, like keys in SQL.",
        before: { k: 'datathink', i: 21, why: "A data model is a star schema: facts in the middle, descriptions around them. It is explained in Data thinking (about 10 minutes)." } },
      { id: 'excel-dax', tier: 'Expert', title: "Measures with DAX", sum: "Write a measure for revenue, delivered revenue and last month with CALCULATE." },
      { id: 'excel-whatif', tier: 'Expert', title: "What-if analysis", sum: "Goal Seek, data tables and scenarios answer \"what would it take?\" and \"what if?\"." },
      { id: 'excel-forecast', tier: 'Expert', title: "Forecasting", sum: "Moving averages, TREND and FORECAST.LINEAR, and the Forecast Sheet, with their limits.",
        before: { k: 'math', i: 2, why: "A forecast here is a trend line. What a trend line and correlation are is explained in Math (about 10 minutes)." } },
      { id: 'excel-stats', tier: 'Expert', title: "Statistics in Excel", sum: "MEDIAN, STDEV, PERCENTILE, QUARTILE and CORREL, and how to read them correctly.",
        before: { k: 'math', i: 0, why: "This lesson uses the mean, median and standard deviation. They are explained in Math (about 10 minutes)." } },
      { id: 'excel-dash', tier: 'Expert', title: "Building a dashboard", sum: "Lay out KPIs, charts and slicers on one page a manager can read in a minute.",
        before: { k: 'datathink', i: 39, why: "A dashboard shows KPIs. What makes a good metric or KPI is explained in Data thinking (about 10 minutes)." } },
      { id: 'excel-report', tier: 'Expert', title: "A monthly report model", sum: "Split inputs, data, calculations and outputs; protect sheets; document the file so others can run it." },
      { id: 'excel-speed', tier: 'Expert', title: "Big files and slow formulas", sum: "Why files get slow (whole columns, OFFSET, INDIRECT, repeated lookups) and how to fix them." },
      { id: 'excel-trap-textnum', tier: 'Bonus', kind: "Data issue", title: "Numbers stored as text do not add up", sum: "A pasted amount sits on the left, SUM skips it, and the total is silently too small.",
        before: { k: 'excel', i: 1, why: "This trap is about data types in cells, from Excel Basic." } },
      { id: 'excel-trap-textdate', tier: 'Bonus', kind: "Data issue", title: "Dates read as text, or day and month swapped", sum: "21/10/2026 stays text, and 03/10/2026 becomes 10 March: one export, two silent problems.",
        before: { k: 'excel', i: 16, why: "This trap is about dates as numbers, from Excel Basic." } },
      { id: 'excel-trap-zeros', tier: 'Bonus', kind: "Data issue", title: "Leading zeros lost in IDs and phone numbers", sum: "Excel turns 0721 into 721 and long card numbers into 1.23E+15. Keep codes as text.",
        before: { k: 'excel', i: 1, why: "This trap is about data types in cells, from Excel Basic." } },
      { id: 'excel-trap-spaces', tier: 'Bonus', kind: "Data issue", title: "Hidden spaces break lookups and counts", sum: "\"Balti \" is not \"Balti\". An invisible space makes COUNTIF miss rows and XLOOKUP return #N/A.",
        before: { k: 'excel', i: 23, why: "This trap is about lookups, from Excel Advanced." } },
      { id: 'excel-trap-vlcol', tier: 'Bonus', kind: "Trap", title: "VLOOKUP returns the wrong column after a column is inserted", sum: "The column number is a fixed count. Insert a column and VLOOKUP quietly returns a different field.",
        before: { k: 'excel', i: 22, why: "This trap is about VLOOKUP, from Excel Advanced." } },
      { id: 'excel-trap-hidden', tier: 'Bonus', kind: "Trap", title: "SUM still counts rows hidden by a filter", sum: "You filter to Balti and the total at the bottom still shows all cities. Use SUBTOTAL or AGGREGATE.",
        before: { k: 'excel', i: 7, why: "This trap is about sort and filter, from Excel Basic." } },
      { id: 'excel-trap-avgavg', tier: 'Bonus', kind: "Trap", title: "The average of averages", sum: "Averaging city averages gives a different answer from the real average order, because cities have different numbers of orders.",
        before: { k: 'excel', i: 6, why: "This trap is about AVERAGE, from Excel Basic." } },
      { id: 'excel-trap-merged', tier: 'Bonus', kind: "Trap", title: "Merged cells break sort, filter and copy", sum: "A merged title or merged group cells stop sorting, confuse filters and make copy-paste fail.",
        before: { k: 'excel', i: 7, why: "This trap is about sort and filter, from Excel Basic." } },
      { id: 'excel-trap-float', tier: 'Bonus', kind: "Trap", title: "0.1 + 0.2 is not exactly 0.3", sum: "Computers store some decimals approximately, so an equality test can fail. Round before comparing.",
        before: { k: 'excel', i: 10, why: "This trap is about rounding, from Excel Basic." } },
      { id: 'excel-trap-stalepivot', tier: 'Bonus', kind: "Trap", title: "A pivot that was not refreshed", sum: "The data changed, the PivotTable did not. The report goes out with last week's numbers.",
        before: { k: 'excel', i: 32, why: "This trap is about PivotTables, from Excel Advanced." } },
      { id: 'excel-trap-pastevalues', tier: 'Bonus', kind: "Trap", title: "Pasted values that should have been formulas, and the reverse", sum: "A total typed or pasted as a value never updates; a formula pasted into another file points to the wrong place.",
        before: { k: 'excel', i: 4, why: "This trap is about formulas and references, from Excel Basic." } },
      { id: 'excel-trap-slowcol', tier: 'Bonus', kind: "Trap", title: "Whole-column formulas that make a file slow", sum: "E:E looks convenient, but in thousands of formulas it means billions of checked cells.",
        before: { k: 'excel', i: 19, why: "This trap is about Excel Tables, from Excel Advanced." } }
    ],
    levels: [
      { name: 'Basics', qs: [
        { q: 'Every formula starts with…', o: ['=', '#', '$', '@'], a: 0, e: 'The equals sign tells Excel this is a formula.' },
        { q: 'Average of E2:E13:', o: ['=AVERAGE(E2:E13)', '=AVG(E2:E13)', '=MEAN(E2:E13)', '=SUM(E2:E13)/2'], a: 0, e: 'In Excel it is AVERAGE (AVG is SQL).' },
        { q: 'Highest amount in E2:E13:', o: ['=MAX(E2:E13)', '=TOP(E2:E13)', '=HIGH(E2:E13)', '=LARGE(E2:E13)'], a: 0, e: 'MAX returns the largest value (LARGE needs a second argument).' },
        { q: 'You copy =E2*2 from G2 down to G3. G3 now holds…', o: ['=E3*2', '=E2*2', '=E3*3', '=F2*2'], a: 0, e: 'Relative references shift when copied.' },
        { q: 'Which cell is in column C, row 5?', o: ['C5', '5C', 'R5C3', 'C:5'], a: 0, e: 'Column letter, then row number.' }
      ] },
      { name: 'Conditions', qs: [
        { q: 'Total of delivered orders only:', o: ['=SUMIF(F2:F13,"Delivered",E2:E13)', '=SUM(F2:F13="Delivered")', '=SUMIF(E2:E13,F2:F13)', '=IF(F2:F13,"Delivered")'], a: 0, e: 'SUMIF(range, criteria, sum_range).' },
        { q: 'How many orders came from Chisinau?', o: ['=COUNTIF(C2:C13,"Chisinau")', '=COUNT(C2:C13,"Chisinau")', '=SUMIF(C2:C13,"Chisinau")', '=LOOKUP("Chisinau",C2:C13)'], a: 0, e: 'COUNTIF counts cells that match.' },
        { q: '$E$2 in a formula means…', o: ['A fixed cell that does not move when copied', 'A currency cell', 'A hidden cell', 'Cell E2 on every sheet'], a: 0, e: 'Dollar signs make an absolute reference.' },
        { q: 'Flag "Late" if B2 is after the deadline in H1:', o: ['=IF(B2>$H$1,"Late","")', '=IF(B2>H1;"Late")', '=LATE(B2,H1)', '=IF($B$2>H1,"Late","")'], a: 0, e: 'Lock the deadline cell with $ so it stays fixed when copied down.' },
        { q: 'Combine two tests that must both be true inside IF:', o: ['AND(test1, test2)', 'test1 & test2', 'PLUS(test1, test2)', 'BOTH(test1, test2)'], a: 0, e: 'AND returns TRUE only if every test is true.' }
      ] },
      { name: 'Lookups and reports', qs: [
        { q: 'Find a customer\'s email by ID in another table:', o: ['XLOOKUP', 'SUMIFS', 'COUNTIF', 'CONCAT'], a: 0, e: 'XLOOKUP (or VLOOKUP) fetches a value by a key.' },
        { q: 'Show "Not found" instead of #N/A:', o: ['=IFERROR(XLOOKUP(…),"Not found")', '=ISBLANK(XLOOKUP(…))', '=IF(#N/A,"Not found")', '=ERROR.TYPE(XLOOKUP(…))'], a: 0, e: 'IFERROR replaces an error with your value.' },
        { q: 'Revenue by city and category for a meeting, fast, no formulas:', o: ['PivotTable', 'Conditional formatting', 'Data validation', 'Freeze panes'], a: 0, e: 'A PivotTable summarises by any fields in seconds.' },
        { q: 'Join first name (A2) and last name (B2) with a space:', o: ['=A2&" "&B2', '=A2+B2', '=SUM(A2,B2)', '=A2" "B2'], a: 0, e: '& joins text.' },
        { q: 'VLOOKUP with FALSE as the last argument means…', o: ['Exact match only', 'Approximate match', 'Search right to left', 'Ignore case'], a: 0, e: 'FALSE (or 0) asks for an exact match.' }
      ] },
      { name: "Clean data and dynamic arrays", qs: [
        { q: "Remove extra spaces from \" Balti  \":", o: ["=TRIM(A2)", "=CLEAN(A2)", "=LEN(A2)", "=PROPER(A2)"], a: 0, e: "TRIM removes leading, trailing and double spaces." },
        { q: "List each city once, in a list that grows by itself:", o: ["=UNIQUE(C2:C13)", "=DISTINCT(C2:C13)", "=COUNTIF(C2:C13,C2)", "=SORT(C2:C13)"], a: 0, e: "UNIQUE spills the distinct values." },
        { q: "All Delivered orders, as a live table:", o: ["=FILTER(A2:G13,F2:F13=\"Delivered\")", "=SUMIF(F2:F13,\"Delivered\")", "=VLOOKUP(\"Delivered\",A2:G13,6,0)", "=IF(F2:F13=\"Delivered\")"], a: 0, e: "FILTER returns every row that passes the test." },
        { q: "A formula shows #SPILL!. Most likely…", o: ["Cells below or to the right are not empty", "The data is wrong", "The file is too big", "A name is missing"], a: 0, e: "Clear the cells in the spill range." },
        { q: "Revenue of Delivered Electronics with one formula, no helper column:", o: ["=SUMPRODUCT((D2:D13=\"Electronics\")*(F2:F13=\"Delivered\")*E2:E13)", "=SUM(D2:D13=\"Electronics\")", "=PRODUCT(E2:E13)", "=COUNTIFS(D2:D13,\"Electronics\")"], a: 0, e: "Each test gives 1 or 0; multiply and add." }
      ] },
      { name: "Models and power tools", qs: [
        { q: "=SUM(Amounts)*(1+VAT_rate) uses…", o: ["Named ranges", "Structured references", "Macros", "Power Query"], a: 0, e: "Names make formulas read like sentences." },
        { q: "LET is used to…", o: ["Name steps inside one formula so each is calculated once", "Lock a cell", "Create a sheet", "Run a macro"], a: 0, e: "Readable and faster." },
        { q: "A monthly CSV needs the same cleaning steps every time. Use…", o: ["Power Query with Refresh", "Retype the formulas", "A new file each month", "Conditional formatting"], a: 0, e: "Applied Steps repeat on Refresh." },
        { q: "A report with one column per month must become one row per city per month:", o: ["Unpivot in Power Query", "TRANSPOSE", "Merge", "Remove duplicates"], a: 0, e: "Long tables feed pivots and charts." },
        { q: "A DAX measure such as Revenue := SUM(Orders[Amount]) is calculated…", o: ["For whatever the pivot or slicer currently shows", "Once per row", "Only once at load", "Only in Power Query"], a: 0, e: "Measures follow the filter context." }
      ] }
    ],
    logic: [
      { s: '"What was Balti\'s total revenue?"', o: ['SUMIF', 'COUNTIF', 'AVERAGE', 'MAX'], a: 0, e: 'One total with one condition (city) is SUMIF.' },
      { s: '"Mark every order over €300 as priority."', o: ['IF', 'SUMIFS', 'XLOOKUP', 'COUNTA'], a: 0, e: 'A label per row based on a test is IF.' },
      { s: '"Pull each product\'s price from the price list using its code."', o: ['XLOOKUP', 'SUMIF', 'IF', 'PivotTable'], a: 0, e: 'Fetch a value by a key from another table.' },
      { s: '"How many orders were returned?"', o: ['COUNTIF', 'SUM', 'AVERAGEIF', 'MIN'], a: 0, e: 'Counting rows that match a condition.' },
      { s: '"I need revenue per city per month in one table for the meeting."', o: ['PivotTable', 'IF', 'COUNT', 'Sort A to Z'], a: 0, e: 'Two dimensions at once is a PivotTable job.' },
      { s: "\"The price list is on another sheet and the code column is to the right of the price.\"", o: ["XLOOKUP (or INDEX/MATCH)", "VLOOKUP", "SUMIF", "PivotTable"], a: 0, e: "VLOOKUP cannot look to the left." },
      { s: "\"Give me a list of delivered orders over €300 that updates when the data changes.\"", o: ["FILTER", "Sort A to Z by hand", "COUNTIFS", "A chart"], a: 0, e: "A live list of rows that pass tests." },
      { s: "\"Every month the bank export arrives with the same mess: spaces, text numbers, junk rows.\"", o: ["Power Query", "Fix by hand each month", "Conditional formatting", "Data validation"], a: 0, e: "Record the steps once, Refresh next month." },
      { s: "\"What revenue do we need per order to reach the target with 50 orders?\"", o: ["Goal Seek", "XLOOKUP", "Remove duplicates", "Sort"], a: 0, e: "Goal Seek changes one input until the output hits the target." },
      { s: "\"Revenue by city and category, with a slicer for status, for many tables linked by keys.\"", o: ["Data model with relationships and DAX measures", "Twenty SUMIFS", "VLOOKUP chains", "A macro"], a: 0, e: "Relationships replace lookups; measures follow slicers." }
    ],
    task: {
      id: 'excel-t1', from: 'Ion Bivol', role: 'Category Manager', init: 'IB', time: 'Tue 14:40',
      title: 'What did Electronics really earn?',
      brief: `Hey, quick one. The dashboard says Electronics made over €1,900 in October, but I think it counts returns. Can you get me the figure for <b>Electronics, Delivered orders only</b>? Please write it as a formula so I can reuse it next month.`,
      hints: ['You need one total with two conditions.', 'Category is in column D, status in column F, amounts in column E.', 'SUMIFS(sum_range, criteria_range1, criteria1, criteria_range2, criteria2)'],
      solution: '=SUMIFS(E2:E13,D2:D13,"Electronics",F2:F13,"Delivered")',
      expect: 1640
    },
    moreTasks: [
      { id: 'excel-t2', from: 'Ana Rotaru', role: 'Head of Sales', init: 'AR', time: 'Wed 09:40',
        title: 'Average delivered order in Chisinau',
        brief: `For the Chisinau store review I need the <b>average value of a Delivered order in Chisinau</b> in October. Returned and cancelled orders must not pull the average down. One formula please, two decimals is fine.`,
        hints: ['An average with two conditions: city and status.', 'AVERAGEIFS(average_range, criteria_range1, criteria1, criteria_range2, criteria2)', 'City is in column C, status in F, amounts in E.'],
        solution: '=AVERAGEIFS(E2:E13,C2:C13,"Chisinau",F2:F13,"Delivered")   → 226.67',
        expect: 226.6667, tol: 0.01,
        okMsg: 'Correct! About €226.67: (420 + 150 + 110) / 3. The two Chisinau returns are left out.',
        badHint: 'Check that both conditions are there: Chisinau and Delivered. The answer is about 226.67.' },
      { id: 'excel-t3', from: 'Diana Munteanu', role: 'Analytics Lead', init: 'DM', time: 'Fri 17:05', level: 'Mid',
        title: 'How far are we from target?',
        brief: `Management sets the October target <b>without VAT</b>. The sheet has the names <code>Target</code> (the target) and <code>VAT_rate</code> (0.2), and amounts include VAT. How far is <b>Delivered revenue without VAT</b> from the target? Use the names, not typed numbers, so the formula still works when VAT or the target change. LET is welcome.`,
        hints: ['Delivered revenue: SUMIFS on the Status column.', 'Without VAT: divide by (1 + VAT_rate).', 'Gap = Target − net revenue. LET(net, …, Target − net) keeps it readable.'],
        solution: '=LET(net, SUMIFS(E2:E13,F2:F13,"Delivered")/(1+VAT_rate), Target-net)   → 708.33',
        expect: 708.3333, tol: 0.01,
        okMsg: 'Correct! Delivered revenue is €2,150 with VAT, €1,791.67 without, so we are €708.33 short of the €2,500 target.',
        badHint: 'Divide delivered revenue by (1 + VAT_rate) before subtracting it from Target. The gap is positive.' },
      { id: 'excel-t4', from: 'Ion Bivol', role: 'Category Manager', init: 'IB', time: 'Mon 13:10',
        title: 'How many big orders did we deliver?',
        brief: `Quick question: how many <b>Delivered</b> orders in October were <b>over €100</b>? I want to see how often customers buy big. One formula please, so it updates when the data changes.`,
        hints: ['You are counting rows with two conditions: COUNTIFS.', 'Status is in column F, amounts are in column E.', 'A "bigger than" condition is written as text: ">100".'],
        solution: '=COUNTIFS(F2:F13,"Delivered",E2:E13,">100")   → 6',
        expect: 6,
        okMsg: 'Correct! 6 of the 9 delivered orders were over €100. Ion can reuse the formula next month.',
        badHint: 'Check both conditions: Delivered in column F and ">100" in column E. The answer is a count of orders.' },
      { id: 'excel-t5', from: 'Ana Rotaru', role: 'Head of Sales', init: 'AR', time: 'Wed 15:20', level: 'Mid',
        title: 'Are returns a problem in Chisinau?',
        brief: `I have a feeling that Chisinau has a lot of returns. What <b>share of Chisinau's order value</b> in October was <b>Returned</b>? Count all Chisinau orders in the total. Write the result as a share (0.25 means 25%); you can format the cell as % if you like.`,
        hints: ['The share is a part divided by a whole: returned value / all value, both for Chisinau.', 'Part: SUMIFS on City (column C) = "Chisinau" and Status (column F) = "Returned".', 'Whole: SUMIFS on City only. Divide the first by the second.'],
        solution: '=SUMIFS(E2:E13,C2:C13,"Chisinau",F2:F13,"Returned")/SUMIFS(E2:E13,C2:C13,"Chisinau")   → 0.3333 (33.3%)',
        expect: 0.33333, tol: 0.001,
        okMsg: 'Correct! €340 of Chisinau\'s €1,020 was returned: a third of the value. Ana was right to ask.',
        badHint: 'Divide the returned Chisinau value by ALL Chisinau value (every status). Give a share like 0.25, not 25.' },
      { id: 'excel-t6', from: 'Ion Bivol', role: 'Category Manager', init: 'IB', time: 'Thu 16:05', level: 'Challenge',
        title: 'What did the smart watch really earn?',
        brief: `I need the <b>revenue from the Smart watch (product P03)</b> in October, counting <b>only Delivered orders</b>. The product lines are on the <b>OrderItems</b> sheet (quantity and unit price), but the status is on the <b>Orders</b> sheet. One formula, please: I don't want an extra helper column in the file.`,
        hints: ['Revenue of a line = Qty × UnitPrice (OrderItems columns C and D).', 'SUMPRODUCT can multiply the lines and add them, with conditions written as (range = value).', 'The status of each line comes from Orders: XLOOKUP(OrderItems!A2:A20, Orders!A2:A13, Orders!F2:F13) gives one status per line.'],
        solution: '=SUMPRODUCT(OrderItems!C2:C20*OrderItems!D2:D20*(OrderItems!B2:B20="P03")*(XLOOKUP(OrderItems!A2:A20,Orders!A2:A13,Orders!F2:F13)="Delivered"))   → 780',
        expect: 780,
        okMsg: 'Correct! €780: 3 watches in orders 1001 and 1007. The watch in order 1009 was returned, so it does not count.',
        badHint: 'Did you leave out the returned order 1009? Each line needs its order\'s status from the Orders sheet.' }
    ]
  },
  vba: {
    name: 'Excel VBA', color: 'var(--excel)', tag: 't-excel', num: true, logicQ: 'Which tool or VBA feature fits?',
    intro: 'Automate Excel with macros: record and clean code, loop over rows, react to clicks and changes, combine files, build and send reports. VBA cannot run in a browser, so Try it asks you to predict what a macro does, and you can paste every example into Excel (Alt+F11). <b>Learn first:</b> the Basic level of <a href="#excel-theory">Excel</a>.',
    levelsGuide: [
      ['Basic', 'Your first macros: what VBA is for, recording, the editor, workbooks, sheets and cells, variables, If and Select Case, loops, finding the last row, and messages and input boxes.'],
      ['Advanced', 'Macros colleagues can use: sheets and workbooks, cleaning data, debugging and error handling, your own functions, arrays, events and buttons, UserForms, and fast, reliable code.'],
      ['Expert', 'Automation at scale: dictionaries, combining files from a folder, automated pivots and reports, PDF and email, reading a database, and macros a team can maintain.'],
      ['Bonus', 'Common VBA traps, each marked with its type: <b>Trap</b> (code that runs but does damage or never ends) and <b>Data issue</b> (dates and numbers that arrive as the wrong type). Bonus lessons do not count in your progress.']
    ],
    lessons: [
      { id: 'vba-what', tier: 'Basic', title: "What VBA and macros are", sum: "When a macro helps, when a formula or Power Query is better, and why files become .xlsm." },
      { id: 'vba-record', tier: 'Basic', title: "Recording a macro", sum: "Record a few steps, run them again, and read the code Excel wrote." },
      { id: 'vba-editor', tier: 'Basic', title: "The VBA editor", sum: "Open it, add a module, write a Sub, and run it step by step." },
      { id: 'vba-objects', tier: 'Basic', title: "Workbooks, sheets, ranges and cells", sum: "Point to the right place: Worksheets(\"Orders\").Range(\"B2\") and Cells(2, 5).",
        before: { k: 'excel', i: 0, why: "VBA uses the same workbooks, sheets, cells and ranges as Excel. They are explained in Excel Basic (about 10 minutes)." } },
      { id: 'vba-vars', tier: 'Basic', title: "Variables and types", sum: "Store values with Dim, and pick String, Long, Double, Date or Boolean." },
      { id: 'vba-if', tier: 'Basic', title: "Decisions: If and Select Case", sum: "Do something only when a condition is true, like IF in a formula.",
        before: { k: 'excel', i: 11, why: "VBA's If works like the IF function. IF is explained in Excel Basic (about 10 minutes)." } },
      { id: 'vba-loops', tier: 'Basic', title: "Loops: For, For Each and Do While", sum: "Go through every row of a sheet and act on each one." },
      { id: 'vba-lastrow', tier: 'Basic', title: "Finding the last row", sum: "Make a macro work for 50 rows or 50,000 rows without changing the code." },
      { id: 'vba-msgbox', tier: 'Basic', title: "Talking to the user: MsgBox and InputBox", sum: "Show a message, ask Yes or No, and ask for a value such as a month before the macro runs." },
      { id: 'vba-sheets', tier: 'Advanced', title: "Sheets and workbooks: add, copy, open, close", sum: "Create one sheet per city, copy sheets, and work with a second workbook safely." },
      { id: 'vba-clean', tier: 'Advanced', title: "Cleaning data with VBA", sum: "Trim, fix case, split text, convert numbers and delete unwanted rows in one run." },
      { id: 'vba-debug', tier: 'Advanced', title: "Debugging and handling errors", sum: "Find why a macro stops or gives a wrong number, and stop it from crashing in front of users." },
      { id: 'vba-udf', tier: 'Advanced', title: "Your own functions (UDFs)", sum: "Write a Function in VBA and use it in cells like =SUM." },
      { id: 'vba-arrays', tier: 'Advanced', title: "Arrays: read once, work in memory, write once", sum: "Load a whole range into memory, process it fast, and write the result back in one step." },
      { id: 'vba-events', tier: 'Advanced', title: "Events and buttons: run code automatically", sum: "Run a macro when the file opens, when a cell changes, or when someone clicks a button." },
      { id: 'vba-forms', tier: 'Advanced', title: "UserForms: a small data-entry window", sum: "Build a form with text boxes and a dropdown, check the input, and add a row to a table." },
      { id: 'vba-fast', tier: 'Advanced', title: "Fast and reliable macros", sum: "Turn off screen updating and recalculation while working, and always turn them back on." },
      { id: 'vba-dict', tier: 'Expert', title: "Dictionaries: totals and lookups by key", sum: "Group and count by any key in one pass, like a PivotTable or GROUP BY in code." },
      { id: 'vba-folder', tier: 'Expert', title: "Working with files and folders", sum: "Combine every file in a folder, let the user pick the folder, and handle missing files." },
      { id: 'vba-pivot', tier: 'Expert', title: "Automating reports: pivots, charts and refresh", sum: "Refresh data, change PivotTable filters and build the same report every month with one click.",
        before: { k: 'excel', i: 32, why: "This lesson automates PivotTables. How PivotTables work is explained in Excel Advanced (about 15 minutes)." } },
      { id: 'vba-export', tier: 'Expert', title: "Export to PDF and send by email", sum: "Save a report as PDF or a values-only copy, one per city, and prepare emails in Outlook." },
      { id: 'vba-sql', tier: 'Expert', title: "Reading a database from Excel", sum: "Run a SQL query from VBA and paste the result into a sheet, with no password in the code.",
        before: { k: 'sql', i: 6, why: "This lesson runs SQL queries from Excel. SELECT and FROM are explained in SQL for analysis (about 10 minutes)." } },
      { id: 'vba-maintain', tier: 'Expert', title: "Macros others can trust and maintain", sum: "Structure, settings sheets, logging, add-ins, security and when to move beyond VBA." },
      { id: 'vba-trap-select', tier: 'Bonus', kind: "Trap", title: "Trap: Select, Activate and the active sheet", sum: "The macro works when you run it, and writes into the wrong sheet when a colleague does." },
      { id: 'vba-trap-undo', tier: 'Bonus', kind: "Trap", title: "Trap: no Undo after a macro", sum: "Ctrl+Z does nothing after a macro runs. Plan for that before it deletes or overwrites anything." },
      { id: 'vba-trap-loop', tier: 'Bonus', kind: "Trap", title: "Trap: a loop that never ends", sum: "Excel freezes because a loop never stops. How to break out, and how to prevent it." },
      { id: 'vba-trap-dates', tier: 'Bonus', kind: "Data issue", title: "Data issue: dates and numbers stored as text", sum: "VBA writes 03/10/2026 as 10 March, or numbers land as text. Convert explicitly." }
    ],
    levels: [
      { name: "Macro basics", qs: [
        { q: "A workbook with macros must be saved as…", o: [".xlsm", ".xlsx", ".csv", ".txt"], a: 0, e: "The m means macro-enabled." },
        { q: "Cells(4, 3) is the cell…", o: ["C4", "D3", "C3", "D4"], a: 0, e: "Row 4, column 3 (C)." },
        { q: "Which type for a row number?", o: ["Long", "Integer", "String", "Boolean"], a: 0, e: "Integer stops at 32,767." },
        { q: "Assigning a sheet to a variable needs…", o: ["Set ws = Worksheets(\"Orders\")", "ws = Worksheets(\"Orders\")", "Dim ws = \"Orders\"", "Let ws = Orders"], a: 0, e: "Objects use Set." },
        { q: "The user presses Cancel on an InputBox. It returns…", o: ["\"\"", "0", "False", "Nothing happens"], a: 0, e: "Check If x = \"\" Then Exit Sub." }
      ] },
      { name: "Loops, events and errors", qs: [
        { q: "Deleting rows in a loop, you count…", o: ["From the last row up to 2 (Step -1)", "From 2 down", "Randomly", "Only even rows"], a: 0, e: "Bottom-up keeps the row numbers stable." },
        { q: "The last filled row of column A:", o: ["Cells(Rows.Count, \"A\").End(xlUp).Row", "Range(\"A1\").Row", "Rows.Count", "ActiveCell.Row"], a: 0, e: "Jump up from the bottom." },
        { q: "Worksheet_Change code goes in…", o: ["That sheet's module", "A normal module", "A UserForm", "PERSONAL.XLSB"], a: 0, e: "Double-click the sheet in the Project Explorer." },
        { q: "On Error GoTo Fail needs which line before Fail:?", o: ["Exit Sub", "End If", "Next", "Loop"], a: 0, e: "So the handler runs only after an error." },
        { q: "A range read into an array with .Value starts at index…", o: ["1", "0", "-1", "2"], a: 0, e: "Range arrays are 1-based." }
      ] },
      { name: "Automation at scale", qs: [
        { q: "Totals per customer over 300,000 rows, fastest:", o: ["Array + Dictionary", "SUMIF in each row via VBA", "Select each cell", "A MsgBox per row"], a: 0, e: "One pass, instant lookups." },
        { q: "Dir() without arguments returns…", o: ["The next matching file, or \"\" at the end", "The first file again", "The folder", "An error"], a: 0, e: "Call it at the end of each pass." },
        { q: "While testing an email macro use…", o: [".Display", ".Send", ".Delete", ".Quit"], a: 0, e: "Nothing leaves until a person checks it." },
        { q: "A database password belongs…", o: ["Outside the code: DSN, Windows login or asked at run time", "In a comment", "In a hidden sheet", "In the module name"], a: 0, e: "Code is easy to read." },
        { q: "A team macro installed once, with a ribbon button:", o: ["An .xlam add-in", "PERSONAL.XLSB", "A .bas email", "A .csv file"], a: 0, e: "PERSONAL.XLSB is only on your computer." }
      ] }
    ],
    logic: [
      { s: "\"Every Monday I delete the same 3 columns, format the header and save a PDF.\"", o: ["A VBA macro (record it, then clean it)", "A formula", "Power Query", "A PivotTable"], a: 0, e: "Repeated actions are VBA's job." },
      { s: "\"Make one sheet for each city from the Orders sheet.\"", o: ["A loop over the cities that adds a sheet and copies the rows", "Conditional formatting", "XLOOKUP", "A chart"], a: 0, e: "Creating sheets is an action." },
      { s: "\"Twelve branch files arrive in one folder; combine them and note which file each row came from.\"", o: ["Dir loop: open, copy, close, write the file name", "Copy and paste by hand", "A UDF", "Data validation"], a: 0, e: "Or Power Query From Folder if no other actions are needed." },
      { s: "\"Stamp the time whenever someone changes an order's status.\"", o: ["A Worksheet_Change event with EnableEvents off while writing", "A button", "A formula with NOW()", "Debug.Print"], a: 0, e: "NOW() would change on every recalculation." },
      { s: "\"The macro takes 4 minutes on 80,000 rows.\"", o: ["Read into an array, work in memory, write once; turn off ScreenUpdating", "Add more MsgBox", "Use Select before each cell", "Split it into 80,000 macros"], a: 0, e: "Fewer calls to the sheet." },
      { s: "\"A rule for delivery fees should work in cells like a normal function, using a loop over text.\"", o: ["A UDF (Function in a module)", "A Sub with a button", "A PivotTable", "A UserForm"], a: 0, e: "If no VBA features are needed, LAMBDA works too." },
      { s: "\"Total spend per customer, and flag duplicate order IDs, on a 300,000-row export.\"", o: ["Array + Scripting.Dictionary", "COUNTIF in every row", "Sort by hand", "A chart"], a: 0, e: "Keys found instantly." },
      { s: "\"Send each regional manager their PDF report every month.\"", o: ["ExportAsFixedFormat per region + Outlook draft with .Display", ".Send in a loop without checks", "Copy into emails by hand", "A Worksheet_Change event"], a: 0, e: "Prepare drafts; a person checks and sends." }
    ],
    task: {
      id: 'vba-t1', from: 'Marina Ceban', role: 'Finance Analyst', init: 'MC', time: 'Wed 11:05',
      title: 'Check my macro before I run it',
      brief: `Hi! I wrote this macro to mark priority orders for the courier team. Before I run it on the real file, can you read it and tell me <b>how many rows it will mark</b> and <b>what total the message will show</b>?`,
      table: () => `<pre class="code">Dim i As Long, n As Long, total As Double
For i = 2 To 13
    If ws.Cells(i, 6).Value = "Delivered" And ws.Cells(i, 5).Value >= 300 Then
        ws.Cells(i, 8).Value = "Priority"
        n = n + 1
        total = total + ws.Cells(i, 5).Value
    End If
Next i
MsgBox n & " priority orders, " & total & " EUR"</pre>
<p class="small muted">Column E is Amount, column F is Status. Rows 2 to 13 hold the 12 October orders:</p>
<div class="tbl-wrap"><table class="data"><thead><tr><th>OrderID</th><th>Amount (E)</th><th>Status (F)</th><th>CustomerID</th></tr></thead><tbody>${ORDERS.map(r => `<tr><td class="num">${r[0]}</td><td class="num">${r[5]}</td><td>${r[6]}</td><td>${r[2]}</td></tr>`).join('')}</tbody></table></div>`,
      hints: ['Both tests must be true: status Delivered AND amount of at least 300.', '1003 and 1009 are returned, 1005 is cancelled: they never count.', 'Count the rows that pass, and add up their amounts.'],
      solution: `Delivered and >= 300: 1001 (420), 1004 (310), 1007 (520), 1010 (390)\nrows marked: 4\ntotal: 420 + 310 + 520 + 390 = 1640`,
      fields: [{ id: 'n', label: 'Rows marked', a: 4, tol: 0.01 }, { id: 'total', label: 'Total in the message (EUR)', a: 1640, tol: 0.01 }],
      okMsg: 'Correct! Marina can run it with confidence. Reading a macro before running it is a habit that saves real data.',
      badHint: 'Go row by row: the If needs Delivered AND an amount of 300 or more.'
    },
    moreTasks: [
      { id: 'vba-t2', from: 'Diana Munteanu', role: 'Analytics Lead', init: 'DM', time: 'Thu 16:20', level: 'Mid',
        title: 'Why are cancelled rows still there?',
        brief: `Someone ran this clean-up macro on a test sheet with 8 orders (rows 2 to 9). It should keep only Delivered orders, but some others survived. Work out <b>how many data rows are left</b> after it ran, and <b>how many of them are not Delivered</b>.`,
        table: () => `<pre class="code">For i = 2 To 9
    If ws.Cells(i, 6).Value <> "Delivered" Then ws.Rows(i).Delete
Next i</pre>
<div class="tbl-wrap"><table class="data"><thead><tr><th>Row</th><th>Status (F)</th></tr></thead><tbody>${['Delivered', 'Cancelled', 'Cancelled', 'Delivered', 'Returned', 'Cancelled', 'Cancelled', 'Delivered'].map((s, i) => `<tr><td class="num">${i + 2}</td><td>${s}</td></tr>`).join('')}</tbody></table></div>`,
        hints: ['When row 3 is deleted, the old row 4 moves up to row 3, but the loop goes on to row 4.', 'Write the list down and delete step by step, moving i forward each time.', 'The loop still stops at i = 9, even if the data is shorter by then.'],
        solution: `i=3 deletes a Cancelled; the next Cancelled moves to row 3 and is skipped.\ni=5 deletes Returned; the next Cancelled moves up to 5 and is skipped.\ni=6 deletes the Cancelled now on row 6.\nLeft: Delivered, Cancelled, Delivered, Cancelled, Delivered → 5 rows, 2 not Delivered.\nFix: For i = 9 To 2 Step -1`,
        fields: [{ id: 'left', label: 'Data rows left', a: 5, tol: 0.01 }, { id: 'bad', label: 'Of them not Delivered', a: 2, tol: 0.01 }],
        okMsg: 'Correct! Deleting forward skips the row that moves up. Looping from the bottom (Step -1) fixes it.',
        badHint: 'Simulate it: after each delete, the rows below move up one place, and i still goes up by 1.' },
      { id: 'vba-t3', from: 'Ion Bivol', role: 'Category Manager', init: 'IB', time: 'Fri 10:15', level: 'Mid',
        title: 'Customer totals from the dictionary',
        brief: `I am testing a macro that builds a customer summary. It loops over the 12 October orders and adds delivered amounts to a dictionary by CustomerID. Before it writes the result, tell me <b>how many customers will be in the dictionary</b> and <b>the total for the best customer</b>.`,
        table: () => `<pre class="code">Set d = CreateObject("Scripting.Dictionary")
data = ws.Range("A2:G13").Value
For i = 1 To UBound(data, 1)
    If data(i, 6) = "Delivered" Then d(data(i, 7)) = d(data(i, 7)) + data(i, 5)
Next i
Debug.Print d.Count</pre>
<div class="tbl-wrap"><table class="data"><thead><tr><th>OrderID</th><th>Amount (5)</th><th>Status (6)</th><th>CustomerID (7)</th></tr></thead><tbody>${ORDERS.map(r => `<tr><td class="num">${r[0]}</td><td class="num">${r[5]}</td><td>${r[6]}</td><td>${r[2]}</td></tr>`).join('')}</tbody></table></div>`,
        hints: ['Only Delivered orders create or update a key.', 'C03 has only a returned order, so it never becomes a key.', 'Add the delivered amounts per customer and look for the largest.'],
        solution: `Delivered per customer: C01 420 · C02 85 · C04 405 · C05 150 · C06 590 · C07 390 · C08 110\nd.Count = 7 (C03 has no delivered order)\nbest: C06 with 520 + 70 = 590`,
        fields: [{ id: 'count', label: 'Customers in the dictionary', a: 7, tol: 0.01 }, { id: 'best', label: 'Best customer total (EUR)', a: 590, tol: 0.01 }],
        okMsg: 'Correct! C06 (Dan Cojocaru) leads with 590. Keys only appear when the If lets a row through.',
        badHint: 'Skip returned and cancelled rows completely, then total per CustomerID.' }
    ]
  },
  math: {
    status: 'live',
    name: 'Math', color: 'var(--math)', tag: 't-math', num: true,
    levelsGuide: [['Basic', 'Averages, spread, ratios and Boolean logic: the math of everyday analyst work.'], ['Advanced', 'Probability, trend lines and correlation.'], ['Expert', 'None yet.'], ['Bonus', 'None yet.']],
    intro: 'The math analysts actually use. You do not need all of university math: start with the essentials below; the advanced part matters only if you move towards data science.',
    guide: `<div class="card stack" style="gap:8px;border-left:4px solid var(--tc)"><b>What math an analyst really needs</b>
<p class="small" style="margin:0"><span class="pill ok">Essential</span> percentages, ratios and % change (used in every subject) · mean, median and spread · basic and conditional probability · reading a trend line, correlation vs causation · Boolean logic for filters. <b>All 5 lessons below and test levels 1–2.</b></p>
<p class="small" style="margin:0"><span class="pill">Useful later</span> significance tests and confidence intervals for A/B tests, forecasting.</p>
<p class="small" style="margin:0"><span class="pill">Optional / advanced</span> linear algebra, calculus, fitting models by hand, proofs: needed for data science and machine learning, not for analyst work. <b>Test level 3.</b></p></div>`,
    lessons: [
      { id: 'math-1', tier: 'Basic', title: 'Mean, median and standard deviation', sum: 'Describe a whole column of numbers with three values.' },
      { id: 'math-2', tier: 'Advanced', title: 'Probability and conditional probability', sum: 'How likely something is, and how that changes when you know more.' },
      { id: 'math-3', tier: 'Advanced', title: 'Trend lines and correlation', sum: 'Describe how one number moves with another, and use it to predict.' },
      { id: 'math-4', tier: 'Basic', title: 'Boolean logic and truth tables', sum: 'The math behind AND, OR, NOT and XOR in Excel and SQL.',
        before: { k: 'datathink', i: 7, why: 'This lesson is the math of combining true and false. If true, false and conditions are new to you, start with the short Data thinking lesson.' } },
      { id: 'math-ratio', tier: 'Basic', title: 'Ratios and averages: ratio of totals vs average of ratios', sum: 'Why averaging percentages gives the wrong answer, and how a weighted average fixes it.' }
    ],
    levels: [
      { name: 'Descriptive statistics', tier: 'Basic', qs: [
        { q: 'What is the mode of 3, 5, 5, 7, 9?', o: ['5', '3', '7', '5.8'], a: 0, e: 'The mode is the most frequent value.' },
        { q: 'What is the median of 1, 3, 8, 10?', o: ['5.5', '3', '8', '5'], a: 0, e: 'Even count: average the two middle values, (3 + 8) / 2 = 5.5.' },
        { q: 'Order amounts go from €70 to €520. What is the range?', o: ['450', '520', '295', '70'], a: 0, e: 'Range = max − min = 520 − 70.' },
        { q: 'Variance is…', o: ['The standard deviation squared', 'The square root of the standard deviation', 'The mean of the values', 'The middle value'], a: 0, e: 'σ² is the variance, σ is its square root.' },
        { q: 'A few very large orders create a long tail on the right. Usually…', o: ['Mean > median', 'Mean < median', 'Mean = median', 'The median cannot be computed'], a: 0, e: 'Large values pull the mean up; the median stays in the middle.' }
      ] },
      { name: 'Probability and inference', tier: 'Basic', qs: [
        { q: 'Independent events with P = 0.5 and P = 0.2. Probability that both happen?', o: ['0.1', '0.7', '0.3', '0.25'], a: 0, e: 'For independent events, multiply: 0.5 × 0.2.' },
        { q: 'In a normal distribution, about how much data lies within 1 standard deviation of the mean?', o: ['68%', '95%', '50%', '99.7%'], a: 0, e: 'The 68–95–99.7 rule: 1σ, 2σ, 3σ.' },
        { q: 'Expected value of one roll of a fair die?', o: ['3.5', '3', '6', '21'], a: 0, e: '(1 + 2 + 3 + 4 + 5 + 6) / 6 = 3.5.' },
        { q: 'An A/B test gives p = 0.03 with α = 0.05. You…', o: ['Reject the null hypothesis', 'Prove the null hypothesis', 'Conclude there is a 3% chance the result is true', 'Must collect exactly 3% more data'], a: 0, e: 'p < α, so the difference is statistically significant.' },
        { q: 'The number of website visits per hour is usually modelled with which distribution?', o: ['Poisson', 'Uniform', 'Bernoulli', 'Normal with only negative values'], a: 0, e: 'Poisson models counts of events in a fixed time window.' }
      ] },
      { name: 'Linear algebra and calculus', tier: 'Optional / advanced', qs: [
        { q: 'Dot product (1, 2, 3) · (4, 5, 6) = ?', o: ['32', '(4, 10, 18)', '21', '15'], a: 0, e: '1·4 + 2·5 + 3·6 = 4 + 10 + 18 = 32.' },
        { q: 'A 3×2 matrix times a 2×4 matrix gives a matrix of size…', o: ['3×4', '2×2', '3×2', 'Not possible'], a: 0, e: 'Inner sizes match (2 and 2); the result takes the outer sizes.' },
        { q: 'The derivative of f(x) = x² is…', o: ['2x', 'x', 'x³/3', '2'], a: 0, e: 'Power rule: d/dx xⁿ = n·xⁿ⁻¹.' },
        { q: 'Gradient descent updates a model\'s parameters…', o: ['Opposite to the gradient', 'Along the gradient', 'Randomly', 'Always toward zero'], a: 0, e: 'Stepping against the gradient lowers the error.' },
        { q: 'A dataset of 100 customers with 5 features, as a matrix, has shape…', o: ['100 × 5', '5 × 100', '500 × 1', '105 × 1'], a: 0, e: 'Rows are observations, columns are features.' }
      ] }
    ],
    logic: [
      { s: '"What does a typical customer spend? A few corporate orders are huge."', o: ['Median', 'Mean', 'Maximum', 'Sum'], a: 0, e: 'With extreme values, the median shows the typical case.' },
      { s: '"Did the new checkout page really raise conversion, or was it luck?"', o: ['A/B test with a significance test (p-value)', 'Compare two means by eye', 'Correlation with the weather', 'A pie chart'], a: 0, e: 'A significance test tells you whether the difference is bigger than chance.' },
      { s: '"Predict next month\'s sales from planned ad spend."', o: ['Linear regression', 'Mode', 'Standard deviation', 'Median'], a: 0, e: 'Predicting one number from another is regression.' },
      { s: '"How likely is an Electronics order to come back as a return?"', o: ['Conditional probability P(Returned | Electronics)', 'Overall return rate P(Returned)', 'Average order amount', 'Correlation of city and amount'], a: 0, e: 'You only look at Electronics orders, so condition on them.' },
      { s: '"Are our delivery times stable, or all over the place?"', o: ['Standard deviation', 'The mean alone', 'The sum', 'The count'], a: 0, e: 'Spread is measured with the standard deviation.' }
    ],
    task: {
      id: 'math-t1', from: 'Mihai Grosu', role: 'CEO', init: 'MG', time: 'Wed 11:05',
      title: 'What is a typical order worth?',
      brief: `Investors keep asking what a typical order is worth. Finance gives me the average, but I've heard the median is safer. Could you give me <b>both the mean and the median of Delivered orders in October</b>, and tell me which one I should quote?`,
      hints: ['Keep only the rows with status Delivered. There are 9.', 'Mean: add the 9 amounts and divide by 9. Round to 2 decimals.', 'Median: sort the 9 amounts and take the 5th one.'],
      solution: `Delivered amounts, sorted: 70, 85, 95, 110, 150, 310, 390, 420, 520 (9 orders)\nMean   = 2,150 / 9 = 238.89\nMedian = 5th value = 150\n\nAdvice for Mihai: quote the median (€150). A few large Electronics\norders pull the mean up, so the mean overstates a typical order.`,
      fields: [{ id: 'mean', label: 'Mean (€)', a: 238.89, tol: 0.02 }, { id: 'median', label: 'Median (€)', a: 150, tol: 0.01 }],
      okMsg: 'Correct! Now read the model solution to see which number Mihai should quote, and why.',
      badHint: 'Did you keep only Delivered orders?'
    },
    moreTasks: [
      { id: 'math-t2', from: 'Victoria Popa', role: 'Head of Operations', init: 'VP', time: 'Mon 11:15',
        title: 'How many orders come back?',
        brief: `Our courier partner asks for our <b>return rate</b> for October. Please give me two numbers: the <b>share of all 12 orders that were Returned</b>, and the <b>share of the value of all 12 orders that was Returned</b>. Both in %, rounded to 2 decimals.`,
        hints: ['A rate is a part divided by a whole. Here the whole is all 12 orders, whatever their status.', 'By orders: count the Returned rows and divide by 12.', 'By value: add the Returned amounts and divide by the sum of all 12 amounts. Multiply by 100 for %.'],
        solution: `Returned orders: 1003 (€60) and 1009 (€280)\nBy orders: 2 / 12 = 16.67%\nBy value: 340 / 2,535 = 13.41%\n\nThe two rates differ because the returned orders were\nsmaller than average. Always say which one you report.`,
        fields: [{ id: 'rate_n', label: 'Return rate by orders (%)', a: 16.67, tol: 0.02 }, { id: 'rate_v', label: 'Return rate by value (%)', a: 13.41, tol: 0.02 }],
        okMsg: 'Correct! Read the model solution to see why the two rates are different.',
        badHint: 'Use all 12 orders as the whole, including Cancelled ones.' },
      { id: 'math-t3', from: 'Mihai Grosu', role: 'CEO', init: 'MG', time: 'Thu 10:50', level: 'Mid',
        title: 'Our real conversion rate',
        brief: `Marketing reports a conversion rate of 8.33% for the three online shops: they took the average of the three shop rates. I'm not sure that's right. Using the table below, give me the <b>average of the three shop rates</b> and the <b>real overall conversion rate</b> (all orders / all visitors), both in %, rounded to 2 decimals.`,
        table: () => dataTable(['shop', 'visitors', 'orders', 'conversion'], [['Main shop', 1000, 50, '5%'], ['Kids shop', 200, 30, '15%'], ['Outlet', 800, 40, '5%']]),
        hints: ['Average of rates: (5 + 15 + 5) / 3.', 'Overall rate: add all orders and all visitors first, then divide.', 'The small Kids shop has a high rate but few visitors: it should not weigh as much as the big shops.'],
        solution: `Average of the shop rates: (5 + 15 + 5) / 3 = 8.33%\nOverall rate: (50 + 30 + 40) / (1,000 + 200 + 800) = 120 / 2,000 = 6.00%\n\nThe real conversion rate is 6%. The 8.33% gives the small\nKids shop (200 visitors) the same weight as the Main shop (1,000).\nRatio of totals, not average of ratios.`,
        fields: [{ id: 'avg', label: 'Average of shop rates (%)', a: 8.33, tol: 0.02 }, { id: 'overall', label: 'Overall conversion (%)', a: 6, tol: 0.02 }],
        okMsg: 'Correct! The real rate is 6%. Read the model solution to see what to tell Marketing.',
        badHint: 'For the overall rate, add all orders and all visitors first, then divide.' }
    ]
  },
  management: {
    name: 'Management', color: 'var(--mgmt)', tag: 't-mgmt', num: true,
    intro: 'The management you study at university, applied to analytics teams: goals and KPIs, priorities, teams and project planning.',
    lessons: [
      { id: 'management-1', tier: 'Basic', title: 'SMART goals and KPIs', sum: 'Turn a vague wish into a goal you can measure and track.' },
      { id: 'management-2', tier: 'Basic', title: 'Prioritization', sum: 'Decide what to do first when everything feels urgent.' },
      { id: 'management-3', tier: 'Advanced', title: 'Project planning and the critical path', sum: 'Find out how long a project really takes and which tasks cannot slip.' }
    ],
    levels: [
      { name: 'Management basics', qs: [
        { q: 'The four classic functions of management are…', o: ['Planning, organizing, leading, controlling', 'Hiring, firing, paying, promoting', 'Selling, buying, storing, shipping', 'Analysing, reporting, presenting, emailing'], a: 0, e: 'This model goes back to Henri Fayol.' },
        { q: 'A stakeholder is…', o: ['Anyone affected by or able to affect the project', 'Only the shareholders', 'Only the project manager', 'An external auditor'], a: 0, e: 'Customers, teams, managers and suppliers can all be stakeholders.' },
        { q: '"Span of control" means…', o: ['How many people report to one manager', 'The budget a manager controls', 'The length of a project', 'The number of KPIs'], a: 0, e: 'A wide span means many direct reports.' },
        { q: 'Which is a lagging indicator?', o: ['Last month\'s revenue', 'Number of sales calls booked for next week', 'Website visits today', 'Items added to carts this hour'], a: 0, e: 'Lagging indicators report results after the fact.' },
        { q: 'Mission versus vision:', o: ['Mission is what we do now, vision is where we want to be', 'They mean the same thing', 'Vision is the budget', 'Mission is the 5-year plan'], a: 0, e: 'Mission is today\'s purpose; vision is the future picture.' }
      ] },
      { name: 'Teams and priorities', qs: [
        { q: 'Tuckman\'s stages of team development, in order:', o: ['Forming, storming, norming, performing', 'Norming, forming, storming, performing', 'Planning, doing, checking, acting', 'Forming, performing, storming, adjourning'], a: 0, e: 'Teams often argue (storming) before they settle (norming).' },
        { q: 'In a RACI chart, "A" is…', o: ['Accountable: the one person who owns the result', 'Assistant', 'Available', 'Approved by everyone'], a: 0, e: 'Responsible people do the work; only one person is Accountable.' },
        { q: 'Important but not urgent work (like building a reusable report) should be…', o: ['Scheduled', 'Dropped', 'Delegated', 'Done only in emergencies'], a: 0, e: 'Put it in the calendar before it becomes urgent.' },
        { q: 'The main purpose of a regular 1:1 meeting is…', o: ['Support, feedback and removing blockers for one person', 'Reporting the team\'s numbers to the CEO', 'Annual salary review only', 'Planning the office party'], a: 0, e: 'It is the employee\'s meeting as much as the manager\'s.' },
        { q: 'Good feedback is…', o: ['Specific, timely and about behaviour', 'General and saved for the yearly review', 'About personality', 'Only positive'], a: 0, e: 'Example: "In Tuesday\'s report the totals did not match the source."' }
      ] },
      { name: 'Projects and strategy', qs: [
        { q: 'In Scrum, a sprint is…', o: ['A fixed time-box, often 2 weeks, that ends with usable work', 'A very fast meeting', 'The final week of a project', 'A bonus for the team'], a: 0, e: 'Sprints repeat: plan, build, review, improve.' },
        { q: '"Scope creep" is…', o: ['Requirements growing without changing time or budget', 'A slow team member', 'A budget cut', 'A security risk'], a: 0, e: 'Every "small extra" adds up.' },
        { q: 'In a SWOT analysis, which are internal?', o: ['Strengths and weaknesses', 'Opportunities and threats', 'Strengths and threats', 'All four'], a: 0, e: 'Opportunities and threats come from outside.' },
        { q: 'Budget €10,000, actual spend €12,000. The variance is…', o: ['−€2,000 (20% over budget)', '+€2,000 (under budget)', '€12,000', '−20,000'], a: 0, e: 'Variance = budget − actual = −2,000, which is 20% of the budget.' },
        { q: 'Porter\'s Five Forces analyses…', o: ['How competitive an industry is', 'A team\'s motivation', 'A project\'s timeline', 'Cash flow'], a: 0, e: 'Rivals, new entrants, substitutes, buyers and suppliers.' }
      ] }
    ],
    logic: [
      { s: '"Three managers want reports by Friday. You can only do two well."', o: ['Prioritize openly (e.g. Eisenhower or RICE) and agree with them', 'Do all three quickly and badly', 'Do the easiest first', 'Ignore the newest request'], a: 0, e: 'Make the trade-off visible and agree on it.' },
      { s: '"Nobody knows who signs off the final dashboard."', o: ['RACI chart', 'SWOT analysis', 'Critical path', 'Budget variance'], a: 0, e: 'RACI makes roles, including the one Accountable person, explicit.' },
      { s: '"Will the campaign be ready by Black Friday if design is 3 days late?"', o: ['Critical path and slack', 'MoSCoW', 'Mission statement', 'A 1:1 meeting'], a: 0, e: 'Slack tells you whether the delay moves the end date.' },
      { s: '"Should we enter the Romanian market next year?"', o: ['SWOT and Five Forces analysis', 'Eisenhower matrix', 'Tuckman stages', 'RACI chart'], a: 0, e: 'Strategic choices need internal and external analysis.' },
      { s: '"The new team argues in every meeting since it was formed last month."', o: ['Recognise the storming stage and agree team norms', 'Replace the whole team', 'Cancel all meetings', 'Add more KPIs'], a: 0, e: 'Storming is normal; clear norms move a team to norming.' }
    ],
    task: {
      id: 'management-t1', from: 'Victoria Popa', role: 'Operations Director', init: 'VP', time: 'Thu 16:20',
      title: 'Can we launch the Black Friday campaign on time?',
      brief: `We need to plan the Black Friday campaign. Below are the tasks, how long each takes and what has to finish first. Tell me <b>the minimum number of working days</b> the whole thing takes, and <b>how many days banner design (C) can slip</b> without delaying the launch.`,
      table: () => `<div class="tbl-wrap"><table class="data"><thead><tr><th>Task</th><th>What</th><th>Days</th><th>Starts after</th></tr></thead><tbody>
        <tr><td>A</td><td>Agree on discounts with suppliers</td><td class="num">2</td><td>–</td></tr>
        <tr><td>B</td><td>Prepare product data export (SQL)</td><td class="num">3</td><td>A</td></tr>
        <tr><td>C</td><td>Design banners</td><td class="num">4</td><td>A</td></tr>
        <tr><td>D</td><td>Load new prices on the site</td><td class="num">2</td><td>B</td></tr>
        <tr><td>E</td><td>Test checkout end to end</td><td class="num">1</td><td>C and D</td></tr>
      </tbody></table></div>`,
      hints: ['List every path from A to E.', 'Add up the days on each path. The longest one is the project length.', 'Slack for C = project length − the longest path that goes through C.'],
      solution: `Paths from start to finish:\n  A → B → D → E = 2 + 3 + 2 + 1 = 8 days   (critical path)\n  A → C → E     = 2 + 4 + 1     = 7 days\n\nMinimum duration = 8 working days\nSlack for banner design (C) = 8 − 7 = 1 day\n\nAdvice for Victoria: watch the data export and price load (B, D) most\nclosely; any delay there moves the launch.`,
      fields: [{ id: 'days', label: 'Minimum duration (days)', a: 8, tol: 0.01 }, { id: 'slack', label: 'Slack for C (days)', a: 1, tol: 0.01 }],
      okMsg: 'Correct! Open the model solution to see the critical path and what to tell Victoria.',
      badHint: 'Write out every path from A to E and add the days.'
    }
  },
  marketing: {
    name: 'Marketing', color: 'var(--mkt)', tag: 't-mkt', num: true, logicQ: 'Which marketing tool answers this?',
    intro: 'University marketing for analysts: who the customers are, how they move from first visit to purchase, and whether campaigns pay off.',
    lessons: [
      { id: 'marketing-1', tier: 'Basic', title: 'Marketing mix and segmentation', sum: 'Decide who you sell to and how.' },
      { id: 'marketing-2', tier: 'Basic', title: 'The funnel and conversion', sum: 'Follow customers from first visit to purchase and find where they drop off.' },
      { id: 'marketing-3', tier: 'Advanced', title: 'Campaign metrics: CAC, ROAS and CLV', sum: 'Decide whether a campaign is worth the money.' }
    ],
    levels: [
      { name: 'Marketing basics', qs: [
        { q: 'A USP is…', o: ['A unique selling proposition: what makes you different', 'A delivery service', 'A type of ad', 'A price list'], a: 0, e: 'Why buy from you and not others.' },
        { q: 'B2B means selling to…', o: ['Other businesses', 'Consumers', 'The government only', 'Employees'], a: 0, e: 'B2C is business to consumer.' },
        { q: 'Discount days and free delivery belong to which P?', o: ['Promotion / Price', 'Place only', 'Product', 'People'], a: 0, e: 'Price and promotion levers.' },
        { q: 'A persona is…', o: ['A fictional profile of a typical customer', 'A real customer\'s data', 'A competitor', 'An influencer contract'], a: 0, e: 'It helps teams picture who they serve.' },
        { q: 'Market share =', o: ['Your sales / total market sales', 'Your profit / your sales', 'Customers / employees', 'Ads / sales'], a: 0, e: 'Your slice of the whole market.' }
      ] },
      { name: 'Digital marketing and the funnel', qs: [
        { q: 'SEO vs paid search ads:', o: ['SEO earns free (organic) results; search ads are paid per click', 'They are the same', 'SEO is a paid ad', 'Search ads are free'], a: 0, e: 'Both target search engines.' },
        { q: 'Bounce rate is…', o: ['Share of visits that leave after one page', 'Share of returned orders', 'Email open rate', 'Ad cost'], a: 0, e: 'High bounce can mean the page does not match the ad.' },
        { q: '500 carts, 350 orders. Cart abandonment is…', o: ['30%', '70%', '150%', '35%'], a: 0, e: '(500 − 350) / 500 = 30%.' },
        { q: 'UTM parameters in links help to…', o: ['Track which campaign brought the visit', 'Speed up the site', 'Hide prices', 'Block bots'], a: 0, e: 'utm_source, utm_medium, utm_campaign.' },
        { q: 'Email open rate 25%, click rate 5% of sent. Of 2,000 sent emails, how many clicks?', o: ['100', '500', '25', '50'], a: 0, e: '2,000 × 5% = 100.' }
      ] },
      { name: 'Metrics and strategy', qs: [
        { q: 'Last-click attribution gives credit to…', o: ['The last channel before the purchase', 'All channels equally', 'The first ad seen', 'Email only'], a: 0, e: 'Simple, but undervalues early touches.' },
        { q: 'Net Promoter Score asks…', o: ['How likely are you to recommend us (0–10)?', 'How much did you pay?', 'Where do you live?', 'How old are you?'], a: 0, e: 'NPS = % promoters − % detractors.' },
        { q: 'Retention 80% per year means customers stay on average about…', o: ['5 years', '0.8 years', '80 years', '1.25 years'], a: 0, e: 'Average lifetime ≈ 1 / churn = 1 / 0.2.' },
        { q: 'ROAS 1.5 with a 30% gross margin means the campaign…', o: ['Loses money: €1.50 revenue gives only €0.45 gross profit per €1 spent', 'Is very profitable', 'Breaks even', 'Cannot be judged'], a: 0, e: 'Always compare ROAS with margin.' },
        { q: 'Cohort analysis groups customers by…', o: ['When they started, e.g. first purchase month', 'Their name', 'Product colour', 'Random numbers'], a: 0, e: 'It shows how retention changes over time.' }
      ] }
    ],
    logic: [
      { s: '"Who should we show the new baby products to?"', o: ['Segmentation and targeting', 'ROAS', 'Bounce rate', 'Market share'], a: 0, e: 'Find the right group first.' },
      { s: '"Many people add to cart but do not buy."', o: ['Funnel analysis of the checkout steps', 'A new logo', 'SEO only', 'NPS survey only'], a: 0, e: 'Find the step where people drop.' },
      { s: '"Which email subject line works better?"', o: ['A/B test', 'Persona', 'Positioning statement', 'Market share'], a: 0, e: 'Split the list randomly and compare.' },
      { s: '"Is the Facebook campaign worth the money?"', o: ['ROAS and CAC compared with margin and CLV', 'Number of likes', 'Bounce rate only', 'The 4P'], a: 0, e: 'Money in versus money out.' },
      { s: '"Are customers from January still buying in June?"', o: ['Cohort retention analysis', 'CTR', 'A/B test', 'USP'], a: 0, e: 'Follow one starting group over time.' }
    ],
    task: {
      id: 'marketing-t1', from: 'Marcel Ungureanu', role: 'Marketing Lead', init: 'MU', time: 'Mon 12:10',
      title: 'Which channel gets next month\'s budget?',
      brief: `October results for our two paid channels are below. Every order came from a new customer. Before I move budget, tell me <b>Facebook's CAC</b> and <b>Google's ROAS</b>, and which channel you would give more money to.`,
      table: () => dataTable(['Channel', 'Spend (€)', 'Clicks', 'Orders', 'Revenue (€)'], [['Facebook ads', 800, 2000, 40, 2400], ['Google search', 600, 900, 36, 2700]]),
      hints: ['CAC = spend / new customers (here: orders).', 'ROAS = revenue / spend.', 'Compare both channels on CAC, ROAS and conversion (orders / clicks).'],
      solution: `Facebook: CAC = 800 / 40 = €20     ROAS = 2,400 / 800 = 3.0   conversion = 40 / 2,000 = 2%\nGoogle:   CAC = 600 / 36 = €16.67  ROAS = 2,700 / 600 = 4.5   conversion = 36 / 900 = 4%\n\nAdvice for Marcel: shift budget toward Google search. It wins customers\ncheaper, returns more per euro and converts twice as well. Watch for\ndiminishing returns as spend grows.`,
      fields: [{ id: 'cac', label: 'Facebook CAC (€)', a: 20, tol: 0.01 }, { id: 'roas', label: 'Google ROAS', a: 4.5, tol: 0.01 }],
      okMsg: 'Correct! Open the model solution to compare both channels and see the advice.',
      badHint: 'CAC divides spend by customers; ROAS divides revenue by spend.'
    },
    moreTasks: [
      { id: 'marketing-t2', from: 'Marcel Ungureanu', role: 'Marketing Lead', init: 'MU', time: 'Mon 09:30', level: 'Mid',
        title: 'Black Friday campaign review',
        brief: `Black Friday is over and I have to report on our four campaigns. Our average gross margin is <b>30%</b>. Tell me the <b>overall ROAS</b> of all four together and <b>how many campaigns lost money</b> once you take the margin into account.`,
        table: () => dataTable(['Campaign', 'Spend (€)', 'Revenue (€)'], [['Email to past buyers', 200, 3000], ['Facebook ads', 1500, 4500], ['Google search', 1000, 5000], ['Influencer video', 800, 1200]]),
        hints: ['Overall ROAS = total revenue / total spend, not the average of the four ROAS values.', 'Gross profit from a campaign = revenue × 30%.', 'A campaign loses money when its gross profit is smaller than its spend. Break-even ROAS = 1 / 0.30 ≈ 3.33.'],
        solution: `Total revenue = 3,000 + 4,500 + 5,000 + 1,200 = 13,700\nTotal spend   = 200 + 1,500 + 1,000 + 800     = 3,500\nOverall ROAS  = 13,700 / 3,500 = 3.91\n\nGross profit − spend per campaign (margin 30%):\n  Email      900 − 200   = +700  (ROAS 15.0)\n  Facebook  1,350 − 1,500 = −150  (ROAS 3.0)\n  Google    1,500 − 1,000 = +500  (ROAS 5.0)\n  Influencer  360 − 800   = −440  (ROAS 1.5)\n→ 2 campaigns lost money.\n\nAdvice for Marcel: the overall ROAS looks fine, but it hides two\ncampaigns below the 3.33 break-even. Move money from the influencer\nvideo to email and Google search next year.`,
        fields: [{ id: 'roas', label: 'Overall ROAS', a: 3.914, tol: 0.01 }, { id: 'lose', label: 'Campaigns that lost money', a: 2, tol: 0.01 }],
        okMsg: 'Correct! Open the model solution to see why a good total ROAS can hide losing campaigns.',
        badHint: 'Divide total revenue by total spend, then compare each campaign\'s 30% gross profit with its spend.' },
      { id: 'marketing-t3', from: 'Elena Rusu', role: 'CRM Manager', init: 'ER', time: 'Wed 15:05',
        title: 'How loyal are our customers?',
        brief: `I want to pitch a loyalty programme to the CEO. Using the 2026 summary below, tell me our <b>repeat customer rate</b> (customers with 2 or more orders) and <b>what share of revenue comes from repeat customers</b>, both in %.`,
        table: () => dataTable(['Orders in 2026', 'Customers', 'Revenue (€)'], [['1 order', 1200, 84000], ['2–3 orders', 550, 99000], ['4 or more', 250, 117000]]),
        hints: ['Repeat customers = everyone with 2 or more orders.', 'Repeat rate = repeat customers / all customers.', 'Revenue share = revenue from repeat customers / total revenue.'],
        solution: `All customers    = 1,200 + 550 + 250 = 2,000\nRepeat customers = 550 + 250 = 800\nRepeat rate      = 800 / 2,000 = 40%\n\nTotal revenue    = 84,000 + 99,000 + 117,000 = 300,000\nRepeat revenue   = 99,000 + 117,000 = 216,000\nRevenue share    = 216,000 / 300,000 = 72%\n\nStory for the CEO: 40% of customers bring 72% of revenue. Keeping\nthem, and turning one-time buyers into repeat buyers, pays more than\nwinning new ones.`,
        fields: [{ id: 'rate', label: 'Repeat customer rate (%)', a: 40, tol: 0.05 }, { id: 'share', label: 'Revenue from repeat customers (%)', a: 72, tol: 0.05 }],
        okMsg: 'Correct! Open the model solution to see the one-line story for the CEO.',
        badHint: 'Repeat means 2 or more orders: add the last two rows.' }
    ]
  },
  finance: {
    name: 'Finance', color: 'var(--fin)', tag: 't-fin', num: true, logicQ: 'Which finance tool answers this?',
    intro: 'University finance for analysts: reading financial statements, key ratios, and deciding whether an investment is worth it.',
    lessons: [
      { id: 'finance-1', tier: 'Basic', title: 'The three financial statements', sum: 'Read the income statement, balance sheet and cash flow statement.' },
      { id: 'finance-2', tier: 'Basic', title: 'Financial ratios', sum: 'Judge profitability, liquidity and debt with a few numbers.' },
      { id: 'finance-3', tier: 'Advanced', title: 'Time value of money and NPV', sum: 'Compare money today with money in the future.' }
    ],
    levels: [
      { name: 'Financial statements', qs: [
        { q: 'Accrual accounting records revenue when…', o: ['It is earned, not when cash arrives', 'Cash arrives', 'The year ends', 'The CEO decides'], a: 0, e: 'That is why profit and cash differ.' },
        { q: 'Depreciation is…', o: ['Spreading the cost of an asset over its useful life', 'A drop in sales', 'A tax refund', 'A discount for customers'], a: 0, e: 'A €12k machine over 4 years: €3k per year.' },
        { q: 'Which is a current asset?', o: ['Stock (inventory) in the warehouse', 'The building', 'A 10-year loan', 'Share capital'], a: 0, e: 'Expected to turn into cash within a year.' },
        { q: 'Buying a delivery van appears in cash flow from…', o: ['Investing activities', 'Operating activities', 'Financing activities', 'Nowhere'], a: 0, e: 'Long-term assets are investing.' },
        { q: 'Revenue €150k, net profit €15k. Net margin is…', o: ['10%', '15%', '1%', '90%'], a: 0, e: '15 / 150.' }
      ] },
      { name: 'Ratios and analysis', qs: [
        { q: 'Quick ratio leaves out…', o: ['Inventory', 'Cash', 'Receivables', 'Current liabilities'], a: 0, e: 'Stock may be hard to sell quickly.' },
        { q: 'Debt €300k, equity €200k. Debt-to-equity is…', o: ['1.5', '0.67', '500', '0.4'], a: 0, e: '300 / 200.' },
        { q: 'EBITDA is earnings before…', o: ['Interest, taxes, depreciation and amortisation', 'Every bill', 'Expenses and dividends', 'Inflation'], a: 0, e: 'A rough operating cash proxy.' },
        { q: 'Budget €50k, actual cost €45k. The variance is…', o: ['€5k favourable (under budget)', '€5k unfavourable', '€95k', '10% over budget'], a: 0, e: 'Spending less than planned is favourable.' },
        { q: 'Days sales outstanding (DSO) measures…', o: ['How long customers take to pay', 'Days the shop is open', 'Delivery time', 'Stock age'], a: 0, e: 'High DSO ties up cash.' }
      ] },
      { name: 'Investment and valuation', qs: [
        { q: 'PV of €1,100 received in 1 year at 10%:', o: ['€1,000', '€1,210', '€990', '€1,100'], a: 0, e: '1,100 / 1.1.' },
        { q: 'Payback period ignores…', o: ['The time value of money and cash after payback', 'The investment cost', 'Yearly savings', 'Everything'], a: 0, e: 'That is why NPV is preferred.' },
        { q: 'Two projects, same cost. A: NPV €5k, B: NPV €8k. Pick…', o: ['B', 'A', 'Neither', 'Both always'], a: 0, e: 'Higher NPV creates more value.' },
        { q: 'WACC is used as…', o: ['The discount rate for company projects', 'A tax', 'The inflation index', 'A sales target'], a: 0, e: 'Weighted average cost of capital.' },
        { q: 'Compound interest means…', o: ['Interest is earned on earlier interest too', 'Interest only on the original amount', 'No interest', 'Interest paid in advance'], a: 0, e: 'Growth speeds up over time.' }
      ] }
    ],
    logic: [
      { s: '"Will we have enough cash to pay suppliers next month?"', o: ['Cash flow forecast and current ratio', 'Market share', 'Gross margin only', 'NPS'], a: 0, e: 'Liquidity, not profit.' },
      { s: '"Is the new warehouse worth it over the next 5 years?"', o: ['NPV with a discount rate', 'Last month\'s revenue', 'Current ratio', 'CTR'], a: 0, e: 'Compare future savings with the cost today.' },
      { s: '"We made a profit but the bank account is empty."', o: ['Cash flow statement', 'Income statement only', 'Balance sheet colours', 'Marketing mix'], a: 0, e: 'Look at receivables, stock and investments.' },
      { s: '"How much of each sale is left after paying for the product?"', o: ['Gross margin', 'ROE', 'Debt-to-equity', 'Payback period'], a: 0, e: 'Revenue minus COGS, as a share of revenue.' },
      { s: '"Why did marketing spend more than planned?"', o: ['Budget variance analysis', 'IRR', 'Depreciation', 'Quick ratio'], a: 0, e: 'Compare actual with budget line by line.' }
    ],
    task: {
      id: 'finance-t1', from: 'Cristina Lupu', role: 'Finance Manager', init: 'CL', time: 'Wed 16:35',
      title: 'Should we buy the packing machine?',
      brief: `Operations wants an automatic packing machine. It costs <b>€20,000 today</b> and would save <b>€8,000 per year for 3 years</b> (then it is worn out). Our required return is <b>10%</b>. Give me the <b>NPV</b> and the <b>simple payback period in years</b>, and your recommendation.`,
      table: () => dataTable(['Year', 'Cash flow (€)', 'Discount factor at 10%'], [[0, -20000, '1.000'], [1, 8000, '1 / 1.1 = 0.909'], [2, 8000, '1 / 1.21 = 0.826'], [3, 8000, '1 / 1.331 = 0.751']]),
      hints: ['Present value of each saving = 8,000 / 1.1^t.', 'NPV = sum of the three present values − 20,000. It can be negative.', 'Payback: after 2 years you have saved 16,000; you need 4,000 more, which is half of year 3.'],
      solution: `PV year 1 = 8,000 / 1.1   = 7,272.73\nPV year 2 = 8,000 / 1.21  = 6,611.57\nPV year 3 = 8,000 / 1.331 = 6,010.52\nSum of PVs                = 19,894.82\nNPV = 19,894.82 − 20,000  = −105.18\n\nSimple payback = 2 + 4,000 / 8,000 = 2.5 years\n\nAdvice for Cristina: payback looks fine, but NPV is slightly negative.\nAt a 10% required return the machine does not quite pay off. Negotiate\nthe price down by a little over €105, or check if it lasts a 4th year.`,
      fields: [{ id: 'npv', label: 'NPV (€)', a: -105.18, tol: 1 }, { id: 'payback', label: 'Payback (years)', a: 2.5, tol: 0.01 }],
      okMsg: 'Correct! Open the model solution: payback says yes, NPV says not quite. That tension is the real lesson.',
      badHint: 'Discount each year\'s €8,000 separately before adding, and remember NPV can be negative.'
    },
    moreTasks: [
      { id: 'finance-t2', from: 'Cristina Lupu', role: 'Finance Manager', init: 'CL', time: 'Tue 11:40', level: 'Mid',
        title: 'Which category really makes money?',
        brief: `Sales say Electronics is our best category because it has the highest sales. I'm not sure. From the Q3 figures below, give me the <b>gross margin of Electronics in %</b> (gross profit ÷ net revenue) and the <b>total gross profit</b> of all three categories.`,
        table: () => dataTable(['Category', 'Gross sales (€)', 'Returns (€)', 'Cost of goods kept (€)'], [['Electronics', 50000, 6000, 35000], ['Home', 20000, 1000, 12000], ['Fashion', 30000, 6000, 15000]]),
        hints: ['Net revenue = gross sales − returns.', 'Gross profit = net revenue − cost of goods kept.', 'Gross margin = gross profit / net revenue.'],
        solution: `             Net revenue        Gross profit          Margin\nElectronics  50,000 − 6,000 = 44,000  44,000 − 35,000 = 9,000  20.45%\nHome         20,000 − 1,000 = 19,000  19,000 − 12,000 = 7,000  36.84%\nFashion      30,000 − 6,000 = 24,000  24,000 − 15,000 = 9,000  37.50%\nTotal gross profit = 25,000\n\nAdvice for Cristina: Electronics sells the most but keeps the least of\neach euro. Fashion earns the same profit on half the sales, but watch\nits 20% return rate.`,
        fields: [{ id: 'gm', label: 'Electronics gross margin (%)', a: 20.4545, tol: 0.01 }, { id: 'gp', label: 'Total gross profit (€)', a: 25000, tol: 0.5 }],
        okMsg: 'Correct! Open the model solution: the biggest category by sales is not the most profitable.',
        badHint: 'Take returns out of gross sales first, then subtract the cost of goods.' }
    ]
  },
  acct: {
    name: 'Accounting', color: 'var(--acc)', tag: 't-acc', num: true, logicQ: 'Which accounting concept applies?',
    intro: 'How a company records what happens to its money: double entry, accruals, inventory and depreciation, and how a month is closed.',
    lessons: [
      { id: 'acct-1', tier: 'Basic', title: 'The accounting equation and double entry', sum: 'Every transaction touches two accounts, and the books always balance.' },
      { id: 'acct-2', tier: 'Advanced', title: 'Accruals: when revenue and costs count', sum: 'Record income when earned and costs when used, not when cash moves.' },
      { id: 'acct-3', tier: 'Advanced', title: 'Inventory, COGS and depreciation', sum: 'Turn stock and equipment into the right cost each month.' }
    ],
    levels: [
      { name: 'Equation and double entry', qs: [
        { q: 'Which is a liability?', o: ['A bank loan', 'Inventory', 'Cash', 'Equipment'], a: 0, e: 'Something the company owes.' },
        { q: 'Revenue accounts increase with a…', o: ['Credit', 'Debit', 'Either', 'Neither'], a: 0, e: 'Revenue, liabilities and equity grow on the credit side.' },
        { q: 'A customer pays an old invoice of €300:', o: ['Dr Cash 300 / Cr Accounts receivable 300', 'Dr Revenue 300 / Cr Cash 300', 'Dr Accounts receivable 300 / Cr Cash 300', 'Cr Revenue 300 only'], a: 0, e: 'One asset replaces another; no new revenue.' },
        { q: 'Assets €80,000, equity €50,000. Liabilities are…', o: ['€30,000', '€130,000', '€50,000', '€80,000'], a: 0, e: '80,000 − 50,000.' },
        { q: 'The general ledger is…', o: ['The full record of all accounts and their entries', 'The bank statement', 'The sales dashboard', 'The tax return'], a: 0, e: 'Every report starts from it.' }
      ] },
      { name: 'Accruals and adjustments', qs: [
        { q: 'Rent of €9,000 paid on 1 November for November to January. November rent expense:', o: ['€3,000', '€9,000', '€0', '€4,500'], a: 0, e: '9,000 / 3 months.' },
        { q: 'Goods delivered in November, invoice paid in January. Revenue is recorded in…', o: ['November', 'January', 'December', 'Split equally'], a: 0, e: 'When earned.' },
        { q: 'Accounts receivable are…', o: ['Money customers owe the company', 'Money the company owes suppliers', 'Cash in the bank', 'Owner\'s capital'], a: 0, e: 'An asset.' },
        { q: 'An electricity bill for November arrives on 10 December. At the November close you…', o: ['Accrue an estimate as a November expense', 'Ignore it until December', 'Record it as revenue', 'Record it as an asset'], a: 0, e: 'Accrue, then reverse when the bill arrives.' },
        { q: 'Deferred revenue sits on the balance sheet as a…', o: ['Liability', 'Asset', 'Expense', 'Equity'], a: 0, e: 'The company still owes the delivery.' }
      ] },
      { name: 'Inventory, assets and the close', qs: [
        { q: 'Opening stock €5,000, purchases €25,000, closing €7,000. COGS is…', o: ['€23,000', '€27,000', '€37,000', '€30,000'], a: 0, e: '5,000 + 25,000 − 7,000.' },
        { q: 'A €12,000 laptop fleet, 3-year life, no residual. Monthly depreciation:', o: ['€333.33', '€4,000', '€1,000', '€12,000'], a: 0, e: '12,000 / 36 months.' },
        { q: 'FIFO assumes the goods sold first are…', o: ['The oldest goods bought', 'The newest goods bought', 'The cheapest', 'Chosen at random'], a: 0, e: 'First in, first out.' },
        { q: 'A bank reconciliation compares…', o: ['The cash ledger with the bank statement', 'Sales with targets', 'Assets with liabilities', 'This year with last year'], a: 0, e: 'Differences are timing items or errors.' },
        { q: 'Book value of an asset =', o: ['Cost − accumulated depreciation', 'Cost + depreciation', 'Market price', 'Cost / useful life'], a: 0, e: 'What is left on the balance sheet.' }
      ] }
    ],
    logic: [
      { s: '"Customers paid €5,000 today for orders we deliver next month."', o: ['Deferred revenue (a liability)', 'Revenue this month', 'Accrued expense', 'Depreciation'], a: 0, e: 'Revenue only on delivery.' },
      { s: '"November salaries are paid on 5 December."', o: ['Accrued expense in November', 'December expense', 'Prepaid expense', 'Deferred revenue'], a: 0, e: 'Match the cost to the month of work.' },
      { s: '"We bought a €20,000 packing machine that will last 5 years."', o: ['Capitalise it and depreciate it', 'Expense it all this month', 'Record it as revenue', 'Ignore it'], a: 0, e: 'Spread the cost over its life.' },
      { s: '"The stock count shows fewer goods than the system."', o: ['Inventory adjustment (shrinkage) that raises COGS', 'Increase revenue', 'Deferred revenue', 'A new loan'], a: 0, e: 'Book the difference and investigate.' },
      { s: '"Do total debits equal total credits this month?"', o: ['Run a trial balance', 'Run a cohort analysis', 'Compute ROAS', 'Check the funnel'], a: 0, e: 'The first check of every close.' }
    ],
    task: {
      id: 'acct-t1', from: 'Cristina Lupu', role: 'Finance Manager', init: 'CL', time: 'Mon 09:00',
      title: 'Close November: what did we really earn?',
      brief: `The CEO looked at the bank account and thinks November was a great month. Before the board meeting, give me November's <b>cost of goods sold</b> and the <b>accrual-based net profit</b> (before tax), using the items below.`,
      table: () => dataTable(['November item', 'Amount (€)'], [['Goods delivered and invoiced in November (€8,000 not yet paid)', '60,000'], ['Customer prepayments for December deliveries', '5,000'], ['Opening inventory (1 Nov)', '20,000'], ['Purchases of goods in November', '35,000'], ['Closing inventory from the stock count (30 Nov)', '18,000'], ['Rent paid on 1 Nov for Nov, Dec and Jan', '9,000'], ['November salaries, paid on 5 Dec', '8,000'], ['Packing machine bought 1 Nov (5-year life, no residual value)', '20,000']]),
      hints: ['Revenue = goods delivered in November. Unpaid invoices still count; prepayments for December do not.', 'COGS = opening inventory + purchases − closing inventory.', 'Rent: one month of three. Salaries: a November expense even if paid later. Machine: 20,000 / 60 months.'],
      solution: `Revenue (delivered in Nov)          60,000.00\nCOGS = 20,000 + 35,000 − 18,000     −37,000.00\nRent (9,000 / 3)                     −3,000.00\nSalaries (accrued)                   −8,000.00\nDepreciation (20,000 / 60)             −333.33\nNet profit before tax                11,666.67\n\nNot in November profit: the €5,000 prepayments (deferred revenue,\na liability), the other €6,000 of rent (prepaid expense, an asset)\nand the machine's cost (a fixed asset).\n\nFor the CEO: the bank looks good partly because of December\nprepayments and unpaid salaries. Real November profit is €11,667.`,
      fields: [{ id: 'cogs', label: 'COGS (€)', a: 37000, tol: 0.5 }, { id: 'profit', label: 'Net profit (€)', a: 11666.67, tol: 1 }],
      okMsg: 'Correct! Open the model solution to see what stays out of November profit and why.',
      badHint: 'Count only what was earned and used in November: one month of rent, accrued salaries, one month of depreciation.'
    }
  },
  workplace: {
    name: 'Working in a company', color: 'var(--mgmt)', tag: 't-mgmt', num: true, logicQ: 'What should you do?',
    intro: 'For new employees: which positions exist and how to understand them, how teams work together, and how a task travels from request to delivery.',
    lessons: [
      { id: 'workplace-1', tier: 'Basic', title: 'Positions in a company: who does what', sum: 'Departments, levels and job titles, and three questions that explain any position.' },
      { id: 'workplace-2', tier: 'Basic', title: 'How teams work together', sum: 'Who does, who decides, who must be asked and who is told: how work moves between teams without getting lost.',
        before: { k: 'datathink', i: 4, why: 'Who your internal clients are (team lead, project manager, business teams) is explained in Data thinking. This lesson shows how the teams around you work together.' } },
      { id: 'workplace-3', tier: 'Basic', title: 'How a task travels: from request to delivery', sum: 'Request, clarify, plan, do, check, deliver, feedback: the path every task follows, and the tools teams use to track it.' },
      { id: 'workplace-4', tier: 'Basic', title: 'Your first weeks as a new employee', sum: 'What to learn first, how to ask good questions, and what your manager expects in the first 90 days.' }
    ],
    levels: [
      { name: 'Positions and departments', qs: [
        { q: 'A CRM manager usually works in…', o: ['Marketing', 'Finance', 'HR', 'Operations'], a: 0, e: 'Customer emails and loyalty are marketing work.' },
        { q: 'Which department runs stock and delivery?', o: ['Operations', 'Sales', 'HR', 'Marketing'], a: 0, e: 'Warehouse and logistics belong to operations.' },
        { q: 'A mid-level specialist…', o: ['Works alone on normal tasks', 'Needs guidance on every task', 'Leads the department', 'Is an intern'], a: 0, e: 'Junior: guided; mid: alone; senior: hardest problems.' },
        { q: 'CFO stands for…', o: ['Chief financial officer', 'Central file owner', 'Customer feedback officer', 'Chief forecasting officer'], a: 0, e: 'Leadership titles start with "chief".' },
        { q: 'To understand a new colleague\'s position, ask…', o: ['What they own, what number judges them, what they need from you', 'Their salary', 'Their age', 'Only their title'], a: 0, e: 'Three questions explain any position.' }
      ] },
      { name: 'Teams and stakeholders', qs: [
        { q: 'In RACI, "C" means…', o: ['Consulted: asked before', 'Closed', 'Controlled', 'Copied after'], a: 0, e: 'Responsible, Accountable, Consulted, Informed.' },
        { q: 'Who coordinates a project across several teams?', o: ['The project manager', 'The newest analyst', 'Each team alone', 'The customer'], a: 0, e: 'One owner keeps the plan and the dates.' },
        { q: 'A decision agreed in a meeting should be…', o: ['Confirmed in writing', 'Remembered', 'Kept secret', 'Repeated in every meeting'], a: 0, e: 'Writing prevents "I thought we said…".' },
        { q: 'Stakeholders are…', o: ['Everyone affected by the work or with a say in it', 'Only shareholders', 'Only customers', 'Only your team'], a: 0, e: 'R, A, C and I together.' },
        { q: '"Done!" is a weak hand-off because it…', o: ['Does not say where the result is or what it contains', 'Is too short to be polite', 'Uses an exclamation mark', 'Is in English'], a: 0, e: 'That it is done, where, and what.' }
      ] },
      { name: 'Tasks and first weeks', qs: [
        { q: 'All open tickets of a team are called the…', o: ['Backlog', 'Sprint', 'Board', 'Deadline'], a: 0, e: 'The sprint is the part of it picked for a period.' },
        { q: 'A sprint is…', o: ['A fixed period, often two weeks, with chosen tickets', 'A fast query', 'An urgent ticket', 'A meeting'], a: 0, e: 'Teams plan in fixed periods.' },
        { q: 'Priority means…', o: ['What goes first when time is short', 'The deadline', 'Who asked', 'How hard the task is'], a: 0, e: 'Deadline = when; priority = order.' },
        { q: 'A 30-60-90 plan describes…', o: ['What a new employee should know or do after 1, 2 and 3 months', 'A discount scheme', 'A sprint length', 'Working hours'], a: 0, e: 'Learn, contribute, improve.' },
        { q: 'Before you deliver, you…', o: ['Check your numbers, ideally with a peer review', 'Send it quickly and fix later', 'Ask the client to check', 'Skip checking if late'], a: 0, e: 'Step 5: check.' }
      ] }
    ],
    logic: [
      { s: '"Can you look at delivery times?" (from the project manager, in chat)', o: ['Clarify which decision, deadline and form, and ask for a ticket', 'Start a big analysis right away', 'Ignore it, it was only chat', 'Send the raw table'], a: 0, e: 'Vague requests get clarified and written down.' },
      { s: '"Marketing and finance both say their task is the most urgent."', o: ['Tell your team lead and let them set the priority', 'Pick the one you like', 'Do both at half quality', 'Do neither'], a: 0, e: 'Priorities between clients are the lead\'s call.' },
      { s: '"You realise on Tuesday that Thursday\'s report will be one day late."', o: ['Tell the owner now and offer a partial result for Thursday', 'Say nothing and work late', 'Tell them on Thursday', 'Send it unchecked on time'], a: 0, e: 'Early warning plus an option keeps trust.' },
      { s: '"Your list is finished and IT is waiting for it."', o: ['Send a hand-off: where it is, how many rows, what was removed', 'Reply "done"', 'Wait until they ask', 'Close the ticket without telling'], a: 0, e: 'The next team should not have to ask.' },
      { s: '"It is your second week and you do not know what \'net\' means in reports."', o: ['Ask once, then write it in your notes file', 'Guess', 'Avoid the reports', 'Ask every time you see it'], a: 0, e: 'Asking is expected; asking twice is not.' }
    ],
    task: {
      id: 'workplace-t1', from: 'Mihai Lungu', role: 'Data Team Lead', init: 'ML', time: 'Mon 09:05',
      title: 'Plan your week: five requests, not enough hours',
      brief: `Welcome to your third week! Five requests came in for you. Your week has <b>40 hours</b>: 6 go to meetings and 4 to answering quick questions. Plan the week by priority and deadline. Tell me <b>how many hours you really have for tickets</b>, and <b>how many hours of work must move to next week</b> if you finish the urgent tickets first and start the low-priority one with the time left.`,
      table: () => dataTable(['Ticket', 'From', 'Deadline', 'Priority', 'Estimate'], [['A Monthly revenue report', 'CEO', 'Wed', 'high', '8 h'], ['B Black Friday target list', 'CRM manager', 'Thu', 'high', '6 h'], ['C Fix a dashboard filter', 'project manager', 'Fri', 'medium', '4 h'], ['D Top 10 customers', 'sales manager', 'Fri', 'medium', '2 h'], ['E New margin dashboard', 'finance manager', 'next month', 'low', '16 h']]),
      hints: ['Hours for tickets = 40 − meetings − quick questions.', 'Tickets with a deadline this week (A, B, C, D) go first. How many hours do they need?', 'The hours left go to E; the rest of E moves to next week.'],
      solution: `Hours for tickets = 40 − 6 − 4 = 30 h\n\nThis week, by deadline: A (Wed, 8 h) → B (Thu, 6 h) → C and D (Fri, 4 h + 2 h) = 20 h\nLeft for E: 30 − 20 = 10 h\nE moves to next week: 16 − 10 = 6 h  (fine: its deadline is next month)\n\nWhat to tell the team lead on Monday:\n"A, B, C, D done by their deadlines; E started, 6 h left for next week.\n If a new urgent request comes, which ticket should move?"\n\nThe last sentence matters: you do not drop work silently, you ask the lead to choose.`,
      fields: [{ id: 'cap', label: 'Hours for tickets this week', a: 30, tol: 0.01 }, { id: 'move', label: 'Hours that move to next week', a: 6, tol: 0.01 }],
      okMsg: 'Correct! Open the model solution for the message to send your team lead.',
      badHint: 'Start from 40 hours, remove meetings and quick questions, then fill the urgent tickets first.'
    }
  },
  privacy: {
    name: 'Data security & privacy', color: 'var(--sec)', tag: 't-sec', num: true, logicQ: 'What should the analyst do?',
    intro: 'GDPR and safe data habits for analysts: what personal data is, when you may use it, people\'s rights, breaches, and how to protect data in your daily work.',
    lessons: [
      { id: 'privacy-1', tier: 'Basic', title: 'GDPR basics: personal data and lawful use', sum: 'What counts as personal data and when you may use it.' },
      { id: 'privacy-2', tier: 'Basic', title: 'People\'s rights and data breaches', sum: 'What customers can ask for, and what to do when data leaks.' },
      { id: 'privacy-3', tier: 'Basic', title: 'Protecting data in daily work', sum: 'Anonymise, pseudonymise, limit access and share safely.' },
      { id: 'privacy-4', tier: 'Advanced', title: 'Attacks on company data: from outside and from inside', sum: 'The main ways data is attacked or leaked, how to recognise them, and what every employee can do to prevent them.' },
      { id: 'privacy-5', tier: 'Advanced', title: 'Prepared statements: the main defence against injection', sum: 'How a prepared statement keeps typed text from ever becoming code, its advantages and limits, and one worked example.' },
      { id: 'privacy-6', tier: 'Advanced', title: 'Secure habits for code and data: a checklist', sum: 'Daily habits that keep passwords, data and systems safe: secrets, access, queries, files, tools, logs and what to do when something goes wrong.' }
    ],
    levels: [
      { name: 'Personal data and GDPR', qs: [
        { q: 'GDPR applies to…', o: ['Any company handling data of people in the EU', 'Only companies based in the EU', 'Only banks', 'Only data stored on paper'], a: 0, e: 'What matters is whose data it is.' },
        { q: 'Which is NOT personal data?', o: ['Total sales of all stores in October', 'A phone number', 'A home address', 'An IP address'], a: 0, e: 'An aggregate over many people identifies nobody.' },
        { q: 'Health information is…', o: ['A special category with extra protection', 'Not personal data', 'Public data', 'Only personal if it includes a name'], a: 0, e: 'Special categories need stronger conditions.' },
        { q: 'Which is a lawful basis under GDPR?', o: ['Consent', 'Curiosity', 'Saving costs', 'The data was easy to get'], a: 0, e: 'Consent, contract, legal obligation, vital interests, public task, legitimate interest.' },
        { q: 'Turnover €300M. Maximum fine:', o: ['€20M (higher than 4% = €12M)', '€12M', '€300M', '€4M'], a: 0, e: 'The higher of the two amounts applies.' }
      ] },
      { name: 'Rights and breaches', qs: [
        { q: 'The right to be forgotten is the right to…', o: ['Erasure', 'Access', 'Portability', 'Rectification'], a: 0, e: 'Delete data when there is no reason to keep it.' },
        { q: 'A company usually has to answer a data request within…', o: ['One month', '72 hours', 'One year', 'No deadline'], a: 0, e: 'It can be extended in complex cases.' },
        { q: 'The authority must be notified of a breach within…', o: ['72 hours', '7 days', '30 days', 'Only if the press finds out'], a: 0, e: 'From the moment the company becomes aware.' },
        { q: 'Which is a data breach?', o: ['A spreadsheet of customers emailed to the wrong person', 'A slow report', 'A typo in a product name', 'A server update'], a: 0, e: 'Personal data reached someone unauthorised.' },
        { q: 'DPO stands for…', o: ['Data Protection Officer', 'Database Production Owner', 'Data Policy Office', 'Direct Privacy Order'], a: 0, e: 'The person to contact about privacy questions and breaches.' }
      ] },
      { name: 'Protecting data at work', qs: [
        { q: 'Truly anonymised data is…', o: ['No longer personal data', 'Still personal data', 'Illegal to use', 'The same as pseudonymised'], a: 0, e: 'It can no longer be linked to anyone.' },
        { q: 'Customer counts per town: 2, 15, 8. With a minimum group of 5, you show…', o: ['Only the towns with 15 and 8', 'All three', 'None', 'Only the town with 2'], a: 0, e: 'Small groups can identify people.' },
        { q: 'Best way to share an extract with a colleague:', o: ['A secured company folder with access for that person', 'Personal email', 'A public link', 'A USB stick left on the desk'], a: 0, e: 'Controlled, logged, revocable access.' },
        { q: 'You finished the analysis on a local customer extract. Now you…', o: ['Delete the local copy', 'Keep it forever just in case', 'Upload it to your personal cloud', 'Email it to yourself'], a: 0, e: 'Storage limitation applies to your laptop too.' },
        { q: 'A colleague asks for your database password to save time. You…', o: ['Refuse and point them to request their own access', 'Share it once', 'Write it on a sticky note', 'Share it by email'], a: 0, e: 'Personal accounts keep access traceable.' }
      ] }
    ],
    logic: [
      { s: '"Send the agency our full customer list so they can run the campaign."', o: ['Send only the fields they need, and only customers who agreed to marketing', 'Send everything, it saves time', 'Refuse any sharing', 'Post it on a shared drive'], a: 0, e: 'Data minimisation plus respecting objections.' },
      { s: '"A customer asks us to delete all their data."', o: ['Erasure request: remove it, including from extracts and copies', 'Ignore it if they have orders', 'Delete only their email', 'Answer next year'], a: 0, e: 'Copies count too.' },
      { s: '"I left my laptop with a customer extract on the bus."', o: ['Report it to the manager or DPO at once', 'Wait to see if it is found', 'Change your password and say nothing', 'Buy a new laptop'], a: 0, e: 'It may be a breach; the 72-hour clock matters.' },
      { s: '"The report shows one customer in a tiny village with their purchases."', o: ['Hide or merge groups below the minimum size', 'Leave it, there is no name', 'Add the name for clarity', 'Delete the village from the database'], a: 0, e: 'Small groups can identify a person.' },
      { s: '"Testers need realistic data for the new checkout."', o: ['Give them masked or pseudonymised test data', 'Copy production with real names', 'Give them the admin password', 'Let them test on production'], a: 0, e: 'Test environments rarely need real identities.' }
    ],
    task: {
      id: 'privacy-t1', from: 'Elena Rusu', role: 'CRM Manager', init: 'ER', time: 'Thu 10:20',
      title: 'Can we send this list to the marketing agency?',
      brief: `Our agency will run the Black Friday email campaign. From our 2,000 customers, I want to send them the list. Using the figures below, tell me <b>how many customers we may include</b> and <b>how many columns we should send</b> if the agency only needs to email people and pick the right offer by segment.`,
      table: () => dataTable(['Item', 'Value'], [['Customers in the CRM', '2,000'], ['Opted out of marketing emails', '140'], ['Asked for erasure (not yet removed from the CRM)', '35'], ['Columns in the CRM export', 'customer_id, name, email, phone, birth_date, city, total_spent, segment'], ['What the agency needs', 'send the email, choose the offer by segment']]),
      hints: ['People who opted out and people who asked for erasure may not be in the list. The two groups do not overlap.', 'Data minimisation: send only the columns the agency needs for the task.', 'To send an email and choose an offer, which two columns are enough?'],
      solution: `Customers we may include = 2,000 − 140 opted out − 35 erasure requests = 1,825\n\nColumns to send = 2: email and segment.\nNot needed: customer_id, name, phone, birth_date, city, total_spent.\n(If the agency wants to say "Hi Maria", name is a third column only if\nmarketing really needs it; ask, don't send by default.)\n\nAlso: the agency is a processor, so a data processing agreement must be\nin place, and the file goes through a secure transfer, not email.\nRemove the 35 erasure requests from the CRM itself as well.`,
      fields: [{ id: 'cust', label: 'Customers we may include', a: 1825, tol: 0.5 }, { id: 'cols', label: 'Columns to send', a: 2, tol: 0.01 }],
      okMsg: 'Correct! Open the model solution for the extra checks before anything leaves the company.',
      badHint: 'Exclude both groups, and send only the columns needed to email and choose the offer.'
    }
  },
  micro: {
    name: 'Microeconomics', color: 'var(--econ)', tag: 't-econ', num: true, logicQ: 'Which concept answers this?',
    intro: 'How customers and firms make choices: demand and price, costs, competition and what it all means for prices at Hristalic Corporation.',
    lessons: [
      { id: 'micro-1', tier: 'Basic', title: 'Supply, demand and price elasticity', sum: 'Predict what happens to sales when the price changes.' },
      { id: 'micro-2', tier: 'Advanced', title: 'Costs, marginal thinking and market structures', sum: 'Decide output and price by looking at the next unit, and know your competition.' },
      { id: 'micro-3', tier: 'Advanced', title: 'Consumer choice and surplus', sum: 'Understand why people buy, and how much value they get.' }
    ],
    levels: [
      { name: 'Core concepts', qs: [
        { q: 'Opportunity cost is…', o: ['The value of the best option you give up', 'The price you pay in cash', 'A cost you cannot see in the books', 'The cost of a missed delivery'], a: 0, e: 'Using the warehouse for Electronics means not using it for Home goods.' },
        { q: 'Printers and ink cartridges are…', o: ['Complements', 'Substitutes', 'Inferior goods', 'Public goods'], a: 0, e: 'They are used together.' },
        { q: 'In perfect competition, a single firm…', o: ['Takes the market price as given', 'Sets any price it wants', 'Has no competitors', 'Earns monopoly profits'], a: 0, e: 'Firms are price takers.' },
        { q: 'Demand rises while supply stays the same. The price usually…', o: ['Rises', 'Falls', 'Stays the same', 'Drops to zero'], a: 0, e: 'More buyers chasing the same goods.' },
        { q: 'Marginal cost is…', o: ['The extra cost of making one more unit', 'The average cost of all units', 'Total fixed cost', 'The profit per unit'], a: 0, e: '"Marginal" means "one more".' }
      ] },
      { name: 'Costs and production', qs: [
        { q: 'Average cost =', o: ['Total cost / quantity', 'Total cost − fixed cost', 'Price × quantity', 'Marginal cost × 2'], a: 0, e: 'Cost per unit on average.' },
        { q: 'Diminishing returns means…', o: ['Each extra worker adds less output than the one before', 'Costs fall forever', 'Prices fall', 'Sales drop to zero'], a: 0, e: 'With fixed space or machines, extra input helps less and less.' },
        { q: 'In the short run, which cost is fixed?', o: ['Warehouse lease', 'Packaging per order', 'Delivery per parcel', 'Card fees per payment'], a: 0, e: 'It does not change with output.' },
        { q: 'Total cost €5,000 for 200 units. Average cost is…', o: ['€25', '€200', '€5,200', '€40'], a: 0, e: '5,000 / 200.' },
        { q: 'A firm should shut down in the short run if price is below…', o: ['Average variable cost', 'Average total cost', 'Marginal revenue', 'Last year\'s price'], a: 0, e: 'It cannot even cover variable costs.' }
      ] },
      { name: 'Markets and competition', qs: [
        { q: 'A monopoly usually leads to…', o: ['Higher prices and lower quantity than competition', 'Lower prices', 'More choice', 'No profit'], a: 0, e: 'No rival forces prices down.' },
        { q: 'Barriers to entry include…', o: ['High start-up costs, patents, strong brands', 'Low prices', 'Many customers', 'Free delivery'], a: 0, e: 'They keep new rivals out.' },
        { q: 'A price war is most likely in…', o: ['An oligopoly', 'A monopoly', 'A market with one buyer', 'A planned economy'], a: 0, e: 'Few rivals reacting to each other.' },
        { q: 'Network effects mean…', o: ['A product gets more valuable as more people use it', 'Internet costs rise', 'Delivery networks are slow', 'Prices fall over time'], a: 0, e: 'Marketplaces and social apps.' },
        { q: 'An externality is…', o: ['A cost or benefit that falls on people outside the deal', 'An external auditor', 'An export', 'A foreign supplier'], a: 0, e: 'Pollution from delivery vans is a negative one.' }
      ] }
    ],
    logic: [
            { s: '"If we raise headphone prices by 10%, will revenue go up?"', o: ['Price elasticity of demand', 'Break-even analysis', 'GDP growth', 'Opportunity cost'], a: 0, e: 'Elasticity tells you whether quantity falls more or less than price rises.' },
            { s: '"Should we use the free warehouse space for Electronics or Home goods?"', o: ['Opportunity cost', 'Economies of scale', 'Fiscal policy', 'Elasticity of supply'], a: 0, e: 'Compare what each option earns and what you give up.' },
      { s: '"Our two main competitors just cut prices. Should we follow?"', o: ['Oligopoly reasoning: expect their reaction', 'Perfect competition: ignore them', 'GDP growth', 'Depreciation'], a: 0, e: 'In an oligopoly every move gets a response.' },
      { s: '"Should we produce one more batch this month?"', o: ['Compare marginal revenue with marginal cost', 'Look at total fixed costs', 'Check the exchange rate', 'Count employees'], a: 0, e: 'Only the extra cost and extra revenue matter.' },
      { s: '"Students would buy more if it were cheaper for them."', o: ['Price discrimination (student discount)', 'Monopoly', 'Inflation', 'Sunk cost'], a: 0, e: 'Different prices for groups with different willingness to pay.' }
    ],
    task: {
      id: 'micro-t1', from: 'Ion Bivol', role: 'Category Manager', init: 'IB', time: 'Tue 10:45',
      title: 'Should we cut the headphones price?',
      brief: `We sell <b>150</b> wireless headphones a month at <b>€80</b>. Our test week suggests that at <b>€72</b> (10% cheaper) we would sell <b>195</b> a month. What is the <b>price elasticity</b> (absolute value), and <b>by how many euros does monthly revenue change</b>?`,
      table: () => dataTable(['Scenario', 'Price (€)', 'Units per month'], [['Today', 80, 150], ['After cut', 72, 195]]),
      hints: ['% change in quantity = (195 − 150) / 150.', 'Elasticity = % change in quantity / % change in price.', 'Revenue = price × units, before and after.'],
      solution: `% change in quantity = 45 / 150 = +30%\n% change in price    = −8 / 80  = −10%\nElasticity = 30 / 10 = 3 (elastic)\n\nRevenue today     = 80 × 150 = €12,000\nRevenue after cut = 72 × 195 = €14,040\nChange            = +€2,040\n\nAdvice for Ion: demand is elastic, so the cut raises revenue.\nCheck the margin too: lower price means less profit per unit.`,
      fields: [{ id: 'el', label: 'Elasticity (absolute)', a: 3, tol: 0.01 }, { id: 'rev', label: 'Revenue change (€)', a: 2040, tol: 0.5 }],
      okMsg: 'Correct! Open the model solution: revenue goes up, but check what happens to profit.',
      badHint: 'Use percentage changes for elasticity, and compare price × units before and after.'
    }
  },
  macro: {
    name: 'Macroeconomics', color: 'var(--econ)', tag: 't-econ', num: true, logicQ: 'Which concept answers this?',
    intro: 'The whole economy and how it hits a business: GDP and growth, inflation, interest and exchange rates, and government policy.',
    lessons: [
      { id: 'macro-1', tier: 'Basic', title: 'GDP, growth and the business cycle', sum: 'Measure the size of an economy and where it is heading.' },
      { id: 'macro-2', tier: 'Basic', title: 'Inflation, nominal and real growth', sum: 'Tell real growth from growth that only comes from higher prices.' },
      { id: 'macro-3', tier: 'Advanced', title: 'Interest rates, exchange rates and policy', sum: 'See how central banks, governments and currencies change your costs and sales.' }
    ],
    levels: [
      { name: 'Core concepts', qs: [
        { q: 'GDP measures…', o: ['The value of all final goods and services produced in a country', 'The money the government spends', 'Total exports', 'The average salary'], a: 0, e: 'GDP = C + I + G + (X − M).' },
        { q: 'The Moldovan leu weakens against the euro. For a shop importing from the EU…', o: ['Imports get more expensive', 'Imports get cheaper', 'Nothing changes', 'Exports get more expensive'], a: 0, e: 'Each euro of goods costs more lei.' },
        { q: 'The unemployment rate is…', o: ['Unemployed people looking for work / labour force', 'Unemployed / total population', 'Jobs lost this year', 'People not working, including students'], a: 0, e: 'Only people in the labour force count.' },
        { q: 'A recession is commonly defined as…', o: ['Two quarters of falling GDP in a row', 'Inflation above 10%', 'One bad month of sales', 'Rising interest rates'], a: 0, e: 'It is a rule of thumb, not a legal definition.' },
        { q: 'Fiscal policy is run by…', o: ['The government (taxes and spending)', 'The central bank (interest rates)', 'Commercial banks', 'The stock exchange'], a: 0, e: 'Monetary policy is the central bank\'s job.' }
      ] },
      { name: 'Inflation and money', qs: [
        { q: 'Deflation is…', o: ['A general fall in prices', 'Slower inflation', 'A weak currency', 'A tax cut'], a: 0, e: 'Prices go down overall.' },
        { q: 'Cost-push inflation comes from…', o: ['Rising production costs such as energy', 'Too much demand', 'Lower taxes', 'More imports'], a: 0, e: 'Demand-pull inflation comes from strong demand.' },
        { q: 'Real interest rate ≈', o: ['Nominal rate − inflation', 'Nominal rate + inflation', 'Inflation − GDP', 'Base rate × 2'], a: 0, e: '8% loan with 6% inflation ≈ 2% real.' },
        { q: 'A salary rose 5% while inflation was 7%. Purchasing power…', o: ['Fell by about 2%', 'Rose 12%', 'Rose 5%', 'Did not change'], a: 0, e: 'Real pay fell.' },
        { q: 'Most central banks target inflation of about…', o: ['2–5% per year', '0% exactly', '20%', '50%'], a: 0, e: 'Low and stable.' }
      ] },
      { name: 'Policy and the open economy', qs: [
        { q: 'A trade deficit means…', o: ['Imports are bigger than exports', 'Exports are bigger than imports', 'The budget is in deficit', 'No trade'], a: 0, e: 'Net exports are negative.' },
        { q: 'Quantitative easing is…', o: ['The central bank buying bonds to push money into the economy', 'A tax increase', 'A trade agreement', 'Printing coins for tourists'], a: 0, e: 'Used when rates are already very low.' },
        { q: 'A budget deficit is when…', o: ['Government spending exceeds tax revenue', 'Exports exceed imports', 'Inflation is negative', 'A company loses money'], a: 0, e: 'Financed by borrowing.' },
        { q: 'Remittances from Moldovans working abroad mostly boost…', o: ['Household consumption at home', 'Government spending', 'Imports of the EU', 'Interest rates'], a: 0, e: 'They raise families\' spending power.' },
        { q: 'A recession usually means for a retailer…', o: ['Lower demand, especially for non-essential goods', 'Higher demand for luxury goods', 'No effect', 'Free supplies'], a: 0, e: 'Electronics and fashion are hit before food.' }
      ] }
    ],
    logic: [
            { s: '"Sales grew 8% this year. Is that good?"', o: ['Compare with inflation (real vs nominal)', 'Compare with the number of employees', 'Look only at last month', 'Check the exchange rate only'], a: 0, e: 'If prices rose 9%, real sales actually fell.' },
      { s: '"The central bank raised the base rate. What happens to sales on instalments?"', o: ['Monetary policy effect: credit gets dearer, sales slow', 'Nothing, rates only affect banks', 'Prices fall to zero', 'Exports rise'], a: 0, e: 'Higher rates reduce credit-financed spending.' },
      { s: '"The leu fell 5% against the euro. What happens to our EU purchases?"', o: ['Exchange rate effect: they cost more lei', 'They get cheaper', 'No change', 'They become exports'], a: 0, e: 'Each euro now costs more lei.' },
      { s: '"Is Moldova in a recession?"', o: ['Check real GDP growth for the last two quarters', 'Look at our own sales only', 'Check the exchange rate only', 'Ask customers'], a: 0, e: 'The common rule: two quarters of falling GDP.' },
      { s: '"The government cut VAT on electronics. Will demand rise?"', o: ['Fiscal policy, plus price elasticity', 'Monetary policy', 'Sunk cost', 'Market share'], a: 0, e: 'A tax cut lowers prices; elasticity tells how much demand reacts.' }
    ],
    task: {
      id: 'macro-t1', from: 'Cristina Lupu', role: 'Finance Manager', init: 'CL', time: 'Thu 09:20',
      title: 'What does a weaker leu cost us?',
      brief: `For the 2027 budget: we buy <b>€50,000</b> of goods from EU suppliers every quarter. Today 1 EUR = <b>19.5 MDL</b>. Our bank warns the leu could weaken by <b>4%</b>. Tell me the <b>quarterly cost in lei today</b>, and <b>how many extra lei per quarter</b> we would pay in that scenario.`,
      table: () => dataTable(['Item', 'Value'], [['EU purchases per quarter', '€50,000'], ['Exchange rate today', '19.5 MDL per EUR'], ['Scenario', 'leu weakens 4% → 19.5 × 1.04 = 20.28 MDL per EUR']]),
      hints: ['Cost in lei = euros × MDL per EUR.', 'New rate = 19.5 × 1.04.', 'Extra cost = new cost − cost today.'],
      solution: `Today:    50,000 × 19.50 = 975,000 lei per quarter\nScenario: 50,000 × 20.28 = 1,014,000 lei per quarter\nExtra cost            = 39,000 lei per quarter (156,000 lei a year)\n\nAdvice for Cristina: either raise lei prices on imported goods,\nbuy euros in advance (a forward contract), or find local suppliers.`,
      fields: [{ id: 'today', label: 'Cost today (lei)', a: 975000, tol: 1 }, { id: 'extra', label: 'Extra cost per quarter (lei)', a: 39000, tol: 1 }],
      okMsg: 'Correct! Open the model solution for the yearly impact and three ways to protect the margin.',
      badHint: 'Multiply euros by the rate, then compare the two rates.'
    }
  },
  bizecon: {
    name: 'Business economics', color: 'var(--econ)', tag: 't-econ', num: true, logicQ: 'Which concept answers this?',
    intro: 'Economics inside a company: costs, margins and break-even, pricing, and whether each order really makes money.',
    lessons: [
      { id: 'bizecon-1', tier: 'Basic', title: 'Costs, margins and break-even', sum: 'Find out when a product starts to make money.' },
      { id: 'bizecon-2', tier: 'Basic', title: 'Pricing: markup, margin and discounts', sum: 'Set prices and know what a discount really costs.' },
      { id: 'bizecon-3', tier: 'Advanced', title: 'Unit economics', sum: 'Check whether each order and each customer makes money.' }
    ],
    levels: [
      { name: 'Core concepts', qs: [
        { q: 'Revenue €200,000, cost of goods sold €140,000. Gross margin is…', o: ['30%', '70%', '€340,000', '43%'], a: 0, e: '(200 − 140) / 200 = 30%.' },
        { q: 'Economies of scale mean…', o: ['Cost per unit falls as volume grows', 'Prices rise with volume', 'Small shops are more efficient', 'Taxes fall for big companies'], a: 0, e: 'Fixed costs are spread over more units, and suppliers give bulk discounts.' },
        { q: 'Profit = …', o: ['Revenue − total costs', 'Revenue − fixed costs', 'Price × quantity', 'Revenue + costs'], a: 0, e: 'Total costs are fixed plus variable.' },
        { q: 'Customer lifetime value (CLV) estimates…', o: ['The total profit a customer brings over the whole relationship', 'The value of one order', 'The cost to acquire a customer', 'The number of customers'], a: 0, e: 'Compare CLV with acquisition cost (CAC).' },
        { q: 'A sunk cost should…', o: ['Not drive future decisions', 'Always be recovered first', 'Be added to the price', 'Be counted as profit'], a: 0, e: 'Money already spent cannot be recovered whatever you decide next.' }
      ] },
      { name: 'Pricing', qs: [
        { q: 'Markup 25% on a €40 cost gives a price of…', o: ['€50', '€65', '€30', '€45'], a: 0, e: '40 × 1.25.' },
        { q: 'Penetration pricing means…', o: ['Start with a low price to win market share fast', 'Start high and lower later', 'Charge cost only', 'Never change prices'], a: 0, e: 'Common for new shops and apps.' },
        { q: 'Psychological pricing example:', o: ['€79.99 instead of €80', 'Same price for everyone', 'Price = cost', 'Rounded prices only'], a: 0, e: 'Charm prices feel cheaper.' },
        { q: 'Bundle pricing means…', o: ['Selling items together for less than separately', 'Charging per gram', 'Selling only one item', 'Hiding the price'], a: 0, e: 'Phone + case + charger.' },
        { q: 'Contribution €30 per unit, 100 units sold. With a discount the contribution falls to €20. Units needed for the same total contribution:', o: ['150', '100', '120', '200'], a: 0, e: '3,000 / 20 = 150.' }
      ] },
      { name: 'Unit economics and decisions', qs: [
        { q: 'Make-or-buy compares…', o: ['The cost of doing it in-house with buying it from a supplier', 'Two marketing campaigns', 'Revenue and GDP', 'Two currencies'], a: 0, e: 'E.g. own delivery fleet versus a courier.' },
        { q: 'Payback period of a €6,000 tool saving €2,000 per year:', o: ['3 years', '2 years', '12 years', '0.33 years'], a: 0, e: '6,000 / 2,000.' },
        { q: 'A product line has positive contribution but a negative profit after shared overheads. Dropping it will…', o: ['Probably lower total profit, since overheads stay', 'Always raise profit', 'Remove the overheads', 'Have no effect'], a: 0, e: 'Shared fixed costs remain.' },
        { q: 'Return on investment (ROI) =', o: ['Gain from investment / cost of investment', 'Revenue / costs', 'Price × quantity', 'Profit / employees'], a: 0, e: 'Often shown as a %.' },
        { q: 'Order value €60, margin 30%, delivery €6, card fee 2% of order. Contribution:', o: ['€10.80', '€18', '€12', '€6'], a: 0, e: '18 − 6 − 1.20 = 10.80.' }
      ] }
    ],
    logic: [
            { s: '"How many units must we sell to cover the new warehouse rent?"', o: ['Break-even analysis', 'Inflation rate', 'Elasticity', 'Sunk cost'], a: 0, e: 'Fixed cost divided by contribution margin.' },
            { s: '"We already spent €20,000 on an app nobody uses. Should we spend €10,000 more?"', o: ['Ignore the sunk cost; judge only future costs and benefits', 'Yes, to recover the €20,000', 'Yes, always finish what you start', 'Add the €20,000 to product prices'], a: 0, e: 'The €20,000 is gone whatever you decide.' },
      { s: '"Set prices at cost plus a fixed percentage."', o: ['Cost-plus pricing with a markup', 'Penetration pricing', 'GDP', 'Elasticity of supply'], a: 0, e: 'Simple and common for resellers.' },
      { s: '"If we give 20% off, how many more units do we need to sell?"', o: ['Compare contribution per unit before and after', 'Look at revenue only', 'Check inflation', 'Opportunity cost'], a: 0, e: 'Total contribution must stay the same.' },
      { s: '"Do small orders actually make us money after delivery?"', o: ['Unit economics: contribution per order', 'Market share', 'GDP per capita', 'Consumer surplus'], a: 0, e: 'Subtract per-order costs from the gross profit.' }
    ],
    task: {
      id: 'bizecon-t1', from: 'Cristina Lupu', role: 'Finance Manager', init: 'CL', time: 'Fri 10:30',
      title: 'Will the headphones campaign pay off?',
      brief: `Marketing wants a one-month campaign for our new wireless headphones. Before I approve the budget, tell me <b>how many headphones we must sell to break even</b> and <b>what our contribution margin is in %</b>. The numbers are below.`,
      table: () => `<div class="tbl-wrap"><table class="data"><thead><tr><th>Item</th><th>Value</th></tr></thead><tbody>
        <tr><td>Selling price per unit</td><td class="num">€80</td></tr>
        <tr><td>Purchase price per unit</td><td class="num">€42</td></tr>
        <tr><td>Delivery and packaging per unit</td><td class="num">€8</td></tr>
        <tr><td>Campaign ads (one month)</td><td class="num">€3,000</td></tr>
        <tr><td>Influencer fee (one month)</td><td class="num">€1,500</td></tr>
      </tbody></table></div>`,
      hints: ['Sort the costs: which change with every unit sold, and which are paid once?', 'Variable cost per unit = purchase + delivery. Fixed costs = ads + influencer.', 'Break-even = fixed costs / (price − variable cost).'],
      solution: `Variable cost per unit = 42 + 8 = €50\nContribution margin    = 80 − 50 = €30 per unit = 30 / 80 = 37.5%\nFixed campaign costs   = 3,000 + 1,500 = €4,500\nBreak-even             = 4,500 / 30 = 150 headphones\n\nAdvice for Cristina: approve only if marketing expects to sell\nclearly more than 150 headphones in the month.`,
      fields: [{ id: 'units', label: 'Break-even (units)', a: 150, tol: 0.01 }, { id: 'cm', label: 'Contribution margin (%)', a: 37.5, tol: 0.06 }],
      okMsg: 'Correct! Open the model solution to see the full calculation and what to tell Cristina.',
      badHint: 'Split the costs into per-unit (variable) and one-off (fixed) first.'
    },
    moreTasks: [
      { id: 'bizecon-t2', from: 'Victoria Popa', role: 'Operations Director', init: 'VP', time: 'Mon 10:15', level: 'Mid',
        title: 'Are we losing sales to empty shelves?',
        brief: `Customers complain that items are often out of stock. For five key products over the last <b>30 days</b>, give me our <b>stock availability in %</b> (in-stock product-days ÷ all product-days) and an estimate of the <b>revenue we lost</b> on the days we had nothing to sell.`,
        table: () => dataTable(['Product', 'Units sold per day (when in stock)', 'Days out of stock', 'Price (€)'], [['Wireless headphones', 4, 6, 50], ['Electric kettle', 3, 0, 40], ['Phone case', 10, 3, 8], ['24" monitor', 2, 5, 150], ['Desk lamp', 5, 2, 20]]),
        hints: ['All product-days = 5 products × 30 days.', 'In-stock days = all product-days − the days out of stock.', 'Lost revenue per product = units per day × days out × price.'],
        solution: `Product-days     = 5 × 30 = 150\nDays out         = 6 + 0 + 3 + 5 + 2 = 16\nAvailability     = (150 − 16) / 150 = 89.33%\n\nLost revenue:\n  Headphones  4 × 6 × 50  = 1,200\n  Kettle      3 × 0 × 40  =     0\n  Phone case 10 × 3 × 8   =   240\n  Monitor     2 × 5 × 150 = 1,500\n  Desk lamp   5 × 2 × 20  =   200\n  Total                   = €3,140\n\nAdvice for Victoria: the monitor and headphones cause 86% of the loss.\nRaise their reorder points first.`,
        fields: [{ id: 'avail', label: 'Stock availability (%)', a: 89.333, tol: 0.01 }, { id: 'lost', label: 'Lost revenue (€)', a: 3140, tol: 0.5 }],
        okMsg: 'Correct! Open the model solution to see which two products to fix first.',
        badHint: 'Count product-days (5 × 30), and multiply units × days out × price for each product.' },
      { id: 'bizecon-t3', level: 'Mid', from: 'Mihai Grosu', role: 'CEO', init: 'MG', time: 'Fri 17:20',
        title: 'Should we open a store in Ungheni?',
        brief: `We're thinking about a ninth store, in Ungheni. Opening it costs <b>€60,000</b>. We expect <b>€25,000 revenue per month</b> at our usual <b>32% gross margin</b>, and rent plus staff would cost <b>€5,000 per month</b>. Give me the <b>monthly profit</b> of the store and the <b>payback period in months</b>.`,
        table: () => dataTable(['Item', 'Value'], [['Opening cost (one-off)', '€60,000'], ['Expected revenue per month', '€25,000'], ['Gross margin', '32%'], ['Rent and staff per month', '€5,000']]),
        hints: ['Gross profit per month = revenue × 32%.', 'Monthly profit = gross profit − rent and staff.', 'Payback = opening cost / monthly profit.'],
        solution: `Gross profit  = 25,000 × 0.32 = €8,000 per month\nMonthly profit = 8,000 − 5,000 = €3,000\nPayback        = 60,000 / 3,000 = 20 months\n\nAdvice for Mihai: 20 months is acceptable for retail if the revenue\nforecast holds. Ask how the €25,000 was estimated, and check what\nhappens at €20,000 (profit €1,400, payback about 43 months).`,
        fields: [{ id: 'profit', label: 'Monthly profit (€)', a: 3000, tol: 0.5 }, { id: 'months', label: 'Payback (months)', a: 20, tol: 0.05 }],
        okMsg: 'Correct! Open the model solution to see the risk check on the revenue forecast.',
        badHint: 'Use gross profit (32% of revenue), not revenue, before subtracting rent and staff.' }
    ]
  },
  pybasics: {
    name: 'Python Basics', color: 'var(--py)', tag: 't-py', num: true, logicQ: 'Which Python building block fits?',
    intro: 'Start from zero: variables, lists and dictionaries, conditions, loops and functions. Everything you need before Python for Data.',
    lessons: [
      { id: 'pybasics-1', tier: 'Basic', title: 'Variables, types and operators', sum: 'Store values, do arithmetic and print the result.' },
      { id: 'pybasics-2', tier: 'Basic', title: 'Lists, dictionaries and conditions', sum: 'Keep many values together and make decisions with if.',
        before: { k: 'datathink', i: 7, why: 'if runs code only when a condition is true. What conditions, true and false are is explained in Data thinking (about 10 minutes).' } },
      { id: 'pybasics-3', tier: 'Basic', title: 'Loops and functions', sum: 'Repeat work for every item and package logic you reuse.' },
      { id: 'pybasics-4', tier: 'Basic', title: 'Python style: PEP 8', sum: 'How Python code is usually written and named, and the tools that check it.',
        before: { k: 'datathink', i: 32, why: 'Why code standards matter and the naming styles are explained once in Data thinking. This lesson adds only the Python rules.' } }
    ],
    levels: [
      { name: 'Values and types', qs: [
        { q: 'What does int("5") + 1 return?', o: ['6', '"51"', 'An error', '5.1'], a: 0, e: 'int() turns the text into a number first.' },
        { q: 'What does "5" + "1" return?', o: ['"51"', '6', 'An error', '"6"'], a: 0, e: '+ joins text.' },
        { q: 'A comment in Python starts with…', o: ['#', '//', '--', '/*'], a: 0, e: 'Everything after # is ignored.' },
        { q: 'What is 7 / 2?', o: ['3.5', '3', '4', '1'], a: 0, e: '/ always gives a float; 7 // 2 gives 3.' },
        { q: 'Which is a valid variable name?', o: ['total_sales', '2nd_total', 'total-sales', 'total sales'], a: 0, e: 'Letters, digits and _, not starting with a digit.' }
      ] },
      { name: 'Collections and conditions', qs: [
        { q: 'amounts = [420, 85, 60]. amounts[-1] is…', o: ['60', '420', '85', 'An error'], a: 0, e: '-1 means the last item.' },
        { q: 'sales.get("Cahul", 0) returns 0 when…', o: ['"Cahul" is not a key', 'Cahul has 0 sales only', 'Always', 'Never'], a: 0, e: 'get() gives a default instead of a KeyError.' },
        { q: '"Balti" in ["Chisinau", "Balti"] is…', o: ['True', 'False', '1', 'An error'], a: 0, e: 'in checks membership.' },
        { q: 'Which value counts as False in an if?', o: ['An empty list []', '[0]', '"False"', '-1'], a: 0, e: 'Empty collections, 0, "" and None are falsy.' },
        { q: 'amount = 250. if amount > 300: x = "A" elif amount > 200: x = "B" else: x = "C". x is…', o: ['"B"', '"A"', '"C"', 'None'], a: 0, e: 'The first true branch wins: 250 > 200.' }
      ] },
      { name: 'Loops and functions', qs: [
        { q: 'How many times does for i in range(2, 6): run?', o: ['4', '6', '5', '3'], a: 0, e: '2, 3, 4, 5.' },
        { q: 'break inside a loop…', o: ['Stops the loop immediately', 'Skips to the next item', 'Restarts the loop', 'Ends the program'], a: 0, e: 'continue skips to the next item.' },
        { q: 'def f(x): x * 2 (no return). f(3) returns…', o: ['None', '6', '3', 'An error'], a: 0, e: 'Without return a function gives None.' },
        { q: 'sales["Cahul"] when "Cahul" is not in the dictionary raises…', o: ['KeyError', 'IndexError', 'TypeError', 'Nothing, it returns 0'], a: 0, e: 'Use get() to avoid it.' },
        { q: '[a * 2 for a in [1, 2, 3]] gives…', o: ['[2, 4, 6]', '[1, 2, 3, 1, 2, 3]', '12', '[1, 4, 9]'], a: 0, e: 'A list comprehension: a loop in one line.' }
      ] }
    ],
    logic: [
      { s: '"Do the same check for every order in the file."', o: ['for loop', 'dictionary', 'f-string', 'comment'], a: 0, e: 'Repeat per item.' },
      { s: '"Look up the price of a product by its code."', o: ['dictionary', 'list', 'while True loop', 'bool'], a: 0, e: 'Key → value.' },
      { s: '"Gold customers get 10%, silver 5%, everyone else 0%."', o: ['if / elif / else', 'for loop', 'list', 'range'], a: 0, e: 'Choose one branch by condition.' },
      { s: '"We calculate VAT in five different places in the script."', o: ['A function', 'Copy and paste it', 'A comment', 'A longer variable name'], a: 0, e: 'Write it once, call it everywhere.' },
      { s: '"Keep the order IDs in the order they arrived."', o: ['list', 'dictionary', 'bool', 'int'], a: 0, e: 'Lists keep their order.' }
    ],
    task: {
      id: 'pybasics-t1', from: 'Radu Ceban', role: 'Sales Specialist', init: 'RC', time: 'Fri 13:05',
      title: 'How much loyalty bonus do we pay?',
      brief: `I wrote my first Python script for the loyalty bonus, but I'm not sure it's right. Can you run it in your head and tell me <b>what it prints</b> for the bonus, and <b>how many orders get no bonus at all</b>?`,
      table: () => `<pre class="code">orders = [420, 85, 310, 150, 520, 95]\nbonus = 0\n\nfor amount in orders:\n    if amount >= 300:\n        bonus += amount * 0.05\n    elif amount >= 100:\n        bonus += 5\n\nprint(bonus)</pre>`,
      hints: ['Go through the list one amount at a time.', '300 or more: add 5% of the amount. From 100 to 299: add a flat 5. Below 100: add nothing.', 'Orders below 100 get no bonus.'],
      solution: `420 → 420 × 0.05 = 21\n 85 → below 100   = 0\n310 → 310 × 0.05 = 15.5\n150 → flat 5      = 5\n520 → 520 × 0.05 = 26\n 95 → below 100   = 0\n\nprint(bonus) → 67.5\nOrders with no bonus: 85 and 95 → 2`,
      fields: [{ id: 'bonus', label: 'Printed bonus', a: 67.5, tol: 0.01 }, { id: 'none', label: 'Orders with no bonus', a: 2, tol: 0.01 }],
      okMsg: 'Correct! The script works. Open the model solution to see each step of the loop.',
      badHint: 'Check which branch each amount falls into. Only the first true branch runs.'
    }
  },
  dataeng: {
    name: 'Data Engineering', color: 'var(--de)', tag: 't-de', num: true, logicQ: 'Which data engineering practice fits?',
    intro: 'How data gets from apps and files into clean, reliable tables: storage (warehouse, lake, lakehouse), pipelines (ETL and ELT), data modelling, data quality and scheduling.',
    lessons: [
      { id: 'dataeng-0', tier: 'Basic', title: 'Warehouse and data lake: technical additions', sum: 'How data is loaded, stored and paid for in a warehouse and a lake.',
        before: { k: 'datathink', i: 20, why: 'This lesson adds technical depth to the Data thinking lesson on the operational database, warehouse and data lake. Read that one first (about 10 minutes); the basics are not repeated here.' } },
      { id: 'dataeng-1', tier: 'Basic', title: 'Pipelines: ETL and ELT', sum: 'Move data from sources into a warehouse, step by step.' },
      { id: 'dataeng-2', tier: 'Advanced', title: 'Data modelling: star schema and grain', sum: 'Design tables that are easy and fast to analyse.' },
      { id: 'dataeng-3', tier: 'Advanced', title: 'Data quality and orchestration', sum: 'Catch bad data early and run every step in the right order.' },
      { id: 'dataeng-4', tier: 'Expert', title: 'Scheduled SQL at scale: from database jobs to orchestration', sum: 'What changes when dozens of jobs depend on each other.',
        before: { k: 'sqleng', i: 27, why: 'Database jobs (and the temporary tables, views and stored procedures before them) are explained once in SQL. This lesson adds what engineers do when there are many of them.' } }
    ],
    levels: [
      { name: 'Pipelines', qs: [
        { q: 'ETL stands for…', o: ['Extract, Transform, Load', 'Export, Test, Launch', 'Edit, Track, Log', 'Extract, Transfer, Lock'], a: 0, e: 'The three steps of a pipeline.' },
        { q: 'Warehouse vs operational database:', o: ['The warehouse is built for analysis; the operational DB runs the app', 'They are the same', 'The warehouse runs the checkout', 'The app DB is for dashboards'], a: 0, e: 'Analytics queries would slow the shop down.' },
        { q: 'Which is a typical cloud data warehouse?', o: ['BigQuery, Snowflake or Redshift', 'Word', 'Photoshop', 'Outlook'], a: 0, e: 'Built for large analytical queries.' },
        { q: 'A cron schedule "0 2 * * *" runs a job…', o: ['Every day at 02:00', 'Every 2 minutes', 'On the 2nd of each month', 'Twice a day'], a: 0, e: 'minute hour day month weekday.' },
        { q: 'Pulling exchange rates from a website\'s JSON endpoint is extracting from…', o: ['An API', 'A data warehouse', 'A dashboard', 'A star schema'], a: 0, e: 'APIs return data over HTTP.' }
      ] },
      { name: 'Modelling', qs: [
        { q: 'Normalised vs denormalised:', o: ['Normalised splits data to avoid repeats; denormalised repeats data to make queries simpler', 'They mean the same', 'Normalised is always faster to query', 'Denormalised has no tables'], a: 0, e: 'Warehouses often denormalise dimensions.' },
        { q: 'Which belongs in a dimension table?', o: ['Product category', 'Revenue per order line', 'Quantity sold', 'Discount amount per sale'], a: 0, e: 'Descriptive attributes go in dimensions.' },
        { q: 'A date dimension helps because…', o: ['Weekday, month, holiday flags are ready to filter and group', 'Dates cannot be stored otherwise', 'It saves the source system', 'It replaces the fact table'], a: 0, e: 'Analysts group by calendar attributes all the time.' },
        { q: 'SCD type 1 means…', o: ['Overwrite the old value, no history', 'Add a new row with dates', 'Add a column per change', 'Delete the record'], a: 0, e: 'Type 2 keeps history; type 1 does not.' },
        { q: 'A "data mart" is…', o: ['A subject-specific set of tables, e.g. for Sales', 'A shop that sells data', 'A backup', 'A type of chart'], a: 0, e: 'Built for one team or topic.' }
      ] },
      { name: 'Quality and operations', qs: [
        { q: 'Incremental load means…', o: ['Load only new or changed rows since the last run', 'Reload everything every time', 'Load one column at a time', 'Load data by hand'], a: 0, e: 'Use a watermark such as updated_at.' },
        { q: 'A freshness test fails when…', o: ['The table has not been updated within the expected time', 'There are duplicates', 'A column is null', 'The table is too big'], a: 0, e: 'It catches stuck pipelines.' },
        { q: 'Partitioning a big orders table by date helps because…', o: ['Queries for one day scan only that partition', 'It removes duplicates', 'It encrypts data', 'It changes the grain'], a: 0, e: 'Less data scanned, faster and cheaper.' },
        { q: 'A data contract is…', o: ['An agreement on the schema and quality a source team delivers', 'A legal sale of data', 'A dashboard license', 'An employee contract'], a: 0, e: 'It stops surprise changes breaking pipelines.' },
        { q: 'When a quality test fails in the DAG, the best default is…', o: ['Stop downstream tasks and alert the owner', 'Ignore it and publish', 'Delete the source', 'Rerun forever'], a: 0, e: 'Bad data should not reach dashboards.' }
      ] }
    ],
    logic: [
      { s: '"Each night, load only the orders created since the last run."', o: ['Incremental load with a watermark', 'Full reload of all history', 'Manual CSV export', 'SCD type 1'], a: 0, e: 'Faster and cheaper than reloading everything.' },
      { s: '"When a customer moves city, old orders must still show the old city."', o: ['SCD type 2 dimension', 'Overwrite the city', 'Delete old orders', 'A freshness test'], a: 0, e: 'Keep history with valid-from / valid-to.' },
      { s: '"If yesterday\'s job is re-run, revenue must not double."', o: ['Make the load idempotent (MERGE / upsert)', 'Run it faster', 'Add a dashboard filter', 'Partition by city'], a: 0, e: 'Same input, same result.' },
      { s: '"Alert me if the orders table has not updated for 24 hours."', o: ['Freshness test', 'Unique test', 'Star schema', 'ELT'], a: 0, e: 'Freshness checks the last load time.' },
      { s: '"Refresh the dashboard only after the data has loaded and passed the tests."', o: ['Orchestrator DAG with dependencies', 'Two separate cron jobs at random times', 'A manual email', 'A bigger server'], a: 0, e: 'Dependencies guarantee the order.' }
    ],
    task: {
      id: 'dataeng-t1', level: 'Mid', from: 'Diana Munteanu', role: 'Analytics Lead', init: 'DM', time: 'Mon 08:50',
      title: 'Clean the November extract before it loads',
      brief: `The first November extract from the shop API is below. Before we load it, apply our rules: <b>remove exact duplicate rows</b> (keep one copy), <b>reject rows with a missing or negative amount</b>, and <b>reject rows whose customer_id is not in customers</b> (we have C01 to C08). Keep all statuses. Tell me how many duplicate rows you removed, how many rows you rejected, and how many rows will load.`,
      table: () => dataTable(['order_id','order_date','customer_id','amount','status'], [
        [1013,'2026-11-01','C01',150,'Delivered'],[1014,'2026-11-01','C03',90,'Delivered'],[1014,'2026-11-01','C03',90,'Delivered'],
        [1015,'2026-11-02','C05',null,'Delivered'],[1016,'2026-11-02','C09',210,'Delivered'],[1017,'2026-11-03','C02',75,'Cancelled'],
        [1018,'2026-11-03','C06',330,'Delivered'],[1018,'2026-11-03','C06',330,'Delivered'],[1019,'2026-11-04','C07',-40,'Delivered'],
        [1020,'2026-11-04','C08',120,'Delivered']]),
      hints: ['Start with duplicates: which rows appear twice, exactly the same?', 'Then check each remaining row: is amount missing or below 0? Is the customer in C01 to C08?', 'Loaded = 10 − duplicates removed − rejected.'],
      solution: `10 rows extracted.\n\nDuplicates removed: second copies of 1014 and 1018 → 2\nRejected:\n  1015 – amount missing\n  1016 – customer C09 does not exist\n  1019 – negative amount (−40)\n  → 3\nLoaded: 10 − 2 − 3 = 5  (1013, 1014, 1017, 1018, 1020)\n\nIn SQL (staging → clean):\nSELECT DISTINCT s.*\nFROM staging_orders s\nJOIN customers c ON c.customer_id = s.customer_id\nWHERE s.amount IS NOT NULL AND s.amount >= 0;\n\nSend the 3 rejected rows to a quarantine table and tell the API owner.`,
      fields: [{ id: 'dups', label: 'Duplicate rows removed', a: 2, tol: 0.01 }, { id: 'rej', label: 'Rows rejected', a: 3, tol: 0.01 }, { id: 'load', label: 'Rows loaded', a: 5, tol: 0.01 }],
      okMsg: 'Correct! Open the model solution to see the SQL and what to do with the rejected rows.',
      badHint: 'Remove duplicates first, then apply the amount and customer rules to what is left.'
    }
  },
  python: {
    name: 'Python for Data', color: 'var(--py)', tag: 't-py', num: true, logicQ: 'Which pandas tool does this?',
    intro: 'Analyse data with Python and pandas: load a table, filter it, group it and clean it. The examples use Hristalic Corporation\'s orders as a DataFrame called df.',
    lessons: [
      { id: 'python-1', tier: 'Basic', title: 'DataFrames: load, look, filter', sum: 'Read a file into a table and keep only the rows you need.' },
      { id: 'python-2', tier: 'Basic', title: 'groupby and aggregation', sum: 'Summarise a table per group, like a pivot table in code.' },
      { id: 'python-3', tier: 'Advanced', title: 'Cleaning: missing values and duplicates', sum: 'Find and fix the messy parts before you analyse.' }
    ],
    levels: [
      { name: 'Python basics', qs: [
        { q: 'Python lists start counting at…', o: ['0', '1', '-1', 'Any number you choose'], a: 0, e: 'The first item is [0].' },
        { q: 'len([10, 20, 30]) returns…', o: ['3', '60', '30', '2'], a: 0, e: 'len counts items.' },
        { q: 'Which is a dictionary?', o: ["{'city': 'Balti', 'orders': 3}", "['Balti', 3]", "('Balti', 3)", "<Balti, 3>"], a: 0, e: 'Dictionaries map keys to values with curly braces.' },
        { q: 'for x in [1, 2, 3]: print(x * 2) prints…', o: ['2, 4, 6 on separate lines', '6', '[2, 4, 6]', '1, 2, 3'], a: 0, e: 'The loop runs once per item.' },
        { q: 'Where do analysts usually run Python step by step and see tables and charts?', o: ['Jupyter notebooks', 'Notepad', 'Command prompt only', 'Word'], a: 0, e: 'Notebooks mix code, output and notes.' }
      ] },
      { name: 'pandas essentials', qs: [
        { q: 'df.loc vs df.iloc:', o: ['loc uses labels, iloc uses positions', 'They are the same', 'iloc uses labels, loc uses positions', 'loc is only for columns'], a: 0, e: 'iloc[0] is the first row by position.' },
        { q: 'Join orders with customers on customer_id:', o: ["pd.merge(orders, customers, on='customer_id')", 'orders + customers', 'orders.append(customers)', "pd.concat(orders, customers, key='customer_id')"], a: 0, e: 'merge works like a SQL JOIN; use how=\'left\' for a LEFT JOIN.' },
        { q: 'Select two columns:', o: ["df[['city', 'amount']]", "df['city', 'amount']", 'df.city.amount', "df.select('city', 'amount')"], a: 0, e: 'A list of column names inside the brackets.' },
        { q: 'Add a column with amount including 20% VAT:', o: ["df['gross'] = df['amount'] * 1.2", "df.add('gross', amount*1.2)", "df['amount'] * 1.2 = df['gross']", "df.gross == df.amount * 1.2"], a: 0, e: 'Operations apply to the whole column at once.' },
        { q: 'df.describe() shows…', o: ['Count, mean, std, min, quartiles and max of numeric columns', 'The column names only', 'The first 5 rows', 'Missing values only'], a: 0, e: 'A quick statistical summary.' }
      ] },
      { name: 'Analysis and charts', qs: [
        { q: 'Revenue per city (rows) and category (columns):', o: ["df.pivot_table(index='city', columns='category', values='amount', aggfunc='sum')", "df.groupby('city').plot()", "df.transpose()", "df.melt('city')"], a: 0, e: 'pivot_table is Excel\'s PivotTable in code.' },
        { q: 'Get the month number from a datetime column:', o: ["df['order_date'].dt.month", "df['order_date'].month()", "month(df['order_date'])", "df['order_date'][5:7]"], a: 0, e: 'The .dt accessor works on datetime columns.' },
        { q: 'Which library is the classic choice for charts?', o: ['matplotlib (and seaborn on top)', 'requests', 'os', 'json'], a: 0, e: 'df.plot() uses matplotlib behind the scenes.' },
        { q: 'df[\'size\'] = df[\'amount\'].apply(lambda x: \'Large\' if x >= 300 else \'Small\') does what?', o: ['Labels each order Large or Small', 'Deletes small orders', 'Sums large orders', 'Raises an error'], a: 0, e: 'apply runs the function on every value.' },
        { q: 'Save the result for a manager who uses Excel:', o: ["df.to_excel('report.xlsx', index=False)", "df.save('report.xlsx')", "print(df)", "df.export()"], a: 0, e: 'to_csv and to_excel write files.' }
      ] }
    ],
    logic: [
      { s: '"Attach each customer\'s email to their orders."', o: ['pd.merge', 'value_counts', 'drop_duplicates', 'fillna'], a: 0, e: 'Combining two tables by a key is a merge.' },
      { s: '"How many orders are in each status?"', o: ['value_counts', 'pivot_table with three levels', 'merge', 'to_datetime'], a: 0, e: 'Counting each distinct value.' },
      { s: '"The export has the same orders twice."', o: ['drop_duplicates', 'dropna', 'sort_values', 'describe'], a: 0, e: 'Remove repeated rows.' },
      { s: '"Revenue per city and category in one table."', o: ['pivot_table', 'head', 'len', 'isna'], a: 0, e: 'Two dimensions at once.' },
      { s: '"Some delivery times are blank. Use the typical value instead."', o: ['fillna with the median', 'dropna on the whole table', 'drop_duplicates', 'astype(str)'], a: 0, e: 'Fill gaps without losing rows.' }
    ],
    task: {
      id: 'python-t1', from: 'Diana Munteanu', role: 'Analytics Lead', init: 'DM', time: 'Mon 14:15',
      title: 'Check the category script before it goes to the board',
      brief: `A colleague wrote this script for the board report. Before I send it, run it in your head on the October orders below: what is the <b>sum for Electronics</b> and the <b>count for Home</b> in the result?`,
      table: () => `<pre class="code">import pandas as pd\n\ndf = pd.read_csv('orders.csv')\ndelivered = df[df['status'] == 'Delivered']\nby_cat = delivered.groupby('category')['amount'].agg(['sum', 'count'])\nprint(by_cat)</pre>` + ordersMini(),
      hints: ['The script only keeps Delivered orders. Cross out the rest.', 'For Electronics, add the delivered amounts.', 'For Home, count the delivered orders.'],
      solution: `Delivered orders only:\n  Electronics: 420 + 310 + 520 + 390 = 1,640 (4 orders)\n  Home:        85 + 150 + 95       = 330   (3 orders)\n  Fashion:     70 + 110            = 180   (2 orders)\n\nprint(by_cat):\n              sum  count\ncategory\nElectronics  1640      4\nFashion       180      2\nHome          330      3`,
      fields: [{ id: 'esum', label: 'Electronics sum (€)', a: 1640, tol: 0.01 }, { id: 'hcount', label: 'Home count', a: 3, tol: 0.01 }],
      okMsg: 'Correct! The script is right. Open the model solution to see the full printed table.',
      badHint: 'Remember the first filter: only Delivered orders reach groupby.'
    }
  },
  powerbi: {
    name: 'Power BI', color: 'var(--pbi)', tag: 't-pbi', num: true, logicQ: 'Which Power BI feature does this?',
    intro: 'Build the reports managers open every morning: a clean data model, DAX measures and clear visuals, on Hristalic Corporation\'s orders.',
    lessons: [
      { id: 'powerbi-1', tier: 'Basic', title: 'Data model: facts, dimensions, relationships', sum: 'Connect tables the right way before you build any chart.' },
      { id: 'powerbi-2', tier: 'Advanced', title: 'DAX measures and CALCULATE', sum: 'Write the formulas behind every number on a report.' },
      { id: 'powerbi-3', tier: 'Advanced', title: 'Visuals, slicers and filter context', sum: 'Pick the right chart and let users filter the whole page.' }
    ],
    levels: [
      { name: 'Model basics', qs: [
        { q: 'Power BI Desktop vs Power BI Service:', o: ['Desktop to build, Service to share online', 'They are the same app', 'Service to build, Desktop to share', 'Desktop only works offline'], a: 0, e: 'Build locally, publish to the cloud.' },
        { q: 'A dimension table describes…', o: ['Who, what, where, when', 'Only numbers to add up', 'Errors in the data', 'The report layout'], a: 0, e: 'Customers, products, dates, cities.' },
        { q: 'Why add a separate Date table?', o: ['For time intelligence like year-to-date and month-over-month', 'To save space', 'Because dates cannot be in a fact table', 'To hide dates'], a: 0, e: 'Mark it as a date table and DAX time functions work.' },
        { q: 'Scheduled refresh means…', o: ['The dataset reloads data automatically at set times', 'The report redesigns itself', 'Users must click refresh', 'The PC restarts'], a: 0, e: 'Set it up in the Service.' },
        { q: 'Filters normally flow…', o: ['From the "one" side to the "many" side', 'From the many side to the one side', 'Randomly', 'Only within one table'], a: 0, e: 'Dimension filters the fact table.' }
      ] },
      { name: 'DAX', qs: [
        { q: 'Count distinct customers who ordered:', o: ['DISTINCTCOUNT(orders[customer_id])', 'COUNT(customers)', 'SUM(orders[customer_id])', 'COUNTROWS(orders)'], a: 0, e: 'DISTINCTCOUNT ignores repeats.' },
        { q: 'Revenue for all cities, ignoring the city slicer:', o: ['CALCULATE([Revenue], ALL(orders[city]))', 'SUM(ALL)', '[Revenue] / 0', 'FILTER([Revenue])'], a: 0, e: 'ALL removes filters from a column or table.' },
        { q: 'Year-to-date revenue:', o: ['TOTALYTD([Revenue], dates[date])', 'SUM(YEAR)', 'YTD = [Revenue] * 12', 'DATEADD([Revenue])'], a: 0, e: 'A time-intelligence function; needs a date table.' },
        { q: 'A measure shows the same total on every row of a table by city. The likely cause is…', o: ['No relationship between the tables, so the filter does not reach the fact table', 'Too many rows', 'The colour theme', 'The font size'], a: 0, e: 'Check the model view first.' },
        { q: 'VAR in DAX is used to…', o: ['Store an intermediate result inside a measure', 'Create a new table on disk', 'Change the font', 'Declare a slicer'], a: 0, e: 'VAR … RETURN makes measures readable and faster.' }
      ] },
      { name: 'Reports and sharing', qs: [
        { q: 'Click a bar and jump to a detail page for that city:', o: ['Drill-through', 'Bookmark', 'Theme', 'Tooltip'], a: 0, e: 'Drill-through passes the filter to a detail page.' },
        { q: 'A good executive dashboard has…', o: ['A few key KPIs at the top, details below', 'Every possible chart', 'Only tables', 'No titles'], a: 0, e: 'Summary first, detail later.' },
        { q: 'Show a number vs target with a coloured status:', o: ['KPI visual or card with conditional formatting', 'Pie chart', 'Map', 'Word cloud'], a: 0, e: 'Make status visible at a glance.' },
        { q: 'Share a report with colleagues inside the company:', o: ['Publish to a workspace or app in the Service', 'Email the .pbix to everyone', 'Take screenshots', 'Print it'], a: 0, e: 'Apps and workspaces control who sees what.' },
        { q: 'Power BI\'s formula language is called…', o: ['DAX', 'SQL', 'VBA', 'M only'], a: 0, e: 'Power Query uses M; measures use DAX.' }
      ] }
    ],
    logic: [
      { s: '"The CSV has extra header rows and text in number columns."', o: ['Power Query', 'A slicer', 'A card visual', 'Row-level security'], a: 0, e: 'Clean before loading.' },
      { s: '"Return rate must never show an error, even for cities with no sales."', o: ['DIVIDE in a measure', 'A plain "/"', 'A pie chart', 'A bookmark'], a: 0, e: 'DIVIDE handles zero.' },
      { s: '"Each regional manager may only see their region."', o: ['Row-level security', 'A hidden column', 'A separate file per region', 'A slicer'], a: 0, e: 'Users could just change a slicer.' },
      { s: '"Show how revenue changed month by month."', o: ['Line chart', 'Card', 'Pie chart', 'Table only'], a: 0, e: 'Trends are lines.' },
      { s: '"Total revenue on every row so I can calculate each city\'s share."', o: ['CALCULATE with ALL', 'SUM only', 'COUNTROWS', 'A calculated column with text'], a: 0, e: 'ALL removes the city filter for the denominator.' }
    ],
    task: {
      id: 'powerbi-t1', from: 'Ana Rotaru', role: 'Head of Sales', init: 'AR', time: 'Wed 09:40',
      title: 'Add a return-rate KPI to the sales dashboard',
      brief: `I want a new KPI card: <b>return rate by value</b> = amount of Returned orders ÷ amount of all orders (any status). Please write the DAX measure and tell me <b>the returned amount</b> and <b>the return rate in %</b> it will show for October, so I can check the card.`,
      table: () => ordersMini(),
      hints: ['Returned amount: CALCULATE(SUM(orders[amount]), orders[status] = "Returned").', 'Total amount: SUM over all 12 orders, whatever the status.', 'Return rate = DIVIDE(returned, total). Multiply by 100 for %.'],
      solution: `Returned Amount = CALCULATE(SUM(orders[amount]), orders[status] = "Returned")\nTotal Amount    = SUM(orders[amount])\nReturn Rate %   = DIVIDE([Returned Amount], [Total Amount])\n\nOctober: returned = 60 + 280 = €340\n         total    = €2,535\n         rate     = 340 / 2,535 = 13.41%\n\nFormat Return Rate % as a percentage in the card.`,
      fields: [{ id: 'ret', label: 'Returned amount (€)', a: 340, tol: 0.01 }, { id: 'rate', label: 'Return rate (%)', a: 13.41, tol: 0.02 }],
      okMsg: 'Correct! Open the model solution to see the DAX measures for the card.',
      badHint: 'The total uses all 12 orders, not only delivered ones.'
    }
  },
  tableau: {
    name: 'Tableau', color: 'var(--tab)', tag: 't-tab', num: true, logicQ: 'Which Tableau feature does this?',
    intro: 'Explore and present data visually: drag fields into views, write calculated fields and LOD expressions, and build dashboards people can click.',
    lessons: [
      { id: 'tableau-1', tier: 'Basic', title: 'Dimensions, measures and your first view', sum: 'Understand the blue and green pills and how Tableau aggregates.' },
      { id: 'tableau-2', tier: 'Basic', title: 'Calculated fields', sum: 'Create new fields with IF logic and ratios.' },
      { id: 'tableau-3', tier: 'Advanced', title: 'LOD expressions and dashboards', sum: 'Calculate at a different level than the view, then combine views into a dashboard.' }
    ],
    levels: [
      { name: 'Building views', qs: [
        { q: 'Discrete fields create… and continuous fields create…', o: ['Headers / axes', 'Axes / headers', 'Colours / sizes', 'Filters / labels'], a: 0, e: 'Blue pills give headers, green pills give axes.' },
        { q: 'Show Me helps you…', o: ['Pick a chart type for the selected fields', 'Share the workbook', 'Write SQL', 'Clean data'], a: 0, e: 'It highlights chart types that fit.' },
        { q: 'Extract vs live connection:', o: ['An extract is a saved snapshot; live queries the source each time', 'They are the same', 'Live is always faster', 'Extracts cannot be refreshed'], a: 0, e: 'Extracts are fast and can be scheduled to refresh.' },
        { q: 'Put Order Date on Columns as continuous MONTH to get…', o: ['A timeline axis', 'One header per month name only', 'A map', 'A pie'], a: 0, e: 'Continuous dates make a time axis.' },
        { q: 'Free place to publish public dashboards:', o: ['Tableau Public', 'Tableau Prep', 'Tableau Bridge', 'Excel Online'], a: 0, e: 'Great for a portfolio; data is public.' }
      ] },
      { name: 'Calculations', qs: [
        { q: 'Correct way to get a return rate per city:', o: ['SUM([Returned Amount]) / SUM([Amount])', 'SUM([Returned Amount] / [Amount])', 'AVG([Amount])', 'COUNT([Status])'], a: 0, e: 'Aggregate first, then divide.' },
        { q: 'Running total over months is a…', o: ['Table calculation', 'LOD expression', 'Data blend', 'Set'], a: 0, e: 'RUNNING_SUM works on the view.' },
        { q: 'DATETRUNC(\'month\', [Order Date]) returns…', o: ['The first day of that month', 'The month name as text', 'The number of days', 'The year'], a: 0, e: 'Use it to group dates.' },
        { q: 'A set in Tableau is…', o: ['A custom group of members, e.g. top 5 customers', 'A colour palette', 'A data source', 'A dashboard size'], a: 0, e: 'Sets can be fixed or based on a condition.' },
        { q: 'COUNTD([Customer ID]) counts…', o: ['Distinct customers', 'All rows', 'Missing values', 'Orders per day'], a: 0, e: 'D for distinct.' }
      ] },
      { name: 'LOD and dashboards', qs: [
        { q: 'Which filter is applied before a FIXED LOD is computed?', o: ['Context filter', 'Dimension filter', 'Measure filter', 'Table calculation filter'], a: 0, e: 'Normal dimension filters come after FIXED; add to context to apply first.' },
        { q: '{INCLUDE [Customer ID] : SUM([Amount])} averaged by city gives…', o: ['Average spend per customer in each city', 'Total spend per city', 'Spend of one customer', 'An error'], a: 0, e: 'INCLUDE adds a finer level than the view.' },
        { q: 'Reference line for the average across all bars:', o: ['Analytics pane → Average Line', 'A second data source', 'A parameter', 'Pages shelf'], a: 0, e: 'Drag it onto the view.' },
        { q: 'Tooltip that shows a mini chart for the hovered city:', o: ['Viz in Tooltip', 'Story point', 'Extract filter', 'Data interpreter'], a: 0, e: 'Insert a sheet into the tooltip.' },
        { q: 'A dashboard for phones should…', o: ['Use a device-specific phone layout with fewer, stacked views', 'Fit 10 charts side by side', 'Use tiny fonts', 'Hide all filters'], a: 0, e: 'Tableau has device layouts.' }
      ] }
    ],
    logic: [
      { s: '"Show each city\'s revenue against the overall average."', o: ['Reference line from the Analytics pane', 'Data source filter', 'Extract', 'Story'], a: 0, e: 'An average line across the bars.' },
      { s: '"Let me switch the chart between revenue and number of orders."', o: ['Parameter + calculated field', 'Two dashboards', 'Context filter', 'Set'], a: 0, e: 'The parameter picks the metric.' },
      { s: '"Put each customer\'s first purchase date on every row."', o: ['FIXED LOD expression', 'Table calculation', 'Quick filter', 'Pages shelf'], a: 0, e: '{FIXED [Customer ID] : MIN([Order Date])}.' },
      { s: '"Click a city on the map and filter the order list."', o: ['Dashboard filter action', 'Data source filter', 'Extract refresh', 'Alias'], a: 0, e: 'Actions connect sheets.' },
      { s: '"Running total of revenue through the month."', o: ['Table calculation (running total)', 'FIXED LOD', 'Parameter', 'Data blend'], a: 0, e: 'Quick table calculation → Running Total.' }
    ],
    task: {
      id: 'tableau-t1', from: 'Marcel Ungureanu', role: 'Marketing Lead', init: 'MU', time: 'Thu 11:25',
      title: 'Numbers for the customer-value dashboard',
      brief: `I'm building a Tableau dashboard for the November campaign. Before I publish it, tell me two numbers so I can check my calculations (Delivered orders only): the <b>average order value in Orhei</b>, and <b>how many customers spent more than €300 in total</b> (use a FIXED LOD on customer).`,
      table: () => ordersMiniCust(),
      hints: ['Filter to Delivered first.', 'Average order value in Orhei = Orhei delivered amount ÷ number of Orhei delivered orders.', 'Customer spend = {FIXED [Customer ID] : SUM([Amount])}. Count the customers above 300.'],
      solution: `Delivered only.\n\nAverage order value, Orhei:\n  (520 + 70) / 2 = €295\n\nCustomer Spend = {FIXED [Customer ID] : SUM([Amount])}\n  C01 420 · C02 85 · C04 405 · C05 150 · C06 590 · C07 390 · C08 110\n  Above €300: C01, C04, C06, C07 → 4 customers\n\nIn Tableau: put Customer Spend on Filters (> 300) and COUNTD([Customer ID]) on Text.`,
      fields: [{ id: 'aov', label: 'Orhei avg order value (€)', a: 295, tol: 0.01 }, { id: 'cust', label: 'Customers above €300', a: 4, tol: 0.01 }],
      okMsg: 'Correct! Open the model solution to see the LOD and how to build the tile.',
      badHint: 'Use Delivered orders only, and add up per customer before comparing with 300.'
    }
  },
  dataviz: {
    name: 'Data visualization', color: 'var(--viz)', tag: 't-viz', num: true, logicQ: 'Which chart answers this question?',
    intro: 'Turn numbers into pictures people understand in seconds: which chart answers which question, how to read and build each one, and which charts mislead. Works the same in Excel, Power BI, Tableau, Looker Studio or Python. <b>Learn first:</b> <a href="#datathink-theory-7">Data thinking › Showing results and findings</a>.',
    levelsGuide: [
      ['Basic', 'The everyday charts: what a chart is made of, choosing a chart by the question, bar, line, KPI cards, tables, and clean design.'],
      ['Advanced', 'Charts for specific questions: scatter, heatmap, bullet, stacked bar, waterfall, histogram and box plot.'],
      ['Expert', 'Charts to use with care (gauge, area, dual axis, Sankey), why pie, donut and treemap are usually avoided, and how to build a dashboard.'],
      ['Bonus', 'Chart traps, each marked <b>Chart trap</b>: a chart that looks fine but makes readers see something that is not true. Bonus lessons do not count in your progress.']
    ],
    lessons: [
      { id: 'dataviz-what', tier: 'Basic', title: "What a chart is, and its parts", sum: "Why we draw data, when a table is better, and the names of the parts of every chart.",
        before: { k: 'datathink', i: 6, why: "A chart is one way to show a finding. Data thinking explains how to present results so people act on them (about 10 minutes)." } },
      { id: 'dataviz-question', tier: 'Basic', title: "Choose the chart by the question", sum: "Eight kinds of question, the chart for each, and a map of which charts to reach for first and which to avoid." },
      { id: 'dataviz-bar', tier: 'Basic', title: "Bar and column charts", sum: "Compare items: sort the bars, start at zero, go horizontal for long names." },
      { id: 'dataviz-line', tier: 'Basic', title: "Line charts", sum: "Show change over time: time left to right, few lines, highlight the one that matters." },
      { id: 'dataviz-kpi', tier: 'Basic', title: "KPI cards", sum: "One important number, with the comparison that says if it is good or bad." },
      { id: 'dataviz-table', tier: 'Basic', title: "Tables, and when they beat charts", sum: "Exact values, look-ups and many measures at once: how to make a table easy to read." },
      { id: 'dataviz-design', tier: 'Basic', title: "Clean design: titles, labels and colour", sum: "Remove what does not help, say the message in the title, use colour only to point." },
      { id: 'dataviz-scatter', tier: 'Advanced', title: "Scatter plots", sum: "Two numbers per item: see whether they move together, and spot outliers." },
      { id: 'dataviz-heatmap', tier: 'Advanced', title: "Heatmaps", sum: "Two categories as a grid, the value as colour: find the hot spots fast." },
      { id: 'dataviz-bullet', tier: 'Advanced', title: "Bullet charts", sum: "Actual against target, for many items, in little space." },
      { id: 'dataviz-stacked', tier: 'Advanced', title: "Stacked bar charts", sum: "Totals and their parts in one bar; the 100% version for shares." },
      { id: 'dataviz-waterfall', tier: 'Advanced', title: "Waterfall charts", sum: "How a starting number becomes an ending number, step by step." },
      { id: 'dataviz-hist', tier: 'Advanced', title: "Histograms", sum: "How values are spread: count how many fall into each range." },
      { id: 'dataviz-box', tier: 'Advanced', title: "Box plots", sum: "Compare the spread of several groups: middle, typical range and extremes." },
      { id: 'dataviz-care', tier: 'Expert', title: "Charts to use with care: gauge, area, dual axis, Sankey", sum: "Four charts that look good but are easy to misread, when each is fine, and what to use instead." },
      { id: 'dataviz-pie', tier: 'Expert', title: "Pie, donut and treemap", sum: "Why parts of a whole are usually better as bars, and the few cases where these charts are fine." },
      { id: 'dataviz-dashboard', tier: 'Expert', title: "Building a dashboard", sum: "Put charts together for one audience: layout, filters, and the questions a dashboard must answer." },
      { id: 'dataviz-trap-axis', tier: 'Bonus', kind: 'Chart trap', title: "The cut axis", sum: "A bar axis that does not start at 0 makes small differences look huge." },
      { id: 'dataviz-trap-3d', tier: 'Bonus', kind: 'Chart trap', title: "3D and decoration", sum: "3D tilts the picture so the front looks bigger; decoration hides the data." },
      { id: 'dataviz-trap-colour', tier: 'Bonus', kind: 'Chart trap', title: "Too many colours", sum: "A rainbow chart has no message; red and green alone exclude colour-blind readers." }
    ],
    levels: [
      { name: "Everyday charts", qs: [
        { q: "\"How did weekly orders change over the last 6 months?\"", o: ["Line chart", "Pie chart", "Treemap", "Gauge"], a: 0, e: "Change over time → line." },
        { q: "\"Which of our 8 cities has the most customers?\"", o: ["Sorted bar chart", "Line chart", "Donut chart", "Scatter plot"], a: 0, e: "Compare items → bars, largest first." },
        { q: "The value axis of a bar chart must start at…", o: ["0", "The lowest value", "The average", "Wherever the tool decides"], a: 0, e: "Bar length is the value." },
        { q: "A KPI card should show the number and…", o: ["A comparison (last period, last year or target)", "A legend", "A 3D effect", "Every decimal"], a: 0, e: "A number alone does not say if it is good." },
        { q: "To make one bar stand out:", o: ["Grey bars, one strong colour for that bar", "A different colour for each bar", "Make it 3D", "Add a background"], a: 0, e: "Colour points at the message." }
      ] },
      { name: "Specialist charts", qs: [
        { q: "\"Do customers who wait longer for delivery give lower ratings?\"", o: ["Scatter plot", "Pie chart", "Waterfall", "KPI card"], a: 0, e: "Two numbers per customer → scatter." },
        { q: "\"How did last year's profit become this year's profit?\"", o: ["Waterfall chart", "Histogram", "Heatmap", "Donut"], a: 0, e: "Start → steps → end." },
        { q: "Histogram bars are…", o: ["Number ranges in order, touching", "Categories sorted by size", "Slices of 100%", "Targets"], a: 0, e: "Bins stay in number order." },
        { q: "In a box plot, the line inside the box is…", o: ["The median", "The average", "The target", "The highest value"], a: 0, e: "Half the values are below it." },
        { q: "In a stacked bar, the part that is easiest to compare is…", o: ["The bottom part", "The top part", "The largest part", "The smallest part"], a: 0, e: "Only it starts from the same line." }
      ] },
      { name: "With care, and dashboards", qs: [
        { q: "Six gauges against target. Better:", o: ["Bullet charts on one scale", "Bigger gauges", "A 3D pie", "Six donuts"], a: 0, e: "Bullets compare and save space." },
        { q: "The main risk of a dual-axis chart:", o: ["Axis ranges can fake a link between the two measures", "It is too simple", "It cannot show time", "It needs a treemap"], a: 0, e: "Use two small charts instead." },
        { q: "A pie chart is acceptable when…", o: ["There are 2 or 3 parts of one whole, with labels", "There are 10 parts", "It is in 3D", "The parts do not add up to 100%"], a: 0, e: "Otherwise use bars." },
        { q: "A dashboard layout that works for most audiences:", o: ["KPI cards on top, trend and breakdown in the middle, detail table at the bottom", "Table on top, KPIs at the bottom", "One big pie", "Charts in random order"], a: 0, e: "People read from the top left." },
        { q: "Bars of 105 and 100, axis starting at 95. How much bigger does the first bar look?", o: ["2 times (10 vs 5)", "5% bigger", "The same", "10 times"], a: 0, e: "A cut axis makes 5% look like double." }
      ] }
    ],
    logic: [
      { s: "\"How did the number of orders change week by week this year?\"", o: ["Line chart", "Pie chart", "Treemap", "Box plot"], a: 0, e: "Change over time → line." },
      { s: "\"Which of our 12 product categories brings the most revenue?\"", o: ["Sorted horizontal bar chart", "Pie chart with 12 slices", "Line chart", "Gauge"], a: 0, e: "Compare items; long names → horizontal bars." },
      { s: "\"Put this month's revenue at the top of the dashboard, and show if it is better than last month.\"", o: ["KPI card with a comparison", "Scatter plot", "Sankey", "Histogram"], a: 0, e: "One headline number + comparison." },
      { s: "\"Finance needs the exact monthly figures per store to copy into their model.\"", o: ["Table", "Bar chart", "Donut", "Heatmap without numbers"], a: 0, e: "Exact values → table." },
      { s: "\"Do customers who visit the site more often spend more?\"", o: ["Scatter plot", "Stacked bar", "KPI card", "Pie chart"], a: 0, e: "Two numbers per customer → scatter." },
      { s: "\"At which hours of which weekdays do most orders arrive?\"", o: ["Heatmap", "Line chart per hour", "Pie chart", "Waterfall"], a: 0, e: "Two categories (day × hour) and a value." },
      { s: "\"How far is each sales rep from their quarterly target?\"", o: ["Bullet charts", "Gauges", "Pie chart", "Area chart"], a: 0, e: "Actual vs target, many items, little space." },
      { s: "\"What share of each city's revenue comes from Electronics, Home and Fashion?\"", o: ["100% stacked bar chart", "Four pie charts", "Line chart", "Scatter plot"], a: 0, e: "Compare the mix of several wholes." },
      { s: "\"How did €2,535 of orders placed become €2,150 of revenue?\"", o: ["Waterfall chart", "Histogram", "Donut", "Box plot"], a: 0, e: "Start → cancellations, returns → end." },
      { s: "\"Are most of our orders small, or a few large ones?\"", o: ["Histogram of order amounts", "Bar chart per order", "KPI card with the average", "Gauge"], a: 0, e: "The spread of one number." },
      { s: "\"Compare delivery times of our 4 couriers, including how predictable each one is.\"", o: ["Box plots side by side", "Four KPI cards with averages", "Pie chart", "Sankey"], a: 0, e: "Spread of several groups → box plots." },
      { s: "\"Where do visitors go after the home page: product page, search, or leave?\"", o: ["Sankey diagram (or a funnel)", "Scatter plot", "Histogram", "KPI card"], a: 0, e: "Flows between stages." }
    ],
    task: {
      id: 'dataviz-t1', from: 'Ana Cebotari', role: 'Head of Sales', init: 'AC', time: 'Mon 09:10',
      title: 'Pick the charts for the monthly report',
      brief: `Hi! I'm putting together the October report for the board and I have four questions on the slides. For each one, tell me <b>which chart</b> to use. Also tell me the <b>return rate</b> to put on the KPI card (returned amount ÷ all orders placed, in %).`,
      table: () => `<ol class="small" style="margin:0 0 10px;padding-left:1.2em"><li>How did revenue change month by month from May to October?</li><li>Which city brought the most revenue in October?</li><li>How did €2,535 of orders placed become €2,150 of revenue?</li><li>Are we close to the revenue target in each city?</li></ol>${ordersMini()}`,
      hints: ['Write each question\'s kind: change over time, compare items, start → end, actual vs target.', 'Returned orders are 1003 (€60) and 1009 (€280).', 'Return rate = (60 + 280) ÷ 2,535 × 100.'],
      solution: `1. Change over time → line chart (May to Oct, left to right)\n2. Compare items → bar chart, sorted (Chisinau 680, Orhei 590, Balti 475, Cahul 405)\n3. Start → steps → end → waterfall (2,535 − 45 cancelled − 340 returned = 2,150)\n4. Actual vs target per city → bullet charts\n\nReturn rate = 340 ÷ 2,535 = 13.4%`,
      fields: [
        { id: 'c1', label: '1. Revenue May to October', o: ['Line chart', 'Pie chart', 'Bar chart', 'Treemap'], a: 0 },
        { id: 'c2', label: '2. Best city in October', o: ['Sorted bar chart', 'Line chart', 'Donut chart', 'Gauge'], a: 0 },
        { id: 'c3', label: '3. Orders placed → revenue', o: ['Waterfall chart', 'Histogram', 'Scatter plot', 'Pie chart'], a: 0 },
        { id: 'c4', label: '4. Close to target per city', o: ['Bullet charts', 'Gauges', 'Pie charts', 'Area chart'], a: 0 },
        { id: 'rr', label: 'Return rate (%)', a: 13.4, tol: 0.06 }
      ],
      okMsg: 'Correct! Four questions, four charts, each chosen by the kind of question. Open the model solution to compare.',
      badHint: 'Name the kind of each question first: over time, compare, start → end, or against target.'
    },
    moreTasks: [
      { id: 'dataviz-t2', from: 'Pavel Grosu', role: 'Regional Manager', init: 'PG', time: 'Tue 14:30', level: 'Mid',
        title: 'Why does Cahul look empty?',
        brief: `The dashboard bar chart of delivered revenue by city makes Cahul look almost empty, and my team is upset. The axis starts at €400. Tell me: <b>how many times taller</b> Chisinau's bar looks than Cahul's on that chart, how many times bigger Chisinau's revenue <b>really</b> is (two decimals), and <b>what the fix</b> is.`,
      table: () => `<p class="small muted">Delivered revenue by city, October: Chisinau €680, Orhei €590, Balti €475, Cahul €405. The value axis runs from €400 to €700.</p>${ordersMini()}`,
        hints: ['On the chart, a bar\'s visible height is its value minus 400.', 'Chisinau: 680 − 400. Cahul: 405 − 400.', 'The real ratio is 680 ÷ 405.'],
        solution: `Visible heights: Chisinau 680 − 400 = 280, Cahul 405 − 400 = 5\nLooks 280 ÷ 5 = 56 times taller\nReally 680 ÷ 405 = 1.68 times bigger\nFix: start the value axis at 0`,
        fields: [{ id: 'look', label: 'Looks taller (times)', a: 56, tol: 0.01 }, { id: 'real', label: 'Really bigger (times)', a: 1.68, tol: 0.01 }, { id: 'fix', label: 'The fix', o: ['Start the value axis at 0', 'Make the chart 3D', 'Give each bar its own colour', 'Turn it into a pie chart'], a: 0 }],
        okMsg: 'Correct! 56 times on screen, 1.68 times in reality. Bars must start at 0.',
        badHint: 'Subtract 400 from each value to get what the eye sees, then compare with the real values.' },
      { id: 'dataviz-t3', from: 'Marina Ceban', role: 'Finance Analyst', init: 'MC', time: 'Thu 10:05', level: 'Mid',
        title: 'Is the average order really €211?',
        brief: `The board slide says "the typical order is €211" (the average of October's 12 orders). I'm not sure that describes a typical order. Please build a <b>histogram</b> with bins of €100 (0–99, 100–199, …) and tell me <b>how many orders fall in the biggest bin</b>, the <b>median</b> order amount, and which number describes a typical order better.`,
        table: () => ordersMini(),
        hints: ['Count the amounts in each €100 range; use all 12 orders.', 'Sorted amounts: 45, 60, 70, 85, 95, 110, 150, 280, 310, 390, 420, 520.', 'With 12 values the median is halfway between the 6th and 7th.'],
        solution: `Bins: 0–99: 5 · 100–199: 2 · 200–299: 1 · 300–399: 2 · 400–499: 1 · 500–599: 1\nBiggest bin: 0–99 with 5 orders\nMedian = (110 + 150) ÷ 2 = 130\nAverage = 2,535 ÷ 12 = 211.25\nTypical order: the median (€130); a few large orders pull the average up`,
        fields: [{ id: 'bin', label: 'Orders in the biggest bin', a: 5, tol: 0.01 }, { id: 'med', label: 'Median order (€)', a: 130, tol: 0.01 }, { id: 'typ', label: 'Better for a typical order', o: ['The median', 'The average', 'The highest order', 'The total'], a: 0 }],
        okMsg: 'Correct! Most orders are small; the median (€130) describes a typical order better than the average (€211).',
        badHint: 'Sort the 12 amounts first; the median of 12 values is the average of the 6th and 7th.' }
    ]
  },
  datathink: {
    status: 'live',
    name: 'Data thinking', color: 'var(--dt)', tag: 't-dt', num: true, logicQ: 'Which analyst habit solves this?',
    noTry: true,  // theory lessons: no Try it step (Hristina, 2026-12-18)
    levelsGuide: [['Basic', 'What you need in your first weeks: tables, grain, keys, data issues, metrics and how to answer a request.'], ['Advanced', 'What you need to work on your own: where data lives, servers, team habits, deviations, A/B tests and customer metrics.'], ['Expert', 'Caring for shared systems: crashes, job order and automation.'], ['Bonus', 'Extra worked examples. They do not count in your progress.']],
    intro: 'How analysts think before they touch a tool: turn a vague question into a metric, know what one row means, and trust only clean data.',
    lessons: [
      { id: 'datathink-what', tier: 'Basic', title: 'What is data?', sum: 'Recorded facts about things and events: what they look like, the kinds you meet, and why data alone is not yet an answer.' },
      { id: 'datathink-0', tier: 'Basic', title: 'Tables: ordered data that connects', sum: 'Why data is kept in tables, and how tables link to each other.' },
      { id: 'datathink-read', tier: 'Basic', title: 'Reading a table: understand it before you count', sum: 'Six questions to ask any new table, so you know what it can answer and what it cannot.' },
      { id: 'datathink-value', tier: 'Basic', title: 'From number to answer: what is expected from an analyst', sum: 'Managers do not need a quantity; they need a problem solved. How to turn a request into an answer, a reason and a next step.' },
      { id: 'datathink-client', tier: 'Basic', title: 'Know the business and your client', sum: 'Your client is often inside the company: a team lead or a project manager. Understand how the business makes money and what your client needs.' },
      { id: 'datathink-1', tier: 'Basic', title: 'From a vague question to a metric', sum: 'Agree what to count before you count it.' },
      { id: 'datathink-findings', tier: 'Basic', title: 'Showing results and findings', sum: 'Answer first, numbers in context, one chart per message: how to present what you found so people act on it.' },
      { id: 'datathink-bool', tier: 'Basic', title: 'True and false: how conditions decide', sum: 'What a condition is, why its answer is always true or false (or unknown), and how every tool uses it to filter and decide.' },
      { id: 'datathink-2', tier: 'Basic', title: 'Grain: what one row means', sum: 'Know what a row is, or every total will lie to you.' },
      { id: 'datathink-3', tier: 'Basic', title: 'Keys and clean data', sum: 'Check the data before it reaches a report.' },
      { id: 'datathink-issues', tier: 'Basic', title: 'Data issues: a method to find and fix them', sum: 'The six common kinds of data problems, and five steps to deal with any of them.' },
      { id: 'datathink-dup', tier: 'Basic', title: 'Duplicates: the same thing recorded twice', sum: 'Exact copies, same ID with different details, and the same customer under two IDs.' },
      { id: 'datathink-forms', tier: 'Basic', title: 'Different forms of the same value', sum: 'When one city, category or answer is written in several ways and splits into several groups.' },
      { id: 'datathink-missing', tier: 'Basic', title: 'Missing values: empty where data should be', sum: 'NULL, blanks and placeholders like N/A or 0: when they are a problem and how to handle them.' },
      { id: 'datathink-types', tier: 'Basic', title: 'Wrong types and formats', sum: 'Numbers stored as text, decimal commas, mixed dates, lost leading zeros and IDs turned into 1.23E+15.' },
      { id: 'datathink-tz', tier: 'Advanced', title: 'Time zones: when did it really happen?', sum: 'UTC, local time and summer time, and why two correct reports can disagree at the end of a month.' },
      { id: 'datathink-odd', tier: 'Advanced', title: 'Impossible and suspicious values', sum: 'Negative prices, dates in 2062, an extra zero, test orders: how to tell errors from real extremes.' },
      { id: 'datathink-orphan', tier: 'Advanced', title: 'Broken links between tables', sum: 'Rows that point to a customer, product or code that does not exist, and the revenue that silently disappears.' },
      { id: 'datathink-norm', tier: 'Advanced', title: 'Normalization: one fact in one place', sum: 'Why company databases split data into many small tables, and the three rules (normal forms) behind it.' },
      { id: 'datathink-4', tier: 'Basic', title: 'Test and production environments', sum: 'Why companies keep a safe copy for trying things, and the rules for touching the real one.' },
      { id: 'datathink-6', tier: 'Advanced', title: 'Where company data lives: database, warehouse, data lake', sum: 'The three places data is kept, what each is for, and which one analysts use.' },
      { id: 'datathink-star', tier: 'Advanced', title: 'Denormalization and the star schema: when analysts want repeats', sum: 'Why warehouses repeat data on purpose, and how fact and dimension tables are organised.' },
      { id: 'datathink-files', tier: 'Advanced', title: 'File types for data: CSV, Excel, JSON, Parquet and more', sum: 'Which file formats carry data, what each is good at, and the traps to watch for.' },
      { id: 'datathink-meta', tier: 'Advanced', title: 'Metadata: data about data', sum: 'What metadata is, where you find it, and what it tells you before you open a single row.' },
      { id: 'datathink-res', tier: 'Advanced', title: 'Server resources: CPU, memory and disk', sum: 'What a database server is made of, and why every query uses up a little of it.' },
      { id: 'datathink-request', tier: 'Advanced', title: 'The right request, not any request', sum: 'Ask the database only for what you need: rows, columns and period. Habits that keep queries fast and cheap.' },
      { id: 'datathink-shared', tier: 'Advanced', title: 'One shared server: your query and the whole team', sum: 'Why a heavy query slows down colleagues, dashboards and even the web shop, and how to be a good neighbour.' },
      { id: 'datathink-crash', tier: 'Expert', title: 'When a server crashes, and how not to cause it', sum: 'What a crash is, the usual causes, what it costs the company, and the habits that prevent it.' },
      { id: 'datathink-backup', tier: 'Advanced', title: 'Backups: a safe copy to come back to', sum: 'What a backup is, what it protects you from, the kinds of backups, and why a backup only counts once it has been restored.' },
      { id: 'datathink-runorder', tier: 'Expert', title: 'Running jobs and procedures in the right order', sum: 'Why scheduled steps depend on each other, what goes wrong when the order breaks, and who is responsible.' },
      { id: 'datathink-access', tier: 'Advanced', title: 'Access levels: from view-only to administrator', sum: 'Why people get different rights on data, what each level allows, and why less is safer.' },
      { id: 'datathink-roles', tier: 'Basic', title: 'Data roles: who does what', sum: 'Data analyst, business analyst, reporting/BI analyst, data scientist, data engineer and more: the differences.' },
      { id: 'datathink-7', tier: 'Basic', title: 'Code standards and naming', sum: 'Why teams agree on how to write and name things, and the naming styles you will meet.' },
      { id: 'datathink-8', tier: 'Advanced', title: 'Working with code in a team: comments, files, Git, review', sum: 'The habits that keep shared code safe: good comments, clear files, version control and code review.' },
      { id: 'datathink-debug', tier: 'Advanced', title: 'Finding a mistake: check your work block by block', sum: 'A method to find where a wrong number comes from: split the work into blocks, check each output, stop at the first one that is wrong.' },
      { id: 'datathink-9', tier: 'Advanced', title: 'Deviations at work: when is a difference worth investigating?', sum: 'Tolerance thresholds, materiality, and when to dig deeper or move on.',
        before: { k: 'math', i: 0, why: 'Standard deviation (how far values usually sit from the average) is the statistical base, explained in Math. This lesson is about the practical side: which differences matter at work.' } },
      { id: 'datathink-ab', tier: 'Advanced', title: 'A/B testing: compare two versions fairly', sum: 'Show two versions to two random groups at the same time, measure one agreed number, and check whether the difference is real or luck.' },
      { id: 'datathink-abproj', tier: 'Bonus', bonus: true, title: 'Bonus: an A/B test in a real project, step by step', sum: 'A full Hristalic Corporation example, from the business question to the decision, plus other places where A/B tests are used at work.' },
      { id: 'datathink-10', tier: 'Basic', title: 'Aggregation: from many rows to one number', sum: 'What aggregating means, choosing the level, and which numbers you may add up.' },
      { id: 'datathink-rates', tier: 'Basic', title: 'Rates and shares: a part of which whole?', sum: 'A percentage is a part divided by a whole. Choosing the whole decides what the number means.' },
      { id: 'datathink-kpi', tier: 'Basic', title: 'Metrics part 1: metrics and KPIs', sum: 'What a metric is, when it becomes a KPI, and the five things every metric needs written down.' },
      { id: 'datathink-salesm', tier: 'Advanced', title: 'Metrics part 2: sales metrics', sum: 'Revenue, orders, average order value, units per order, return rate and margin, and how they fit together.' },
      { id: 'datathink-custm', tier: 'Advanced', title: 'Metrics part 3: customer metrics', sum: 'New and returning customers, retention, churn and cohorts: is the business keeping the customers it wins?' },
      { id: 'datathink-rfm', tier: 'Advanced', title: 'Metrics part 4: RFM, grouping customers by behaviour', sum: 'Score every customer on Recency, Frequency and Money, and turn the scores into segments marketing can act on.' },
      { id: 'datathink-abc', tier: 'Advanced', title: 'Metrics part 5: ABC and Pareto, the few that matter most', sum: 'Often about 20% of products bring about 80% of revenue. Find them and sort everything into A, B and C.' },
      { id: 'datathink-outlier', tier: 'Advanced', title: 'Metrics part 6: outliers and the IQR rule', sum: 'Find values that are unusually far from the rest, with quartiles, and decide what to do with them.' },
      { id: 'datathink-11', tier: 'Expert', title: 'Automation: stop building the same report by hand', sum: 'What to automate, the tools at each level, and the risks of reports nobody checks.' }
    ],
    levels: [
      { name: 'Questions and metrics', qs: [
        { q: '"Revenue last month" is unclear. The first thing to agree is…', o: ['Which orders count, which dates, gross or net', 'Which chart to use', 'The report colours', 'The SQL client'], a: 0, e: 'The definition comes first.' },
        { q: 'A metric is…', o: ['A number defined by a formula, a filter and a period', 'Any column in a table', 'A chart', 'A database'], a: 0, e: 'Same formula, same filter, same period: same number.' },
        { q: 'AOV is…', o: ['Revenue ÷ number of orders', 'Revenue ÷ number of order lines', 'Revenue ÷ customers', 'Units ÷ orders'], a: 0, e: 'Average order value.' },
        { q: 'Net revenue usually leaves out…', o: ['Returned and cancelled orders', 'Delivered orders', 'All Electronics orders', 'Weekend orders'], a: 0, e: 'Agree it with the business once and write it down.' },
        { q: 'Before sending a number, a good analyst…', o: ['Checks it against a known total or a second method', 'Sends it as fast as possible', 'Rounds it to hundreds', 'Removes the filter'], a: 0, e: 'A quick sanity check catches most mistakes.' }
      ] },
      { name: 'Grain, dimensions and measures', qs: [
        { q: 'The grain of order_items is…', o: ['One row per product line in an order', 'One row per order', 'One row per customer', 'One row per day'], a: 0, e: 'An order can have many lines.' },
        { q: 'Which is a dimension?', o: ['City', 'Revenue', 'Quantity', 'Discount amount'], a: 0, e: 'You group by it.' },
        { q: 'Which is a measure?', o: ['Amount', 'Order date', 'Category', 'Store name'], a: 0, e: 'You add it up.' },
        { q: 'Joining orders to order_items and summing order_total gives too much because…', o: ['The order total repeats on every line', 'JOIN removes rows', 'SUM ignores NULLs', 'Dates are text'], a: 0, e: 'Sum each measure at its own grain.' },
        { q: 'COUNT(order_id) on order_items counts…', o: ['Lines, not orders', 'Orders exactly', 'Customers', 'Products'], a: 0, e: 'Use COUNT(DISTINCT order_id).' }
      ] },
      { name: 'Keys and data quality', qs: [
        { q: 'A primary key is…', o: ['A column whose value is unique for every row', 'Any numeric column', 'Always the first column', 'A password'], a: 0, e: 'It identifies the row.' },
        { q: 'orders.customer_id pointing to customers.customer_id is a…', o: ['Foreign key', 'Primary key', 'Measure', 'Duplicate'], a: 0, e: 'It links two tables.' },
        { q: '"Chisinau", "chisinau " and "CHISINAU" in one column cause…', o: ['One city counted as three groups', 'Nothing', 'A faster query', 'Wrong dates'], a: 0, e: 'Trim spaces and fix case before grouping.' },
        { q: 'An order of −€500 in a sales extract should be…', o: ['Checked: it may be a refund or an error', 'Deleted silently', 'Doubled', 'Ignored forever'], a: 0, e: 'Ask, then document the decision.' },
        { q: '2,000 customers, 120 have no email. Email completeness is…', o: ['94%', '6%', '120%', '88%'], a: 0, e: '(2,000 − 120) / 2,000 = 94%.' }
      ] }
    ],
    logic: [
      { s: '"Sales say revenue is €2,535, Finance says €2,150."', o: ['Agree the definition: gross or net (delivered only)', 'Average the two', 'Use the bigger number', 'Ask IT to fix the database'], a: 0, e: 'Both are right for different definitions.' },
      { s: '"Your order count is three times the dashboard\'s."', o: ['Check the grain: you may be counting order lines', 'Trust your number', 'Round it', 'Delete the dashboard'], a: 0, e: 'Count distinct orders.' },
      { s: '"The report shows Chisinau and chisinau as two cities."', o: ['Clean the text (trim spaces, same case) before grouping', 'Add both by hand every time', 'Remove one of them', 'Change the chart type'], a: 0, e: 'Fix it at the source of the analysis.' },
      { s: '"Revenue appears for a customer who isn\'t in the customers table."', o: ['Check the foreign key for orders with no matching customer', 'Delete the revenue', 'Ignore it', 'Add a fake customer'], a: 0, e: 'Orphan keys point to a data problem upstream.' },
      { s: '"The manager asks: how are we doing?"', o: ['Turn it into a metric, a period and a comparison', 'Send every table you have', 'Answer "fine"', 'Build a dashboard first'], a: 0, e: 'For example: net revenue this month vs last month.' }
    ],
    task: {
      id: 'datathink-t1', from: 'Diana Munteanu', role: 'Analytics Lead', init: 'DM', time: 'Tue 09:05',
      title: 'Why don\'t our AOV numbers match?',
      brief: `Two juniors calculated the average order value for the same day and got €80 and €160. Using the order lines below, tell me the correct <b>net revenue</b> (Delivered only) and the correct <b>AOV</b>, so I can explain who made the mistake.`,
      table: () => dataTable(['order_id', 'line', 'product', 'line_amount (€)', 'status'], [[2001, 1, 'Headphones', 120, 'Delivered'], [2001, 2, 'USB cable ×2', 20, 'Delivered'], [2002, 1, 'Kettle', 60, 'Delivered'], [2003, 1, 'Jacket', 150, 'Returned'], [2004, 1, 'Monitor', 240, 'Delivered'], [2004, 2, 'Mouse', 25, 'Delivered'], [2004, 3, 'Mouse pad', 15, 'Delivered']]),
      hints: ['The grain is one row per order line, not per order.', 'Net revenue: add the Delivered lines only.', 'AOV = net revenue / number of distinct Delivered orders.'],
      solution: `Delivered lines: 120 + 20 + 60 + 240 + 25 + 15 = €480\nDistinct delivered orders: 2001, 2002, 2004 = 3\nAOV = 480 / 3 = €160\n\nThe €80 came from averaging line_amount: 480 / 6 lines = 80.\nThat is the average line value, not the average order value.\nIn SQL: SUM(line_amount) / COUNT(DISTINCT order_id), filtered to Delivered.`,
      fields: [{ id: 'net', label: 'Net revenue (€)', a: 480, tol: 0.5 }, { id: 'aov', label: 'AOV (€)', a: 160, tol: 0.01 }],
      okMsg: 'Correct! Open the model solution to see where the €80 came from.',
      badHint: 'Use Delivered lines only, and divide by orders, not by lines.'
    },
    moreTasks: [
      { id: 'datathink-t2', from: 'Alina Cojocaru', role: 'Marketing Analyst', init: 'AC', time: 'Tue 13:30',
        title: 'How many customers did we really have?',
        brief: `The marketing slide says "<b>12 customers</b> bought from us in October". I think 12 is the number of orders, not customers. Using the orders below, tell me how many <b>different customers placed an order</b>, and how many different customers had <b>at least one Delivered order</b>.`,
        table: () => dataTable(['order_id', 'customer_id', 'amount (€)', 'status'], ORDERS.map(r => [r[0], r[2], r[5], r[6]])),
        hints: ['One row here is one order, not one customer: check the grain.', 'Some customers appear more than once. Count each customer_id only once.', 'For the second number, look only at Delivered rows, then count the different customers.'],
        solution: `12 rows = 12 orders. Different customer_id values: C01 to C08 = 8 customers.\nWith at least one Delivered order: C01, C02, C04, C05, C06, C07, C08 = 7.\nC03 (Elena Ceban) only had a returned order.\n\nIn SQL: COUNT(DISTINCT customer_id), once without a filter and once\nwith WHERE status = 'Delivered'.`,
        fields: [{ id: 'cust', label: 'Customers who ordered', a: 8, tol: 0.01 }, { id: 'buyers', label: 'Customers with a Delivered order', a: 7, tol: 0.01 }],
        okMsg: 'Correct! 8 customers, not 12. Read the model solution to see who is missing from the second number.',
        badHint: 'Count each customer_id only once, even if it has several orders.' },
      { id: 'datathink-t3', from: 'Diana Munteanu', role: 'Analytics Lead', init: 'DM', time: 'Mon 09:20', level: 'Mid',
        title: 'Which orders belong to October?',
        brief: `Our web shop saves order times in <b>UTC</b>, but the business reports in <b>Chisinau time</b> (UTC+3 until 25 October, UTC+2 after). A junior counted October from the UTC dates. Using the table below, give me the <b>number of October orders</b> and the <b>October revenue</b> in Chisinau time.`,
        table: () => dataTable(['order_id', 'created_at_utc', 'amount (€)'], [[5001, '2026-09-30 22:15', 120], [5002, '2026-10-01 08:00', 80], [5003, '2026-10-15 12:00', 200], [5004, '2026-10-31 21:40', 60], [5005, '2026-10-31 22:30', 150], [5006, '2026-11-01 06:00', 90]]),
        hints: ['Convert every time to Chisinau time first: add 3 hours before 25 October, 2 hours after.', 'Look closely at the orders near midnight at the start and the end of the month.', 'Then count the October rows and add their amounts.'],
        solution: `In Chisinau time:\n5001: 2026-10-01 01:15  → October (UTC said September)\n5002: 2026-10-01 11:00  → October\n5003: 2026-10-15 15:00  → October\n5004: 2026-10-31 23:40  → October\n5005: 2026-11-01 00:30  → November (UTC said October)\n5006: 2026-11-01 08:00  → November\n\nOctober: 4 orders, 120 + 80 + 200 + 60 = €460.\nThe junior's UTC count was also 4 orders, but €490: the same count\nhid two wrong rows. Always convert before you filter by date.`,
        fields: [{ id: 'n', label: 'October orders', a: 4, tol: 0.01 }, { id: 'rev', label: 'October revenue (€)', a: 460, tol: 0.5 }],
        okMsg: 'Correct! Read the model solution: the count is the same as the junior\'s, but two different orders are in it.',
        badHint: 'Convert to Chisinau time first. Order 5001 moves into October and 5005 moves into November.' }
    ]
  },
  looker: {
    name: 'Looker Studio', color: 'var(--lks)', tag: 't-lks', num: true, logicQ: 'Which Looker Studio feature does this?',
    intro: 'Google\'s free dashboard tool: connect a Sheet or a database, build KPI tiles and charts, and share a report that updates itself.',
    lessons: [
      { id: 'looker-1', tier: 'Basic', title: 'Data sources, dimensions and metrics', sum: 'Connect your data and tell Looker Studio what each field is.' },
      { id: 'looker-2', tier: 'Advanced', title: 'Calculated fields and the ratio trap', sum: 'Build your own metrics and compute them the right way.' },
      { id: 'looker-3', tier: 'Basic', title: 'Charts, comparisons and sharing', sum: 'Build a page people open every Monday.' }
    ],
    levels: [
      { name: 'Sources and fields', qs: [
        { q: 'Looker Studio is…', o: ['Google\'s free tool for reports and dashboards', 'A database', 'Only a spreadsheet', 'A Python library'], a: 0, e: 'Formerly called Data Studio.' },
        { q: 'Green and blue fields in the field list are…', o: ['Dimensions and metrics', 'Text and dates', 'Old and new', 'Hidden and shown'], a: 0, e: 'Green dimensions, blue metrics.' },
        { q: 'Data freshness for a source means…', o: ['How often the report re-reads the data', 'The sheet colour', 'The file size', 'The owner'], a: 0, e: 'Set it in the data source settings.' },
        { q: 'To count orders on an order lines table use…', o: ['COUNT_DISTINCT(Order ID)', 'SUM(Order ID)', 'Record Count', 'AVG(Order ID)'], a: 0, e: 'Record Count counts lines.' },
        { q: 'Revenue stored as text "1.200,50" in the Sheet will…', o: ['Not add up until it is a number', 'Add up normally', 'Become a date', 'Disappear'], a: 0, e: 'Fix the type and the decimal format.' }
      ] },
      { name: 'Calculated fields', qs: [
        { q: 'Return rate as a calculated field:', o: ['SUM(Returned amount) / SUM(Revenue)', 'AVG(Returned)', 'Revenue − Returns', 'COUNT(Revenue)'], a: 0, e: 'Ratio of sums.' },
        { q: 'Store A: 40 orders at AOV €100. Store B: 3 orders at AOV €200. Overall AOV is about…', o: ['€107', '€150', '€300', '€100'], a: 0, e: '4,600 / 43.' },
        { q: 'Group cities into "Capital" and "Regions":', o: ['CASE WHEN City = "Chisinau" THEN "Capital" ELSE "Regions" END', 'SUM(City)', 'A scorecard', 'Blending'], a: 0, e: 'A calculated dimension.' },
        { q: 'A field that divides two SUMs is computed…', o: ['On the totals, after aggregation', 'Row by row and then summed', 'Once a month', 'Only in BigQuery'], a: 0, e: 'That is why it stays correct at any level.' },
        { q: 'Show only Delivered orders in one chart but all orders in another:', o: ['Add a filter to that chart only', 'Delete rows in the Sheet', 'Make two reports', 'Use a theme'], a: 0, e: 'Chart-level filters.' }
      ] },
      { name: 'Dashboards people use', qs: [
        { q: 'The top row of a sales dashboard usually holds…', o: ['3 to 5 KPI scorecards', 'A table of all orders', 'Only the logo', 'Long text'], a: 0, e: 'The answer first, details below.' },
        { q: 'Compare revenue across 8 stores:', o: ['Bar chart sorted from high to low', 'Pie chart with 8 slices', 'Line chart', 'Gauge'], a: 0, e: 'Bars compare best.' },
        { q: 'Send the report every Monday at 08:00:', o: ['Schedule email delivery', 'Paste screenshots by hand', 'Print it', 'Download a CSV'], a: 0, e: 'Share → Schedule delivery.' },
        { q: 'Revenue €12,000 vs €10,000 in the previous period. The scorecard shows…', o: ['+20%', '+2,000%', '−20%', '+16.7%'], a: 0, e: '2,000 / 10,000.' },
        { q: 'Revenue from one Sheet and ad spend from another, on one chart:', o: ['Blend them on Date', 'Copy the numbers by hand', 'Two separate pages', 'Not possible'], a: 0, e: 'Blending joins sources.' }
      ] }
    ],
    logic: [
      { s: '"Let managers pick a city and see every chart change."', o: ['Filter control (drop-down list)', 'Calculated field', 'Blending', 'Scheduled email'], a: 0, e: 'One control filters the page.' },
      { s: '"Show revenue next to ad spend that lives in another Sheet."', o: ['Blend the two sources on Date or Campaign', 'Filter control', 'Scorecard', 'Theme'], a: 0, e: 'Blending joins on a shared key.' },
      { s: '"Label orders above €300 as Big."', o: ['Calculated field with CASE', 'Date range control', 'Blending', 'Record Count'], a: 0, e: 'A new dimension from a rule.' },
      { s: '"Is this month better than last month?"', o: ['Scorecard with a comparison date range', 'Pie chart', 'Filter control', 'Blending'], a: 0, e: 'It shows the change in %.' },
      { s: '"The CEO wants it in their inbox every Monday."', o: ['Scheduled email delivery', 'Download a PDF each week', 'A new data source', 'Calculated field'], a: 0, e: 'Set it once, it runs itself.' }
    ],
    task: {
      id: 'looker-t1', from: 'Ana Rotaru', role: 'Head of Sales', init: 'AR', time: 'Thu 08:45',
      title: 'Check the store dashboard before I share it',
      brief: `My new Looker Studio dashboard shows an <b>"All stores AOV" of €108.75</b>, but it feels low. Using the November figures below, tell me the correct <b>overall AOV</b> and <b>Chisinau Mall's share of revenue in %</b>, so I can fix the tiles before the meeting.`,
      table: () => dataTable(['Store', 'Orders', 'Revenue (€)', 'AOV on dashboard (€)'], [['Chisinau Mall', 120, 18000, 150], ['Balti Centre', 60, 6600, 110], ['Cahul', 40, 3800, 95], ['Orhei', 30, 2400, 80]]),
      hints: ['€108.75 is the average of the four AOVs. Is that right when stores have different numbers of orders?', 'Overall AOV = total revenue / total orders.', 'Share = Chisinau revenue / total revenue × 100.'],
      solution: `Total revenue = 18,000 + 6,600 + 3,800 + 2,400 = 30,800\nTotal orders  = 120 + 60 + 40 + 30 = 250\nOverall AOV   = 30,800 / 250 = €123.20\nChisinau share = 18,000 / 30,800 = 58.44%\n\nThe dashboard averaged the four AOVs: (150 + 110 + 95 + 80) / 4 = 108.75.\nFix: make AOV a calculated field SUM(Revenue) / SUM(Orders)\n(or COUNT_DISTINCT(Order ID)) so the total tile is a ratio of sums.`,
      fields: [{ id: 'aov', label: 'Overall AOV (€)', a: 123.2, tol: 0.01 }, { id: 'share', label: 'Chisinau share of revenue (%)', a: 58.4416, tol: 0.01 }],
      okMsg: 'Correct! Open the model solution to see how to fix the tile in Looker Studio.',
      badHint: 'Divide total revenue by total orders instead of averaging the store AOVs.'
    }
  }
};

/* ---------------- Old IDs -> new IDs ----------------
   Lesson and task IDs follow one scheme (docs/content-structure.md): <subject>-<name> and <subject>-t<number>.
   IDs renamed on 2026-12-18 are kept here so saved progress, links and database rows with an old ID still work.
   Never remove an entry. */
/* Level tests follow the lesson levels (plan B.16): one test per level that has lessons (Basic, Advanced, Expert; never Bonus).
   TEST_TIERS says which lesson level each written topic test belongs to; subjects not listed go Basic, Advanced, Expert in order.
   Topic tests on the same level are joined into one test. EXTRA_TESTS adds questions for levels that had none.
   A level with no questions yet shows "In progress, to be added". Stars are saved as P.stars['<subject>-<level>']. */
const TEST_LEVELS = ['Basic', 'Advanced', 'Expert'];
const TEST_TIERS = {
  sql: ['Basic', 'Basic', 'Advanced'],
  excel: ['Basic', 'Basic', 'Advanced', 'Advanced', 'Expert'],
  math: ['Basic', 'Advanced', 'Advanced'],
  datathink: ['Basic', 'Basic', 'Basic']
};
const EXTRA_TESTS = {
  sql: { Expert: [
    { q: 'The latest order of every customer. Which window function picks one row per customer?', o: ['ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY order_date DESC) = 1', 'RANK() OVER (ORDER BY customer_id)', 'MAX(order_id) without GROUP BY', 'COUNT(*) OVER ()'], a: 0, e: 'Number the rows inside each customer, newest first, and keep number 1.' },
    { q: 'Two products tie for second place. DENSE_RANK gives the next product…', o: ['Place 3', 'Place 4', 'Place 2', 'No place'], a: 0, e: 'DENSE_RANK leaves no gaps; RANK would give 4.' },
    { q: 'Revenue this month next to revenue last month, on the same row:', o: ['LAG(revenue) OVER (ORDER BY month)', 'LEAD(revenue) OVER (ORDER BY month)', 'SUM(revenue) OVER ()', 'GROUP BY month, month - 1'], a: 0, e: 'LAG looks at the previous row.' },
    { q: 'A daily report must show days with zero sales too. You need…', o: ['A calendar of dates LEFT JOINed to the sales', 'An INNER JOIN between sales and dates', 'WHERE amount > 0', 'DISTINCT order_date'], a: 0, e: 'Days without orders exist only in the calendar.' },
    { q: 'Keep customers who have at least one returned order, without duplicating customers:', o: ['WHERE EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.customer_id AND o.status = \'Returned\')', 'JOIN orders and count every row', 'WHERE status = \'Returned\' on the customers table', 'LEFT JOIN and keep NULLs'], a: 0, e: 'EXISTS only asks "is there one?", so each customer appears once.' }
  ] },
  datathink: {
    Advanced: [
      { q: 'An order is stored at 23:30 UTC on 31 October. The team in Chisinau (UTC+2) counts it in…', o: ['November', 'October', 'Both months', 'Neither month'], a: 0, e: 'Local time is 01:30 on 1 November: agree which time zone reports use.' },
      { q: 'Your analysis queries belong on…', o: ['The warehouse or a reporting copy, not the live app database', 'The live app database, it is freshest', 'Your laptop only', 'The backup server'], a: 0, e: 'Heavy queries on the live system slow down the shop for customers.' },
      { q: 'A star schema has…', o: ['A fact table of events in the middle, with dimension tables around it', 'One table with every column', 'Only dimension tables', 'Tables with no keys'], a: 0, e: 'Facts hold measures; dimensions describe them.' },
      { q: 'Conversion was 4.1% for version A and 4.3% for version B after one day. You…', o: ['Wait for the planned sample size before deciding', 'Launch B now', 'Stop the test, A won', 'Average the two'], a: 0, e: 'Small early differences are often noise.' },
      { q: 'With the IQR rule, an amount counts as an outlier when it is…', o: ['Above Q3 + 1.5 × IQR or below Q1 − 1.5 × IQR', 'Above the mean', 'The largest value', 'Any negative number'], a: 0, e: 'IQR = Q3 − Q1.' }
    ],
    Expert: [
      { q: 'A query without a filter is about to read a 2-billion-row table on the shared server. The safe step is…', o: ['Test it on a sample with LIMIT and a date filter first', 'Run it and wait', 'Run it twice to be sure', 'Run it during peak hours'], a: 0, e: 'Unfiltered scans can take the shared server down for everyone.' },
      { q: 'The daily report job runs before the data load has finished. The fix is…', o: ['Make the report job depend on the load job', 'Run the report earlier', 'Run both at random times', 'Refresh the report by hand'], a: 0, e: 'Jobs run in order: load, check, then report.' },
      { q: 'You build the same weekly report by hand every Monday. A good first step towards automating it is…', o: ['Write the steps down and turn them into a saved query or script', 'Keep doing it by hand', 'Send it less often', 'Ask someone else to do it'], a: 0, e: 'Repeated manual steps are where mistakes and lost hours come from.' },
      { q: 'A server crashed during your long query. Afterwards you should first…', o: ['Tell the team and check what your query did before running it again', 'Run the same query again at once', 'Delete your query history', 'Say nothing'], a: 0, e: 'Running it again may crash it again.' },
      { q: 'An automated report shows yesterday\'s revenue as zero. The first thing to check is…', o: ['Whether the data load ran and finished', 'The chart colours', 'Whether the business closed', 'The report title'], a: 0, e: 'A missing load is the most common reason for a sudden zero.' }
    ]
  }
};
function buildTests(k, t) {
  const tiers = TEST_TIERS[k] || (t.levels || []).map((_, i) => TEST_LEVELS[Math.min(i, 2)]);
  const has = lv => (t.lessons || []).some(l => l.tier === lv && l.status !== 'soon');
  t.topicTests = t.levels || [];
  t.levels = TEST_LEVELS.filter(has).map(lv => {
    const parts = t.topicTests.map((x, i) => i).filter(i => tiers[i] === lv);
    const bank = (typeof TEST_BANK !== 'undefined' && TEST_BANK[k] || {})[lv] || [];
    const qs = parts.flatMap(i => t.topicTests[i].qs.map(q => ({ g: 't' + i, ...q }))).concat(((EXTRA_TESTS[k] || {})[lv] || []).map(q => ({ g: 'x', ...q })), bank);
    return { tier: lv, name: lv + ' test', topics: parts.map(i => t.topicTests[i].name), parts, qs, soon: !qs.length };
  });
}
for (const k in TRACKS) buildTests(k, TRACKS[k]);
const testKey = (k, i) => k + '-' + TRACKS[k].levels[i].tier;
/* A random set of n questions from a level's pool, spread across topics (g): one from each topic in turn. */
const TEST_SIZE = 10;
function testDraw(qs, n) {
  const groups = {}; (qs || []).forEach(q => (groups[q.g || ''] = groups[q.g || ''] || []).push(q));
  const mix = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const lists = mix(Object.values(groups)).map(mix), out = [];
  while (out.length < n && lists.some(l => l.length)) for (const l of lists) if (l.length && out.length < n) out.push(l.pop());
  return mix(out);
}

const ID_ALIASES = {
  'sql-catalog': 'sqleng-catalog',
  'sql-create': 'sqleng-create',
  'sql-insert': 'sqleng-insert',
  'sql-update': 'sqleng-update',
  'sql-delete': 'sqleng-delete',
  'sql-alter': 'sqleng-alter',
  'sql-truncate': 'sqleng-truncate',
  'sql-droptable': 'sqleng-droptable',
  'sql-drop': 'sqleng-drop',
  'sql-castdeep': 'sqleng-castdeep',
  'sql-insertsel': 'sqleng-insertsel',
  'sql-upsert': 'sqleng-upsert',
  'sql-deletepart': 'sqleng-deletepart',
  'sql-trans': 'sqleng-trans',
  'sql-backup': 'sqleng-backup',
  'sql-index': 'sqleng-index',
  'sql-explain': 'sqleng-explain',
  'sql-constraints': 'sqleng-constraints',
  'sql-cons-keys': 'sqleng-cons-keys',
  'sql-cons-check': 'sqleng-cons-check',
  'sql-alterview': 'sqleng-alterview',
  'sql-set': 'sqleng-set',
  'sql-proc': 'sqleng-proc',
  'sql-sproc': 'sqleng-sproc',
  'sql-alterproc': 'sqleng-alterproc',
  'sql-execcall': 'sqleng-execcall',
  'sql-func': 'sqleng-func',
  'sql-jobs': 'sqleng-jobs',
  'sql-grant': 'sqleng-grant',
  'sql-inject': 'sqleng-inject',
  'sql-inj-1eq1': 'sqleng-inj-1eq1',
  'sql-inj-or': 'sqleng-inj-or',
  'sql-inj-batch': 'sqleng-inj-batch',
  'sql-prepared': 'sqleng-prepared',
  'sql-trigger': 'sqleng-trigger',
  'sql-json': 'sqleng-json',
  'bq-1': 'bigquery-1',
  'bq-2': 'bigquery-2',
  'bq-3': 'bigquery-3',
  'bq-4': 'bigquery-4',
  'bq-5': 'bigquery-5',
  'dv-what': 'dataviz-what',
  'dv-question': 'dataviz-question',
  'dv-bar': 'dataviz-bar',
  'dv-line': 'dataviz-line',
  'dv-kpi': 'dataviz-kpi',
  'dv-table': 'dataviz-table',
  'dv-design': 'dataviz-design',
  'dv-scatter': 'dataviz-scatter',
  'dv-heatmap': 'dataviz-heatmap',
  'dv-bullet': 'dataviz-bullet',
  'dv-stacked': 'dataviz-stacked',
  'dv-waterfall': 'dataviz-waterfall',
  'dv-hist': 'dataviz-hist',
  'dv-box': 'dataviz-box',
  'dv-care': 'dataviz-care',
  'dv-pie': 'dataviz-pie',
  'dv-dashboard': 'dataviz-dashboard',
  'dv-trap-axis': 'dataviz-trap-axis',
  'dv-trap-3d': 'dataviz-trap-3d',
  'dv-trap-colour': 'dataviz-trap-colour',
  'economics-1': 'micro-1',
  'economics-3': 'macro-2',
  'economics-2': 'bizecon-1',
  'bq-t1': 'bigquery-t1',
  'economics-t1': 'bizecon-t1'
};
const newId = id => ID_ALIASES[id] || id;
/* Task complexity (2026-12-19): Junior, Mid, or Challenge (the hardest Mid tasks, extra XP). No Senior on the platform.
   Old task levels map here. */
const newLevel = lv => ({ Basic: 'Junior', Harder: 'Mid', Advanced: 'Mid', Expert: 'Challenge', Senior: 'Challenge' })[lv] || lv;
const levelName = lv => lv === 'Challenge' ? 'Mid · Challenge' : (lv || 'Junior');

/* ---------------- Loading subject content when it is needed ----------------
   Each subject's long lesson texts live in content/<subject>.js. A page that needs them
   (a subject page, the "prove it" questions of the level check, search, admin) calls loadTracks()
   first; the file adds its texts to TRACKS with addContent(). */
const CONTENT_DONE = new Set(), CONTENT_LOADING = {};
function addContent(k, c) {
  const t = TRACKS[k]; if (!t) return;
  const ls = {}; for (const id in c.lessons || {}) ls[newId(id)] = c.lessons[id];  // a cached old file may still use old IDs
  t.lessons.forEach(l => { if (ls[l.id]) Object.assign(l, ls[l.id]); });
  for (const id in c.examples || {}) EX[newId(id)] = c.examples[id];
  for (const id in c.useMore || {}) USE_MORE[newId(id)] = c.useMore[id];
  CONTENT_DONE.add(k);
}
const tracksLoaded = ks => ks.every(k => !TRACKS[k] || CONTENT_DONE.has(k));
function loadTracks(ks) {
  return Promise.all([...new Set(ks)].filter(k => TRACKS[k] && !CONTENT_DONE.has(k)).map(k => CONTENT_LOADING[k] || (CONTENT_LOADING[k] = new Promise((ok, fail) => {
    const s = document.createElement('script');
    const bad = () => { delete CONTENT_LOADING[k]; s.remove(); fail(new Error('Could not load ' + k)); };
    s.src = 'content/' + k + '.js?v=56';  // raise together with the ?v= numbers in index.html
    s.onload = () => CONTENT_DONE.has(k) ? ok() : bad();
    s.onerror = bad;
    document.head.appendChild(s);
  }))));
}
