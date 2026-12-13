/* Hristalic content: Power BI (powerbi).
   Long lesson texts (explanation, syntax, Try it, quiz) and worked examples. Loaded when this subject opens.
   Lesson titles, summaries and levels are in js/catalog.js. */
addContent('powerbi', {
  lessons: {
    'powerbi-1': {
      body: `<p>A good model is a <b>star schema</b>: one <b>fact</b> table with events and numbers (orders, amounts) in the middle, and <b>dimension</b> tables that describe them (customers, products, dates) around it.</p>
<p>Relationships are usually <b>one-to-many</b>: one customer, many orders. Filters flow from the dimension to the fact table.</p>
<p>Clean and shape data first in <b>Power Query</b> (remove columns, fix types, merge files).</p>`,
      syntax: `Customers (1) ──< Orders (many) >── (1) Products\n                     │\n                  Date (1)\n\nFact: orders  (order_id, customer_id, product_id, date, amount)\nDimension: customers (customer_id, name, city, …)`,
      tryq: { q: 'Customers (8 rows) has a one-to-many relationship to Orders (12 rows). You filter the report to customer C02 (Andrei Rusu, orders 1002 and 1005). How many order rows pass the filter?', a: 2, tol: 0.01, e: 'The filter flows from the customer to that customer\'s orders: 2 rows.' },
      quiz: [
          { q: 'Which is a fact table?', o: ['Orders, with amounts per order', 'Customers', 'Products', 'A calendar of dates'], a: 0, e: 'Facts hold events and the numbers you add up.' },
          { q: 'Where do you remove columns and fix data types before loading?', o: ['Power Query', 'The report canvas', 'A card visual', 'The Service app'], a: 0, e: 'Power Query is the cleaning step.' },
          { q: 'One customer can have many orders. The relationship is…', o: ['One-to-many', 'One-to-one', 'Many-to-many', 'No relationship'], a: 0, e: 'Customers (1) to Orders (*).' }
        ]
    },
    'powerbi-2': {
      body: `<p>A <b>measure</b> is a formula that is calculated for whatever is currently filtered: a city, a month, a product. <code>Revenue = SUM(orders[amount])</code>.</p>
<p><code>CALCULATE</code> changes the filter for one calculation: <code>CALCULATE([Revenue], orders[status] = "Delivered")</code>.</p>
<p>Use <code>DIVIDE(a, b)</code> instead of <code>a / b</code>: it returns blank instead of an error when b is 0.</p>`,
      syntax: `Revenue           = SUM(orders[amount])\nDelivered Revenue = CALCULATE([Revenue], orders[status] = "Delivered")\nShare Delivered   = DIVIDE([Delivered Revenue], [Revenue])`,
      tryq: { q: 'A card visual shows Delivered Revenue = CALCULATE(SUM(orders[amount]), orders[status] = "Delivered") with no other filters. What number does the card show for Hristalic Corporation\'s October?', a: 2150, tol: 0.01, e: 'The delivered orders add up to €2,150.' },
      quiz: [
          { q: 'Measure or calculated column: which one is computed for the current filters of a visual?', o: ['Measure', 'Calculated column', 'Both, always', 'Neither'], a: 0, e: 'Columns are computed once per row at refresh.' },
          { q: 'Why DIVIDE instead of "/"?', o: ['It handles division by zero safely', 'It is faster to type', 'It rounds automatically', 'It only works on whole numbers'], a: 0, e: 'DIVIDE(a, b) returns blank when b is 0.' },
          { q: 'SUMX(orders, orders[qty] * orders[price]) does what?', o: ['Multiplies per row, then adds up', 'Adds qty and price', 'Counts rows', 'Returns the largest value'], a: 0, e: 'X functions iterate row by row.' }
        ]
    },
    'powerbi-3': {
      body: `<p>Use a <b>line chart</b> for trends over time, a <b>bar chart</b> to compare categories, a <b>card</b> for one key number and a <b>table</b> for detail.</p>
<p>A <b>slicer</b> filters every visual on the page. That current filter is called the <b>filter context</b>: every measure is recalculated inside it.</p>
<p>Publish to the <b>Power BI Service</b> to share, schedule refreshes and set <b>row-level security</b> so people only see their own data.</p>`,
      syntax: `Trend over time  → line chart\nCompare groups   → bar / column chart\nOne key number   → card\nPart of a whole  → stacked bar (pie only for 2–3 parts)\nUser filter      → slicer`,
      tryq: { q: 'A card shows [Delivered Revenue]. A slicer on the page is set to City = Orhei (delivered orders: €520 and €70). What does the card show?', a: 590, tol: 0.01, e: 'The slicer puts Orhei in the filter context: 520 + 70 = €590.' },
      quiz: [
          { q: 'Best visual for monthly revenue over a year:', o: ['Line chart', 'Pie chart', 'Card', 'Scatter plot'], a: 0, e: 'Lines show change over time.' },
          { q: 'Regional managers should see only their region\'s rows:', o: ['Row-level security (RLS)', 'A hidden page', 'A bookmark', 'A tooltip'], a: 0, e: 'RLS filters data by who is signed in.' },
          { q: 'A slicer on a page…', o: ['Filters all visuals on that page', 'Only changes colours', 'Deletes data', 'Works only on cards'], a: 0, e: 'Unless you turn interactions off for a visual.' }
        ]
    }
  },
  examples: {
    'powerbi-1': { code: `Customers (1) ──< Orders (many)\nSlicer: Customers[name] = "Victor Lungu"\nTable visual: Orders[order_id], Orders[amount]`, out: `order_id  amount\n1004      310\n1008       95`,
    why: `<p>The filter starts on the customers side of the relationship and flows to the "many" side: only Victor's orders remain. Victor (C04) has 2 orders, so 2 rows show, totalling €405.</p>` },
    'powerbi-2': { code: `Revenue           = SUM(orders[amount])\nDelivered Revenue = CALCULATE([Revenue], orders[status] = "Delivered")\nShare Delivered   = DIVIDE([Delivered Revenue], [Revenue])`, out: `Revenue           = 2,535\nDelivered Revenue = 2,150\nShare Delivered   = 84.8%`,
    why: `<p>Revenue adds every order. CALCULATE takes the same measure but changes the filter to Delivered only. DIVIDE gives 2,150 / 2,535 = 84.8% and would return blank instead of an error if Revenue were 0.</p>` },
    'powerbi-3': { code: `Bar chart: axis City, value [Delivered Revenue]\nSlicer: Category = Electronics`, out: `Orhei     520\nChisinau  420\nBalti     390\nCahul     310`,
    why: `<p>The slicer adds Category = Electronics to the filter context, so each bar shows only delivered Electronics orders of that city. Each city happens to have one: Orhei 1007 (520), Chisinau 1001 (420; 1009 was returned), Balti 1010 (390), Cahul 1004 (310).</p>` }
  }
});
