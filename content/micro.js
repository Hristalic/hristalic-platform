/* Hristalic content: Microeconomics (micro).
   Long lesson texts (explanation, syntax, Try it, quiz) and worked examples. Loaded when this subject opens.
   Lesson titles, summaries and levels are in js/catalog.js. */
addContent('micro', {
  lessons: {
    'economics-1': {
      body: `<p>The <b>law of demand</b>: when the price goes up, people usually buy less. The <b>supply</b> side works the other way: higher prices make sellers offer more.</p>
<p><b>Price elasticity of demand</b> measures how strongly quantity reacts to price. If it is above 1 (in absolute value), demand is <b>elastic</b>: a price rise lowers revenue. Below 1 it is <b>inelastic</b>: a price rise raises revenue.</p>
<p><b>At work:</b> before a discount or a price increase, analysts estimate elasticity from past sales to predict the effect on revenue.</p>`,
      syntax: `elasticity = % change in quantity / % change in price\n|E| > 1  elastic     price ↑ → revenue ↓\n|E| < 1  inelastic   price ↑ → revenue ↑`,
      tryq: { q: 'Hristalic Corporation raises the price of headphones by 10% and sales fall by 20%. What is the price elasticity of demand (absolute value)?', a: 2, tol: 0.01, e: '20% / 10% = 2 (strictly −2). Demand is elastic, so the price rise lowered revenue.' },
      quiz: [
          { q: 'Elasticity is 0.4. If Hristalic Corporation raises the price, revenue will…', o: ['Rise', 'Fall', 'Stay exactly the same', 'Drop to zero'], a: 0, e: 'Inelastic demand: quantity falls less than price rises.' },
          { q: 'Which product usually has the most elastic demand?', o: ['A brand of T-shirt with many similar options', 'Insulin', 'Electricity', 'Tap water'], a: 0, e: 'Many substitutes make buyers sensitive to price.' },
          { q: 'Coffee and tea are…', o: ['Substitutes', 'Complements', 'Unrelated goods', 'Inferior goods'], a: 0, e: 'If coffee gets pricier, some people switch to tea.' }
        ]
    },
    'micro-2': {
      body: `<p><b>Marginal cost</b> (MC) is the extra cost of one more unit. <b>Marginal revenue</b> (MR) is the extra revenue from it. A firm makes the most profit where <b>MR = MC</b>: beyond that point, each extra unit costs more than it brings.</p>
<p><b>Market structures</b> range from <b>perfect competition</b> (many sellers, same product, nobody sets the price) through <b>monopolistic competition</b> (many sellers, different brands) and <b>oligopoly</b> (a few big sellers watching each other) to <b>monopoly</b> (one seller).</p>`,
      syntax: `MC = change in total cost / change in quantity\nMR = change in total revenue / change in quantity\nprofit is highest where MR = MC`,
      tryq: { q: 'Producing 100 units costs €2,000 in total; producing 101 units costs €2,015. What is the marginal cost of the 101st unit (€)?', a: 15, tol: 0.01, e: '2,015 − 2,000 = €15.' },
      quiz: [
          { q: 'Three big online shops dominate Moldova and react to each other\'s prices. This is…', o: ['An oligopoly', 'Perfect competition', 'A monopoly', 'Monopolistic competition'], a: 0, e: 'A few large, interdependent sellers.' },
          { q: 'MR = €20, MC = €25 for the next unit. You should…', o: ['Not produce that unit', 'Produce more', 'Double the price', 'Ignore costs'], a: 0, e: 'It would lower profit by €5.' },
          { q: 'Fixed costs affect the decision about the next unit…', o: ['Not at all, because they do not change', 'A lot', 'Only in a monopoly', 'Only in winter'], a: 0, e: 'Marginal decisions only look at what changes.' }
        ]
    },
    'micro-3': {
      body: `<p><b>Willingness to pay</b> is the highest price a customer would accept. <b>Consumer surplus</b> = willingness to pay − price: the extra value the buyer keeps. <b>Producer surplus</b> = price − the seller\'s cost.</p>
<p>Demand <b>shifts</b> when something other than the price changes: income, trends, prices of substitutes, the weather. A price change moves you <b>along</b> the same demand curve.</p>`,
      syntax: `consumer surplus = willingness to pay − price\nproducer surplus = price − cost\nprice change      → movement along the demand curve\nother change      → the whole curve shifts`,
      tryq: { q: 'A customer would pay up to €120 for wireless headphones. Hristalic Corporation sells them for €80. What is this customer\'s consumer surplus (€)?', a: 40, tol: 0.01, e: '120 − 80 = €40.' },
      quiz: [
          { q: 'Rainy week, more umbrellas sold at the same price. This is…', o: ['A shift of the demand curve', 'A movement along the demand curve', 'A supply shift', 'Inflation'], a: 0, e: 'The price did not change; demand did.' },
          { q: 'A normal good is one where demand…', o: ['Rises when income rises', 'Falls when income rises', 'Never changes', 'Depends only on price'], a: 0, e: 'Inferior goods do the opposite.' },
          { q: 'Price discrimination means…', o: ['Charging different groups different prices for the same product', 'Refusing some customers', 'Illegal price fixing', 'Cutting all prices'], a: 0, e: 'Student discounts are an example.' }
        ]
    }
  },
  examples: {
    'economics-1': { code: `Wool scarf: price €45 → €40.50 (−10%), sales 100 → 115 (+15%)\n\nelasticity = 15% / 10%\nrevenue before = 45 × 100\nrevenue after  = 40.50 × 115`, out: `|E| = 1.5  (elastic)\nrevenue: €4,500 → €4,657.50`,
    why: `<p>Buyers reacted strongly: sales rose 15% for a 10% price cut, so |E| = 1.5 is above 1 and demand is <b>elastic</b>. That is why the lower price brought <b>more</b> revenue.</p><p>If |E| were below 1, the same price cut would have reduced revenue.</p>` },
    'micro-2': { code: `Units   Total cost   Total revenue\n200     4,000        6,000\n201     4,018        6,025\n\nMC = (4,018 − 4,000) / 1\nMR = (6,025 − 6,000) / 1`, out: `MC = €18\nMR = €25   → MR > MC: making the 201st unit adds €7 profit`,
    why: `<p>Marginal thinking ignores the past and asks only about the next unit: it costs €18 more and brings €25 more, so it is worth making. Keep producing while MR is above MC.</p><p>Profit is highest where MR = MC; past that point each extra unit loses money.</p>` },
    'micro-3': { code: `Three customers would pay up to: €300, €280, €250 for a smart watch.\nPrice: €260. Hristalic Corporation's cost: €200.\n\nwho buys? those with willingness ≥ 260\nconsumer surplus = Σ (willingness − price)\nproducer surplus = Σ (price − cost)`, out: `2 buyers\nconsumer surplus = 40 + 20 = €60\nproducer surplus = 60 + 60 = €120`,
    why: `<p>The customer who values the watch at €250 does not buy at €260. The two who buy gain €40 and €20 compared with what they would have paid; Hristalic Corporation earns €60 on each.</p><p>A price cut to €250 would bring in the third buyer and move some surplus from Hristalic Corporation to customers.</p>` }
  }
});
