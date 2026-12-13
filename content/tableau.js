/* Hristalic content: Tableau (tableau).
   Long lesson texts (explanation, syntax, Try it, quiz) and worked examples. Loaded when this subject opens.
   Lesson titles, summaries and levels are in js/catalog.js. */
addContent('tableau', {
  lessons: {
    'tableau-1': {
      body: `<p><b>Dimensions</b> (usually blue, discrete) split the data: City, Category, Status. <b>Measures</b> (usually green, continuous) are numbers Tableau aggregates, by default with <code>SUM</code>.</p>
<p>Drag a dimension to <b>Rows</b> and a measure to <b>Columns</b> to get a bar chart. Put a field on the <b>Filters</b> shelf to keep only some rows, and on the <b>Marks</b> card (colour, size, label) to add detail.</p>`,
      syntax: `Rows:     City                 (dimension → one bar per city)\nColumns:  SUM(Amount)          (measure → bar length)\nFilters:  Status = Delivered\nMarks:    Color = Category`,
      tryq: { q: 'Rows: City. Columns: SUM(Amount). Filter: Status = Delivered. How long is Cahul\'s bar? (Cahul\'s delivered orders: €310 and €95.)', a: 405, tol: 0.01, e: '310 + 95 = 405.' },
      quiz: [
          { q: 'By default, Tableau aggregates a measure with…', o: ['SUM', 'AVG', 'COUNT', 'MAX'], a: 0, e: 'You can change it from the pill\'s menu.' },
          { q: 'City is a…', o: ['Dimension', 'Measure', 'Parameter', 'Calculation'], a: 0, e: 'It describes and splits the data.' },
          { q: 'To colour bars by category, put Category on…', o: ['Color on the Marks card', 'Rows', 'Pages', 'The data source'], a: 0, e: 'The Marks card controls colour, size, label and detail.' }
        ]
    },
    'tableau-2': {
      body: `<p>Calculated fields use a formula language close to Excel: <code>IF [Amount] &gt;= 300 THEN "Large" ELSE "Small" END</code>.</p>
<p>Ratios need care: <code>SUM([Returned]) / SUM([Total])</code> (aggregate first) is not the same as <code>SUM([Returned] / [Total])</code> (row by row, then add).</p>
<p><b>Table calculations</b> run on the numbers in the view: running total, percent of total, rank.</p>`,
      syntax: `Order Size  = IF [Amount] >= 300 THEN "Large" ELSE "Small" END\nReturn Rate = SUM(IF [Status] = "Returned" THEN [Amount] END) / SUM([Amount])\nRunning Sum = RUNNING_SUM(SUM([Amount]))        (table calculation)`,
      tryq: { q: 'With Order Size = IF [Amount] >= 300 THEN "Large" ELSE "Small" END, how many of Hristalic Corporation\'s 12 orders are "Large"? (Amounts: 420, 85, 60, 310, 45, 150, 520, 95, 280, 390, 70, 110.)', a: 4, tol: 0.01, e: '420, 310, 520 and 390. 280 is just below 300.' },
      quiz: [
          { q: 'Every IF in Tableau ends with…', o: ['END', 'ENDIF', ')', 'STOP'], a: 0, e: 'IF … THEN … ELSE … END.' },
          { q: 'ZN([Sales]) does what?', o: ['Turns NULL into 0', 'Rounds to zero decimals', 'Counts zeros', 'Removes the field'], a: 0, e: 'Zero if Null.' },
          { q: 'Percent of total for each category in the view is a…', o: ['Table calculation', 'Data source filter', 'Parameter', 'Extract'], a: 0, e: 'It works on the aggregated numbers in the view.' }
        ]
    },
    'tableau-3': {
      body: `<p>A <b>Level of Detail (LOD)</b> expression fixes the level of a calculation, whatever is in the view: <code>{FIXED [Customer ID] : SUM([Amount])}</code> gives each customer\'s total on every row.</p>
<p>That lets you answer questions like "how many customers spent over €300?" or "first order date per customer".</p>
<p>A <b>dashboard</b> combines sheets. <b>Filter actions</b> make a click on one view filter the others; <b>parameters</b> let users switch a value or a metric.</p>`,
      syntax: `Customer Spend = {FIXED [Customer ID] : SUM([Amount])}\nFirst Order    = {FIXED [Customer ID] : MIN([Order Date])}\nOrders/Cust    = {FIXED [Customer ID] : COUNTD([Order ID])}`,
      tryq: { q: 'Orders per customer = {FIXED [Customer ID] : COUNTD([Order ID])} over all 12 orders. How many customers have exactly 2 orders? (C01, C02, C04 and C06 each appear twice; the rest once.)', a: 4, tol: 0.01, e: 'C01, C02, C04 and C06: 4 customers.' },
      quiz: [
          { q: '{FIXED [Customer ID] : SUM([Amount])} returns…', o: ['Each customer\'s total, regardless of the view', 'The grand total only', 'The amount of the first order', 'An error without a filter'], a: 0, e: 'FIXED ignores the dimensions in the view.' },
          { q: 'Let the user choose between Revenue and Orders in one chart:', o: ['A parameter plus a calculated field', 'Two separate workbooks', 'An extract', 'A table calculation only'], a: 0, e: 'The calc returns the metric the parameter selects.' },
          { q: 'Click a city on a map and filter a table below it:', o: ['Filter action on the dashboard', 'Data source filter', 'Context filter', 'Page shelf'], a: 0, e: 'Dashboard actions connect sheets.' }
        ]
    }
  },
  examples: {
    'tableau-1': { code: `Rows: Category\nColumns: SUM(Amount)\nFilter: Status = Delivered`, out: `Electronics  ████████████████  1640\nHome         ███               330\nFashion      ██                180`,
    why: `<p>Category is a dimension, so it creates one bar per category. SUM(Amount) is a measure, so it sets the length of each bar. The filter removed returned and cancelled orders first. Sorting the bars longest first makes the comparison instant.</p>` },
    'tableau-2': { code: `Return Rate = SUM(IF [Status] = "Returned" THEN [Amount] END)\n              / SUM([Amount])`, out: `340 / 2535 = 13.4%`,
    why: `<p>The IF returns the amount for returned orders (60 and 280) and nothing for the others, so the top adds up to 340. The bottom is all orders, 2,535. Dividing the two sums gives the correct overall return rate of 13.4%.</p>` },
    'tableau-3': { code: `Customer Spend = {FIXED [Customer ID] : SUM([Amount])}\nView: Customer ID, Customer Spend   (all statuses)`, out: `C01 700 · C06 590 · C04 405 · C07 390\nC05 150 · C02 130 · C08 110 · C03 60`,
    why: `<p>FIXED calculates the sum once per customer, no matter what else is in the view. C01 Maria has the biggest spend, 700 (420 + 280), but 280 of it was returned; filter Status = Delivered inside the LOD if you want net spend.</p>` }
  }
});
