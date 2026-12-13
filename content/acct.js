/* Hristalic content: Accounting (acct).
   Long lesson texts (explanation, syntax, Try it, quiz) and worked examples. Loaded when this subject opens.
   Lesson titles, summaries and levels are in js/catalog.js. */
addContent('acct', {
  lessons: {
    'acct-1': {
      body: `<p>Everything a company owns (<b>assets</b>) is financed either by others (<b>liabilities</b>: suppliers, loans) or by the owners (<b>equity</b>). So <b>Assets = Liabilities + Equity</b>, always.</p>
<p><b>Double entry</b> records each transaction twice: a <b>debit</b> in one account and a <b>credit</b> of the same amount in another. Debits increase assets and expenses; credits increase liabilities, equity and revenue. Buying stock on credit for €1,000: debit Inventory €1,000, credit Accounts payable €1,000.</p>
<p>A <b>trial balance</b> lists all accounts; total debits must equal total credits. <b>At work:</b> analysts rarely post entries, but they read the general ledger and must know why a number sits where it does.</p>`,
      syntax: `Assets = Liabilities + Equity\n\nDebit (Dr)  ↑ assets, ↑ expenses\nCredit (Cr) ↑ liabilities, ↑ equity, ↑ revenue\n\nbuy stock on credit: Dr Inventory 1,000 / Cr Accounts payable 1,000`,
      tryq: { q: 'Hristalic Corporation has assets of €50,000 and liabilities of €18,000. What is its equity (€)?', a: 32000, tol: 0.5, e: '50,000 − 18,000 = €32,000.' },
      quiz: [
          { q: 'Assets = …', o: ['Liabilities + Equity', 'Revenue − Expenses', 'Equity − Liabilities', 'Cash + Profit'], a: 0, e: 'The accounting equation.' },
          { q: 'Paying a supplier €500 in cash:', o: ['Dr Accounts payable 500 / Cr Cash 500', 'Dr Cash 500 / Cr Accounts payable 500', 'Dr Revenue 500 / Cr Cash 500', 'Only Cr Cash 500'], a: 0, e: 'The liability and the cash both go down.' },
          { q: 'A trial balance checks that…', o: ['Total debits equal total credits', 'The company made a profit', 'Cash is positive', 'Taxes are paid'], a: 0, e: 'It catches one-sided entries, not every error.' }
        ]
    },
    'acct-2': {
      body: `<p>Under <b>accrual accounting</b> revenue is recorded when it is <b>earned</b> (goods delivered), and expenses in the period they help to earn it (the <b>matching</b> principle), whatever the date of payment.</p>
<p>Four common adjustments at month end: <b>accrued expense</b> (used now, paid later, e.g. November salaries paid on 5 December), <b>prepaid expense</b> (paid now, used later, e.g. 3 months of rent paid in advance), <b>deferred revenue</b> (cash received before delivery, a liability) and <b>accrued revenue</b> / receivables (delivered, not yet paid).</p>
<p><b>At work:</b> this is why profit and cash differ, and why "sales in the CRM" and "revenue in the books" rarely match to the euro.</p>`,
      syntax: `revenue  → when goods are delivered (earned)\nexpense  → in the period it is used (matching)\n\naccrued expense   used now, pay later   (liability)\nprepaid expense   pay now, use later    (asset)\ndeferred revenue  cash now, deliver later (liability)\nmonthly share = amount / months covered`,
      tryq: { q: 'In January Hristalic Corporation paid €1,200 for a 12-month software subscription. How much is the software expense in March (€)?', a: 100, tol: 0.01, e: '1,200 / 12 = €100 per month. The rest sits as a prepaid expense until it is used.' },
      quiz: [
          { q: 'Customers paid €5,000 in November for orders delivered in December. In November this is…', o: ['Deferred revenue (a liability)', 'November revenue', 'An expense', 'Equity'], a: 0, e: 'It becomes revenue on delivery.' },
          { q: 'November salaries of €8,000 are paid on 5 December. They are…', o: ['A November expense (accrued)', 'A December expense', 'Not an expense', 'An asset'], a: 0, e: 'Matching: the work happened in November.' },
          { q: 'Profit and cash flow differ mainly because of…', o: ['Accruals and timing of payments', 'Rounding', 'Taxes only', 'Exchange rates only'], a: 0, e: 'Revenue and costs are not recorded when cash moves.' }
        ]
    },
    'acct-3': {
      body: `<p><b>Cost of goods sold (COGS)</b> = opening inventory + purchases − closing inventory. The closing figure comes from a stock count; a count lower than the system shows <b>shrinkage</b> (damage, theft, errors), which raises COGS.</p>
<p>Equipment used for years is not an expense when bought. It is <b>capitalised</b> as a fixed asset and spread over its useful life as <b>depreciation</b>. Straight-line: (cost − residual value) ÷ useful life.</p>
<p><b>Month-end close:</b> post accruals and prepayments, count stock and book COGS, book depreciation, reconcile bank and ledgers, then run the trial balance and the statements.</p>`,
      syntax: `COGS = opening inventory + purchases − closing inventory\n\nstraight-line depreciation per year = (cost − residual) / useful life (years)\nper month = per year / 12\n\nclose: accruals → stock & COGS → depreciation → reconcile → trial balance`,
      tryq: { q: 'Opening inventory €10,000, purchases €40,000, closing inventory from the count €12,000. What is COGS (€)?', a: 38000, tol: 0.5, e: '10,000 + 40,000 − 12,000 = €38,000.' },
      quiz: [
          { q: 'A €20,000 machine used for 5 years, no residual value. Yearly depreciation:', o: ['€4,000', '€20,000', '€100,000', '€2,000'], a: 0, e: '20,000 / 5.' },
          { q: 'The stock count is lower than the system. COGS…', o: ['Goes up (shrinkage)', 'Goes down', 'Does not change', 'Becomes revenue'], a: 0, e: 'Lower closing inventory means higher COGS.' },
          { q: 'Buying a delivery van is first recorded as…', o: ['A fixed asset, then depreciated', 'A one-time expense', 'Revenue', 'A liability only'], a: 0, e: 'Capitalise long-lived assets.' }
        ]
    }
  },
  examples: {
    'acct-1': { code: `Hristalic Corporation buys stock for €2,000 on credit (pay next month).\n\nDr Inventory          2,000\n   Cr Accounts payable    2,000`, out: `Assets      +2,000  (inventory)\nLiabilities +2,000  (owed to supplier)\nEquity       no change → still balanced`,
    why: `<p>Every entry has two sides of equal size. Inventory is an asset, and assets go up with a debit. The debt to the supplier is a liability, and liabilities go up with a credit.</p><p>Both sides of Assets = Liabilities + Equity rose by €2,000, so the equation still balances. No profit was made yet: that happens when the stock is sold.</p>` },
    'acct-2': { code: `Paid on 1 March: €3,600 for 12 months of insurance.\nDelivery firm used in March, invoice of €500 arrives in April.\n\nMarch insurance expense = 3,600 / 12\nMarch delivery expense  = 500 (accrued)`, out: `March expenses: 300 + 500 = €800\nprepaid insurance (asset) left: €3,300\naccrued expense (liability):   €500`,
    why: `<p>Expenses belong to the month they are <b>used</b>, not the month they are paid. Only 1/12 of the insurance is used in March; the rest is still a prepaid asset. The delivery was used in March, so it counts in March even though the invoice comes later.</p><p>Without these entries March would show €3,600 of costs and April €500, and both months would be wrong.</p>` },
    'acct-3': { code: `Opening inventory 15,000 · purchases 50,000 · closing count 18,000\nVan: cost 24,000, residual 4,000, life 5 years\n\nCOGS          = 15,000 + 50,000 − 18,000\ndepreciation  = (24,000 − 4,000) / 5`, out: `COGS               = €47,000\ndepreciation/year  = €4,000   (€333.33 per month)`,
    why: `<p>Goods available were 15,000 + 50,000 = €65,000. €18,000 is still on the shelves, so €47,000 worth was sold (or lost): that is the cost of goods sold.</p><p>The van is not an expense all at once. Its cost, minus what it can be sold for at the end, is spread evenly over the 5 years: €4,000 a year.</p>` }
  }
});
