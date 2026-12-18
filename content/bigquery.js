/* Hristalic content: BigQuery (bigquery).
   Long lesson texts (explanation, syntax, Try it, quiz) and worked examples. Loaded when this subject opens.
   Lesson titles, summaries and levels are in js/catalog.js. */
addContent('bigquery', {
  lessons: {
    'bigquery-1': {
      body: `<p><b>BigQuery</b> is Google Cloud's <b>data warehouse</b>. You write SQL; Google runs it on thousands of machines. There is <b>no server</b> to install, size or tune (it is "serverless"), which is why many companies use it for analysis.</p>
<p><b>How it is organised:</b> <b>project</b> (billing and access, e.g. <code>shopline-analytics</code>) → <b>dataset</b> (a group of tables, like a schema, e.g. <code>sales</code>) → <b>table</b>. A table's full name is <code>\`project.dataset.table\`</code>, written in <b>backticks</b>: <code>SELECT * FROM \`shopline-analytics.sales.orders\`</code>.</p>
<p><b>Different from MySQL:</b></p>
<ul><li><b>Column storage:</b> each column is stored separately. A query reads only the columns it names, which makes totals over billions of rows fast, and makes <b>SELECT *</b> expensive.</li>
<li>Made for <b>analysis</b> (few big reads), not for an app saving single orders (many tiny writes, which MySQL does well).</li>
<li>No indexes to create; speed comes from columns, <b>partitioning</b> and <b>clustering</b> (lesson 3).</li>
<li>Standard SQL with Google extras: arrays, structs, QUALIFY, SAFE_DIVIDE (lesson 4).</li></ul>
<p><b>Getting started for free:</b> the <b>BigQuery sandbox</b> needs only a Google account and no credit card; Google also publishes public datasets (and a sample GA4 export) to practise on.</p>`,
      syntax: `project   shopline-analytics        billing + access\n dataset  sales                     group of tables\n  table   orders\n\nSELECT city, SUM(amount) AS revenue\nFROM \`shopline-analytics.sales.orders\`     -- backticks around the full name\nWHERE status = 'Delivered'\nGROUP BY city;`,
      tryq: { q: 'A table has 20 columns of equal size and 1 TB in total. A query reads 3 of the columns. About how many GB does BigQuery read?', a: 150, tol: 1, e: 'Column storage: 1,000 GB / 20 columns = 50 GB per column × 3 = 150 GB.' },
      quiz: [
          { q: 'The full name of a BigQuery table is written as…', o: ['`project.dataset.table` in backticks', 'database.table in quotes', 'Only the table name', 'dataset/table'], a: 0, e: 'Project, dataset, table.' },
          { q: '"Serverless" means…', o: ['You do not install or manage servers; Google runs the queries', 'There are no servers at all', 'It works offline', 'It has no SQL'], a: 0, e: 'You pay for use instead.' },
          { q: 'Why is SELECT * expensive in BigQuery?', o: ['It reads every column, and BigQuery charges by data read', 'It is not allowed', 'It deletes data', 'It locks the table'], a: 0, e: 'Name only the columns you need.' }
        ]
    },
    'bigquery-2': {
      body: `<p>BigQuery charges for two things: <b>storage</b> (data kept) and <b>compute</b> (queries). With <b>on-demand</b> pricing, a query costs by the amount of data it <b>scans</b>, roughly <b>$6.25 per TiB</b> in the US region in 2026, with the <b>first 1 TiB per month free</b>. (Prices change by region and over time; check the current price page. Large companies often buy fixed capacity instead.)</p>
<p><b>What does NOT reduce the cost:</b> <code>LIMIT 10</code> (the whole columns are still scanned) and a WHERE on a non-partitioned column (all rows are read, then filtered).</p>
<p><b>What does reduce it:</b></p>
<ul><li>Select <b>only the columns</b> you need.</li>
<li>Filter on the <b>partition</b> column (usually the date) so only those days are read (lesson 3).</li>
<li>Use the <b>preview</b> tab instead of <code>SELECT * … LIMIT</code> to look at data: preview is free.</li>
<li>Check the estimate first: the editor shows "This query will process 1.2 GB" before you run it (a <b>dry run</b>).</li>
<li>Save intermediate results in a table instead of recomputing a huge query every time; dashboards should read small summary tables.</li>
<li>Set a <b>maximum bytes billed</b> on risky queries, and budget alerts on the project.</li></ul>
<p><b>Why it matters for you:</b> on BigQuery, a careless query is not only slow, it has a <b>price</b>. Teams notice who scanned 50 TB by accident (see Data thinking › The right request).</p>`,
      syntax: `cost (on-demand) ≈ TiB scanned × price per TiB  (first 1 TiB per month free)\n\nSELECT * FROM big_table LIMIT 10;          -- still scans all columns!\nSELECT order_id, amount                    -- only 2 columns\nFROM \`shop.sales.orders\`\nWHERE order_date BETWEEN '2026-10-01' AND '2026-10-31';   -- partition filter\n\n-- editor: "This query will process 1.2 GB when run."  (dry run estimate)`,
      tryq: { q: 'At $6.25 per TiB, a query scans 4 TiB. The first 1 TiB of the month is free and nothing else was used yet. What does the query cost in dollars?', a: 18.75, tol: 0.01, e: '4 − 1 free = 3 TiB × $6.25 = $18.75.' },
      quiz: [
          { q: 'Does adding LIMIT 10 make an on-demand query cheaper?', o: ['No: the columns are still scanned in full', 'Yes, it reads only 10 rows', 'Yes, it is free', 'Only on Mondays'], a: 0, e: 'Use preview or fewer columns.' },
          { q: 'Which change cuts the scanned bytes most?', o: ['Selecting 3 needed columns instead of SELECT *, and filtering on the date partition', 'Adding ORDER BY', 'Adding LIMIT', 'Using uppercase keywords'], a: 0, e: 'Columns and partitions decide the bytes.' },
          { q: 'Before running a big query you check…', o: ['The estimated bytes processed', 'The font size', 'The number of users', 'Nothing'], a: 0, e: 'The editor shows it before you run.' }
        ]
    },
    'bigquery-3': {
      body: `<p>Indexes do not exist in BigQuery. Two table settings do the same job: they let BigQuery <b>skip data</b>.</p>
<p><b>Partitioning</b> splits a table into separate parts, almost always <b>by date</b> (or by the time data arrived). A query with <code>WHERE order_date = '2026-10-15'</code> on a table partitioned by order_date reads only that day's part. On three years of data that is about 1/1,000 of the cost. A table can require a partition filter (<code>require_partition_filter</code>), so nobody scans everything by accident.</p>
<p><b>Clustering</b> sorts the data <b>inside</b> each partition by up to four columns, e.g. <code>country, city</code>. Filters and GROUP BY on those columns then read fewer blocks. Order matters: the first column helps most.</p>
<p><b>Keep the filter usable:</b> filter the partition column directly with constants or a range. Wrapping it in a function, or filtering through a join, may prevent "partition pruning" (the estimate in the editor tells you).</p>
<p><b>Sharded tables:</b> older exports, including GA4's, create one table <b>per day</b> named like <code>events_20261015</code>. You query several at once with a wildcard <code>events_*</code> and limit the days with <code>_TABLE_SUFFIX BETWEEN '20261001' AND '20261031'</code>. Partitioned tables are the modern replacement.</p>`,
      syntax: `CREATE TABLE \`shop.sales.orders\`\nPARTITION BY order_date\nCLUSTER BY city, category\nAS SELECT * FROM \`shop.staging.orders_raw\`;\n\nSELECT city, SUM(amount)\nFROM \`shop.sales.orders\`\nWHERE order_date BETWEEN '2026-10-01' AND '2026-10-31'   -- only 31 partitions\n  AND city = 'Balti'                                    -- cluster helps\nGROUP BY city;\n\n-- day-sharded tables (e.g. GA4 export)\nFROM \`proj.analytics_123.events_*\`\nWHERE _TABLE_SUFFIX BETWEEN '20261001' AND '20261031'`,
      tryq: { q: 'An orders table is partitioned by day and holds 1,000 days of equal size, 2 TB in total. A query filters one week (7 days). About how many GB are scanned?', a: 14, tol: 0.5, e: '2,000 GB / 1,000 days = 2 GB per day × 7 = 14 GB instead of 2,000 GB.' },
      quiz: [
          { q: 'Partitioning a table by order_date means…', o: ['Queries filtering on dates read only the matching days', 'The table is copied', 'Rows are deleted after a day', 'It gets an index'], a: 0, e: 'Less data scanned = cheaper and faster.' },
          { q: 'Clustering by city, category helps queries that…', o: ['Filter or group by city (and category)', 'Use SELECT *', 'Have no WHERE', 'Use LIMIT'], a: 0, e: 'Data is sorted by those columns.' },
          { q: 'In GA4 day-sharded tables, you limit the days with…', o: ['_TABLE_SUFFIX BETWEEN …', 'LIMIT', 'PARTITION BY', 'ORDER BY date'], a: 0, e: 'events_* plus a suffix filter.' }
        ]
    },
    'bigquery-4': {
      body: `<p>BigQuery uses <b>GoogleSQL</b>, close to standard SQL. Most of what you learned in SQL for analysis works; a few extras save a lot of typing.</p>
<ul><li><b>QUALIFY</b> filters on a window function directly, without a CTE: <code>QUALIFY ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY order_date DESC) = 1</code> keeps each customer's latest order (Top N lesson).</li>
<li><b>SAFE_DIVIDE(a, b)</b> returns NULL instead of an error when b is 0; <b>SAFE_CAST</b> returns NULL when a value cannot be converted.</li>
<li><b>Dates:</b> <code>DATE_TRUNC(order_date, MONTH)</code> (first day of the month, perfect for grouping), <code>DATE_DIFF(d1, d2, DAY)</code>, <code>DATE_ADD(d, INTERVAL 7 DAY)</code>, <code>FORMAT_DATE('%Y-%m', d)</code>, <code>CURRENT_DATE()</code>. Note the argument order differs from MySQL.</li>
<li><b>EXCEPT in SELECT:</b> <code>SELECT * EXCEPT (email, phone)</code> returns all columns but those, handy for sharing data without personal details.</li>
<li><b>Arrays and structs:</b> a cell can hold a <b>list</b> (ARRAY, e.g. all items of an order) or a <b>record</b> with named fields (STRUCT, e.g. address.city). <code>UNNEST(items)</code> turns the list into rows so you can join and total them. This is how nested data from apps and GA4 is stored.</li>
<li><b>COUNTIF(condition)</b> and <b>APPROX_COUNT_DISTINCT</b> (fast, about 1% error) on huge tables.</li></ul>`,
      syntax: `SELECT customer_id, order_id, amount\nFROM \`shop.sales.orders\`\nQUALIFY ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY order_date DESC) = 1;\n\nSELECT DATE_TRUNC(order_date, MONTH) AS month,\n       SUM(amount) AS revenue,\n       COUNTIF(status = 'Returned') AS returns,\n       SAFE_DIVIDE(COUNTIF(status = 'Returned'), COUNT(*)) AS return_rate\nFROM \`shop.sales.orders\`\nGROUP BY month;\n\nSELECT * EXCEPT (email) FROM \`shop.crm.customers\`;\n\nSELECT o.order_id, item.product_id, item.qty\nFROM \`shop.sales.orders_nested\` o, UNNEST(o.items) AS item;`,
      tryq: { q: 'An order row holds an ARRAY of 3 items. Another holds 2 items. After FROM orders o, UNNEST(o.items), how many rows do these two orders give?', a: 5, tol: 0.01, e: 'UNNEST makes one row per item: 3 + 2 = 5.' },
      quiz: [
          { q: 'QUALIFY is used to…', o: ['Filter on a window function without a CTE', 'Rename columns', 'Create partitions', 'Join tables'], a: 0, e: 'Like HAVING, but for window functions.' },
          { q: 'SAFE_DIVIDE(10, 0) returns…', o: ['NULL', 'An error', '0', 'Infinity'], a: 0, e: 'No division-by-zero error.' },
          { q: 'UNNEST(items) does what?', o: ['Turns an array into rows', 'Deletes the array', 'Sorts the table', 'Creates a struct'], a: 0, e: 'Then you can group and join the items.' }
        ]
    },
    'bigquery-5': {
      body: `<p>The GA4 export (GA4 subject, lesson 5) writes one table per day, <code>events_YYYYMMDD</code>, in a dataset named <code>analytics_&lt;property id&gt;</code>. <b>One row = one event.</b> Important columns: <code>event_date</code>, <code>event_timestamp</code> (microseconds), <code>event_name</code>, <code>user_pseudo_id</code> (the browser/device id), <code>user_id</code> (if logged in), <code>traffic_source</code>, <code>device</code>, <code>geo</code>, <code>ecommerce</code> and <code>items</code>.</p>
<p><b>Event parameters are nested:</b> <code>event_params</code> is an ARRAY of key/value STRUCTs. To read one parameter you UNNEST it in a small subquery:</p>
<p><code>(SELECT value.string_value FROM UNNEST(event_params) WHERE key = 'page_location') AS page</code></p>
<p>Numbers live in <code>value.int_value</code> or <code>value.double_value</code>; text in <code>value.string_value</code>. <b>Sessions</b> are not a column: a session is identified by <code>user_pseudo_id</code> + the <code>ga_session_id</code> parameter.</p>
<p><b>Typical first queries:</b> events per day and name (checks tracking), purchases and revenue per day (compare with orders), sessions and users per traffic source, a funnel with COUNT(DISTINCT …) per step.</p>
<p><b>Expect small differences from the GA4 interface:</b> the interface applies modelling, thresholds and its own definitions; the export is raw. Say which source a number comes from.</p>`,
      syntax: `SELECT event_date,\n       COUNT(*)                                   AS events,\n       COUNT(DISTINCT user_pseudo_id)             AS users,\n       COUNTIF(event_name = 'purchase')           AS purchases\nFROM \`proj.analytics_123456.events_*\`\nWHERE _TABLE_SUFFIX BETWEEN '20261001' AND '20261031'\nGROUP BY event_date\nORDER BY event_date;\n\n-- one parameter from the nested array\nSELECT (SELECT value.string_value FROM UNNEST(event_params) WHERE key = 'page_location') AS page,\n       COUNT(*) AS views\nFROM \`proj.analytics_123456.events_*\`\nWHERE event_name = 'page_view' AND _TABLE_SUFFIX = '20261015'\nGROUP BY page ORDER BY views DESC;`,
      tryq: { q: 'One visitor\'s events in the export: 4 page_view, 1 add_to_cart, 1 purchase, all with ga_session_id 1001, plus 2 page_view with ga_session_id 1002. How many sessions did this visitor have?', a: 2, tol: 0.01, e: 'A session = user_pseudo_id + ga_session_id: two different ids → 2 sessions.' },
      quiz: [
          { q: 'In the GA4 export, one row is…', o: ['One event', 'One session', 'One user', 'One day'], a: 0, e: 'Sessions and users are calculated from events.' },
          { q: 'To read the page_location parameter you…', o: ['UNNEST(event_params) and pick key = \'page_location\'', 'SELECT page_location directly', 'Use LIMIT', 'Join a sessions table'], a: 0, e: 'Parameters are a nested array.' },
          { q: 'A session in the export is identified by…', o: ['user_pseudo_id + ga_session_id', 'event_date only', 'event_name', 'The table suffix'], a: 0, e: 'Count distinct pairs for sessions.' }
        ]
    }
  },
  examples: {
    'bigquery-1': { code: `-- BigQuery\nSELECT city, SUM(amount) AS revenue\nFROM \`shopline-analytics.sales.orders\`\nWHERE status = 'Delivered'\nGROUP BY city\nORDER BY revenue DESC;`, out: `This query will process 46 MB when run.   (reads only city, amount, status)\ncity      revenue\nChisinau   68,040\nOrhei      59,000 …`, why: 'The same SQL as in MySQL, with the full table name in backticks; BigQuery reads only the three columns used.' },
    'bigquery-2': { code: `query A: SELECT * FROM \`shop.sales.orders\` LIMIT 100\nquery B: SELECT order_id, amount FROM \`shop.sales.orders\`\n         WHERE order_date = '2026-10-15'`, out: `A: processes 3.1 TB  ≈ $19 per run (LIMIT does not help)\nB: processes 0.6 GB   ≈ $0.004 per run`, why: 'Two columns and one partition instead of everything: about 5,000 times less data for the answer the analyst actually needed.' },
    'bigquery-3': { code: `CREATE TABLE \`shop.sales.orders\`\nPARTITION BY order_date\nCLUSTER BY city\nOPTIONS (require_partition_filter = TRUE)\nAS SELECT * FROM \`shop.staging.orders_raw\`;`, out: `queries without a date filter are refused\nWHERE order_date = '2026-10-15' AND city = 'Balti' → reads one day, few blocks`, why: 'The table itself protects the budget: nobody can scan five years by forgetting a WHERE.' },
    'bigquery-4': { code: `SELECT customer_id, order_id, order_date, amount\nFROM \`shop.sales.orders\`\nWHERE status = 'Delivered'\nQUALIFY ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY order_date DESC) = 1;`, out: `one row per customer: their latest delivered order\n(no CTE needed, unlike MySQL)`, why: 'QUALIFY is to window functions what HAVING is to GROUP BY: the top-N pattern in four lines.' },
    'bigquery-5': { code: `SELECT event_date,\n       COUNT(DISTINCT CONCAT(user_pseudo_id,\n         CAST((SELECT value.int_value FROM UNNEST(event_params) WHERE key = 'ga_session_id') AS STRING))) AS sessions,\n       COUNTIF(event_name = 'purchase') AS purchases\nFROM \`proj.analytics_123456.events_*\`\nWHERE _TABLE_SUFFIX BETWEEN '20261001' AND '20261007'\nGROUP BY event_date ORDER BY event_date;`, out: `event_date  sessions  purchases\n20261001      2,140         41\n20261002      2,310         44 …`, why: 'Sessions are rebuilt from user_pseudo_id + ga_session_id; next to purchases they give a daily conversion rate you can compare with the orders table.' }
  }
});
