/* Hristalic content: Looker Studio (looker).
   Long lesson texts (explanation, syntax, Try it, quiz) and worked examples. Loaded when this subject opens.
   Lesson titles, summaries and levels are in js/catalog.js. */
addContent('looker', {
  lessons: {
    'looker-1': {
      body: `<p>A <b>data source</b> connects a report to your data: a Google Sheet, a CSV upload, BigQuery or MySQL. Each column becomes a <b>field</b>. Green fields are <b>dimensions</b> (city, date, status). Blue fields are <b>metrics</b>, which Looker Studio aggregates, by default with SUM.</p>
<p>Check the field types when you connect: a date stored as text won't work with the date range control, and a number stored as text won't add up. <b>Record Count</b> counts rows, so on an order lines table it counts lines, not orders.</p>
<p>A <b>filter control</b> (drop-down list) lets the viewer pick a value, such as a status or city, and every chart on the page updates.</p>`,
      syntax: `Data source → fields\n  dimension (green): City, Status, Order date\n  metric (blue):     Revenue (SUM), Order ID (COUNT_DISTINCT)\nRecord Count = number of rows\nFilter control: Status = Delivered → every chart updates`,
      tryq: { q: 'Hristalic Corporation\'s October Sheet has 12 order rows (see the orders table in Excel or SQL). A viewer sets the Status filter control to Delivered. How many rows does Record Count show?', a: 9, tol: 0.01, e: '12 orders − 2 Returned − 1 Cancelled = 9 Delivered rows.' },
      quiz: [
          { q: 'A field like Revenue that gets added up is a…', o: ['Metric', 'Dimension', 'Filter', 'Theme'], a: 0, e: 'Metrics are blue in the field list.' },
          { q: 'A data source is…', o: ['The connection to your data, e.g. a Google Sheet', 'A chart', 'A page', 'A PDF'], a: 0, e: 'One report can use several.' },
          { q: 'A filter control lets viewers…', o: ['Pick values and see every chart update', 'Edit the data', 'Change the formulas', 'Delete rows'], a: 0, e: 'It filters, it never changes the source.' }
        ]
    },
    'looker-2': {
      body: `<p>A <b>calculated field</b> is a formula you add to the data source or to one chart. Examples: <code>SUM(Revenue) / COUNT_DISTINCT(Order ID)</code> for AOV, or <code>CASE WHEN Amount > 300 THEN "Big" ELSE "Normal" END</code> for a label.</p>
<p><b>The ratio trap:</b> never average a ratio across groups of different sizes. If Store A has 40 orders with AOV €100 and Store B 3 orders with AOV €200, the overall AOV is not €150. Divide the sums: (4,000 + 600) / 43 ≈ €106.98.</p>
<p>A field that divides two SUMs is computed <b>after</b> aggregation, so it stays correct at any level: total, per city or per month.</p>`,
      syntax: `AOV         = SUM(Revenue) / COUNT_DISTINCT(Order ID)\nReturn rate = SUM(Returned amount) / SUM(Revenue)\nLabel       = CASE WHEN Amount > 300 THEN "Big" ELSE "Normal" END\n\nratio of sums ✓      average of ratios ✗`,
      tryq: { q: 'Store A: revenue €4,000 from 40 orders. Store B: revenue €600 from 3 orders. What is the correct overall AOV (€)?', a: 106.976, tol: 0.01, e: '(4,000 + 600) / (40 + 3) = €106.98. The average of the two AOVs (€150) is wrong.' },
      quiz: [
          { q: 'Overall AOV should be calculated as…', o: ['SUM(Revenue) / COUNT_DISTINCT(Order ID)', 'AVG of the store AOVs', 'SUM(AOV)', 'MAX(Revenue)'], a: 0, e: 'Ratio of sums.' },
          { q: 'CASE WHEN Status = "Delivered" THEN Revenue ELSE 0 END gives…', o: ['Delivered revenue per row, which you then SUM', 'A filter control', 'A new data source', 'A chart'], a: 0, e: 'Conditional metric.' },
          { q: 'Averaging percentages from groups of different sizes…', o: ['Gives a wrong total; divide the sums instead', 'Is always correct', 'Equals the median', 'Only rounds the result'], a: 0, e: 'Big groups must weigh more.' }
        ]
    },
    'looker-3': {
      body: `<p>Start with 3 to 5 <b>scorecards</b> (KPI tiles) on top, then the charts that explain them: a <b>time series</b> for trends, a <b>bar chart</b> to compare stores or categories, a <b>table</b> for detail.</p>
<p>A scorecard can show a <b>comparison date range</b>, such as the previous period, and displays the change in %. A <b>date range control</b> lets viewers pick the period.</p>
<p><b>Blending</b> joins two data sources on a shared key, for example ad spend from one Sheet and revenue from another, joined on date or campaign. Share the report with view rights, or <b>schedule email delivery</b> every Monday at 08:00.</p>`,
      syntax: `top row:  scorecards (Revenue, Orders, AOV, Return rate)\ntrend:    time series   compare: bar chart, sorted\nchange %  = (this period − previous) / previous × 100\nblend:    source A + source B on a shared key (Date, Campaign)\nshare:    view link · scheduled email`,
      tryq: { q: 'A scorecard shows revenue of €12,000 this period and €10,000 in the previous period. What % change does it display?', a: 20, tol: 0.05, e: '(12,000 − 10,000) / 10,000 = +20%.' },
      quiz: [
          { q: 'Show revenue per day over 3 months:', o: ['Time series chart', 'Pie chart', 'One scorecard', 'A table with 90 columns'], a: 0, e: 'Lines show trends.' },
          { q: 'A scorecard with "compare to previous period" shows…', o: ['The % change against the earlier date range', 'A forecast', 'The median', 'The target'], a: 0, e: 'Green or red arrow with the change.' },
          { q: 'Blending two sources needs…', o: ['A key both sources share, e.g. Date or Store ID', 'The same colours', 'The same owner', 'A PDF export'], a: 0, e: 'Like a join in SQL.' }
        ]
    }
  },
  examples: {
    'looker-1': { code: `Table chart: dimension City, metric SUM(Revenue)\nFilter control: Status = Delivered`, out: `City      Revenue\nChisinau  680\nOrhei     590\nBalti     475\nCahul     405`,
    why: `<p>City (green, dimension) makes one row per city; Revenue (blue, metric) is summed for each. The filter control removed returned and cancelled orders for every chart on the page, so the total is the net €2,150.</p>` },
    'looker-2': { code: `Store A: €4,500 from 30 orders (AOV 150)\nStore B: €500 from 10 orders  (AOV 50)\n\naverage of ratios = (150 + 50) / 2\nratio of sums     = (4,500 + 500) / (30 + 10)`, out: `average of ratios = €100   ✗\nratio of sums     = €125   ✓`,
    why: `<p>Store A has three times as many orders, so its AOV should weigh more. Averaging the two AOVs treats the stores as equal and gives the wrong €100. Calculate AOV as SUM(Revenue) / COUNT_DISTINCT(Order ID) over all rows.</p>` },
    'looker-3': { code: `Scorecard: Orders\nThis period: 9 delivered · Previous period: 12 delivered\n\nchange % = (9 − 12) / 12 × 100`, out: `Orders 9   ▼ −25%`,
    why: `<p>The scorecard shows the current value and compares it with the previous period: 3 fewer orders is a 25% drop, shown in red. A drop this big is worth explaining before the meeting, not during it.</p>` }
  }
});
