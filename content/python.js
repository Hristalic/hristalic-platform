/* Hristalic content: Python for Data (python).
   Long lesson texts (explanation, syntax, Try it, quiz) and worked examples. Loaded when this subject opens.
   Lesson titles, summaries and levels are in js/catalog.js. */
addContent('python', {
  lessons: {
    'python-1': {
      body: `<p><b>pandas</b> is the Python library analysts use for tables. A table is a <b>DataFrame</b>. You usually load one from a CSV or Excel file.</p>
<p><code>df.head()</code> shows the first rows, <code>df.shape</code> gives (rows, columns). A <b>boolean filter</b> keeps rows where a condition is true: <code>df[df['amount'] &gt; 300]</code>.</p>
<p><b>At work:</b> this replaces copying and filtering by hand in Excel, and you can re-run the same script next month.</p>`,
      syntax: `import pandas as pd\n\ndf = pd.read_csv('orders.csv')\ndf.head()                        # first 5 rows\ndf.shape                         # (rows, columns)\nbig = df[df['amount'] > 300]     # filter rows\nlen(big)                         # number of rows`,
      tryq: { q: 'Using Hristalic Corporation\'s 12 orders (amounts 420, 85, 60, 310, 45, 150, 520, 95, 280, 390, 70, 110): what does len(df[df[\'amount\'] > 300]) return?', a: 4, tol: 0.01, e: '420, 310, 520 and 390 are above 300, so 4 rows.' },
      quiz: [
          { q: 'How do you usually import pandas?', o: ['import pandas as pd', 'include pandas', 'using pandas', 'from pd import pandas'], a: 0, e: '"pd" is the standard short name.' },
          { q: 'df.shape returns (12, 7). What does 7 mean?', o: ['7 columns', '7 rows', '7 missing values', '7 tables'], a: 0, e: 'shape is (rows, columns).' },
          { q: 'Keep only Delivered orders:', o: ["df[df['status'] == 'Delivered']", "df.filter('Delivered')", "df['status'] = 'Delivered'", "df.where(status='Delivered')"], a: 0, e: 'Use == inside the brackets; a single = would overwrite the column.' }
        ]
    },
    'python-2': {
      body: `<p><code>df.groupby('city')['amount'].sum()</code> gives total amount per city. Swap <code>sum</code> for <code>mean</code>, <code>count</code>, <code>max</code> or use <code>.agg(['sum', 'count'])</code> for several at once.</p>
<p>Sort the result with <code>.sort_values(ascending=False)</code> to get a top list.</p>
<p><b>At work:</b> "revenue per city", "orders per customer" and "average basket per category" are all one groupby.</p>`,
      syntax: `delivered = df[df['status'] == 'Delivered']\nby_city = delivered.groupby('city')['amount'].sum()\nby_city.sort_values(ascending=False)\ndelivered.groupby('category')['amount'].agg(['sum', 'count'])`,
      tryq: { q: 'What does df[df[\'status\'] == \'Delivered\'].groupby(\'city\')[\'amount\'].sum().max() return for Hristalic Corporation? (Delivered revenue: Chisinau 680, Orhei 590, Balti 475, Cahul 405.)', a: 680, tol: 0.01, e: '.max() returns the largest group total: Chisinau with 680.' },
      quiz: [
          { q: 'Number of orders per status:', o: ["df['status'].value_counts()", "df['status'].sum()", "df.count('status')", "df.status.len()"], a: 0, e: 'value_counts() counts each distinct value.' },
          { q: 'Sort a Series from largest to smallest:', o: ['.sort_values(ascending=False)', '.sort(desc=True)', '.order_by(DESC)', '.sorted(reverse)'], a: 0, e: 'ascending=False reverses the default order.' },
          { q: 'groupby(...).agg([\'sum\', \'count\']) returns…', o: ['One column per function', 'Only the sum', 'A single number', 'An error'], a: 0, e: 'You get a sum column and a count column per group.' }
        ]
    },
    'python-3': {
      body: `<p><code>df.isna().sum()</code> counts missing values per column. <code>fillna(value)</code> fills them; <code>dropna()</code> removes rows that have them.</p>
<p><code>df.duplicated()</code> flags repeated rows and <code>drop_duplicates()</code> removes them. Check types with <code>df.dtypes</code> and convert with <code>pd.to_datetime</code> or <code>astype</code>.</p>
<p><b>At work:</b> real exports are messy. Analysts often spend more time cleaning than analysing.</p>`,
      syntax: `df.isna().sum()                         # missing per column\ndf['email'] = df['email'].fillna('unknown')\ndf = df.drop_duplicates()\ndf['order_date'] = pd.to_datetime(df['order_date'])`,
      tryq: { q: 'Hristalic Corporation\'s customers table has 8 rows; Andrei Rusu and Irina Moraru have no email. What does customers[\'email\'].isna().sum() return?', a: 2, tol: 0.01, e: 'Two missing values, so 2.' },
      quiz: [
          { q: 'Remove repeated rows:', o: ['df.drop_duplicates()', 'df.unique()', 'df.remove_copies()', 'df.dropna()'], a: 0, e: 'dropna() removes missing values, not duplicates.' },
          { q: 'Turn a text column into real dates:', o: ["pd.to_datetime(df['order_date'])", "df['order_date'].date()", "str(df['order_date'])", "df.dates()"], a: 0, e: 'Then you can use .dt.month, .dt.day_name() and so on.' },
          { q: 'Replace missing amounts with the median:', o: ["df['amount'].fillna(df['amount'].median())", "df['amount'].dropna()", "df['amount'].median()", "df.fill(median)"], a: 0, e: 'fillna takes the value to put in.' }
        ]
    }
  },
  examples: {
    'python-1': { code: `df = pd.read_csv('orders.csv')\ndf.shape\nchis = df[df['city'] == 'Chisinau']\nlen(chis)\nchis['amount'].tolist()`, out: `(12, 7)\n5\n[420, 60, 150, 280, 110]`,
    why: `<p><code>df.shape</code> says the table has 12 rows and 7 columns. The filter keeps rows where city is Chisinau: 5 orders, with the amounts listed. Like SQL's WHERE, every status is still included (60 and 280 were returned).</p>` },
    'python-2': { code: `delivered = df[df['status'] == 'Delivered']\ndelivered.groupby('category')['amount'].agg(['sum', 'count'])`, out: `             sum  count\ncategory\nElectronics  1640      4\nFashion       180      2\nHome          330      3`,
    why: `<p>One row per category, like SQL's GROUP BY. Electronics brings most of the delivered revenue: 1,640 from 4 orders (420, 310, 520, 390). Check: 1,640 + 180 + 330 = 2,150, the delivered total.</p>` },
    'python-3': { code: `customers['email'].isna().sum()\ncustomers['email'] = customers['email'].fillna('unknown')\ncustomers['email'].isna().sum()`, out: `2\n0`,
    why: `<p>First count: 2 missing emails (Andrei Rusu and Irina Moraru). <code>fillna('unknown')</code> writes the text 'unknown' into those 2 cells, so the second count is 0.</p><p>Whether to fill, drop or keep missing values is a decision for the analysis; write it down either way.</p>` }
  }
});
