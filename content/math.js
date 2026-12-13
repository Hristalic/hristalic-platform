/* Hristalic content: Math (math).
   Long lesson texts (explanation, syntax, Try it, quiz) and worked examples. Loaded when this subject opens.
   Lesson titles, summaries and levels are in js/catalog.js. */
addContent('math', {
  lessons: {
    'math-1': {
      body: `<p>The <b>mean</b> is the sum divided by the count. The <b>median</b> is the middle value once the numbers are sorted (with an even count, average the two middle values).</p>
<p>The <b>standard deviation</b> (σ) tells you how far values usually sit from the mean. Small σ: values are close together. Large σ: they are spread out.</p>
<p><b>At work:</b> sales data is usually skewed by a few very large orders. The mean gets pulled up, the median does not, so analysts often report both.</p>
<p>For the practical side, how big a difference between two numbers is acceptable at work, see <a href="#datathink-theory-36">Data thinking › Deviations at work</a>.</p>`,
      syntax: `mean   = (x₁ + x₂ + … + xₙ) / n\nmedian = middle value of the sorted list\nσ      = √( Σ (xᵢ − mean)² / n )      sample: divide by n − 1`,
      tryq: { q: 'Five Hristalic Corporation orders: €60, €85, €110, €150, €420. What is the median?', a: 110, tol: 0.01, e: 'Sorted, the 3rd of 5 values is 110. The mean is 165, pulled up by the €420 order.' },
      quiz: [
          { q: 'Which measure is least affected by one huge order?', o: ['Median', 'Mean', 'Sum', 'Maximum'], a: 0, e: 'The median only looks at the middle position, so one extreme value barely moves it.' },
          { q: 'What is the mean of 2, 4, 6 and 8?', o: ['5', '4', '6', '20'], a: 0, e: '(2 + 4 + 6 + 8) / 4 = 20 / 4 = 5.' },
          { q: 'Standard deviation measures…', o: ['How spread out values are around the mean', 'The middle value', 'The most frequent value', 'The distance from zero'], a: 0, e: 'σ is the typical distance from the mean.' }
        ]
    },
    'math-2': {
      body: `<p>A <b>probability</b> is a number from 0 (never) to 1 (always). With equally likely outcomes it is favourable outcomes divided by all outcomes.</p>
<p><b>Conditional probability</b> P(A | B) is the probability of A <i>given</i> that B already happened. You only look at the cases where B is true.</p>
<p><b>At work:</b> "What share of Electronics orders get returned?" is P(Returned | Electronics), which can be very different from the overall return rate.</p>`,
      syntax: `P(A)     = favourable outcomes / all outcomes\nP(not A) = 1 − P(A)\nP(A | B) = P(A and B) / P(B)`,
      tryq: { q: 'Hristalic Corporation has 5 orders from Chisinau and 2 of them are Electronics. What is P(Electronics | Chisinau)? Answer as a decimal.', a: 0.4, tol: 0.001, e: 'Only look at the 5 Chisinau orders: 2 / 5 = 0.4 (40%).' },
      quiz: [
          { q: '12 orders, 2 were returned. What is P(returned)?', o: ['1/6', '1/2', '2/10', '1/12'], a: 0, e: '2 / 12 = 1/6 ≈ 0.17.' },
          { q: 'P(A) = 0.3. What is P(not A)?', o: ['0.7', '0.3', '1.3', '0'], a: 0, e: 'P(not A) = 1 − 0.3 = 0.7.' },
          { q: 'How do you read P(A | B)?', o: ['The probability of A, given that B happened', 'The probability of A and B together', 'The probability of A or B', 'The probability of B, given A'], a: 0, e: 'The bar means "given".' }
        ]
    },
    'math-3': {
      body: `<p><b>Linear regression</b> fits a straight line y = a + b·x through the data. <b>a</b> is the value of y when x is 0. <b>b</b>, the slope, is how much y changes when x grows by 1.</p>
<p>The <b>correlation</b> r runs from −1 to 1. Close to 1: both rise together. Close to −1: one rises as the other falls. Close to 0: no straight-line relationship.</p>
<p><b>At work:</b> forecasting sales from ad spend or seasons starts with a line like this. Remember that correlation alone does not prove that x causes y.</p>`,
      syntax: `y = a + b·x\nb = change in y when x increases by 1\n−1 ≤ r ≤ 1`,
      tryq: { q: 'An analyst fits: weekly revenue = 1,200 + 3.5 × ad spend (both in €). Predict revenue for €400 of ad spend.', a: 2600, tol: 0.5, e: '1,200 + 3.5 × 400 = 1,200 + 1,400 = €2,600.' },
      quiz: [
          { q: 'In revenue = 1,200 + 3.5 × ad spend, what does 3.5 mean?', o: ['Each extra €1 of ads adds €3.50 of revenue', 'Revenue with no ads at all', 'The correlation', 'The prediction error'], a: 0, e: '3.5 is the slope.' },
          { q: 'r = −0.9 means…', o: ['A strong negative relationship', 'No relationship', 'A weak positive relationship', 'x causes y to fall'], a: 0, e: 'Close to −1 is strong and negative, but it still does not prove cause.' },
          { q: 'Does a strong correlation prove that x causes y?', o: ['No, they may only move together', 'Yes, always', 'Yes, if r is above 0.5', 'Only for money data'], a: 0, e: 'A third factor (like season) can drive both.' }
        ]
    },
    'math-4': {
      body: `<p><b>Boolean logic</b> works with two values, true (1) and false (0). The operators are <b>AND</b> (both), <b>OR</b> (at least one), <b>NOT</b> (opposite) and <b>XOR</b> (exactly one). A <b>truth table</b> lists every combination: with n conditions it has 2<sup>n</sup> rows.</p>
<p><b>De Morgan's laws</b> let you rewrite a negated rule: NOT (A OR B) = NOT A AND NOT B; NOT (A AND B) = NOT A OR NOT B. "Not from Balti or Cahul" means "not from Balti and not from Cahul".</p>
<p><b>Counting with sets:</b> |A OR B| = |A| + |B| − |A AND B|, and |A XOR B| = |A| + |B| − 2·|A AND B|.</p>
<p><b>At work:</b> the same logic drives Excel's AND(), OR(), NOT(), XOR() and IF, and SQL's WHERE. See SQL: <a href="#sql-theory-14">Logical operators</a>.</p>`,
      syntax: `A AND B: 1 only if both are 1\nA OR B:  1 if at least one is 1\nA XOR B: 1 if exactly one is 1\nNOT A:   flips 1 and 0\n\nNOT (A OR B)  = NOT A AND NOT B\nNOT (A AND B) = NOT A OR NOT B\n|A XOR B| = |A| + |B| − 2·|A AND B|\nrows in a truth table = 2^n`,
      tryq: { q: 'Of Hristalic Corporation\'s 12 October orders, 5 are from Chisinau, 4 are above €300 and 1 is both. How many orders are from Chisinau XOR above €300?', a: 7, tol: 0.01, e: '5 + 4 − 2 × 1 = 7. Run the same check in SQL: WHERE (city = \'Chisinau\') <> (amount > 300).' },
      quiz: [
          { q: 'A truth table for 3 conditions has how many rows?', o: ['8', '6', '3', '9'], a: 0, e: '2³ = 8.' },
          { q: 'NOT (A AND B) equals…', o: ['NOT A OR NOT B', 'NOT A AND NOT B', 'A OR B', 'A XOR B'], a: 0, e: "De Morgan's law." },
          { q: '1 XOR 1 =', o: ['0', '1', '2', 'Undefined'], a: 0, e: 'XOR is 1 only when the inputs differ.' }
        ]
    },
    'math-ratio': {
      body: `<p>A <b>ratio</b> divides one number by another: conversion = orders ÷ visits, margin = profit ÷ revenue. Trouble starts when you combine ratios from several groups.</p>
<p><b>The trap: averaging the ratios.</b> Chisinau: 5 orders from 100 visits = 5%. Balti: 1 order from 4 visits = 25%. The average of the two percentages is 15%. But all together there were 6 orders from 104 visits: <b>5.8%</b>. The small group (4 visits) got the same vote as the big one.</p>
<p><b>Rule:</b> to combine groups, add up the tops and add up the bottoms, then divide once: <b>ratio of totals = Σ top ÷ Σ bottom</b>. Average the ratios only when every group really should count the same (for example, "the typical store", whatever its size), and say so.</p>
<p><b>Weighted average</b> is the same idea written another way: multiply each ratio by its size (its <b>weight</b>), add up, and divide by the total size. (5% × 100 + 25% × 4) ÷ 104 = 5.8%, the ratio of totals again.</p>
<p><b>Other places it hides:</b></p>
<ul><li><b>Average price:</b> 10 cables at €9 and 1 phone at €450 is not "(9 + 450) ÷ 2 = €229.50". It is €540 ÷ 11 items = €49.09.</li>
<li><b>Average per day:</b> divide by the days you mean. Revenue ÷ days with orders and revenue ÷ calendar days are both valid, but different (see <a href="#sql-theory-87">SQL › A calendar of dates</a>).</li>
<li><b>Average of averages:</b> the average order value of each city, averaged again, is not the company's average order value.</li></ul>
<p><b>In SQL:</b> write <code>SUM(orders) / SUM(visits)</code>, not <code>AVG(orders / visits)</code>. In Excel: <code>=SUM(B:B)/SUM(C:C)</code>, or <code>=SUMPRODUCT(rates, weights)/SUM(weights)</code>.</p>`,
      syntax: `ratio of totals   = Σ top / Σ bottom           ← use to combine groups\naverage of ratios = (r₁ + r₂ + … + rₙ) / n    ← every group counts the same\nweighted average  = Σ (rᵢ × wᵢ) / Σ wᵢ\n\nSQL:   SUM(orders) / SUM(visits)       not AVG(orders / visits)\nExcel: =SUMPRODUCT(rates, weights) / SUM(weights)`,
      tryq: { q: 'Store A: margin 20% on €10,000 revenue. Store B: margin 40% on €2,000 revenue. What is the combined margin, in %?', a: 23.33, tol: 0.05, e: 'Profit = 2,000 + 800 = €2,800. Revenue = €12,000. 2,800 / 12,000 = 23.33%. The plain average, 30%, ignores that A is five times bigger.' },
      quiz: [
          { q: 'City A converts 2% of 1,000 visits, City B 50% of 2 visits. The overall conversion rate is closest to…', o: ['2.1%', '26%', '50%', '2%'], a: 0, e: '(20 + 1) / 1,002 = 2.1%. The 26% average lets 2 visits outvote 1,000.' },
          { q: 'Which SQL gives the overall conversion rate?', o: ['SUM(orders) / SUM(visits)', 'AVG(orders / visits)', 'MAX(orders / visits)', 'COUNT(orders) / COUNT(visits)'], a: 0, e: 'Add tops, add bottoms, divide once.' },
          { q: 'A weighted average gives each value a weight equal to…', o: ['Its size, such as visits or quantity', 'Always 1', 'Its rank', 'The largest value'], a: 0, e: 'Bigger groups count more, in proportion to their size.' }
        ]
    }
  },
  examples: {
    'math-ratio': { code: `visits and orders per city\nChisinau: 5 orders / 100 visits = 5%\nBalti:    1 order  /   4 visits = 25%\n\naverage of ratios = (5% + 25%) / 2\nratio of totals   = (5 + 1) / (100 + 4)\nweighted average  = (5% × 100 + 25% × 4) / 104`, out: `average of ratios = 15%    ← wrong for "all cities"\nratio of totals   = 5.77%\nweighted average  = 5.77%  ← same answer`,
    why: `<p>Balti's 4 visits counted as much as Chisinau's 100 in the plain average, so it nearly tripled the real conversion rate. Adding tops and bottoms first, or weighting by visits, gives the true 5.77%.</p>` },
    'math-1': { code: `Delivered amounts, sorted (9 orders):\n70, 85, 95, 110, 150, 310, 390, 420, 520\n\nmean   = 2150 / 9\nmedian = 5th of 9 values\nσ      = √( Σ (x − mean)² / 9 )`, out: `mean   = 238.89\nmedian = 150\nσ      ≈ 162.3   (sample, n − 1: 172.2)`,
    why: `<p>The <b>mean</b> is €238.89, but the <b>median</b> is only €150: the middle order. The few big orders (€390, €420, €520) pull the mean up.</p><p>σ ≈ 162 means a typical order is about €160 away from the mean, which is a big spread for orders this size. For "a typical order", the median tells the truth better here.</p>` },
    'math-2': { code: `12 orders, 9 Delivered.\nBalti: 3 orders, 2 Delivered.\n\nP(Delivered)         = 9 / 12\nP(not Delivered)     = 1 − 0.75\nP(Delivered | Balti) = 2 / 3`, out: `P(Delivered)         = 0.75  (75%)\nP(not Delivered)     = 0.25  (25%)\nP(Delivered | Balti) ≈ 0.67  (67%)`,
    why: `<p>Overall, 75% of orders are delivered. "Given Balti" means we only look at the 3 Balti orders: 2 of them are delivered (1005 was cancelled), so the conditional probability is 2 / 3 ≈ 67%.</p><p>Balti is below the overall 75%: a question worth checking with more months of data.</p>` },
    'math-3': { code: `revenue = 800 + 4 × ad_spend\n\nad_spend = 250  →  revenue = 800 + 4 × 250\nad_spend = 251  →  revenue = 800 + 4 × 251`, out: `€1,800\n€1,804   (+4 for +€1 of ads)`,
    why: `<p>a = 800 is the revenue the line predicts with no ad spend. b = 4 is the slope: each extra €1 of ads goes with €4 more revenue, which is why 251 gives exactly 4 more than 250.</p><p>The line describes a pattern in past data. If r is close to 1 the points sit near the line; it still does not prove the ads <b>caused</b> the revenue.</p>` },
    'math-4': { code: `A = city is Chisinau      B = amount > 300\n\norder 1001: Chisinau, 420   A=1 B=1\norder 1004: Cahul,    310   A=0 B=1\norder 1003: Chisinau,  60   A=1 B=0\norder 1002: Balti,     85   A=0 B=0`, out: `        AND  OR  XOR  NOT A\n1001     1    1   0     0\n1004     0    1   1     1\n1003     0    1   1     0\n1002     0    0   0     1`,
    why: `<p>Order 1001 is the only one where both are true, so only it passes AND, and it fails XOR ("exactly one"). 1004 and 1003 have exactly one condition true, so they pass OR and XOR. 1002 has neither, so it fails AND, OR and XOR.</p><p>These 4 orders cover all 2² = 4 rows of a truth table for two conditions.</p>` }
  }
});
