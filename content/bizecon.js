/* Hristalic content: Business economics (bizecon).
   Long lesson texts (explanation, syntax, Try it, quiz) and worked examples. Loaded when this subject opens.
   Lesson titles, summaries and levels are in js/catalog.js. */
addContent('bizecon', {
  lessons: {
    'economics-2': {
      body: `<p><b>Fixed costs</b> stay the same however much you sell (rent, salaries). <b>Variable costs</b> grow with every unit (purchase price, delivery).</p>
<p>The <b>contribution margin</b> is price minus variable cost: what each sale adds toward covering fixed costs. The <b>break-even point</b> is the number of units where total profit is exactly zero.</p>
<p><b>At work:</b> "How many do we need to sell for this campaign to pay off?" is a break-even question.</p>`,
      syntax: `contribution margin   = price − variable cost\ncontribution margin % = (price − variable cost) / price × 100\nbreak-even units      = fixed costs / contribution margin`,
      tryq: { q: 'Monthly fixed costs are €6,000. Each item sells for €50 and costs €30 to buy and deliver. How many items per month to break even?', a: 300, tol: 0.01, e: 'Contribution margin = 50 − 30 = €20. Break-even = 6,000 / 20 = 300 items.' },
      quiz: [
          { q: 'Which is a fixed cost for Hristalic Corporation?', o: ['Warehouse rent', 'Purchase price of products sold', 'Delivery fee per order', 'Card payment fee per order'], a: 0, e: 'Rent does not change with the number of orders.' },
          { q: 'Price €80, variable cost €50. The contribution margin is…', o: ['€30', '€130', '€50', '62.5%'], a: 0, e: '80 − 50 = €30 per unit (37.5%).' },
          { q: 'If fixed costs go up, the break-even point…', o: ['Goes up', 'Goes down', 'Stays the same', 'Disappears'], a: 0, e: 'More fixed cost needs more units to cover it.' }
        ]
    },
    'bizecon-2': {
      body: `<p><b>Cost-plus pricing</b> adds a markup to the cost. <b>Markup</b> is profit as a % of cost; <b>margin</b> is profit as a % of price. A 60% markup is only a 37.5% margin.</p>
<p>Other strategies: <b>value-based</b> (what customers will pay), <b>competitive</b> (match rivals), <b>penetration</b> (start low to win share) and <b>skimming</b> (start high for early buyers).</p>
<p>A discount cuts the margin on every unit, so you need more sales to earn the same profit.</p>`,
      syntax: `price  = cost × (1 + markup)\nmargin = (price − cost) / price\nmarkup = (price − cost) / cost`,
      tryq: { q: 'Headphones cost Hristalic Corporation €50. With a 60% markup, what is the selling price (€)?', a: 80, tol: 0.01, e: '50 × 1.6 = €80. The margin is 30 / 80 = 37.5%.' },
      quiz: [
          { q: 'Cost €40, price €50. The margin is…', o: ['20%', '25%', '10%', '80%'], a: 0, e: '(50 − 40) / 50 = 20%. The markup is 25%.' },
          { q: 'Launching a new phone at a high price for fans, then lowering it, is…', o: ['Price skimming', 'Penetration pricing', 'Cost-plus', 'Dumping'], a: 0, e: 'Skim the top of the market first.' },
          { q: 'Price €80, variable cost €50. After a 10% discount the contribution per unit is…', o: ['€22', '€30', '€27', '€8'], a: 0, e: '72 − 50 = €22, down from €30.' }
        ]
    },
    'bizecon-3': {
      body: `<p><b>Unit economics</b> looks at the profit of one unit: one order or one customer.</p>
<p><b>Contribution per order</b> = order value × gross margin − costs per order (delivery, packaging, payment fees). Customer lifetime value (CLV) must be clearly higher than the cost to acquire the customer (CAC).</p>
<p><b>At work:</b> small orders often lose money once delivery is paid, which is why shops set free-delivery thresholds.</p>`,
      syntax: `contribution per order = order value × gross margin − delivery − packaging − fees\nCLV ≈ contribution per order × orders per customer\nhealthy: CLV / CAC ≥ 3`,
      tryq: { q: 'The average order is €100, gross margin is 30% and delivery costs €8 per order. What is the contribution per order (€)?', a: 22, tol: 0.01, e: '100 × 0.30 = 30; 30 − 8 = €22.' },
      quiz: [
          { q: 'Average order €40, margin 25%, delivery €8. Each order…', o: ['Contributes €2', 'Contributes €10', 'Loses €8', 'Contributes €32'], a: 0, e: '40 × 0.25 = 10; 10 − 8 = 2.' },
          { q: 'Why set "free delivery from €50"?', o: ['To push order value above the level where delivery pays off', 'To lose money', 'Because the law says so', 'To reduce stock'], a: 0, e: 'Bigger baskets cover the fixed delivery cost.' },
          { q: 'Contribution €20 per order, 5 orders per customer, CAC €40. CLV / CAC is…', o: ['2.5', '5', '0.4', '100'], a: 0, e: 'CLV = 100; 100 / 40 = 2.5, below the 3 rule of thumb.' }
        ]
    }
  },
  examples: {
    'economics-2': { code: `Sneakers: price €70, variable cost €42 (buy + deliver)\nFixed costs: €5,600 per month\n\ncontribution margin   = 70 − 42\ncontribution margin % = 28 / 70 × 100\nbreak-even units      = 5,600 / 28`, out: `contribution = €28 (40%)\nbreak-even   = 200 pairs per month`,
    why: `<p>Each pair sold leaves €28 after its own costs. The fixed costs (rent, salaries) must be covered by those €28 contributions: 200 pairs do it exactly. Pair 201 is the first one that makes profit.</p>` },
    'bizecon-2': { code: `Coffee maker: cost €60, price €90\n\nmarkup = (90 − 60) / 60\nmargin = (90 − 60) / 90\nafter 10% discount: price 81, margin = (81 − 60) / 81`, out: `markup = 50%\nmargin = 33.3%\nmargin after discount = 25.9%`,
    why: `<p>Markup and margin use the same €30 but divide by different things (cost vs price), so 50% markup is only 33% margin. Mixing them up is a classic pricing mistake.</p><p>A 10% discount cut the margin by more than 7 points, because the whole discount comes out of profit.</p>` },
    'bizecon-3': { code: `Average order €120, gross margin 35%\nDelivery €7, packaging €1, payment fee €2\nCustomer orders 3 times; CAC €25\n\ncontribution per order = 120 × 0.35 − 7 − 1 − 2\nCLV = contribution × 3`, out: `contribution per order = €32\nCLV = €96  →  CLV / CAC = 3.84`,
    why: `<p>Of a €120 order, €42 is gross profit, and €10 goes on delivery, packaging and fees, leaving €32 that really contributes. Over 3 orders a customer brings €96, almost 4 times the €25 it cost to win them: healthy.</p>` }
  }
});
