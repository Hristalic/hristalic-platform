/* Hristalic content: Macroeconomics (macro).
   Long lesson texts (explanation, syntax, Try it, quiz) and worked examples. Loaded when this subject opens.
   Lesson titles, summaries and levels are in js/catalog.js. */
addContent('macro', {
  lessons: {
    'macro-1': {
      body: `<p><b>GDP</b> (gross domestic product) is the value of all final goods and services produced in a country in a period. GDP = C + I + G + (X − M): consumption, investment, government spending and net exports.</p>
<p><b>Growth</b> is the % change in real GDP. Economies move through a <b>business cycle</b>: expansion, peak, recession, recovery. A recession is often defined as two quarters of falling GDP in a row.</p>
<p><b>At work:</b> retail sales follow household spending (C), so analysts watch GDP and wage data when forecasting.</p>`,
      syntax: `GDP = C + I + G + (X − M)\ngrowth % = (GDP this year − GDP last year) / GDP last year × 100\nGDP per capita = GDP / population`,
      tryq: { q: 'A country\'s real GDP rose from 300 billion to 309 billion. What was the growth rate in %?', a: 3, tol: 0.01, e: '9 / 300 = 3%.' },
      quiz: [
          { q: 'Which part of GDP is household spending?', o: ['C (consumption)', 'I (investment)', 'G (government)', 'X − M (net exports)'], a: 0, e: 'It is usually the largest part.' },
          { q: 'Imports in the GDP formula are…', o: ['Subtracted', 'Added', 'Ignored', 'Doubled'], a: 0, e: 'They were produced abroad.' },
          { q: 'GDP per capita is useful to compare…', o: ['Living standards between countries', 'Company profits', 'Exchange rates', 'Tax rates'], a: 0, e: 'It adjusts for population size.' }
        ]
    },
    'economics-3': {
      body: `<p><b>Inflation</b> is the general rise in prices, usually measured by the consumer price index (CPI).</p>
<p><b>Nominal</b> figures are in today's money. <b>Real</b> figures remove inflation. If revenue grew 12% but prices rose 5%, the shop really grew by about 7%.</p>
<p><b>At work:</b> year-on-year reports can look great in nominal terms while real sales are flat. Good analysts say which one they show.</p>`,
      syntax: `real growth ≈ nominal growth − inflation        (quick rule)\nreal growth = (1 + nominal) / (1 + inflation) − 1   (exact)`,
      tryq: { q: 'Hristalic Corporation\'s revenue grew 12% this year. Inflation was 5%. Using the quick rule, what was real growth in %?', a: 7, tol: 0.35, e: '12 − 5 = 7%. The exact formula gives 1.12 / 1.05 − 1 = 6.67%.' },
      quiz: [
          { q: 'Sales grew 8% while inflation was 9%. In real terms sales…', o: ['Fell by about 1%', 'Grew by 17%', 'Grew by 8%', 'Did not change'], a: 0, e: '8 − 9 = −1%.' },
          { q: 'Inflation is usually measured with…', o: ['The consumer price index (CPI)', 'The unemployment rate', 'The stock market index', 'GDP per capita'], a: 0, e: 'CPI tracks the price of a typical basket of goods.' },
          { q: 'To fight high inflation, a central bank usually…', o: ['Raises interest rates', 'Lowers interest rates', 'Prints more money', 'Cuts taxes'], a: 0, e: 'Higher rates make borrowing dearer and cool spending.' }
        ]
    },
    'macro-3': {
      body: `<p>The <b>central bank</b> sets the base interest rate (<b>monetary policy</b>). Higher rates make loans dearer, cool spending and bring inflation down. The <b>government</b> uses taxes and spending (<b>fiscal policy</b>).</p>
<p>The <b>exchange rate</b> is the price of one currency in another. If the leu weakens against the euro, goods bought from EU suppliers cost more lei, and exports become cheaper for foreigners.</p>`,
      syntax: `cost in lei = cost in euros × MDL per EUR\nleu weakens  → imports dearer, exports cheaper\nrates rise   → credit dearer, spending slows, inflation falls`,
      tryq: { q: '1 EUR = 19.5 MDL. Hristalic Corporation buys a €400 tablet from an EU supplier. What does it cost in lei?', a: 7800, tol: 0.5, e: '400 × 19.5 = 7,800 lei.' },
      quiz: [
          { q: 'The central bank raises the base rate. Sales bought on credit will probably…', o: ['Fall', 'Rise', 'Not change', 'Double'], a: 0, e: 'Instalment loans get more expensive.' },
          { q: 'The government cuts VAT. This is…', o: ['Fiscal policy', 'Monetary policy', 'Exchange rate policy', 'Marketing'], a: 0, e: 'Taxes and spending are fiscal.' },
          { q: 'The leu strengthens against the euro. EU imports become…', o: ['Cheaper in lei', 'Dearer in lei', 'Illegal', 'Unchanged'], a: 0, e: 'Each euro costs fewer lei.' }
        ]
    }
  },
  examples: {
    'macro-1': { code: `Country X: GDP 120 bn last year → 126 bn this year, population 3 million\n\ngrowth % = (126 − 120) / 120 × 100\nGDP per capita = 126,000,000,000 / 3,000,000`, out: `growth = 5%\nGDP per capita = €42,000`,
    why: `<p>The economy produced 5% more than last year. Dividing by the population shows the average output per person, which is better for comparing countries of different sizes.</p><p>If prices also rose 5%, real growth would be close to zero (next lesson).</p>` },
    'economics-3': { code: `Revenue grew 8%. Inflation was 10%.\n\nquick rule: 8% − 10%\nexact:      1.08 / 1.10 − 1`, out: `quick rule ≈ −2%\nexact       ≈ −1.8%`,
    why: `<p>Revenue went up in euros, but prices rose faster, so Hristalic Corporation actually sold <b>less</b> in real terms. A manager who reads "+8%" as good news is misled.</p><p>When inflation is high, always compare growth with inflation before calling it growth.</p>` },
    'macro-3': { code: `Laptop from an EU supplier: €600\nJanuary: 1 EUR = 19.0 MDL   ·   June: 1 EUR = 20.0 MDL\n\ncost in lei = 600 × rate`, out: `January: 11,400 lei\nJune:    12,000 lei  (+600 lei, +5.3%)`,
    why: `<p>The supplier's euro price did not change, but the leu weakened, so the same laptop costs Hristalic Corporation 600 lei more. Either the shop raises its price or its margin shrinks.</p><p>This is why importers watch the exchange rate and the central bank's interest rate decisions.</p>` }
  }
});
