/* Hristalic content: Data Engineering (dataeng).
   Long lesson texts (explanation, syntax, Try it, quiz) and worked examples. Loaded when this subject opens.
   Lesson titles, summaries and levels are in js/catalog.js. */
addContent('dataeng', {
  lessons: {
    'dataeng-0': {
      body: `<p><b>Two kinds of work.</b> An app does many tiny reads and writes ("save order 1013", "change status to Delivered"). This is called <b>OLTP</b> (online transaction processing). Analysis reads millions of rows but only a few columns ("total amount per city per month"): <b>OLAP</b> (online analytical processing).</p>
<p><b>Row vs column storage.</b> Operational databases like MySQL store each row together, which is fast for saving one whole order. Warehouses store each <b>column</b> together (columnar storage), so a query that needs only city and amount reads just those two columns. That is faster and, in the cloud, cheaper, because you often pay per data scanned.</p>
<p><b>How data gets in.</b> A warehouse is filled by a pipeline that cleans and shapes the data before or right after loading (ETL or ELT, explained in the next lesson). A lake is filled by simply dropping files in as they arrive, with no cleaning first; cleaning happens later, in steps.</p>
<p><b>Schema-on-write vs schema-on-read.</b> A warehouse checks the structure (columns and data types) <b>before</b> data is loaded, so bad rows are rejected early. A lake accepts any file and applies a structure only <b>when reading</b> it. The lake is flexible; the warehouse is reliable.</p>
<p><b>File formats in a lake:</b> CSV (simple text), JSON (nested data from apps and APIs), <b>Parquet</b> (columnar and compressed, the usual choice for large tables). Lakes are often split into zones: <b>raw</b> (bronze, as it arrived) → <b>cleaned</b> (silver) → <b>curated</b> (gold, ready for reports).</p>
<p><b>Lakehouse:</b> table formats such as Delta Lake and Apache Iceberg add warehouse features on top of lake files: tables with data types, safe updates and history. Tools: warehouses BigQuery, Snowflake, Redshift; lake storage Amazon S3, Azure Data Lake Storage, Google Cloud Storage; lakehouse Databricks.</p>
<p><b>Cost and performance trade-offs.</b> Lake storage is very cheap per gigabyte, but raw files are slow and messy to query. Warehouse storage costs more, but queries are fast and the data is trusted. Cloud warehouses often charge per data scanned, so <code>SELECT *</code> on a big table costs real money: name only the columns you need, and filter by date. Common setup: keep everything in the lake, and load into the warehouse only what reports use.</p>
<p><b>Hristalic Corporation:</b> MySQL behind the website → copied every night into BigQuery → dashboards. Click logs land as JSON in Cloud Storage (raw), are turned into Parquet (cleaned), and a daily summary is loaded into BigQuery.</p>`,
      syntax: `OLTP  operational DB   many tiny writes   row storage      schema-on-write\nOLAP  warehouse        big reads, few cols columnar storage  schema-on-write\nLAKE  files            any data, raw       CSV/JSON/Parquet  schema-on-read\n\nlake zones: raw (bronze) → cleaned (silver) → curated (gold)\nlakehouse = lake files + table format (Delta Lake, Iceberg)`,
      tryq: { q: 'The orders table has 20 columns of about the same size. A report needs only 2 of them. Roughly what percentage of the data does a columnar warehouse read, compared with reading whole rows?', a: 10, tol: 0.5, e: '2 ÷ 20 = 10%. Columnar storage reads only the columns the query names, which is why SELECT * is expensive on a warehouse.' },
      quiz: [
          { q: 'Why are warehouses columnar?', o: ['Analysis reads few columns of many rows, so reading only those columns is faster and cheaper', 'Columns are easier to print', 'Apps need it to save orders', 'It removes NULLs'], a: 0, e: 'Row storage suits saving whole records; column storage suits analysis.' },
          { q: 'Schema-on-read means…', o: ['Structure is applied when the data is read, not when it is saved', 'Data is checked before loading', 'Only one person can read the data', 'Every file must be CSV'], a: 0, e: 'That is the lake approach; warehouses use schema-on-write.' },
          { q: 'The usual file format for large tables in a lake is…', o: ['Parquet', 'Word', 'PNG', 'TXT notes'], a: 0, e: 'Parquet is columnar and compressed.' }
        ]
    },
    'dataeng-1': {
      body: `<p>A <b>pipeline</b> moves data from <b>sources</b> (the shop database, CSV files, APIs) to a <b>data warehouse</b> where analysts query it.</p>
<p><b>ETL</b> = Extract, Transform, Load: clean the data before loading. <b>ELT</b> = Extract, Load, Transform: load raw data first, then transform it inside the warehouse with SQL (tools like dbt). Modern cloud warehouses mostly use ELT.</p>
<p><b>Batch</b> pipelines run on a schedule (every night); <b>streaming</b> pipelines process events as they happen.</p>`,
      syntax: `Source (shop DB, API, CSV)\n   │  Extract\n   ▼\nStaging / raw tables\n   │  Transform (clean, join, aggregate)\n   ▼\nWarehouse tables  ──►  dashboards, reports, ML`,
      tryq: { q: 'A nightly job extracts Hristalic Corporation\'s 12 October orders, the transform step keeps only Delivered orders (9 of them), and the result is loaded. How many rows land in the target table?', a: 9, tol: 0.01, e: 'The transform filters out 3 Returned or Cancelled orders: 12 − 3 = 9.' },
      quiz: [
          { q: 'In ELT, where does the transformation happen?', o: ['Inside the warehouse, after loading', 'Before extracting', 'In the source app', 'In the dashboard'], a: 0, e: 'Load raw first, then transform with SQL.' },
          { q: 'A data lake usually stores…', o: ['Raw files in many formats', 'Only clean star-schema tables', 'Only dashboards', 'Only passwords'], a: 0, e: 'A warehouse holds structured, modelled tables.' },
          { q: 'Card payments that must be checked for fraud within seconds need…', o: ['Streaming', 'A monthly batch', 'A manual export', 'A PDF report'], a: 0, e: 'Streaming processes events as they arrive.' }
        ]
    },
    'dataeng-2': {
      body: `<p>A <b>star schema</b> has a <b>fact table</b> (events with numbers) surrounded by <b>dimension tables</b> (who, what, where, when).</p>
<p>The <b>grain</b> says what one row of the fact table means, for example "one row per product per order". Decide the grain first; it sets what you can analyse.</p>
<p>When a dimension changes (a customer moves city), a <b>slowly changing dimension type 2</b> adds a new row with valid-from and valid-to dates, so history is kept.</p>`,
      syntax: `fact_order_items  (grain: one row per product per order)\n  order_id, product_key, customer_key, date_key, qty, revenue\n\ndim_customer  (customer_key, customer_id, name, city, valid_from, valid_to)\ndim_product   (product_key, product_id, name, category, price)\ndim_date      (date_key, date, month, weekday, …)`,
      tryq: { q: 'fact_order_items has the grain "one row per product per order". Hristalic Corporation has 12 orders containing 19 order lines in total. How many rows does the fact table have?', a: 19, tol: 0.01, e: 'One row per order line: 19.' },
      quiz: [
          { q: 'The grain of a fact table is…', o: ['What one row represents', 'The number of columns', 'The size on disk', 'The refresh time'], a: 0, e: 'Always state the grain.' },
          { q: 'Keep the old city when a customer moves:', o: ['Slowly changing dimension type 2', 'Overwrite the row', 'Delete the customer', 'Add a column per year'], a: 0, e: 'Type 2 keeps history in new rows.' },
          { q: 'A surrogate key is…', o: ['A warehouse-generated ID, independent of the source system', 'The customer\'s email', 'A password', 'A foreign currency'], a: 0, e: 'It stays stable when source IDs change.' }
        ]
    },
    'dataeng-3': {
      body: `<p><b>Data quality tests</b> check every load: <b>not null</b> (no missing values), <b>unique</b> (no duplicate keys), <b>accepted values</b> (status is Delivered, Returned or Cancelled), <b>relationships</b> (every customer_id exists) and <b>freshness</b> (the table updated recently).</p>
<p>An <b>orchestrator</b> (like Airflow) runs the steps as a <b>DAG</b>: a graph where each task starts only after the ones it depends on succeed.</p>
<p>Good pipelines are <b>idempotent</b>: running them twice gives the same result, with no doubled rows.</p>`,
      syntax: `tests on customers:\n  customer_id: unique, not_null\n  email:       not_null\n\nDAG:  extract_orders ─► load_staging ─► run_tests ─► build_marts ─► refresh_dashboard`,
      tryq: { q: 'A not_null test runs on customers.email. Andrei Rusu and Irina Moraru have no email. How many rows fail the test?', a: 2, tol: 0.01, e: 'Two rows have NULL email.' },
      quiz: [
          { q: 'Which test catches the same order_id loaded twice?', o: ['unique', 'not_null', 'freshness', 'accepted values'], a: 0, e: 'Primary keys should be unique.' },
          { q: 'Idempotent means…', o: ['Running it again gives the same result', 'It runs very fast', 'It never fails', 'It runs only once a year'], a: 0, e: 'Use MERGE/upsert or delete-and-insert per day.' },
          { q: 'In a DAG, a task runs…', o: ['After all tasks it depends on succeed', 'At a random time', 'Before its dependencies', 'Only manually'], a: 0, e: 'Dependencies set the order.' }
        ]
    },
    'dataeng-4': {
      body: `<p>One nightly event is easy. Fifty jobs that depend on each other are not. Engineering adds:</p>
<ul><li><b>Orchestrators</b> (Airflow, Dagster, Prefect, or the scheduler in dbt Cloud) instead of scattered database events: one place shows every job, its schedule, its dependencies and its history.</li>
<li><b>Dependencies:</b> "build city_sales only after orders has loaded". A database event runs at 02:00 whether the data arrived or not; an orchestrator waits.</li>
<li><b>Idempotent jobs:</b> running a job twice gives the same result, so a failed night can simply be re-run. Delete-and-insert for the day, or MERGE, instead of blind INSERT that adds duplicates.</li>
<li><b>Retries, alerts and logs:</b> automatic retry for short outages, a message to the owner when it still fails, and a log of rows processed.</li>
<li><b>Logic as code:</b> many teams replace stored procedures with <b>dbt models</b>: SELECT files in Git, reviewed, tested, and turned into tables or views automatically. Procedures are harder to review and version.</li>
<li><b>Materialised views</b> (PostgreSQL, Snowflake, BigQuery): a view whose result is stored and refreshed, faster than a normal view for heavy dashboards.</li>
<li><b>Service accounts:</b> jobs run under their own technical user with only the rights they need, never under a person's login.</li></ul>`,
      syntax: `database job:   CREATE EVENT … EVERY 1 DAY → runs even if data is late\norchestrator:   load_orders ─► build_city_sales ─► test ─► refresh_dashboard\n                (waits, retries, alerts, logs)\n\nidempotent load for one day:\n  DELETE FROM daily_sales WHERE sales_date = '2026-11-27';\n  INSERT INTO daily_sales SELECT … WHERE order_date = '2026-11-27';\n\nruns per day = 24 × 60 / interval in minutes`,
      tryq: { q: 'A job refreshes stock levels every 15 minutes, all day. How many times does it run per day?', a: 96, tol: 0.01, e: '24 × 60 / 15 = 96 runs. Each needs to be cheap, idempotent and monitored.' },
      quiz: [
          { q: 'Why use an orchestrator instead of separate database events?', o: ['It handles dependencies, retries, alerts and history in one place', 'It makes SQL shorter', 'It replaces the database', 'It is required by MySQL'], a: 0, e: 'Events only know the time, not whether the data arrived.' },
          { q: 'An idempotent job…', o: ['Gives the same result when run twice', 'Runs only once ever', 'Never fails', 'Has no schedule'], a: 0, e: 'So a failed run can be safely repeated.' },
          { q: 'Scheduled jobs should run under…', o: ['A service account with only the rights they need', 'The analyst\'s personal login', 'The admin account', 'No account'], a: 0, e: 'Least privilege, and jobs keep working when people leave.' }
        ]
    }
  },
  examples: {
    'dataeng-4': { code: `Night run, orchestrator log:\n02:00  load_orders        ✓  1,240 rows\n02:07  build_city_sales   ✗  timeout\n02:12  build_city_sales   ✓  retry 1, 48 rows\n02:13  test_city_sales    ✓  totals match orders\n02:14  refresh_dashboard  ✓`, out: `All steps done by 02:14 · 1 retry · dashboard shows fresh numbers`,
    why: `<p>The build step failed once (a timeout) and the orchestrator retried it automatically; because the job is idempotent, the retry could not create duplicates. The test step ran only after the build succeeded, and the dashboard refreshed only after the test passed. With a plain database event at 02:00, a failure would have left the dashboard on old numbers with nobody told.</p>` },
    'dataeng-0': { code: `Table: 50 million rows × 25 columns, about 100 GB\nQuery A: SELECT * …\nQuery B: SELECT city, amount …\nWarehouse price: €5 per TB scanned`, out: `Query A scans ≈ 100 GB  → ≈ €0.50\nQuery B scans ≈ 8 GB    → ≈ €0.04`,
    why: `<p>A columnar warehouse reads only the columns a query names. Query B needs 2 of 25 columns, about 8% of the data, so it is faster and about 12 times cheaper.</p><p>Run it 50 times a day on a dashboard and the difference becomes real money, which is why analysts avoid <code>SELECT *</code> on big tables.</p>` },
    'dataeng-1': { code: `Extract:   12 orders from the shop database\nTransform: keep Delivered, add month column\nLoad:      into warehouse table monthly_sales\n\nELT version: load all 12 raw rows first,\n             then transform with SQL inside the warehouse`, out: `ETL: 9 rows loaded (already clean)\nELT: 12 raw rows loaded, 9 rows in the clean table`,
    why: `<p>Both give the same clean table of 9 delivered orders. ETL cleans before loading, so the raw rows never reach the warehouse. ELT keeps the raw 12 rows too, so if a rule changes later (for example, returns should count), you can rebuild from raw without extracting again.</p>` },
    'dataeng-2': { code: `fact_order_items (one row per product per order)\norder 1001: 1 smart watch (P03) + 2 headphones (P01)\n\norder_id  product_key  customer_key  date_key  qty  revenue\n1001      3            1             20261002  1    260\n1001      1            1             20261002  2    160`, out: `2 fact rows for order 1001\nSUM(revenue) = 420  (= order 1001's amount)`,
    why: `<p>The grain is "one row per product per order", so an order with 2 different products has 2 rows. Measures (qty, revenue) live in the fact table; descriptions (product name, customer city) are looked up in the dimension tables through the keys.</p><p>To count orders from this table you need <code>COUNT(DISTINCT order_id)</code>, not <code>COUNT(*)</code>.</p>` },
    'dataeng-3': { code: `tests on orders (12 rows):\n  order_id:    unique, not_null\n  amount:      >= 0\n  customer_id: exists in customers\n\nDAG: extract → load → run_tests → build_marts → refresh_dashboard`, out: `unique ✓  not_null ✓  amount ✓  relationship ✓\n→ build_marts runs, dashboard refreshes`,
    why: `<p>All four tests pass on Hristalic Corporation's orders, so the next step in the DAG is allowed to run. If one test had failed, the orchestrator would stop before build_marts, and the dashboard would keep yesterday's correct numbers instead of showing today's wrong ones.</p>` }
  }
});
