/* Hristalic content: Marketing (marketing).
   Long lesson texts (explanation, syntax, Try it, quiz) and worked examples. Loaded when this subject opens.
   Lesson titles, summaries and levels are in js/catalog.js. */
addContent('marketing', {
  lessons: {
    'marketing-1': {
      body: `<p>The <b>marketing mix (4P)</b> is Product, Price, Place and Promotion: the four levers a company controls.</p>
<p><b>STP</b> means Segmentation (split the market into groups), Targeting (choose the groups to serve) and Positioning (how you want them to see you). Segments can be demographic (age, income), geographic (city), behavioural (buys often, uses discounts) or psychographic (values, lifestyle).</p>
<p><b>At work:</b> analysts build segments from data, for example "customers who bought Electronics twice in 6 months".</p>`,
      syntax: `4P:  Product · Price · Place · Promotion\nSTP: Segment → Target → Position\n\nsegment size = total audience × share in segment`,
      tryq: { q: 'Hristalic Corporation\'s site had 20,000 visitors last month. A survey says 30% are students. How big is the student segment (visitors)?', a: 6000, tol: 0.5, e: '20,000 × 0.30 = 6,000 visitors.' },
      quiz: [
          { q: 'Which is NOT one of the 4P?', o: ['People', 'Price', 'Place', 'Promotion'], a: 0, e: 'People appears in the extended 7P for services.' },
          { q: '"Customers who bought at least twice in 6 months" is a…', o: ['Behavioural segment', 'Demographic segment', 'Geographic segment', 'Price strategy'], a: 0, e: 'It is based on what people do.' },
          { q: 'Positioning means…', o: ['The place you want in customers\' minds versus competitors', 'Where the warehouse is', 'The shelf height', 'The ad budget'], a: 0, e: 'E.g. "fastest delivery in Moldova".' }
        ]
    },
    'marketing-2': {
      body: `<p>A <b>funnel</b> tracks the steps to a purchase: visit → product page → cart → checkout → order. Each step loses people.</p>
<p><b>Conversion rate</b> = orders ÷ visitors. <b>Click-through rate (CTR)</b> = clicks ÷ impressions. <b>Cart abandonment</b> = carts not bought ÷ carts created.</p>
<p><b>At work:</b> the biggest drop between two steps is usually where an A/B test or a fix pays off most.</p>`,
      syntax: `conversion rate = orders / visitors × 100\nCTR             = clicks / impressions × 100\ncart abandonment = (carts − orders) / carts × 100`,
      tryq: { q: '4,000 visitors came to Hristalic Corporation this week and 120 placed an order. What is the conversion rate in %?', a: 3, tol: 0.01, e: '120 / 4,000 = 0.03 = 3%.' },
      quiz: [
          { q: '10,000 ad impressions and 250 clicks. CTR is…', o: ['2.5%', '25%', '0.25%', '40%'], a: 0, e: '250 / 10,000 = 2.5%.' },
          { q: 'Most visitors add items to the cart but leave at the payment page. Look first at…', o: ['The checkout step', 'The home page banner', 'The logo', 'Prices of other shops only'], a: 0, e: 'Fix the step with the biggest drop.' },
          { q: 'Compare two versions of a product page fairly:', o: ['A/B test with random visitors', 'Change it and compare with last year', 'Ask the manager', 'Use the version you like'], a: 0, e: 'Randomisation isolates the effect.' }
        ]
    },
    'marketing-3': {
      body: `<p><b>CAC</b> (customer acquisition cost) = marketing spend ÷ new customers won. <b>ROAS</b> (return on ad spend) = revenue from ads ÷ ad spend. <b>CLV</b> (customer lifetime value) is the profit a customer brings over the whole relationship.</p>
<p>A common rule: CLV should be at least 3 times CAC. <b>Churn</b> is the share of customers who stop buying in a period.</p>`,
      syntax: `CAC  = spend / new customers\nROAS = revenue from ads / ad spend\nCLV  ≈ average order profit × orders per year × years as customer\nhealthy: CLV / CAC ≥ 3`,
      tryq: { q: 'Hristalic Corporation spent €600 on ads and the ads brought €2,400 of revenue. What is the ROAS?', a: 4, tol: 0.01, e: '2,400 / 600 = 4: every €1 of ads returned €4 of revenue.' },
      quiz: [
          { q: '€1,000 spent, 50 new customers. CAC is…', o: ['€20', '€50', '€1,050', '€0.05'], a: 0, e: '1,000 / 50 = €20.' },
          { q: 'CLV €90, CAC €30. The ratio is…', o: ['3 : 1, healthy', '1 : 3, losing money', 'Not comparable', '60'], a: 0, e: '90 / 30 = 3.' },
          { q: 'Churn of 10% per month means…', o: ['10% of customers stop buying each month', '10% more customers each month', '10% discount', '10% of orders are returned'], a: 0, e: 'Retention is 90%.' }
        ]
    }
  },
  examples: {
    'marketing-1': { code: `Visitors last month: 20,000\nSurvey: 45% live in Chisinau, 20% are 18–24 years old\n\nChisinau segment = 20,000 × 0.45\n18–24 segment    = 20,000 × 0.20`, out: `Chisinau segment = 9,000 visitors\n18–24 segment    = 4,000 visitors`,
    why: `<p>Segment size is the whole audience times the share in that segment. Chisinau is the bigger segment (9,000), but size is not everything: Hristalic Corporation might still <b>target</b> the 18–24 group if they buy more Electronics.</p><p>After choosing a target, <b>position</b> the offer for them, and set the 4P (product, price, place, promotion) to match.</p>` },
    'marketing-2': { code: `Visitors 5,000 → added to cart 400 → orders 150\nAd: 40,000 impressions → 800 clicks\n\nconversion rate  = 150 / 5,000 × 100\ncart abandonment = (400 − 150) / 400 × 100\nCTR              = 800 / 40,000 × 100`, out: `conversion rate  = 3%\ncart abandonment = 62.5%\nCTR              = 2%`,
    why: `<p>3 in 100 visitors buy. Of the people who put something in the cart, 62.5% left without paying: that is the biggest leak in this funnel and the first place to look (delivery cost shown too late? payment errors?).</p><p>2% of people who saw the ad clicked it.</p>` },
    'marketing-3': { code: `Campaign: spend €1,500 → 50 new customers → €6,000 revenue\nAverage profit per order €20, 4 orders per year, 2 years\n\nCAC  = 1,500 / 50\nROAS = 6,000 / 1,500\nCLV  = 20 × 4 × 2`, out: `CAC  = €30\nROAS = 4\nCLV  = €160   → CLV / CAC ≈ 5.3`,
    why: `<p>Each new customer cost €30 to win. Every €1 of ads brought €4 of revenue. Over their life a customer brings about €160 of profit, more than 5 times what it cost to get them, well above the healthy level of 3.</p><p>So this campaign is worth repeating, as long as the CLV assumptions hold.</p>` }
  }
});
