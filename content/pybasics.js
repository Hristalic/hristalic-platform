/* Hristalic content: Python Basics (pybasics).
   Long lesson texts (explanation, syntax, Try it, quiz) and worked examples. Loaded when this subject opens.
   Lesson titles, summaries and levels are in js/catalog.js. */
addContent('pybasics', {
  lessons: {
    'pybasics-1': {
      body: `<p>A <b>variable</b> is a name for a value: <code>price = 80</code>. Python figures out the <b>type</b> itself: <code>int</code> (80), <code>float</code> (0.9), <code>str</code> ("Balti") and <code>bool</code> (True / False).</p>
<p>Arithmetic works as in maths: <code>+ - * /</code>, plus <code>**</code> for powers, <code>//</code> for whole-number division and <code>%</code> for the remainder. <code>=</code> stores a value; <code>==</code> compares two values.</p>
<p><code>print()</code> shows a result, and an f-string puts values into text: <code>f"Total: {total}"</code>.</p>`,
      syntax: `price = 80          # int\ndiscount = 0.1      # float\ncity = "Balti"      # str\nis_vip = True       # bool\n\ntotal = price * 3 * (1 - discount)\nprint(f"Total for {city}: {total}")`,
      tryq: { q: 'price = 80, qty = 3, total = price * qty * 0.9. What is total?', a: 216, tol: 0.01, e: '80 × 3 = 240, and 240 × 0.9 = 216 (a 10% discount).' },
      quiz: [
          { q: 'What type is "420"?', o: ['str (text)', 'int', 'float', 'bool'], a: 0, e: 'The quotes make it text. int("420") turns it into a number.' },
          { q: 'Which line compares two values?', o: ['a == b', 'a = b', 'a := b', 'a => b'], a: 0, e: '= stores a value; == checks equality.' },
          { q: 'What is 17 % 5?', o: ['2', '3', '3.4', '85'], a: 0, e: '% is the remainder: 17 = 3 × 5 + 2.' }
        ]
    },
    'pybasics-2': {
      body: `<p>A <b>list</b> keeps values in order: <code>amounts = [420, 85, 60]</code>. Positions start at 0, so <code>amounts[0]</code> is 420 and <code>amounts[-1]</code> is the last one. Add with <code>append()</code>.</p>
<p>A <b>dictionary</b> maps keys to values: <code>sales = {"Chisinau": 680, "Balti": 475}</code>. Read with <code>sales["Balti"]</code>, add with <code>sales["Orhei"] = 590</code>.</p>
<p><b>Conditions</b> choose what to run: <code>if</code>, <code>elif</code>, <code>else</code>. The indentation (4 spaces) shows which lines belong to each branch.</p>`,
      syntax: `amounts = [420, 85, 60]\namounts.append(310)\n\nsales = {"Chisinau": 680, "Balti": 475}\nsales["Orhei"] = 590\n\nif sales["Orhei"] > 500:\n    print("Strong month")\nelif sales["Orhei"] > 300:\n    print("OK month")\nelse:\n    print("Weak month")`,
      tryq: { q: 'sales = {"Chisinau": 680, "Balti": 475}, then sales["Orhei"] = 590. What does len(sales) return?', a: 3, tol: 0.01, e: 'Adding a new key makes 3 entries.' },
      quiz: [
          { q: 'amounts = [420, 85, 60]. What is amounts[1]?', o: ['85', '420', '60', 'An error'], a: 0, e: 'Counting starts at 0, so [1] is the second item.' },
          { q: 'Store the price of each product code:', o: ['A dictionary', 'A list', 'A single int', 'A bool'], a: 0, e: 'Look up a value by its key.' },
          { q: 'Which keyword checks a second condition after if?', o: ['elif', 'else if', 'then', 'case'], a: 0, e: 'Python uses elif.' }
        ]
    },
    'pybasics-3': {
      body: `<p>A <b>for loop</b> runs the same lines for every item: <code>for a in amounts:</code>. <code>range(3)</code> gives 0, 1, 2.</p>
<p>A <b>function</b> packages logic under a name: <code>def vat(amount, rate=0.2):</code>. <code>return</code> sends a value back; <code>rate=0.2</code> is a default you can override.</p>
<p><b>At work:</b> loops and functions turn a one-off calculation into a script you can run on every file, every month.</p>`,
      syntax: `def vat(amount, rate=0.2):\n    return amount * (1 + rate)\n\ntotal = 0\nfor a in [100, 50, 25]:\n    total += vat(a)\nprint(total)`,
      tryq: { q: 'Run the code above in your head. What does print(total) show?', a: 210, tol: 0.01, e: 'Each amount gets 20% added: 120 + 60 + 30 = 210.' },
      quiz: [
          { q: 'list(range(3)) is…', o: ['[0, 1, 2]', '[1, 2, 3]', '[0, 1, 2, 3]', '[3]'], a: 0, e: 'range stops before the end number.' },
          { q: 'return vs print in a function:', o: ['return hands the value back to the caller; print only shows it', 'They are the same', 'print hands it back', 'return shows it on screen'], a: 0, e: 'Use return so other code can use the result.' },
          { q: 'total += 5 means…', o: ['total = total + 5', 'total = 5', 'total == 5', 'total is positive'], a: 0, e: 'A short form for adding to a variable.' }
        ]
    },
    'pybasics-4': {
      body: `<p>Python has one official style guide, <b>PEP 8</b>, and almost every team follows it. The main rules:</p>
<ul><li><b>Indent with 4 spaces</b>, never tabs. In Python indentation is not decoration: it decides which lines belong to an <code>if</code>, a loop or a function.</li>
<li><b>Names:</b> <code>snake_case</code> for variables and functions (<code>delivered_orders</code>, <code>calc_aov()</code>); <code>PascalCase</code> for classes (<code>OrderReport</code>); <code>UPPER_SNAKE_CASE</code> for constants (<code>VAT_RATE = 0.2</code>).</li>
<li><b>Spaces</b> around <code>=</code> and operators (<code>total = price * qty</code>), after commas, but not inside brackets.</li>
<li><b>Short lines:</b> at most 79 characters in PEP 8; the formatter black uses 88.</li>
<li><b>Imports at the top</b>, one per line: standard library first, then packages like pandas. By habit pandas is <code>import pandas as pd</code> and a table is <code>df</code>, or better, a clear name like <code>orders_df</code>.</li>
<li><b>Docstrings:</b> a short text in <code>\"\"\"triple quotes\"\"\"</code> right under <code>def</code>, saying what the function does and returns.</li>
<li><b>Comments</b> start with <code># </code> and explain why.</li></ul>
<p><b>Tools:</b> <b>black</b> formats your code automatically; <b>ruff</b> (or flake8) is a linter that points out style problems and likely bugs. Many teams run them before every commit.</p>`,
      syntax: `import pandas as pd                      # imports at the top\n\nVAT_RATE = 0.2                           # constant: UPPER_SNAKE_CASE\n\n\ndef add_vat(amount_eur, rate=VAT_RATE):  # function: snake_case\n    \"\"\"Return the amount including VAT.\"\"\"\n    return amount_eur * (1 + rate)       # 4-space indent, spaces around *\n\n\nclass OrderReport:                       # class: PascalCase\n    pass`,
      tryq: { q: 'Which of these function names follow PEP 8: calc_total, CalcTotal, calcTotal, get_aov, GETAOV? Count them.', a: 2, tol: 0.01, e: 'calc_total and get_aov are snake_case. CalcTotal is PascalCase (for classes), calcTotal is camelCase and GETAOV is upper case.' },
      quiz: [
          { q: 'How does PEP 8 indent code?', o: ['4 spaces', '1 tab', '2 spaces', 'Any amount, as long as it looks nice'], a: 0, e: 'And in Python the indentation changes what the code does.' },
          { q: 'A value that never changes, like a 20% VAT rate, is named…', o: ['VAT_RATE', 'vatRate', 'VatRate', 'vat rate'], a: 0, e: 'Constants use UPPER_SNAKE_CASE.' },
          { q: 'Which tool reformats Python code automatically?', o: ['black', 'Excel', 'Git', 'MySQL'], a: 0, e: 'black formats; ruff or flake8 lint.' }
        ]
    }
  },
  examples: {
    'pybasics-4': { code: `# Before\ndef CalcVat(Amount,r):\n  return Amount*(1+r)\n\n# After (PEP 8)\nVAT_RATE = 0.2\n\ndef calc_vat(amount_eur, rate=VAT_RATE):\n    \"\"\"Return the amount including VAT.\"\"\"\n    return amount_eur * (1 + rate)\n\nprint(calc_vat(100))`, out: `120.0`,
    why: `<p>Both versions return the same number; only readability changed. The function and argument names are now snake_case and say what they hold, the indent is 4 spaces, the operators have spaces around them, the 20% rate is a named constant instead of a magic number, and the docstring tells the next person what the function does.</p>` },
    'pybasics-1': { code: `price = 60\nqty = 2\ndiscount = 0.25\ntotal = price * qty * (1 - discount)\nprint(f"Total: {total}")\nprint(type(total))`, out: `Total: 90.0\n<class 'float'>`,
    why: `<p>60 × 2 = 120, and (1 − 0.25) keeps 75%, so total is 90. Python shows <b>90.0</b> and type <b>float</b> because one of the numbers (0.25) had decimals, so the result does too.</p><p>The f-string put the value of <code>total</code> inside the text.</p>` },
    'pybasics-2': { code: `sales = {"Chisinau": 680, "Balti": 475, "Cahul": 405}\nsales["Orhei"] = 590\n\nfor city in sales:\n    if sales[city] >= 500:\n        print(city, "strong")\n    else:\n        print(city, "ok")`, out: `Chisinau strong\nBalti ok\nCahul ok\nOrhei strong`,
    why: `<p>The dictionary started with 3 cities; adding the key "Orhei" made 4. The loop visits them in the order they were added. Chisinau (680) and Orhei (590) pass the <code>&gt;= 500</code> test; Balti and Cahul go to <code>else</code>.</p>` },
    'pybasics-3': { code: `def net(amount, status):\n    if status == "Delivered":\n        return amount\n    return 0\n\norders = [(420, "Delivered"), (60, "Returned"), (150, "Delivered")]\ntotal = 0\nfor amount, status in orders:\n    total += net(amount, status)\nprint(total)`, out: `570`,
    why: `<p>The function returns the amount only for delivered orders and 0 otherwise. The loop calls it for each of the 3 orders: 420 + 0 + 150 = 570. The returned €60 order adds nothing.</p><p>This is the same logic as SQL's <code>SUM(CASE WHEN status = 'Delivered' THEN amount ELSE 0 END)</code>.</p>` }
  }
});
