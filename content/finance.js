/* Hristalic content: Finance (finance).
   Long lesson texts (explanation, syntax, Try it, quiz) and worked examples. Loaded when this subject opens.
   Lesson titles, summaries and levels are in js/catalog.js. */
addContent('finance', {
  lessons: {
    'finance-1': {
      body: `<p>The <b>income statement</b> (profit and loss) shows revenue minus costs over a period. The <b>balance sheet</b> shows what the company owns (assets) and owes (liabilities) on one day, and equity is the rest. The <b>cash flow statement</b> shows real cash in and out.</p>
<p>A company can be profitable and still run out of cash, for example when customers pay late or stock piles up.</p>`,
      syntax: `Revenue\n− Cost of goods sold (COGS)\n= Gross profit\n− Operating expenses (salaries, rent, marketing)\n= Operating profit (EBIT)\n\nAssets = Liabilities + Equity`,
      tryq: { q: 'Hristalic Corporation\'s year: revenue €200,000, cost of goods sold €120,000, operating expenses €50,000. What is the operating profit (€)?', a: 30000, tol: 0.5, e: '200,000 − 120,000 = 80,000 gross profit; 80,000 − 50,000 = €30,000.' },
      quiz: [
          { q: 'Which statement shows assets and liabilities on one date?', o: ['Balance sheet', 'Income statement', 'Cash flow statement', 'Budget'], a: 0, e: 'A snapshot of one day.' },
          { q: 'Assets €500k, liabilities €300k. Equity is…', o: ['€200k', '€800k', '€300k', '€500k'], a: 0, e: 'Equity = assets − liabilities.' },
          { q: 'Profitable but out of cash. Which statement explains it?', o: ['Cash flow statement', 'Income statement only', 'Organisation chart', 'Marketing plan'], a: 0, e: 'It shows where cash actually went.' }
        ]
    },
    'finance-2': {
      body: `<p><b>Profitability:</b> gross margin, net margin, ROE (net profit ÷ equity). <b>Liquidity:</b> current ratio = current assets ÷ current liabilities; above 1 means short-term bills can be covered. <b>Leverage:</b> debt-to-equity.</p>
<p>A ratio alone means little. Compare it with last year, the budget or competitors.</p>`,
      syntax: `gross margin  = gross profit / revenue\nnet margin    = net profit / revenue\nROE           = net profit / equity\ncurrent ratio = current assets / current liabilities\ndebt/equity   = total debt / equity`,
      tryq: { q: 'Hristalic Corporation has current assets of €90,000 and current liabilities of €60,000. What is the current ratio?', a: 1.5, tol: 0.01, e: '90,000 / 60,000 = 1.5: short-term debts are covered 1.5 times.' },
      quiz: [
          { q: 'Net profit €20k, equity €100k. ROE is…', o: ['20%', '5%', '€120k', '80%'], a: 0, e: '20 / 100 = 20%.' },
          { q: 'A current ratio of 0.7 suggests…', o: ['Possible trouble paying short-term bills', 'Very strong liquidity', 'High profit', 'No debt'], a: 0, e: 'Current liabilities exceed current assets.' },
          { q: 'Working capital =', o: ['Current assets − current liabilities', 'Revenue − costs', 'Equity + debt', 'Cash × 2'], a: 0, e: 'The cushion for day-to-day operations.' }
        ]
    },
    'finance-3': {
      body: `<p>A euro today is worth more than a euro next year, because it can earn interest. <b>Future value</b>: FV = PV × (1 + r)ⁿ. <b>Present value</b> divides instead: PV = FV ÷ (1 + r)ⁿ.</p>
<p><b>NPV</b> (net present value) adds up the present value of all future cash flows and subtracts the investment. NPV above 0 means the investment earns more than the required return.</p>`,
      syntax: `FV  = PV × (1 + r)^n\nPV  = FV / (1 + r)^n\nNPV = Σ CFₜ / (1 + r)^t − initial investment\npayback = years until savings repay the investment`,
      tryq: { q: '€10,000 is invested at 10% per year for 2 years, interest compounding yearly. What is it worth at the end (€)?', a: 12100, tol: 0.5, e: '10,000 × 1.1 × 1.1 = €12,100.' },
      quiz: [
          { q: 'NPV is positive. You should normally…', o: ['Accept the project', 'Reject it', 'Wait 10 years', 'Ignore NPV'], a: 0, e: 'It creates value above the required return.' },
          { q: 'A higher discount rate makes future cash flows worth…', o: ['Less today', 'More today', 'The same', 'Exactly zero'], a: 0, e: 'Dividing by a bigger number.' },
          { q: 'IRR is…', o: ['The discount rate where NPV equals 0', 'The inflation rate', 'Interest on a loan', 'Revenue growth'], a: 0, e: 'Compare it with your required return.' }
        ]
    }
  },
  examples: {
    'finance-1': { code: `Revenue                  250,000\n− Cost of goods sold     150,000\n= Gross profit            ?\n− Operating expenses      70,000\n= Operating profit        ?`, out: `Gross profit      = 100,000\nOperating profit  =  30,000`,
    why: `<p>Gross profit is what is left after paying for the goods sold: 250,000 − 150,000 = €100,000. From that, salaries, rent and marketing (operating expenses) are paid: 100,000 − 70,000 = €30,000 operating profit.</p><p>Each line answers a different question: are we pricing well (gross), and are we running the business efficiently (operating)?</p>` },
    'finance-2': { code: `Revenue 250,000 · gross profit 100,000 · net profit 20,000\nEquity 80,000 · current assets 60,000 · current liabilities 40,000\n\ngross margin  = 100,000 / 250,000\nnet margin    = 20,000 / 250,000\nROE           = 20,000 / 80,000\ncurrent ratio = 60,000 / 40,000`, out: `gross margin  = 40%\nnet margin    = 8%\nROE           = 25%\ncurrent ratio = 1.5`,
    why: `<p>40 cents of every euro of sales are left after the goods; 8 cents end up as net profit. The owners earn 25% on the money they put in. Short-term assets cover short-term debts 1.5 times, which is comfortable.</p><p>Ratios let you compare companies of different sizes, or the same company year by year.</p>` },
    'finance-3': { code: `Project: invest €7,000 now, saves €3,000 a year for 3 years. r = 10%\n\nNPV = 3,000/1.1 + 3,000/1.1² + 3,000/1.1³ − 7,000`, out: `2,727 + 2,479 + 2,254 − 7,000 = €461\npayback ≈ 2.3 years`,
    why: `<p>Money later is worth less than money now, so each year's saving is discounted: €3,000 in year 3 is worth only €2,254 today. Added up, the savings are worth €7,461 today, €461 more than the investment.</p><p>NPV is positive, so the project creates value at a 10% required return. Without discounting it would look like a €2,000 gain, which overstates it.</p>` }
  }
});
