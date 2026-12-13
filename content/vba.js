/* Hristalic content: Excel VBA (vba).
   Long lesson texts (explanation, syntax, Try it, quiz) and worked examples. Loaded when this subject opens.
   Lesson titles, summaries and levels are in js/catalog.js. */
addContent('vba', {
  lessons: {
    'vba-what': {
      body: `<p><b>VBA</b> (Visual Basic for Applications) is the programming language built into Excel and the other Office apps. A <b>macro</b> is a small VBA program that does steps for you: open a file, clean columns, build a report, save it as PDF. What takes you 20 minutes of clicks every Monday can take 5 seconds.</p>
<svg viewBox="0 0 340 66" role="img" aria-label="Three ways to automate in Excel: formulas calculate, Power Query cleans and combines data, VBA does actions" style="width:100%;max-width:440px;display:block;margin:12px auto;font-family:inherit"><g font-size="10" fill="var(--ink)"><rect x="5.0" y="14" width="102.0" height="30" rx="3" fill="var(--excel-soft)" stroke="var(--line)" opacity="1"/><text x="56.0" y="31.975" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--ink)">Formulas</text><text x="56.0" y="58" text-anchor="middle" font-size="8" fill="var(--muted)">calculate values</text><line x1="108.0" y1="29" x2="118.0" y2="29" stroke="var(--excel)" stroke-width="1.2"/><polygon points="118.0,29 112.6,31.6 112.6,26.4" fill="var(--excel)"/><rect x="119.0" y="14" width="102.0" height="30" rx="3" fill="var(--sql-soft)" stroke="var(--line)" opacity="1"/><text x="170.0" y="31.975" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--ink)">Power Query</text><text x="170.0" y="58" text-anchor="middle" font-size="8" fill="var(--muted)">clean, combine</text><line x1="222.0" y1="29" x2="232.0" y2="29" stroke="var(--excel)" stroke-width="1.2"/><polygon points="232.0,29 226.6,31.6 226.6,26.4" fill="var(--excel)"/><rect x="233.0" y="14" width="102.0" height="30" rx="3" fill="var(--excel-soft)" stroke="var(--line)" opacity="1"/><text x="284.0" y="31.975" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--ink)">VBA macro</text><text x="284.0" y="58" text-anchor="middle" font-size="8" fill="var(--muted)">actions: save, send</text></g></svg>
<p><b>Choose the right tool:</b></p>
<ul><li><b>Formulas</b> calculate. If the job is "a number from other numbers", use a formula.</li>
<li><b>Power Query</b> cleans and combines data with steps that rerun on Refresh. If the job is "this export into a clean table", use Power Query.</li>
<li><b>VBA</b> does <b>actions</b>: format a report, create one sheet per city, save files, send emails, react to a click. If the job is "do these steps in Excel", use VBA.</li></ul>
<p><b>Files with macros</b> must be saved as <b>.xlsm</b> (macro-enabled). A normal .xlsx file cannot keep code. When you open an .xlsm, Excel asks you to <b>Enable Content</b>: macros can do anything a user can, including delete files, so only enable them in files you trust. Many companies block macros from emails and the internet.</p>
<p><b>Developer tab:</b> to work with VBA, show it with File › Options › Customize Ribbon › tick Developer.</p>
<p><b>On this site</b> VBA cannot run in the browser, so each Try it asks you to predict what a macro does to a small sheet, and quizzes ask you to read and build code. Open Excel next to it to try the code for real.</p>
<p><b>Is VBA still worth it?</b> Yes, in many offices, banks and finance teams. Newer options exist (Office Scripts, Python in Excel, Power Automate), and the logic you learn here carries over.</p>`,
      syntax: `Formulas    → calculate values
Power Query → clean and combine data
VBA macro   → do actions: format, save, send, react

.xlsm = workbook with macros · Enable Content only if trusted
Developer tab: File › Options › Customize Ribbon`,
      tryq: { q: "A report takes 20 minutes of clicking every week. A macro does it in 1 minute (including checking). How many minutes does it save in a year of 50 working weeks?", a: 950, tol: 0.01, e: "(20 − 1) × 50 = 950 minutes, almost 16 hours a year." },
      quiz: [
          { q: "A file with VBA code must be saved as…", o: [".xlsm", ".xlsx", ".csv", ".pdf"], a: 0, e: ".xlsx cannot keep macros." },
          { q: "\"Make this messy export into a clean table every month\" is best done with…", o: ["Power Query", "A VBA macro", "A chart", "Conditional formatting"], a: 0, e: "Cleaning and combining data is Power Query's job." },
          { q: "\"Create one PDF per city and save them in a folder\" is a job for…", o: ["VBA", "A formula", "A PivotTable", "Data validation"], a: 0, e: "Saving files is an action, not a calculation." },
          { q: "Which file type can keep macros?", code: ["report.xlsx", " · report.xlsm", " · report.csv"], a: 1, e: "The m stands for macro-enabled." },
          { q: "Why ask before clicking Enable Content?", o: ["Macros can do anything, including deleting files", "It slows Excel", "It changes formulas", "It shares the file"], a: 0, e: "Only enable macros you trust." }
        ]
    },
    'vba-record': {
      body: `<p>The fastest way to start is to let Excel write the code. <b>Developer › Record Macro</b>, give it a name without spaces (FormatReport), choose where to store it (This Workbook), and click OK. Now do the steps: bold the header, set the number format, autofit columns. Then <b>Stop Recording</b>.</p>
<pre class="code">Sub FormatReport()
    Rows("1:1").Select
    Selection.Font.Bold = True
    Columns("E:E").Select
    Selection.NumberFormat = "#,##0.00"
    Columns("A:F").EntireColumn.AutoFit
End Sub</pre>
<svg viewBox="0 0 340 66" role="img" aria-label="Recording a macro: start recording, do the steps, stop, then run the macro to repeat them" style="width:100%;max-width:440px;display:block;margin:12px auto;font-family:inherit"><g font-size="10" fill="var(--ink)"><rect x="5.0" y="14" width="73.5" height="30" rx="3" fill="var(--excel-soft)" stroke="var(--line)" opacity="1"/><text x="41.75" y="31.975" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--ink)">Record</text><text x="41.75" y="58" text-anchor="middle" font-size="8" fill="var(--muted)">Developer tab</text><line x1="79.5" y1="29" x2="89.5" y2="29" stroke="var(--excel)" stroke-width="1.2"/><polygon points="89.5,29 84.1,31.6 84.1,26.4" fill="var(--excel)"/><rect x="90.5" y="14" width="73.5" height="30" rx="3" fill="var(--sql-soft)" stroke="var(--line)" opacity="1"/><text x="127.25" y="31.975" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--ink)">Do the steps</text><text x="127.25" y="58" text-anchor="middle" font-size="8" fill="var(--muted)">bold, format</text><line x1="165.0" y1="29" x2="175.0" y2="29" stroke="var(--excel)" stroke-width="1.2"/><polygon points="175.0,29 169.6,31.6 169.6,26.4" fill="var(--excel)"/><rect x="176.0" y="14" width="73.5" height="30" rx="3" fill="var(--excel-soft)" stroke="var(--line)" opacity="1"/><text x="212.75" y="31.975" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--ink)">Stop</text><text x="212.75" y="58" text-anchor="middle" font-size="8" fill="var(--muted)">code is written</text><line x1="250.5" y1="29" x2="260.5" y2="29" stroke="var(--excel)" stroke-width="1.2"/><polygon points="260.5,29 255.1,31.6 255.1,26.4" fill="var(--excel)"/><rect x="261.5" y="14" width="73.5" height="30" rx="3" fill="var(--sql-soft)" stroke="var(--line)" opacity="1"/><text x="298.25" y="31.975" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--ink)">Run again</text><text x="298.25" y="58" text-anchor="middle" font-size="8" fill="var(--muted)">Alt+F8</text></g></svg>
<p><b>Run it</b> with Developer › Macros › FormatReport › Run, or Alt+F8. Excel repeats every step.</p>
<p><b>Reading the recording:</b> each line is one action. <code>Sub FormatReport()</code> starts the macro and <code>End Sub</code> ends it. <code>Rows("1:1").Select</code> selects row 1; <code>Selection.Font.Bold = True</code> makes the selection bold.</p>
<p><b>What the recorder does badly:</b></p>
<ul><li>It records every <b>Select</b>, which makes code slow and fragile. Row 1 can be made bold directly: <code>Rows(1).Font.Bold = True</code>.</li>
<li>It records <b>fixed addresses</b>. If you clicked E2:E13, it writes E2:E13, even if next month there are 500 rows (lesson 8 fixes this).</li>
<li>It records scrolling and mistakes too.</li></ul>
<p><b>Use the recorder to learn</b> how Excel names things (NumberFormat, AutoFit, Interior.Color), then clean the code by hand. <b>Relative References</b> (a button next to Record Macro) records moves relative to the active cell instead of fixed addresses.</p>`,
      syntax: `Developer › Record Macro › name (no spaces) › OK
… do the steps …
Developer › Stop Recording
Alt+F8 › choose macro › Run

Sub Name() … End Sub
Recorder: many .Select and fixed addresses → clean by hand`,
      tryq: { q: "A recorded macro bolds row 1 and formats E2:E13. Next month the data has 40 rows. How many amount cells in column E get the new format? (rows 2 to 41 hold amounts)", a: 12, tol: 0.01, e: "The recorder wrote E2:E13, a fixed range: only 12 cells. Lesson 8 shows how to find the last row." },
      quiz: [
          { q: "Where do you start recording?", o: ["Developer › Record Macro", "Data › Refresh", "Insert › Table", "Review › Protect"], a: 0, e: "Record Macro, then Stop Recording." },
          { q: "The recorder writes Range(\"E2:E13\"). Next month there are 50 rows. The macro…", o: ["Still only touches E2:E13", "Adjusts to 50 rows", "Fails", "Skips column E"], a: 0, e: "Recorded addresses are fixed." },
          { q: "Rows(\"1:1\").Select then Selection.Font.Bold = True can be shortened to…", o: ["Rows(1).Font.Bold = True", "Bold(1)", "Select.Bold", "Rows.Bold = 1"], a: 0, e: "Work on the object directly, without selecting it." },
          { q: "Which line ends the macro?", code: ["Sub FormatReport()", "\n    Rows(1).Font.Bold = True", "\nEnd Sub"], a: 2, e: "End Sub closes the Sub." },
          { q: "Which shortcut opens the list of macros to run?", o: ["Alt+F8", "Alt+F11", "Ctrl+T", "F4"], a: 0, e: "Alt+F8 lists macros; Alt+F11 opens the editor." }
        ]
    },
    'vba-editor': {
      body: `<p>Press <b>Alt+F11</b> to open the <b>VBA editor</b> (VBE). It has three main parts:</p>
<ul><li><b>Project Explorer</b> (left): every open workbook, its sheets, and <b>Modules</b>, the files where code lives.</li>
<li><b>Code window</b> (right): where you write.</li>
<li><b>Immediate window</b> (Ctrl+G, bottom): type a line and press Enter to run it at once, or see output from <code>Debug.Print</code>.</li></ul>
<svg viewBox="0 0 340 120" role="img" aria-label="The VBA editor: Project Explorer on the left, the code window on the right, the Immediate window at the bottom" style="width:100%;max-width:440px;display:block;margin:12px auto;font-family:inherit"><g font-size="10" fill="var(--ink)"><rect x="10" y="8" width="100" height="76" rx="3" fill="var(--sunk)" stroke="var(--line)" opacity="1"/><text x="60" y="22" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--ink)">Project Explorer</text><text x="60" y="40" text-anchor="middle" font-size="8" fill="var(--ink)">shopline.xlsm</text><text x="60" y="54" text-anchor="middle" font-size="8" fill="var(--ink)">Sheet1 (Orders)</text><text x="60" y="68" text-anchor="middle" font-size="8" font-weight="700" fill="var(--excel)">Module1</text><rect x="116" y="8" width="214" height="76" rx="3" fill="var(--excel-soft)" stroke="var(--line)" opacity="1"/><text x="223" y="22" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--ink)">Code window</text><text x="126" y="40" text-anchor="start" font-size="8" fill="var(--ink)">Sub Hello()</text><text x="136" y="54" text-anchor="start" font-size="8" fill="var(--ink)">Range("H1").Value = …</text><text x="126" y="68" text-anchor="start" font-size="8" fill="var(--ink)">End Sub</text><rect x="10" y="90" width="320" height="24" rx="3" fill="var(--sql-soft)" stroke="var(--line)" opacity="1"/><text x="18" y="106" text-anchor="start" font-size="8.5" fill="var(--ink)">Immediate (Ctrl+G):  Done at 21:15:03</text></g></svg>
<p><b>Your first macro:</b> Insert › Module, then type:</p>
<pre class="code">Sub Hello()
    Range("H1").Value = "Report ready"
    Debug.Print "Done at " &amp; Now
End Sub</pre>
<p>Click inside the Sub and press <b>F5</b> to run it. H1 now says "Report ready", and the Immediate window shows the time.</p>
<p><b>Step by step:</b> press <b>F8</b> to run one line at a time. The yellow line is the next to run. Switch to Excel to see each change happen. This is the best way to understand any macro.</p>
<p><b>Comments</b> start with an apostrophe and are ignored by VBA: <code>' write the status in H1</code>. Write why, not what.</p>
<p><b>Line continuation:</b> a long line can be split with a space and an underscore at the end: <code>" _"</code>.</p>
<p>Excel checks each line as you type: a line in red has a syntax error. Debug › Compile VBAProject checks the whole project before you run it.</p>`,
      syntax: `Alt+F11       open the editor
Insert › Module
Sub Name() … End Sub
F5 run · F8 step one line · Ctrl+G Immediate window
Debug.Print value   → Immediate window
' comment
Debug › Compile VBAProject`,
      tryq: { q: "A Sub has 6 lines between Sub and End Sub. You press F8 to step through it. How many presses run all 6 lines? (the first F8 only highlights the Sub line)", a: 7, tol: 0.01, e: "The first F8 stops on the Sub line, then one press per line: 1 + 6 = 7." },
      quiz: [
          { q: "Which shortcut opens the VBA editor?", o: ["Alt+F11", "Alt+F8", "Ctrl+1", "F5"], a: 0, e: "Alt+F11 opens the editor; Alt+F8 lists macros." },
          { q: "F8 in the editor…", o: ["Runs one line at a time", "Runs the whole macro", "Deletes the line", "Saves the module"], a: 0, e: "Step mode shows each change." },
          { q: "Where does Debug.Print write?", o: ["The Immediate window", "Cell A1", "A message box", "The status bar"], a: 0, e: "Ctrl+G shows the Immediate window." },
          { q: "Which line is a comment?", code: ["Sub Hello()", "\n    ' mark the report as ready", "\n    Range(\"H1\").Value = \"Report ready\"", "\nEnd Sub"], a: 1, e: "An apostrophe starts a comment." },
          { q: "Code is stored in…", o: ["Modules inside the workbook", "A separate .txt file", "The cells", "The Windows registry"], a: 0, e: "Insert › Module adds a code file to the workbook." }
        ]
    },
    'vba-objects': {
      body: `<p>VBA works with <b>objects</b>, nested like folders: the <b>Application</b> (Excel) holds <b>Workbooks</b>, a workbook holds <b>Worksheets</b>, a sheet holds <b>Ranges</b> (cells). You name the path with dots:</p>
<pre class="code">Workbooks("shopline.xlsm").Worksheets("Orders").Range("E2").Value</pre>
<svg viewBox="0 0 340 66" role="img" aria-label="The object hierarchy: Excel holds workbooks, a workbook holds worksheets, a worksheet holds ranges" style="width:100%;max-width:440px;display:block;margin:12px auto;font-family:inherit"><g font-size="10" fill="var(--ink)"><rect x="5.0" y="14" width="73.5" height="30" rx="3" fill="var(--excel-soft)" stroke="var(--line)" opacity="1"/><text x="41.75" y="31.975" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--ink)">Application</text><text x="41.75" y="58" text-anchor="middle" font-size="8" fill="var(--muted)">Excel itself</text><line x1="79.5" y1="29" x2="89.5" y2="29" stroke="var(--excel)" stroke-width="1.2"/><polygon points="89.5,29 84.1,31.6 84.1,26.4" fill="var(--excel)"/><rect x="90.5" y="14" width="73.5" height="30" rx="3" fill="var(--sql-soft)" stroke="var(--line)" opacity="1"/><text x="127.25" y="31.975" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--ink)">Workbook</text><text x="127.25" y="58" text-anchor="middle" font-size="8" fill="var(--muted)">shopline.xlsm</text><line x1="165.0" y1="29" x2="175.0" y2="29" stroke="var(--excel)" stroke-width="1.2"/><polygon points="175.0,29 169.6,31.6 169.6,26.4" fill="var(--excel)"/><rect x="176.0" y="14" width="73.5" height="30" rx="3" fill="var(--excel-soft)" stroke="var(--line)" opacity="1"/><text x="212.75" y="31.975" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--ink)">Worksheet</text><text x="212.75" y="58" text-anchor="middle" font-size="8" fill="var(--muted)">"Orders"</text><line x1="250.5" y1="29" x2="260.5" y2="29" stroke="var(--excel)" stroke-width="1.2"/><polygon points="260.5,29 255.1,31.6 255.1,26.4" fill="var(--excel)"/><rect x="261.5" y="14" width="73.5" height="30" rx="3" fill="var(--sql-soft)" stroke="var(--line)" opacity="1"/><text x="298.25" y="31.975" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--ink)">Range</text><text x="298.25" y="58" text-anchor="middle" font-size="8" fill="var(--muted)">"E2", Cells(2, 5)</text></g></svg>
<p><b>Two ways to point to cells:</b></p>
<ul><li><code>Range("E2")</code>, <code>Range("A1:F13")</code>: like in formulas.</li>
<li><code>Cells(row, column)</code> with numbers: <code>Cells(2, 5)</code> is E2. Numbers are what you need in loops (lesson 7): <code>Cells(i, 5)</code>.</li></ul>
<p><b>Properties</b> are things an object <b>has</b>, which you read or set: <code>.Value</code>, <code>.Font.Bold</code>, <code>.NumberFormat</code>, <code>.Interior.Color</code>. <b>Methods</b> are things it <b>does</b>: <code>.ClearContents</code>, <code>.Copy</code>, <code>.AutoFit</code>, <code>.Delete</code>.</p>
<pre class="code">With Worksheets("Orders")
    .Range("A1:F1").Font.Bold = True
    .Cells(2, 5).Value = 450
    .Columns("A:F").AutoFit
End With</pre>
<p><b>With … End With</b> saves typing the same object again and again: every line starting with a dot belongs to it.</p>
<p><b>Always name the sheet.</b> <code>Range("E2")</code> alone means "E2 on whatever sheet is active", which changes when someone clicks another tab (see the Bonus traps). <code>Worksheets("Orders").Range("E2")</code> is safe.</p>`,
      syntax: `Workbooks("file.xlsm").Worksheets("Orders").Range("E2")
Range("A1:F13")   Cells(row, col)  Cells(2, 5) = E2
.Value .Font.Bold .NumberFormat .Interior.Color  (properties)
.ClearContents .Copy .AutoFit .Delete             (methods)
With ws … End With`,
      tryq: { q: "In the Orders sheet, what is Cells(5, 5).Value? (row 5 is order 1004)", a: 310, tol: 0.01, e: "Cells(5, 5) is E5, the amount of order 1004: 310." },
      quiz: [
          { q: "Cells(3, 2) is the same cell as…", o: ["B3", "C2", "B2", "C3"], a: 0, e: "Row 3, column 2 (B)." },
          { q: ".Font.Bold = True is…", o: ["Setting a property", "Calling a method", "A comment", "A loop"], a: 0, e: "Bold is something the font has." },
          { q: "Why write Worksheets(\"Orders\").Range(\"E2\") instead of Range(\"E2\")?", o: ["Range alone uses whatever sheet is active", "It is faster to type", "Range needs a workbook", "There is no difference"], a: 0, e: "Naming the sheet makes the code safe." },
          { q: "Which part is a method (an action)?", code: ["Worksheets(\"Orders\")", ".Range(\"A2:F13\")", ".ClearContents"], a: 2, e: "ClearContents does something; it is a method." },
          { q: "Inside With ws … End With, a line .Range(\"A1\").Value = 1 refers to…", o: ["A1 on the sheet ws", "A1 on the active sheet", "A1 on every sheet", "Nothing"], a: 0, e: "The leading dot attaches it to the With object." }
        ]
    },
    'vba-vars': {
      body: `<p>A <b>variable</b> is a named box that holds a value while the macro runs. You declare it with <b>Dim</b> and its <b>type</b>:</p>
<pre class="code">Dim city As String
Dim total As Double
Dim lastRow As Long
Dim reportDate As Date
Dim isDone As Boolean

city = Worksheets("Orders").Range("C2").Value
total = WorksheetFunction.Sum(Worksheets("Orders").Range("E2:E13"))
reportDate = DateSerial(2026, 10, 31)</pre>
<svg viewBox="0 0 340 104" role="img" aria-label="Variables are named boxes: city holds the text Chisinau, total holds 2535, lastRow holds 13, isDone holds True" style="width:100%;max-width:440px;display:block;margin:12px auto;font-family:inherit"><g font-size="10" fill="var(--ink)"><rect x="10" y="14" width="76" height="22" rx="3" fill="var(--excel-soft)" stroke="var(--line)" opacity="1"/><text x="48.0" y="28.15" text-anchor="middle" font-size="9" font-weight="700" fill="var(--ink)">city</text><rect x="10" y="40" width="76" height="22" rx="3" fill="var(--sunk)" stroke="var(--line)" opacity="1"/><text x="48.0" y="54.15" text-anchor="middle" font-size="9" fill="var(--ink)">"Chisinau"</text><text x="48" y="78" text-anchor="middle" font-size="8.5" fill="var(--muted)">String</text><rect x="92" y="14" width="76" height="22" rx="3" fill="var(--excel-soft)" stroke="var(--line)" opacity="1"/><text x="130.0" y="28.15" text-anchor="middle" font-size="9" font-weight="700" fill="var(--ink)">total</text><rect x="92" y="40" width="76" height="22" rx="3" fill="var(--sunk)" stroke="var(--line)" opacity="1"/><text x="130.0" y="54.15" text-anchor="middle" font-size="9" fill="var(--ink)">2535</text><text x="130" y="78" text-anchor="middle" font-size="8.5" fill="var(--muted)">Double</text><rect x="174" y="14" width="76" height="22" rx="3" fill="var(--excel-soft)" stroke="var(--line)" opacity="1"/><text x="212.0" y="28.15" text-anchor="middle" font-size="9" font-weight="700" fill="var(--ink)">lastRow</text><rect x="174" y="40" width="76" height="22" rx="3" fill="var(--sunk)" stroke="var(--line)" opacity="1"/><text x="212.0" y="54.15" text-anchor="middle" font-size="9" fill="var(--ink)">13</text><text x="212" y="78" text-anchor="middle" font-size="8.5" fill="var(--muted)">Long</text><rect x="256" y="14" width="76" height="22" rx="3" fill="var(--excel-soft)" stroke="var(--line)" opacity="1"/><text x="294.0" y="28.15" text-anchor="middle" font-size="9" font-weight="700" fill="var(--ink)">isDone</text><rect x="256" y="40" width="76" height="22" rx="3" fill="var(--sunk)" stroke="var(--line)" opacity="1"/><text x="294.0" y="54.15" text-anchor="middle" font-size="9" fill="var(--ink)">True</text><text x="294" y="78" text-anchor="middle" font-size="8.5" fill="var(--muted)">Boolean</text><text x="170" y="98" text-anchor="middle" font-size="8.5" fill="var(--muted)">name · value · type</text></g></svg>
<div class="tbl-wrap"><table class="data"><thead><tr><th>Type</th><th>Holds</th><th>Example</th></tr></thead><tbody>
<tr><td>String</td><td>text</td><td>"Chisinau"</td></tr><tr><td>Long</td><td>whole numbers (to about 2.1 billion)</td><td>row numbers, counts</td></tr>
<tr><td>Double</td><td>decimals</td><td>211.25</td></tr><tr><td>Currency</td><td>money, exact to 4 decimals</td><td>2535.40</td></tr>
<tr><td>Date</td><td>a date and time</td><td>#10/31/2026#</td></tr><tr><td>Boolean</td><td>True or False</td><td>isDone</td></tr>
<tr><td>Variant</td><td>anything (slower, hides mistakes)</td><td>a cell value of unknown type</td></tr></tbody></table></div>
<p><b>Option Explicit</b> at the top of every module forces you to declare every variable. A typo like <code>totl</code> then gives an error instead of silently creating a new, empty variable. Turn it on for every new module: Tools › Options › Require Variable Declaration.</p>
<p><b>Use Long, not Integer,</b> for rows: Integer stops at 32,767 and a sheet can have a million rows.</p>
<p><b>Objects</b> are stored with <b>Set</b>: <code>Dim ws As Worksheet</code>, then <code>Set ws = Worksheets("Orders")</code>. After that, <code>ws.Range("E2")</code> is shorter and clearer.</p>
<p><b>Excel functions in VBA:</b> <code>WorksheetFunction.Sum</code>, <code>.CountIf</code>, <code>.SumIfs</code>, <code>.Max</code> use the same functions as the sheet.</p>`,
      syntax: `Option Explicit           (top of every module)
Dim name As String / Long / Double / Date / Boolean
name = value
Dim ws As Worksheet
Set ws = Worksheets("Orders")   objects need Set
WorksheetFunction.Sum(ws.Range("E2:E13"))
Long for rows, not Integer`,
      tryq: { q: "total = WorksheetFunction.SumIfs(ws.Range(\"E2:E13\"), ws.Range(\"C2:C13\"), \"Balti\"). What is total?", a: 520, tol: 0.01, e: "The same SUMIFS as on the sheet: Balti revenue is 520." },
      quiz: [
          { q: "Which type for a row number on a big sheet?", o: ["Long", "Integer", "String", "Boolean"], a: 0, e: "Integer stops at 32,767." },
          { q: "What does Option Explicit do?", o: ["Forces every variable to be declared", "Makes macros faster", "Turns on comments", "Protects the sheet"], a: 0, e: "Typos become errors instead of new empty variables." },
          { q: "Assigning a worksheet to a variable needs…", o: ["Set ws = Worksheets(\"Orders\")", "ws = Worksheets(\"Orders\")", "Let ws = \"Orders\"", "Dim ws = Orders"], a: 0, e: "Objects are assigned with Set." },
          { q: "Which line declares a variable for text?", code: ["Dim total As Double", "\nDim city As String", "\nDim n As Long"], a: 1, e: "String holds text." },
          { q: "A variable declared without a type is a…", o: ["Variant", "String", "Long", "Error"], a: 0, e: "Variant can hold anything but is slower and hides mistakes." }
        ]
    },
    'vba-if': {
      body: `<p><b>If … Then … Else</b> runs different lines depending on a test, like IF in a formula, but it can do any number of actions:</p>
<pre class="code">If ws.Cells(2, 5).Value &gt;= 300 Then
    ws.Cells(2, 7).Value = "Large"
    ws.Cells(2, 7).Font.Bold = True
ElseIf ws.Cells(2, 5).Value &gt;= 100 Then
    ws.Cells(2, 7).Value = "Medium"
Else
    ws.Cells(2, 7).Value = "Small"
End If</pre>
<svg viewBox="0 0 340 110" role="img" aria-label="If chooses a label: 300 or more is Large, 100 or more is Medium, otherwise Small" style="width:100%;max-width:440px;display:block;margin:12px auto;font-family:inherit"><g font-size="10" fill="var(--ink)"><rect x="10" y="40" width="70" height="28" rx="3" fill="var(--sunk)" stroke="var(--line)" opacity="1"/><text x="45.0" y="57.15" text-anchor="middle" font-size="9" font-weight="700" fill="var(--ink)">amount</text><line x1="82" y1="54" x2="108" y2="22" stroke="var(--excel)" stroke-width="1.4"/><polygon points="108,22 106.6,27.8 102.6,24.5" fill="var(--excel)"/><line x1="82" y1="54" x2="108" y2="54" stroke="var(--excel)" stroke-width="1.4"/><polygon points="108,54 102.6,56.6 102.6,51.4" fill="var(--excel)"/><line x1="82" y1="54" x2="108" y2="88" stroke="var(--excel)" stroke-width="1.4"/><polygon points="108,88 102.6,85.3 106.8,82.1" fill="var(--excel)"/><rect x="110" y="10" width="90" height="24" rx="3" fill="var(--excel-soft)" stroke="var(--line)" opacity="1"/><text x="155.0" y="25.15" text-anchor="middle" font-size="9" fill="var(--ink)">>= 300</text><rect x="110" y="42" width="90" height="24" rx="3" fill="var(--excel-soft)" stroke="var(--line)" opacity="1"/><text x="155.0" y="57.15" text-anchor="middle" font-size="9" fill="var(--ink)">>= 100</text><rect x="110" y="76" width="90" height="24" rx="3" fill="var(--excel-soft)" stroke="var(--line)" opacity="1"/><text x="155.0" y="91.15" text-anchor="middle" font-size="9" fill="var(--ink)">Else</text><line x1="202" y1="22" x2="228" y2="22" stroke="var(--excel)" stroke-width="1.4"/><polygon points="228,22 222.6,24.6 222.6,19.4" fill="var(--excel)"/><rect x="230" y="10" width="90" height="24" rx="3" fill="var(--sql-soft)" stroke="var(--line)" opacity="1"/><text x="275.0" y="25.15" text-anchor="middle" font-size="9" font-weight="700" fill="var(--ink)">Large</text><line x1="202" y1="54" x2="228" y2="54" stroke="var(--excel)" stroke-width="1.4"/><polygon points="228,54 222.6,56.6 222.6,51.4" fill="var(--excel)"/><rect x="230" y="42" width="90" height="24" rx="3" fill="var(--sql-soft)" stroke="var(--line)" opacity="1"/><text x="275.0" y="57.15" text-anchor="middle" font-size="9" font-weight="700" fill="var(--ink)">Medium</text><line x1="202" y1="88" x2="228" y2="88" stroke="var(--excel)" stroke-width="1.4"/><polygon points="228,88 222.6,90.6 222.6,85.4" fill="var(--excel)"/><rect x="230" y="76" width="90" height="24" rx="3" fill="var(--sql-soft)" stroke="var(--line)" opacity="1"/><text x="275.0" y="91.15" text-anchor="middle" font-size="9" font-weight="700" fill="var(--ink)">Small</text></g></svg>
<p><b>Comparisons:</b> <code>=</code>, <code>&lt;&gt;</code>, <code>&gt;</code>, <code>&lt;</code>, <code>&gt;=</code>, <code>&lt;=</code>. Combine them with <code>And</code>, <code>Or</code>, <code>Not</code>: <code>If city = "Balti" And amount &gt; 300 Then</code>.</p>
<p><b>Text comparisons are case-sensitive</b> in VBA, unlike Excel formulas: "balti" = "Balti" is False. Compare <code>LCase(city) = "balti"</code>, or put <code>Option Compare Text</code> at the top of the module.</p>
<p><b>One-line If</b> for short actions: <code>If total = 0 Then Exit Sub</code> stops the macro early.</p>
<p><b>Select Case</b> is cleaner when one value is checked against many options:</p>
<pre class="code">Select Case ws.Cells(2, 6).Value
    Case "Delivered":            ws.Cells(2, 8).Value = "OK"
    Case "Returned", "Cancelled": ws.Cells(2, 8).Value = "Lost"
    Case Else:                   ws.Cells(2, 8).Value = "Check"
End Select</pre>`,
      syntax: `If test Then … ElseIf test Then … Else … End If
If total = 0 Then Exit Sub        one line
And, Or, Not
Text: case-sensitive → LCase(x) = "balti"
Select Case value
    Case "A", "B": …
    Case Else: …
End Select`,
      tryq: { q: "The Select Case above runs for every order. How many orders get \"Lost\"?", a: 3, tol: 0.01, e: "Two returned (1003, 1009) and one cancelled (1005)." },
      quiz: [
          { q: "In VBA, \"balti\" = \"Balti\" is…", o: ["False (case-sensitive)", "True", "An error", "Null"], a: 0, e: "Unlike Excel formulas, VBA compares exact case by default." },
          { q: "Every If block that spans lines must end with…", o: ["End If", "Next", "Loop", "End Sub"], a: 0, e: "End If closes the block." },
          { q: "Which is best for checking one status against five possible values?", o: ["Select Case", "Five separate Subs", "A For loop", "Debug.Print"], a: 0, e: "Select Case lists the options cleanly." },
          { q: "Which line runs when no other test is true?", code: ["If amount >= 300 Then", "\n    label = \"Large\"", "\nElse", "\n    label = \"Small\"", "\nEnd If"], a: 2, e: "The Else branch handles everything else." },
          { q: "If total = 0 Then Exit Sub…", o: ["Stops the macro early when total is 0", "Deletes total", "Loops forever", "Shows an error"], a: 0, e: "A one-line guard clause." }
        ]
    },
    'vba-loops': {
      body: `<p>The real power of VBA is doing the same thing for <b>every row</b>. A <b>loop</b> repeats lines.</p>
<p><b>For … Next</b> counts with a number. Here <code>i</code> goes from 2 to 13, one row at a time:</p>
<pre class="code">Dim i As Long
For i = 2 To 13
    If ws.Cells(i, 6).Value &lt;&gt; "Delivered" Then
        ws.Rows(i).Interior.Color = RGB(255, 230, 230)
    End If
Next i</pre>
<svg viewBox="0 0 340 110" role="img" aria-label="A loop colours every row that is not Delivered" style="width:100%;max-width:460px;display:block;margin:12px auto;font-family:inherit"><g font-size="10" fill="var(--ink)"><text x="85" y="14" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--ink)">Before</text><text x="260" y="14" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--excel)">After</text><rect x="10.0" y="22" width="75.0" height="16" rx="3" fill="var(--sunk)" stroke="var(--line)" opacity="1"/><text x="47.5" y="32.8" text-anchor="middle" font-size="8" font-weight="700" fill="var(--ink)">ID</text><rect x="85.0" y="22" width="75.0" height="16" rx="3" fill="var(--sunk)" stroke="var(--line)" opacity="1"/><text x="122.5" y="32.8" text-anchor="middle" font-size="8" font-weight="700" fill="var(--ink)">Status</text><rect x="10.0" y="38" width="75.0" height="16" rx="3" fill="none" stroke="var(--line)" opacity="1"/><text x="47.5" y="48.8" text-anchor="middle" font-size="8" fill="var(--ink)">1002</text><rect x="85.0" y="38" width="75.0" height="16" rx="3" fill="none" stroke="var(--line)" opacity="1"/><text x="122.5" y="48.8" text-anchor="middle" font-size="8" fill="var(--ink)">Delivered</text><rect x="10.0" y="54" width="75.0" height="16" rx="3" fill="none" stroke="var(--line)" opacity="1"/><text x="47.5" y="64.8" text-anchor="middle" font-size="8" fill="var(--ink)">1003</text><rect x="85.0" y="54" width="75.0" height="16" rx="3" fill="none" stroke="var(--line)" opacity="1"/><text x="122.5" y="64.8" text-anchor="middle" font-size="8" fill="var(--ink)">Returned</text><rect x="10.0" y="70" width="75.0" height="16" rx="3" fill="none" stroke="var(--line)" opacity="1"/><text x="47.5" y="80.8" text-anchor="middle" font-size="8" fill="var(--ink)">1004</text><rect x="85.0" y="70" width="75.0" height="16" rx="3" fill="none" stroke="var(--line)" opacity="1"/><text x="122.5" y="80.8" text-anchor="middle" font-size="8" fill="var(--ink)">Delivered</text><rect x="10.0" y="86" width="75.0" height="16" rx="3" fill="none" stroke="var(--line)" opacity="1"/><text x="47.5" y="96.8" text-anchor="middle" font-size="8" fill="var(--ink)">1005</text><rect x="85.0" y="86" width="75.0" height="16" rx="3" fill="none" stroke="var(--line)" opacity="1"/><text x="122.5" y="96.8" text-anchor="middle" font-size="8" fill="var(--ink)">Cancelled</text><rect x="185.0" y="22" width="75.0" height="16" rx="3" fill="var(--sunk)" stroke="var(--line)" opacity="1"/><text x="222.5" y="32.8" text-anchor="middle" font-size="8" font-weight="700" fill="var(--ink)">ID</text><rect x="260.0" y="22" width="75.0" height="16" rx="3" fill="var(--sunk)" stroke="var(--line)" opacity="1"/><text x="297.5" y="32.8" text-anchor="middle" font-size="8" font-weight="700" fill="var(--ink)">Status</text><rect x="185.0" y="38" width="75.0" height="16" rx="3" fill="var(--excel-soft)" stroke="var(--line)" opacity="1"/><text x="222.5" y="48.8" text-anchor="middle" font-size="8" fill="var(--ink)">1002</text><rect x="260.0" y="38" width="75.0" height="16" rx="3" fill="var(--excel-soft)" stroke="var(--line)" opacity="1"/><text x="297.5" y="48.8" text-anchor="middle" font-size="8" fill="var(--ink)">Delivered</text><rect x="185.0" y="54" width="75.0" height="16" rx="3" fill="var(--excel-soft)" stroke="var(--line)" opacity="1"/><text x="222.5" y="64.8" text-anchor="middle" font-size="8" fill="var(--ink)">1003</text><rect x="260.0" y="54" width="75.0" height="16" rx="3" fill="var(--excel-soft)" stroke="var(--line)" opacity="1"/><text x="297.5" y="64.8" text-anchor="middle" font-size="8" fill="var(--ink)">Returned ●</text><rect x="185.0" y="70" width="75.0" height="16" rx="3" fill="var(--excel-soft)" stroke="var(--line)" opacity="1"/><text x="222.5" y="80.8" text-anchor="middle" font-size="8" fill="var(--ink)">1004</text><rect x="260.0" y="70" width="75.0" height="16" rx="3" fill="var(--excel-soft)" stroke="var(--line)" opacity="1"/><text x="297.5" y="80.8" text-anchor="middle" font-size="8" fill="var(--ink)">Delivered</text><rect x="185.0" y="86" width="75.0" height="16" rx="3" fill="var(--excel-soft)" stroke="var(--line)" opacity="1"/><text x="222.5" y="96.8" text-anchor="middle" font-size="8" fill="var(--ink)">1005</text><rect x="260.0" y="86" width="75.0" height="16" rx="3" fill="var(--excel-soft)" stroke="var(--line)" opacity="1"/><text x="297.5" y="96.8" text-anchor="middle" font-size="8" fill="var(--ink)">Cancelled ●</text><line x1="162" y1="58.666666666666664" x2="183" y2="58.666666666666664" stroke="var(--excel)" stroke-width="1.4"/><polygon points="183,58.666666666666664 177.6,61.3 177.6,56.1" fill="var(--excel)"/></g></svg>
<p><b>Step:</b> <code>For i = 13 To 2 Step -1</code> counts backwards. You need this when <b>deleting rows</b>: deleting row 5 moves row 6 up to 5, so a forward loop would skip it.</p>
<p><b>For Each</b> goes through every item of a collection, without numbers:</p>
<pre class="code">Dim c As Range
For Each c In ws.Range("C2:C13")
    c.Value = Trim(c.Value)
Next c</pre>
<p>It also works over sheets: <code>For Each sh In ThisWorkbook.Worksheets</code>.</p>
<p><b>Do While … Loop</b> repeats as long as a test is true, when you do not know the count: <code>Do While ws.Cells(i, 1).Value &lt;&gt; "" … i = i + 1 … Loop</code>. Make sure something changes inside, or it never ends (see the Bonus traps). <b>Exit For</b> and <b>Exit Do</b> leave a loop early.</p>`,
      syntax: `For i = 2 To lastRow … Next i
For i = lastRow To 2 Step -1   (when deleting rows)
For Each c In ws.Range("C2:C13") … Next c
For Each sh In ThisWorkbook.Worksheets … Next sh
Do While test … Loop   (change something inside!)
Exit For · Exit Do`,
      tryq: { q: "For i = 2 To 13, the loop adds Cells(i, 5) to total only when Cells(i, 4) = \"Home\". What is total at the end?", a: 330, tol: 0.01, e: "Home orders: 85 + 150 + 95 = 330." },
      quiz: [
          { q: "For i = 2 To 13 runs the inside lines how many times?", o: ["12", "13", "11", "2"], a: 0, e: "2, 3, …, 13: twelve values." },
          { q: "Why loop backwards (Step -1) when deleting rows?", o: ["Deleting moves the rows below up, so a forward loop skips rows", "It is faster", "Excel requires it", "To sort the data"], a: 0, e: "Going from the bottom keeps the remaining row numbers stable." },
          { q: "For Each c In ws.Range(\"C2:C13\") gives c…", o: ["Each cell in turn", "Each row number", "The whole range at once", "Each sheet"], a: 0, e: "c is one cell per pass." },
          { q: "Which line moves the loop to the next value?", code: ["For i = 2 To 13", "\n    total = total + ws.Cells(i, 5).Value", "\nNext i"], a: 2, e: "Next i adds 1 and goes back to the top." },
          { q: "A Do While loop never changes i. It will…", o: ["Run forever", "Stop after 100 rounds", "Skip", "Run once"], a: 0, e: "Something inside must make the test false." }
        ]
    },
    'vba-lastrow': {
      body: `<p>Recorded macros use fixed ranges like E2:E13. Next month there are 500 rows and the macro handles only 12. The fix is to <b>find the last row</b> each time the macro runs:</p>
<pre class="code">Dim lastRow As Long
lastRow = ws.Cells(ws.Rows.Count, "A").End(xlUp).Row</pre>
<p>Read it from the inside: <code>ws.Rows.Count</code> is the last row of the sheet (1,048,576). <code>Cells(…, "A")</code> is the bottom cell of column A. <code>.End(xlUp)</code> jumps up to the first filled cell, like pressing Ctrl+↑. <code>.Row</code> gives its row number: 13 for Hristalic Corporation's October orders.</p>
<svg viewBox="0 0 340 132" role="img" aria-label="End(xlUp) starts at the last row of the sheet and jumps up to the last filled cell, row 13" style="width:100%;max-width:440px;display:block;margin:12px auto;font-family:inherit"><g font-size="10" fill="var(--ink)"><rect x="44" y="8" width="40" height="17" rx="3" fill="var(--sunk)" stroke="var(--line)" opacity="1"/><text x="64.0" y="19.3" text-anchor="middle" font-size="8" fill="var(--muted)">12</text><rect x="84" y="8" width="70" height="17" rx="3" fill="var(--excel-soft)" stroke="var(--line)" opacity="1"/><text x="119.0" y="19.3" text-anchor="middle" font-size="8" fill="var(--ink)">1011</text><rect x="44" y="25" width="40" height="17" rx="3" fill="var(--sunk)" stroke="var(--line)" opacity="1"/><text x="64.0" y="36.3" text-anchor="middle" font-size="8" fill="var(--muted)">13</text><rect x="84" y="25" width="70" height="17" rx="3" fill="var(--excel-soft)" stroke="var(--line)" opacity="1"/><text x="119.0" y="36.3" text-anchor="middle" font-size="8" font-weight="700" fill="var(--ink)">1012</text><rect x="44" y="42" width="40" height="17" rx="3" fill="var(--sunk)" stroke="var(--line)" opacity="1"/><text x="64.0" y="53.3" text-anchor="middle" font-size="8" fill="var(--muted)">14</text><rect x="84" y="42" width="70" height="17" rx="3" fill="none" stroke="var(--line)" opacity="1"/><rect x="44" y="59" width="40" height="17" rx="3" fill="var(--sunk)" stroke="var(--line)" opacity="1"/><text x="64.0" y="70.3" text-anchor="middle" font-size="8" fill="var(--muted)">15</text><rect x="84" y="59" width="70" height="17" rx="3" fill="none" stroke="var(--line)" opacity="1"/><rect x="44" y="76" width="40" height="17" rx="3" fill="var(--sunk)" stroke="var(--line)" opacity="1"/><text x="64.0" y="87.3" text-anchor="middle" font-size="8" fill="var(--muted)">…</text><rect x="84" y="76" width="70" height="17" rx="3" fill="none" stroke="var(--line)" opacity="1"/><rect x="44" y="93" width="40" height="17" rx="3" fill="var(--sunk)" stroke="var(--line)" opacity="1"/><text x="64.0" y="104.3" text-anchor="middle" font-size="8" fill="var(--muted)">1048576</text><rect x="84" y="93" width="70" height="17" rx="3" fill="none" stroke="var(--line)" opacity="1"/><line x1="170" y1="105" x2="170" y2="34" stroke="var(--excel)" stroke-width="1.6"/><polygon points="170,34 172.6,39.4 167.4,39.4" fill="var(--excel)"/><text x="180" y="72" text-anchor="start" font-size="9" font-weight="700" fill="var(--excel)">End(xlUp)</text><text x="180" y="86" text-anchor="start" font-size="8.5" fill="var(--muted)">like Ctrl+↑</text><text x="180" y="30" text-anchor="start" font-size="9" font-weight="700" fill="var(--ink)">stops at row 13</text></g></svg>
<p><b>Use it everywhere:</b></p>
<pre class="code">For i = 2 To lastRow
    ...
Next i

ws.Range("E2:E" &amp; lastRow).NumberFormat = "#,##0.00"</pre>
<p><b>Pick a column that is always filled</b>, like the ID. If the last row has an empty ID, End(xlUp) stops too early.</p>
<p><b>Other ways:</b> <code>ws.UsedRange.Rows.Count</code> (can include old formatted rows), <code>ws.Range("A1").CurrentRegion</code> (the block around A1, stops at blank rows), or best of all, an Excel Table: <code>ws.ListObjects("Orders").DataBodyRange</code> is exactly the data rows.</p>
<p><b>Last column</b> works the same way to the left: <code>ws.Cells(1, ws.Columns.Count).End(xlToLeft).Column</code>.</p>`,
      syntax: `lastRow = ws.Cells(ws.Rows.Count, "A").End(xlUp).Row
lastCol = ws.Cells(1, ws.Columns.Count).End(xlToLeft).Column
ws.Range("E2:E" & lastRow)
For i = 2 To lastRow
Table: ws.ListObjects("Orders").DataBodyRange`,
      tryq: { q: "Column A of the Raw sheet has a header in row 1 and 10 data rows with no gaps. What does Cells(Rows.Count, \"A\").End(xlUp).Row return?", a: 11, tol: 0.01, e: "Header in row 1, data in rows 2 to 11: the last filled row is 11." },
      quiz: [
          { q: "End(xlUp) is like pressing…", o: ["Ctrl+↑", "Ctrl+Home", "F5", "Ctrl+End"], a: 0, e: "It jumps to the next filled cell upwards." },
          { q: "Why start from the bottom of the sheet and go up?", o: ["So gaps inside the data do not stop it early", "It is the only way", "To sort", "To skip the header"], a: 0, e: "Going down from the top would stop at the first blank cell." },
          { q: "The ID column has an empty cell in the very last data row. lastRow will be…", o: ["One row too small", "Correct", "Zero", "An error"], a: 0, e: "Choose a column that is always filled." },
          { q: "Which part turns the last cell into a number?", code: ["ws.Cells(ws.Rows.Count, \"A\")", ".End(xlUp)", ".Row"], a: 2, e: ".Row returns the row number." },
          { q: "Format all amounts whatever the size:", o: ["ws.Range(\"E2:E\" & lastRow).NumberFormat = \"#,##0.00\"", "ws.Range(\"E2:E13\").NumberFormat = \"#,##0.00\"", "ws.Range(\"E\").Format", "Columns(5).Bold"], a: 0, e: "Build the address with lastRow." }
        ]
    },
    'vba-msgbox': {
      body: `<p>Macros often need to tell the user something or ask for input.</p>
<p><b>MsgBox</b> shows a message: <code>MsgBox "Report created: " &amp; lastRow - 1 &amp; " orders"</code>.</p>
<p><b>Asking Yes or No:</b> MsgBox returns which button was clicked:</p>
<pre class="code">If MsgBox("Delete all cancelled orders?", vbYesNo + vbQuestion, "Please confirm") = vbNo Then
    Exit Sub
End If</pre>
<svg viewBox="0 0 340 104" role="img" aria-label="A Yes or No message box: No stops the macro with Exit Sub, Yes continues" style="width:100%;max-width:440px;display:block;margin:12px auto;font-family:inherit"><g font-size="10" fill="var(--ink)"><rect x="20" y="8" width="180" height="88" rx="3" fill="var(--sunk)" stroke="var(--line)" opacity="1"/><text x="110" y="24" text-anchor="middle" font-size="9" font-weight="700" fill="var(--ink)">Please confirm</text><text x="110" y="48" text-anchor="middle" font-size="8.5" fill="var(--ink)">Delete all cancelled orders?</text><rect x="46" y="64" width="56" height="20" rx="3" fill="var(--excel-soft)" stroke="var(--line)" opacity="1"/><text x="74.0" y="76.975" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--ink)">Yes</text><rect x="118" y="64" width="56" height="20" rx="3" fill="none" stroke="var(--line)" opacity="1"/><text x="146.0" y="76.975" text-anchor="middle" font-size="8.5" fill="var(--ink)">No</text><line x1="202" y1="30" x2="236" y2="30" stroke="var(--excel)" stroke-width="1.4"/><polygon points="236,30 230.6,32.6 230.6,27.4" fill="var(--excel)"/><rect x="238" y="18" width="92" height="24" rx="3" fill="var(--excel-soft)" stroke="var(--line)" opacity="1"/><text x="284.0" y="32.975" text-anchor="middle" font-size="8.5" fill="var(--ink)">Yes: continue</text><line x1="202" y1="74" x2="236" y2="74" stroke="var(--excel)" stroke-width="1.4"/><polygon points="236,74 230.6,76.6 230.6,71.4" fill="var(--excel)"/><rect x="238" y="62" width="92" height="24" rx="3" fill="var(--sql-soft)" stroke="var(--line)" opacity="1"/><text x="284.0" y="76.975" text-anchor="middle" font-size="8.5" fill="var(--ink)">No: Exit Sub</text></g></svg>
<p>Always confirm before something that cannot be undone (lesson on traps: macros have no Undo).</p>
<p><b>InputBox</b> asks for a value and returns it as text:</p>
<pre class="code">Dim m As String
m = InputBox("Which month? (1-12)", "Monthly report", Month(Date))
If m = "" Then Exit Sub            ' user pressed Cancel
If Not IsNumeric(m) Then
    MsgBox "Please type a number from 1 to 12.", vbExclamation
    Exit Sub
End If</pre>
<p><b>Check every input.</b> Users type "Oct", "10 ", or nothing. Test for empty (Cancel), for the right type with <code>IsNumeric</code> or <code>IsDate</code>, and for a sensible range.</p>
<p><b>Application.InputBox</b> with Type:=8 lets the user select a range with the mouse: <code>Set r = Application.InputBox("Select the amounts", Type:=8)</code>.</p>
<p><b>Do not overuse pop-ups.</b> A macro that shows ten messages trains people to click OK without reading. For progress, write to the status bar: <code>Application.StatusBar = "Processing row " &amp; i</code>, and reset it with <code>= False</code> at the end.</p>`,
      syntax: `MsgBox "text"
If MsgBox("Sure?", vbYesNo + vbQuestion) = vbNo Then Exit Sub
x = InputBox("Prompt", "Title", default)
If x = "" Then Exit Sub        Cancel
IsNumeric(x) · IsDate(x)
Application.StatusBar = "…"   then = False`,
      tryq: { q: "An InputBox asks for a month. The user types \"10 \" (with a space) and the code does m = Trim(m) and then CLng(m). What number does it get?", a: 10, tol: 0.01, e: "Trim removes the space; CLng turns \"10\" into the number 10." },
      quiz: [
          { q: "The user clicks Cancel on an InputBox. It returns…", o: ["An empty text \"\"", "0", "False", "An error"], a: 0, e: "Check If x = \"\" Then Exit Sub." },
          { q: "Which shows Yes and No buttons?", o: ["MsgBox(text, vbYesNo)", "MsgBox(text)", "InputBox(text)", "Debug.Print"], a: 0, e: "vbYesNo sets the buttons." },
          { q: "Why confirm before deleting rows in a macro?", o: ["Macro changes cannot be undone with Ctrl+Z", "Excel requires it", "It is faster", "To log the user"], a: 0, e: "There is no Undo after a macro." },
          { q: "Which line handles Cancel?", code: ["m = InputBox(\"Which month?\")", "\nIf m = \"\" Then Exit Sub", "\nMsgBox \"Month \" & m"], a: 1, e: "An empty answer means Cancel or nothing typed." },
          { q: "For progress during a long loop, prefer…", o: ["Application.StatusBar", "A MsgBox on every row", "An InputBox", "Debug.Print only"], a: 0, e: "The status bar does not stop the macro." }
        ]
    },
    'vba-sheets': {
      body: `<p>Many report macros create, copy or delete <b>sheets</b> and open other <b>workbooks</b>. The commands are short; the care is in pointing to the right one.</p>
<p><b>ThisWorkbook vs ActiveWorkbook:</b> <code>ThisWorkbook</code> is the file that holds the code. <code>ActiveWorkbook</code> is whatever file is in front, which changes when the macro opens another file. Use ThisWorkbook for your own sheets.</p>
<pre class="code">Dim ws As Worksheet
Set ws = ThisWorkbook.Worksheets.Add(After:=ThisWorkbook.Worksheets(ThisWorkbook.Worksheets.Count))
ws.Name = "Balti"                       ' rename (max 31 characters, no / \\ ? * [ ] :)

ThisWorkbook.Worksheets("Template").Copy After:=ws   ' copy a sheet
Application.DisplayAlerts = False
ThisWorkbook.Worksheets("Old").Delete   ' no "Are you sure?" pop-up
Application.DisplayAlerts = True</pre>
<p><b>One sheet per city</b> is a classic job. Loop over the cities, add a sheet, copy that city's rows:</p>
<svg viewBox="0 0 340 66" role="img" aria-label="One Orders sheet is split into one sheet per city" style="width:100%;max-width:440px;display:block;margin:12px auto;font-family:inherit"><g font-size="10" fill="var(--ink)"><rect x="5.0" y="14" width="56.4" height="30" rx="3" fill="var(--excel-soft)" stroke="var(--line)" opacity="1"/><text x="33.2" y="31.975" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--ink)">Orders</text><text x="33.2" y="58" text-anchor="middle" font-size="8" fill="var(--muted)">all 12 rows</text><line x1="62.4" y1="29" x2="72.4" y2="29" stroke="var(--excel)" stroke-width="1.2"/><polygon points="72.4,29 67.0,31.6 67.0,26.4" fill="var(--excel)"/><rect x="73.4" y="14" width="56.4" height="30" rx="3" fill="var(--sql-soft)" stroke="var(--line)" opacity="1"/><text x="101.60000000000001" y="31.975" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--ink)">Chisinau</text><text x="101.60000000000001" y="58" text-anchor="middle" font-size="8" fill="var(--muted)">5 rows</text><line x1="130.8" y1="29" x2="140.8" y2="29" stroke="var(--excel)" stroke-width="1.2"/><polygon points="140.8,29 135.4,31.6 135.4,26.4" fill="var(--excel)"/><rect x="141.8" y="14" width="56.4" height="30" rx="3" fill="var(--excel-soft)" stroke="var(--line)" opacity="1"/><text x="170.0" y="31.975" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--ink)">Balti</text><text x="170.0" y="58" text-anchor="middle" font-size="8" fill="var(--muted)">3 rows</text><line x1="199.20000000000002" y1="29" x2="209.20000000000002" y2="29" stroke="var(--excel)" stroke-width="1.2"/><polygon points="209.20000000000002,29 203.8,31.6 203.8,26.4" fill="var(--excel)"/><rect x="210.20000000000002" y="14" width="56.4" height="30" rx="3" fill="var(--sql-soft)" stroke="var(--line)" opacity="1"/><text x="238.4" y="31.975" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--ink)">Cahul</text><text x="238.4" y="58" text-anchor="middle" font-size="8" fill="var(--muted)">2 rows</text><line x1="267.6" y1="29" x2="277.6" y2="29" stroke="var(--excel)" stroke-width="1.2"/><polygon points="277.6,29 272.2,31.6 272.2,26.4" fill="var(--excel)"/><rect x="278.6" y="14" width="56.4" height="30" rx="3" fill="var(--excel-soft)" stroke="var(--line)" opacity="1"/><text x="306.8" y="31.975" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--ink)">Orhei</text><text x="306.8" y="58" text-anchor="middle" font-size="8" fill="var(--muted)">2 rows</text></g></svg>
<p><b>Does the sheet exist?</b> Adding a sheet with a name that already exists is an error. A small helper checks first:</p>
<pre class="code">Function SheetExists(name As String) As Boolean
    Dim sh As Worksheet
    For Each sh In ThisWorkbook.Worksheets
        If sh.Name = name Then SheetExists = True: Exit Function
    Next sh
End Function</pre>
<p><b>Another workbook:</b> open it into a variable, use it, close it without saving:</p>
<pre class="code">Dim wb As Workbook
Set wb = Workbooks.Open("C:\\Reports\\november_export.xlsx", ReadOnly:=True)
wb.Worksheets(1).Range("A1").CurrentRegion.Copy ThisWorkbook.Worksheets("Import").Range("A1")
wb.Close SaveChanges:=False</pre>
<p><b>Copy without the clipboard:</b> <code>source.Copy destination</code> in one line is faster and safer than Copy then Paste. To copy only values: <code>dest.Value = source.Value</code> (both ranges the same size).</p>`,
      syntax: `ThisWorkbook   the file with the code   ActiveWorkbook   the file in front
Set ws = ThisWorkbook.Worksheets.Add(After:=…)
ws.Name = "Balti"
sh.Copy After:=ws
Application.DisplayAlerts = False … .Delete … = True
Set wb = Workbooks.Open(path, ReadOnly:=True) … wb.Close SaveChanges:=False
source.Copy destination     dest.Value = source.Value`,
      tryq: { q: "The macro adds one sheet per distinct city in Orders, plus one Summary sheet. The workbook had 4 sheets before. How many sheets does it have after?", a: 9, tol: 0.01, e: "4 cities (Chisinau, Balti, Cahul, Orhei) + Summary = 5 new sheets; 4 + 5 = 9." },
      quiz: [
          { q: "The macro opens another file, then uses ActiveWorkbook.Worksheets(\"Orders\"). What happens?", o: ["It looks in the opened file, not in the macro's file", "It always uses the macro's file", "It opens a third file", "Nothing"], a: 0, e: "Use ThisWorkbook for your own sheets." },
          { q: "Why set Application.DisplayAlerts = False before deleting a sheet?", o: ["To skip the confirmation pop-up", "To make the sheet hidden", "To undo later", "To save the file"], a: 0, e: "Turn it back on right after." },
          { q: "Adding a sheet called \"Balti\" when one already exists…", o: ["Gives an error", "Replaces it", "Adds \"Balti (2)\" silently", "Does nothing"], a: 0, e: "Check with a helper first." },
          { q: "Which line copies values only?", code: ["src.Copy dest", "\ndest.Value = src.Value", "\nsrc.Select"], a: 1, e: "Value to Value skips formats and formulas." },
          { q: "When you only read data from another file, open it…", o: ["ReadOnly:=True and close with SaveChanges:=False", "And save it at the end", "As the active workbook forever", "With DisplayAlerts off"], a: 0, e: "You never change the source by accident." }
        ]
    },
    'vba-clean': {
      body: `<p>Power Query is usually the best tool for repeated cleaning. VBA is useful when the cleaning is part of a bigger macro, or the file arrives in a shape Power Query cannot easily read.</p>
<p><b>Text functions</b> work like the sheet ones: <code>Trim</code>, <code>UCase</code>, <code>LCase</code>, <code>Replace(text, "€", "")</code>, <code>Left</code>, <code>Mid</code>, <code>InStr</code> (position of a text, 0 if not found), <code>StrConv(x, vbProperCase)</code> for "Name Case".</p>
<pre class="code">For i = 2 To lastRow
    ws.Cells(i, 4).Value = UCase(Trim(ws.Cells(i, 4).Value))      ' "c01 " → "C01"
    v = Replace(Replace(ws.Cells(i, 5).Value, "€", ""), " EUR", "")
    If IsNumeric(v) Then ws.Cells(i, 5).Value = CDbl(v) Else ws.Cells(i, 8).Value = "check amount"
Next i</pre>
<p><b>Split</b> cuts a text into pieces: <code>parts = Split("Chisinau|Electronics", "|")</code> gives parts(0) = "Chisinau" and parts(1) = "Electronics" (counting starts at 0).</p>
<p><b>Deleting rows: always from the bottom up.</b></p>
<pre class="code">For i = lastRow To 2 Step -1
    If ws.Cells(i, 6).Value = "Cancelled" Or ws.Cells(i, 4).Value = "" Then ws.Rows(i).Delete
Next i</pre>
<svg viewBox="0 0 340 110" role="img" aria-label="Cleaning: trimmed upper-case IDs, numbers from text, cancelled and empty rows deleted" style="width:100%;max-width:460px;display:block;margin:12px auto;font-family:inherit"><g font-size="10" fill="var(--ink)"><text x="85" y="14" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--ink)">Before</text><text x="260" y="14" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--excel)">After</text><rect x="10.0" y="22" width="50.0" height="16" rx="3" fill="var(--sunk)" stroke="var(--line)" opacity="1"/><text x="35.0" y="32.8" text-anchor="middle" font-size="8" font-weight="700" fill="var(--ink)">ID</text><rect x="60.0" y="22" width="50.0" height="16" rx="3" fill="var(--sunk)" stroke="var(--line)" opacity="1"/><text x="85.0" y="32.8" text-anchor="middle" font-size="8" font-weight="700" fill="var(--ink)">Amount</text><rect x="110.0" y="22" width="50.0" height="16" rx="3" fill="var(--sunk)" stroke="var(--line)" opacity="1"/><text x="135.0" y="32.8" text-anchor="middle" font-size="8" font-weight="700" fill="var(--ink)">Status</text><rect x="10.0" y="38" width="50.0" height="16" rx="3" fill="none" stroke="var(--line)" opacity="1"/><text x="35.0" y="48.8" text-anchor="middle" font-size="8" fill="var(--ink)">c01 </text><rect x="60.0" y="38" width="50.0" height="16" rx="3" fill="none" stroke="var(--line)" opacity="1"/><text x="85.0" y="48.8" text-anchor="middle" font-size="8" fill="var(--ink)">€120</text><rect x="110.0" y="38" width="50.0" height="16" rx="3" fill="none" stroke="var(--line)" opacity="1"/><text x="135.0" y="48.8" text-anchor="middle" font-size="8" fill="var(--ink)">Delivered</text><rect x="10.0" y="54" width="50.0" height="16" rx="3" fill="none" stroke="var(--line)" opacity="1"/><text x="35.0" y="64.8" text-anchor="middle" font-size="8" fill="var(--ink)">C02</text><rect x="60.0" y="54" width="50.0" height="16" rx="3" fill="none" stroke="var(--line)" opacity="1"/><text x="85.0" y="64.8" text-anchor="middle" font-size="8" fill="var(--ink)">45 EUR</text><rect x="110.0" y="54" width="50.0" height="16" rx="3" fill="none" stroke="var(--line)" opacity="1"/><text x="135.0" y="64.8" text-anchor="middle" font-size="8" fill="var(--ink)">Cancelled</text><rect x="10.0" y="70" width="50.0" height="16" rx="3" fill="none" stroke="var(--line)" opacity="1"/><rect x="60.0" y="70" width="50.0" height="16" rx="3" fill="none" stroke="var(--line)" opacity="1"/><text x="85.0" y="80.8" text-anchor="middle" font-size="8" fill="var(--ink)">80</text><rect x="110.0" y="70" width="50.0" height="16" rx="3" fill="none" stroke="var(--line)" opacity="1"/><text x="135.0" y="80.8" text-anchor="middle" font-size="8" fill="var(--ink)">Delivered</text><rect x="10.0" y="86" width="50.0" height="16" rx="3" fill="none" stroke="var(--line)" opacity="1"/><text x="35.0" y="96.8" text-anchor="middle" font-size="8" fill="var(--ink)">C07</text><rect x="60.0" y="86" width="50.0" height="16" rx="3" fill="none" stroke="var(--line)" opacity="1"/><text x="85.0" y="96.8" text-anchor="middle" font-size="8" fill="var(--ink)">390</text><rect x="110.0" y="86" width="50.0" height="16" rx="3" fill="none" stroke="var(--line)" opacity="1"/><text x="135.0" y="96.8" text-anchor="middle" font-size="8" fill="var(--ink)">Delivered</text><rect x="185.0" y="22" width="50.0" height="16" rx="3" fill="var(--sunk)" stroke="var(--line)" opacity="1"/><text x="210.0" y="32.8" text-anchor="middle" font-size="8" font-weight="700" fill="var(--ink)">ID</text><rect x="235.0" y="22" width="50.0" height="16" rx="3" fill="var(--sunk)" stroke="var(--line)" opacity="1"/><text x="260.0" y="32.8" text-anchor="middle" font-size="8" font-weight="700" fill="var(--ink)">Amount</text><rect x="285.0" y="22" width="50.0" height="16" rx="3" fill="var(--sunk)" stroke="var(--line)" opacity="1"/><text x="310.0" y="32.8" text-anchor="middle" font-size="8" font-weight="700" fill="var(--ink)">Status</text><rect x="185.0" y="38" width="50.0" height="16" rx="3" fill="var(--excel-soft)" stroke="var(--line)" opacity="1"/><text x="210.0" y="48.8" text-anchor="middle" font-size="8" fill="var(--ink)">C01</text><rect x="235.0" y="38" width="50.0" height="16" rx="3" fill="var(--excel-soft)" stroke="var(--line)" opacity="1"/><text x="260.0" y="48.8" text-anchor="middle" font-size="8" fill="var(--ink)">120</text><rect x="285.0" y="38" width="50.0" height="16" rx="3" fill="var(--excel-soft)" stroke="var(--line)" opacity="1"/><text x="310.0" y="48.8" text-anchor="middle" font-size="8" fill="var(--ink)">Delivered</text><rect x="185.0" y="54" width="50.0" height="16" rx="3" fill="var(--excel-soft)" stroke="var(--line)" opacity="1"/><text x="210.0" y="64.8" text-anchor="middle" font-size="8" fill="var(--ink)">C07</text><rect x="235.0" y="54" width="50.0" height="16" rx="3" fill="var(--excel-soft)" stroke="var(--line)" opacity="1"/><text x="260.0" y="64.8" text-anchor="middle" font-size="8" fill="var(--ink)">390</text><rect x="285.0" y="54" width="50.0" height="16" rx="3" fill="var(--excel-soft)" stroke="var(--line)" opacity="1"/><text x="310.0" y="64.8" text-anchor="middle" font-size="8" fill="var(--ink)">Delivered</text><line x1="162" y1="58.666666666666664" x2="183" y2="58.666666666666664" stroke="var(--excel)" stroke-width="1.4"/><polygon points="183,58.666666666666664 177.6,61.3 177.6,56.1" fill="var(--excel)"/></g></svg>
<p><b>Faster for big sheets:</b> filter, then delete all visible rows at once:</p>
<pre class="code">ws.Range("A1").CurrentRegion.AutoFilter Field:=6, Criteria1:="Cancelled"
On Error Resume Next   ' no visible rows would be an error
ws.Range("A1").CurrentRegion.Offset(1).SpecialCells(xlCellTypeVisible).EntireRow.Delete
On Error GoTo 0
ws.AutoFilterMode = False</pre>
<p><b>Keep the raw data.</b> Clean a copy of the sheet, never the only original, so you can check what changed (and because macros have no Undo).</p>`,
      syntax: `Trim UCase LCase Replace(t, "€", "") Left Mid InStr
StrConv(x, vbProperCase)
IsNumeric(v) → CDbl(v) / CLng(v)
parts = Split(text, "|")   parts(0), parts(1)
For i = lastRow To 2 Step -1 … ws.Rows(i).Delete
AutoFilter + SpecialCells(xlCellTypeVisible) for big sheets`,
      tryq: { q: "The Raw sheet has 10 data rows. The macro deletes rows with status \"Returned\" (2 rows) and rows with an empty customer ID (1 row), going from the bottom up. How many data rows are left?", a: 7, tol: 0.01, e: "10 − 2 − 1 = 7. Going bottom-up, no row is skipped." },
      quiz: [
          { q: "Split(\"2026-10-31\", \"-\")(1) returns…", o: ["\"10\"", "\"2026\"", "\"31\"", "\"-\""], a: 0, e: "Pieces are counted from 0: 2026, 10, 31." },
          { q: "InStr(\"Delivered late\", \"late\") returns…", o: ["11, the position where \"late\" starts", "0", "True", "\"late\""], a: 0, e: "0 would mean not found." },
          { q: "Why test IsNumeric before CDbl?", o: ["CDbl(\"N/A\") stops the macro with an error", "It is faster", "CDbl needs it", "To round the number"], a: 0, e: "Check, then convert, or flag the row." },
          { q: "Which loop line is right for deleting rows?", code: ["For i = 2 To lastRow", "\nFor i = lastRow To 2 Step -1", "\nFor Each r In ws.Rows"], a: 1, e: "Bottom-up keeps row numbers stable." },
          { q: "Before a macro cleans data you should…", o: ["Work on a copy and keep the raw data", "Delete the raw data", "Turn off saving", "Sort it randomly"], a: 0, e: "There is no Undo after a macro." }
        ]
    },
    'vba-debug': {
      body: `<p>Three kinds of errors happen in VBA:</p>
<ul><li><b>Syntax / compile errors:</b> a typo, a missing End If. The line turns red or Debug › Compile finds it.</li>
<li><b>Run-time errors:</b> the code is valid but fails while running: a sheet that does not exist (error 9, "Subscript out of range"), dividing by zero (error 11), a wrong type (error 13, "Type mismatch").</li>
<li><b>Logic errors:</b> the macro runs and gives a wrong result. The hardest, because nothing tells you.</li></ul>
<p><b>Tools for finding them:</b></p>
<ul><li><b>Breakpoint (F9):</b> click the grey margin; the macro stops there, and you step on with F8.</li>
<li><b>Hover</b> over a variable while stopped to see its value. The <b>Locals</b> window shows all of them.</li>
<li><b>Watch:</b> right-click a variable › Add Watch, and choose "Break when value changes".</li>
<li><b>Debug.Print</b> inside a loop writes values to the Immediate window, so you can read what happened row by row.</li></ul>
<svg viewBox="0 0 340 66" role="img" aria-label="Debugging steps: when an error appears, click Debug, step through the code, check values, then fix" style="width:100%;max-width:440px;display:block;margin:12px auto;font-family:inherit"><g font-size="10" fill="var(--ink)"><rect x="5.0" y="14" width="56.4" height="30" rx="3" fill="var(--excel-soft)" stroke="var(--line)" opacity="1"/><text x="33.2" y="31.975" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--ink)">Error</text><text x="33.2" y="58" text-anchor="middle" font-size="8" fill="var(--muted)">message box</text><line x1="62.4" y1="29" x2="72.4" y2="29" stroke="var(--excel)" stroke-width="1.2"/><polygon points="72.4,29 67.0,31.6 67.0,26.4" fill="var(--excel)"/><rect x="73.4" y="14" width="56.4" height="30" rx="3" fill="var(--sql-soft)" stroke="var(--line)" opacity="1"/><text x="101.60000000000001" y="31.975" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--ink)">Debug</text><text x="101.60000000000001" y="58" text-anchor="middle" font-size="8" fill="var(--muted)">yellow line</text><line x1="130.8" y1="29" x2="140.8" y2="29" stroke="var(--excel)" stroke-width="1.2"/><polygon points="140.8,29 135.4,31.6 135.4,26.4" fill="var(--excel)"/><rect x="141.8" y="14" width="56.4" height="30" rx="3" fill="var(--excel-soft)" stroke="var(--line)" opacity="1"/><text x="170.0" y="31.975" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--ink)">F8 step</text><text x="170.0" y="58" text-anchor="middle" font-size="8" fill="var(--muted)">one line</text><line x1="199.20000000000002" y1="29" x2="209.20000000000002" y2="29" stroke="var(--excel)" stroke-width="1.2"/><polygon points="209.20000000000002,29 203.8,31.6 203.8,26.4" fill="var(--excel)"/><rect x="210.20000000000002" y="14" width="56.4" height="30" rx="3" fill="var(--sql-soft)" stroke="var(--line)" opacity="1"/><text x="238.4" y="31.975" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--ink)">Hover / Locals</text><text x="238.4" y="58" text-anchor="middle" font-size="8" fill="var(--muted)">see values</text><line x1="267.6" y1="29" x2="277.6" y2="29" stroke="var(--excel)" stroke-width="1.2"/><polygon points="277.6,29 272.2,31.6 272.2,26.4" fill="var(--excel)"/><rect x="278.6" y="14" width="56.4" height="30" rx="3" fill="var(--excel-soft)" stroke="var(--line)" opacity="1"/><text x="306.8" y="31.975" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--ink)">Fix</text><text x="306.8" y="58" text-anchor="middle" font-size="8" fill="var(--muted)">run again</text></g></svg>
<p><b>Error handling:</b> users should see a clear message, not the VBA editor:</p>
<pre class="code">Sub BuildReport()
    On Error GoTo Fail
    Dim ws As Worksheet
    Set ws = ThisWorkbook.Worksheets("Orders")
    ' … report steps …
    Exit Sub                       ' do not fall into the handler
Fail:
    MsgBox "Report not built: " &amp; Err.Description &amp; " (error " &amp; Err.Number &amp; ")", vbExclamation
End Sub</pre>
<p><b>On Error Resume Next</b> ignores every error that follows. Use it only around one line you expect to fail (like the sheet check), then switch back with <code>On Error GoTo 0</code>. Left on, it hides real problems and the macro quietly gives wrong results.</p>
<p><b>Logic errors:</b> test with a small sheet where you know the answer (the 12 Hristalic Corporation orders: total 2,535), and compare the macro's result with a formula.</p>`,
      syntax: `F9 breakpoint · F8 step · Ctrl+G Immediate · View › Locals / Watch
On Error GoTo Fail
    …
    Exit Sub
Fail:
    MsgBox Err.Description & " (" & Err.Number & ")"
On Error Resume Next   one risky line   On Error GoTo 0
Errors: 9 subscript (wrong sheet name) · 11 divide by 0 · 13 type mismatch`,
      tryq: { q: "A macro uses Worksheets(\"Order\") but the sheet is called \"Orders\". Which error number does Err.Number hold?", a: 9, tol: 0.01, e: "Error 9, \"Subscript out of range\": the name is not in the Worksheets collection." },
      quiz: [
          { q: "A macro runs without any message but the total is wrong. This is a…", o: ["Logic error", "Syntax error", "Run-time error", "Compile error"], a: 0, e: "Check with a small sheet where you know the answer." },
          { q: "Why put Exit Sub before the Fail: label?", o: ["So the handler runs only after an error", "To save the file", "VBA needs two Exits", "To clear Err"], a: 0, e: "Otherwise every successful run shows the error message." },
          { q: "On Error Resume Next at the top of a long macro…", o: ["Hides real errors and can give silent wrong results", "Makes it faster", "Fixes all errors", "Is required"], a: 0, e: "Use it around one line only." },
          { q: "Which line stops the macro so you can inspect values?", code: ["F5 runs the whole macro", "\nF9 sets a breakpoint", "\nCtrl+S saves"], a: 1, e: "Then step with F8." },
          { q: "\"Type mismatch\" (error 13) typically means…", o: ["A value of the wrong type, like text where a number is needed", "A missing sheet", "Division by zero", "A missing End If"], a: 0, e: "E.g. CDbl(\"N/A\")." }
        ]
    },
    'vba-udf': {
      body: `<p>A <b>Sub</b> does actions. A <b>Function</b> returns a value. A Function in a normal module can be used in cells: a <b>user-defined function</b> (UDF).</p>
<pre class="code">Function DeliveryFee(amount As Double) As Double
    If amount &gt;= 100 Then
        DeliveryFee = 0
    Else
        DeliveryFee = 4.99
    End If
End Function</pre>
<p>In a cell: <code>=DeliveryFee(E2)</code>. It appears in the function list like any other function. The result is given by assigning to the function's own name.</p>
<svg viewBox="0 0 340 70" role="img" aria-label="A UDF: cell formula calls the VBA function, which returns a value" style="width:100%;max-width:440px;display:block;margin:12px auto;font-family:inherit"><g font-size="10" fill="var(--ink)"><rect x="10" y="14" width="120" height="34" rx="3" fill="var(--sunk)" stroke="var(--line)" opacity="1"/><text x="70.0" y="34.325" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--ink)">=DeliveryFee(E3)</text><line x1="132" y1="31" x2="168" y2="31" stroke="var(--excel)" stroke-width="1.4"/><polygon points="168,31 162.6,33.6 162.6,28.4" fill="var(--excel)"/><rect x="170" y="14" width="90" height="34" rx="3" fill="var(--excel-soft)" stroke="var(--line)" opacity="1"/><text x="215.0" y="34.15" text-anchor="middle" font-size="9" font-weight="700" fill="var(--ink)">VBA Function</text><line x1="262" y1="31" x2="286" y2="31" stroke="var(--excel)" stroke-width="1.4"/><polygon points="286,31 280.6,33.6 280.6,28.4" fill="var(--excel)"/><rect x="288" y="14" width="44" height="34" rx="3" fill="var(--sql-soft)" stroke="var(--line)" opacity="1"/><text x="310.0" y="34.325" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--ink)">4.99</text><text x="170" y="64" text-anchor="middle" font-size="8.5" fill="var(--muted)">E3 = 60, under 100, so a fee is charged</text></g></svg>
<p><b>Rules for UDFs used in cells:</b></p>
<ul><li>They must only <b>return</b> a value. A UDF cannot format cells, delete rows or change other cells.</li>
<li>Pass every input as an argument. A UDF that reads <code>Range("H1")</code> inside will not recalculate when H1 changes.</li>
<li>The file must be .xlsm, and anyone opening it must enable macros, or the cells show #NAME?.</li>
<li>They are slower than built-in functions on thousands of rows.</li></ul>
<p><b>Optional arguments and errors:</b> <code>Function Margin(price, cost, Optional pct As Boolean = True)</code>. Return a cell error with <code>Margin = CVErr(xlErrDiv0)</code> when price is 0, so the cell shows #DIV/0! like Excel would.</p>
<p><b>UDF or LAMBDA?</b> Excel's LAMBDA (Excel Expert) also creates your own functions, without macros, and works in .xlsx files. Use LAMBDA for formulas; use a UDF when you need VBA features: loops over text, regular expressions, reading file names.</p>`,
      syntax: `Function Name(arg As Double) As Double
    Name = result          ' return by assigning to the name
End Function
Cell: =Name(E2)
Optional arg As Boolean = True
Name = CVErr(xlErrDiv0)   return a cell error
UDF only returns a value: no formatting, no changes to other cells`,
      tryq: { q: "=DeliveryFee(E2) is filled down for all 12 orders. What is the total of the fees? (orders under 100: 85, 60, 45, 95, 70)", a: 24.95, tol: 0.01, e: "5 orders × 4.99 = 24.95." },
      quiz: [
          { q: "How does a Function give back its result?", o: ["By assigning a value to its own name", "With Return", "With MsgBox", "With Debug.Print"], a: 0, e: "DeliveryFee = 0." },
          { q: "A UDF tries to colour the cell red. What happens?", o: ["It is ignored or the cell shows #VALUE!", "The cell turns red", "The workbook closes", "All cells turn red"], a: 0, e: "UDFs used in cells cannot change formatting." },
          { q: "A colleague opens the file with macros disabled. =DeliveryFee(E2) shows…", o: ["#NAME?", "0", "4.99", "The code"], a: 0, e: "Without macros, Excel does not know the function." },
          { q: "Which line is the problem for recalculation?", code: ["Function WithVAT(amount As Double) As Double", "\n    WithVAT = amount * (1 + Range(\"H1\").Value)", "\nEnd Function"], a: 1, e: "Pass the VAT rate as an argument instead." },
          { q: "You only need a reusable formula and the file must stay .xlsx. Use…", o: ["LAMBDA", "A VBA UDF", "A Sub", "A UserForm"], a: 0, e: "LAMBDA needs no macros." }
        ]
    },
    'vba-arrays': {
      body: `<p>Every time VBA reads or writes a cell it talks to Excel, which is slow. With 50,000 rows a cell-by-cell loop can take minutes. An <b>array</b> is a variable that holds many values, like a table in memory.</p>
<pre class="code">Dim data As Variant
data = ws.Range("A2:G13").Value          ' 12 rows × 7 columns, one read
Debug.Print UBound(data, 1), UBound(data, 2)   ' 12  7
Debug.Print data(3, 5)                   ' row 3 of the range, column 5 → 60</pre>
<p>A range read this way is <b>2-dimensional</b>: <code>data(row, column)</code>, and it starts at <b>1</b>, not 0. <code>UBound(data, 1)</code> is the number of rows, <code>UBound(data, 2)</code> the number of columns.</p>
<svg viewBox="0 0 340 66" role="img" aria-label="Fast pattern: read the range into an array once, process it in memory, write the result back once" style="width:100%;max-width:440px;display:block;margin:12px auto;font-family:inherit"><g font-size="10" fill="var(--ink)"><rect x="5.0" y="14" width="102.0" height="30" rx="3" fill="var(--excel-soft)" stroke="var(--line)" opacity="1"/><text x="56.0" y="31.975" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--ink)">Read range</text><text x="56.0" y="58" text-anchor="middle" font-size="8" fill="var(--muted)">1 call to Excel</text><line x1="108.0" y1="29" x2="118.0" y2="29" stroke="var(--excel)" stroke-width="1.2"/><polygon points="118.0,29 112.6,31.6 112.6,26.4" fill="var(--excel)"/><rect x="119.0" y="14" width="102.0" height="30" rx="3" fill="var(--sql-soft)" stroke="var(--line)" opacity="1"/><text x="170.0" y="31.975" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--ink)">Loop in memory</text><text x="170.0" y="58" text-anchor="middle" font-size="8" fill="var(--muted)">very fast</text><line x1="222.0" y1="29" x2="232.0" y2="29" stroke="var(--excel)" stroke-width="1.2"/><polygon points="232.0,29 226.6,31.6 226.6,26.4" fill="var(--excel)"/><rect x="233.0" y="14" width="102.0" height="30" rx="3" fill="var(--excel-soft)" stroke="var(--line)" opacity="1"/><text x="284.0" y="31.975" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--ink)">Write once</text><text x="284.0" y="58" text-anchor="middle" font-size="8" fill="var(--muted)">1 call to Excel</text></g></svg>
<p><b>Process and write back:</b></p>
<pre class="code">Dim out() As Variant, i As Long
ReDim out(1 To UBound(data, 1), 1 To 1)
For i = 1 To UBound(data, 1)
    If data(i, 5) &gt;= 300 Then out(i, 1) = "Large" Else out(i, 1) = "Small"
Next i
ws.Range("H2").Resize(UBound(out, 1), 1).Value = out   ' one write</pre>
<p><b>ReDim</b> sets the size of an array when you know it. <b>ReDim Preserve</b> makes it bigger and keeps the values, but only the last dimension can grow.</p>
<p><b>Resize</b> makes a range the same size as the array: <code>Range("H2").Resize(12, 1)</code> is H2:H13.</p>
<p><b>One-dimensional arrays</b> start at 0 unless you say otherwise: <code>cities = Array("Chisinau", "Balti")</code>, cities(0) is "Chisinau". <code>Join(cities, ", ")</code> turns it into one text.</p>`,
      syntax: `data = ws.Range("A2:G13").Value    2-D, starts at 1
data(row, col)
UBound(data, 1) rows · UBound(data, 2) columns
ReDim out(1 To n, 1 To 1)
ws.Range("H2").Resize(n, 1).Value = out
Array("a", "b") starts at 0 · Join(arr, ", ")`,
      tryq: { q: "data = ws.Range(\"A2:G13\").Value. What is data(7, 5)? (the 7th data row is order 1007)", a: 520, tol: 0.01, e: "Row 7 of the range is order 1007; column 5 is Amount: 520." },
      quiz: [
          { q: "Why is reading a range into an array faster?", o: ["One call to Excel instead of one per cell", "Arrays compress data", "It skips empty cells", "It runs on the GPU"], a: 0, e: "Talking to the sheet is the slow part." },
          { q: "An array read from Range(\"A2:G13\") starts at index…", o: ["1", "0", "2", "-1"], a: 0, e: "Range arrays are 1-based; Array() lists are 0-based." },
          { q: "UBound(data, 2) for A2:G13 is…", o: ["7", "12", "13", "2"], a: 0, e: "Seven columns, A to G." },
          { q: "Which line writes the whole result at once?", code: ["out(i, 1) = \"Large\"", "\nws.Range(\"H2\").Resize(12, 1).Value = out", "\nDebug.Print out(1, 1)"], a: 1, e: "Resize to the array size, then one assignment." },
          { q: "ReDim Preserve can grow…", o: ["Only the last dimension", "Any dimension", "Only the first dimension", "Nothing"], a: 0, e: "A common source of errors with 2-D arrays." }
        ]
    },
    'vba-events': {
      body: `<p>An <b>event</b> is something that happens in Excel: the file opens, a cell changes, a sheet is activated. Code in an <b>event procedure</b> runs automatically when it happens.</p>
<p><b>Where the code goes matters:</b> workbook events go in the <b>ThisWorkbook</b> module, sheet events in that <b>sheet's</b> module (double-click the sheet in the Project Explorer), not in a normal Module.</p>
<pre class="code">' in ThisWorkbook
Private Sub Workbook_Open()
    ThisWorkbook.Worksheets("Start").Activate
End Sub

' in the Orders sheet module
Private Sub Worksheet_Change(ByVal Target As Range)
    If Intersect(Target, Me.Range("F2:F1000")) Is Nothing Then Exit Sub
    Application.EnableEvents = False
    Target.Offset(0, 2).Value = Now          ' H: when the status changed
    Application.EnableEvents = True
End Sub</pre>
<svg viewBox="0 0 340 66" role="img" aria-label="A change event: the user edits a status, the event checks it is in column F, then stamps the time" style="width:100%;max-width:440px;display:block;margin:12px auto;font-family:inherit"><g font-size="10" fill="var(--ink)"><rect x="5.0" y="14" width="73.5" height="30" rx="3" fill="var(--excel-soft)" stroke="var(--line)" opacity="1"/><text x="41.75" y="31.975" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--ink)">User edits F5</text><text x="41.75" y="58" text-anchor="middle" font-size="8" fill="var(--muted)">Target = F5</text><line x1="79.5" y1="29" x2="89.5" y2="29" stroke="var(--excel)" stroke-width="1.2"/><polygon points="89.5,29 84.1,31.6 84.1,26.4" fill="var(--excel)"/><rect x="90.5" y="14" width="73.5" height="30" rx="3" fill="var(--sql-soft)" stroke="var(--line)" opacity="1"/><text x="127.25" y="31.975" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--ink)">Change event</text><text x="127.25" y="58" text-anchor="middle" font-size="8" fill="var(--muted)">runs by itself</text><line x1="165.0" y1="29" x2="175.0" y2="29" stroke="var(--excel)" stroke-width="1.2"/><polygon points="175.0,29 169.6,31.6 169.6,26.4" fill="var(--excel)"/><rect x="176.0" y="14" width="73.5" height="30" rx="3" fill="var(--excel-soft)" stroke="var(--line)" opacity="1"/><text x="212.75" y="31.975" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--ink)">In column F?</text><text x="212.75" y="58" text-anchor="middle" font-size="8" fill="var(--muted)">yes, continue</text><line x1="250.5" y1="29" x2="260.5" y2="29" stroke="var(--excel)" stroke-width="1.2"/><polygon points="260.5,29 255.1,31.6 255.1,26.4" fill="var(--excel)"/><rect x="261.5" y="14" width="73.5" height="30" rx="3" fill="var(--sql-soft)" stroke="var(--line)" opacity="1"/><text x="298.25" y="31.975" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--ink)">Write H5</text><text x="298.25" y="58" text-anchor="middle" font-size="8" fill="var(--muted)">events off, on</text></g></svg>
<p><b>Target</b> is the range that changed (it can be many cells when someone pastes). <b>Intersect</b> checks whether it touches the cells you care about. <b>Me</b> is the sheet the code belongs to.</p>
<p><b>Turn events off while you change cells</b> inside a Change event, or your own change fires the event again, and again. Always turn them back on, also in the error handler: if EnableEvents stays False, no event works until Excel restarts.</p>
<p><b>Buttons:</b> Developer › Insert › Button (Form Control), draw it, and pick the macro. Or right-click any shape › Assign Macro. A button labelled "Build October report" is how most colleagues will use your macros.</p>
<p><b>Other useful events:</b> <code>Workbook_BeforeSave</code> (check before saving), <code>Worksheet_SelectionChange</code>, <code>Worksheet_Activate</code>. Use events sparingly: code that runs on every change can make a file feel slow and surprising.</p>`,
      syntax: `ThisWorkbook module: Private Sub Workbook_Open()
Sheet module: Private Sub Worksheet_Change(ByVal Target As Range)
If Intersect(Target, Me.Range("F2:F1000")) Is Nothing Then Exit Sub
Application.EnableEvents = False … = True
Button: Developer › Insert › Button › Assign Macro`,
      tryq: { q: "A user pastes statuses into F2:F6 at once. Worksheet_Change runs once. How many cells does Target contain?", a: 5, tol: 0.01, e: "Target is the whole pasted range F2:F6: 5 cells. Loop with For Each c In Target if each needs work." },
      quiz: [
          { q: "Where does Worksheet_Change code go?", o: ["In that sheet's module", "In any normal Module", "In ThisWorkbook only", "In a UserForm"], a: 0, e: "Double-click the sheet in the Project Explorer." },
          { q: "Why set EnableEvents = False inside a Change event before writing cells?", o: ["Otherwise the write triggers the event again in a loop", "To make it faster only", "To hide the change", "Excel requires it for all macros"], a: 0, e: "Switch it back on at the end." },
          { q: "Intersect(Target, Range(\"F2:F1000\")) Is Nothing means…", o: ["The change was outside F2:F1000", "F is empty", "The change was in F", "An error happened"], a: 0, e: "Then Exit Sub." },
          { q: "Which line runs when the file opens?", code: ["Private Sub Workbook_Open()", "\nPrivate Sub Worksheet_Change(ByVal Target As Range)", "\nSub BuildReport()"], a: 0, e: "Placed in the ThisWorkbook module." },
          { q: "Most colleagues run your macro by…", o: ["Clicking a button you added", "Opening the VBA editor", "Pressing F8", "Editing the code"], a: 0, e: "Assign the macro to a button or shape." }
        ]
    },
    'vba-forms': {
      body: `<p>A <b>UserForm</b> is a window you design: labels, text boxes, dropdowns (ComboBox), checkboxes and buttons. It guides people to enter data correctly instead of typing into the sheet.</p>
<p><b>Create it:</b> in the editor, Insert › UserForm. Drag controls from the Toolbox. Give each a clear name in the Properties window (F4): <code>txtAmount</code>, <code>cboCity</code>, <code>btnAdd</code>.</p>
<svg viewBox="0 0 340 132" role="img" aria-label="A small UserForm: city dropdown, amount box, status dropdown, and Add and Cancel buttons" style="width:100%;max-width:440px;display:block;margin:12px auto;font-family:inherit"><g font-size="10" fill="var(--ink)"><rect x="60" y="6" width="220" height="120" rx="3" fill="var(--sunk)" stroke="var(--line)" opacity="1"/><text x="170" y="22" text-anchor="middle" font-size="10" font-weight="700" fill="var(--ink)">New order</text><text x="74" y="44" text-anchor="start" font-size="8.5" fill="var(--ink)">City</text><rect x="140" y="34" width="120" height="16" rx="3" fill="none" stroke="var(--line)" opacity="1"/><text x="200.0" y="44.975" text-anchor="middle" font-size="8.5" fill="var(--ink)">Balti ▾</text><text x="74" y="66" text-anchor="start" font-size="8.5" fill="var(--ink)">Amount</text><rect x="140" y="56" width="120" height="16" rx="3" fill="none" stroke="var(--line)" opacity="1"/><text x="200.0" y="66.975" text-anchor="middle" font-size="8.5" fill="var(--ink)">130</text><text x="74" y="88" text-anchor="start" font-size="8.5" fill="var(--ink)">Status</text><rect x="140" y="78" width="120" height="16" rx="3" fill="none" stroke="var(--line)" opacity="1"/><text x="200.0" y="88.975" text-anchor="middle" font-size="8.5" fill="var(--ink)">Delivered ▾</text><rect x="140" y="100" width="56" height="18" rx="3" fill="var(--excel-soft)" stroke="var(--line)" opacity="1"/><text x="168.0" y="111.975" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--ink)">Add</text><rect x="204" y="100" width="56" height="18" rx="3" fill="none" stroke="var(--line)" opacity="1"/><text x="232.0" y="111.975" text-anchor="middle" font-size="8.5" fill="var(--ink)">Cancel</text></g></svg>
<p><b>Fill the dropdown when the form opens</b> (double-click the form to open its code):</p>
<pre class="code">Private Sub UserForm_Initialize()
    cboCity.List = Array("Chisinau", "Balti", "Cahul", "Orhei")
    cboStatus.List = Array("Delivered", "Returned", "Cancelled")
End Sub</pre>
<p><b>The Add button</b> checks the input, then writes the next empty row:</p>
<pre class="code">Private Sub btnAdd_Click()
    If cboCity.Value = "" Or Not IsNumeric(txtAmount.Value) Then
        MsgBox "Choose a city and type an amount.", vbExclamation: Exit Sub
    End If
    Dim ws As Worksheet, r As Long
    Set ws = ThisWorkbook.Worksheets("Orders")
    r = ws.Cells(ws.Rows.Count, "A").End(xlUp).Row + 1
    ws.Cells(r, 1).Value = ws.Cells(r - 1, 1).Value + 1     ' next OrderID
    ws.Cells(r, 2).Value = Date
    ws.Cells(r, 3).Value = cboCity.Value
    ws.Cells(r, 5).Value = CDbl(txtAmount.Value)
    ws.Cells(r, 6).Value = cboStatus.Value
    Unload Me
End Sub</pre>
<p><b>Show it</b> from a normal macro (for a button): <code>frmNewOrder.Show</code>. <code>Unload Me</code> closes it.</p>
<p><b>Before building a form,</b> check whether an Excel Table with data validation dropdowns (Excel Advanced) is enough. Forms are worth it when the entry has rules across several fields or should not touch the sheet directly.</p>`,
      syntax: `Insert › UserForm · Toolbox · F4 Properties (name controls)
Private Sub UserForm_Initialize()   fill lists
cboCity.List = Array(…)
Private Sub btnAdd_Click()   check, then write
r = ws.Cells(ws.Rows.Count, "A").End(xlUp).Row + 1
frmName.Show · Unload Me`,
      tryq: { q: "Orders has data down to row 13 (last OrderID 1012). The form adds an order. Which OrderID does it write?", a: 1013, tol: 0.01, e: "Next row 14; the ID is the row above plus 1: 1012 + 1 = 1013." },
      quiz: [
          { q: "Where do you fill a dropdown's options before the form appears?", o: ["UserForm_Initialize", "btnAdd_Click", "Workbook_Open", "Worksheet_Change"], a: 0, e: "Initialize runs when the form loads." },
          { q: "Why name controls txtAmount, cboCity instead of TextBox1, ComboBox1?", o: ["The code becomes readable", "Excel requires it", "It is faster", "To hide them"], a: 0, e: "Prefixes tell the type, names tell the meaning." },
          { q: "The next empty row is…", o: ["The last filled row + 1", "Always row 2", "Rows.Count", "The active row"], a: 0, e: "End(xlUp).Row + 1." },
          { q: "Which line closes the form?", code: ["frmNewOrder.Show", "\nUnload Me", "\ncboCity.List = Array(\"Balti\")"], a: 1, e: "Me is the form itself." },
          { q: "A simple list where people type 3 columns with dropdowns. Best first choice?", o: ["An Excel Table with data validation", "A UserForm with 10 controls", "A Worksheet_Change macro", "A UDF"], a: 0, e: "Use the simplest tool that works." }
        ]
    },
    'vba-fast': {
      body: `<p>A macro that takes 3 minutes and flickers makes people stop using it. Four settings and two habits make most macros 10 to 100 times faster.</p>
<pre class="code">Sub BuildReport()
    On Error GoTo Done
    Application.ScreenUpdating = False          ' do not redraw the screen
    Application.Calculation = xlCalculationManual  ' do not recalculate after each change
    Application.EnableEvents = False            ' do not run event code
    Application.StatusBar = "Building the report…"

    ' … the work …

Done:
    Application.ScreenUpdating = True
    Application.Calculation = xlCalculationAutomatic
    Application.EnableEvents = True
    Application.StatusBar = False
    If Err.Number &lt;&gt; 0 Then MsgBox "Stopped: " &amp; Err.Description, vbExclamation
End Sub</pre>
<p><b>Always restore the settings</b>, also when something goes wrong. Here both the normal end and an error go through <code>Done:</code>. A macro that crashes with Calculation on Manual leaves the user's formulas silently not updating.</p>
<svg viewBox="0 0 340 92" role="img" aria-label="Time for writing 50,000 values: cell by cell with screen updating about 60 seconds, cell by cell without screen updating about 6 seconds, with an array under 1 second" style="max-width:440px;width:100%;display:block;margin:10px auto"><text x="10" y="18" font-size="9" fill="var(--ink)">cell by cell, screen on</text><rect x="120" y="8" width="210" height="14" rx="3" fill="var(--sql-soft)"/><text x="325" y="19" font-size="8.5" text-anchor="end" fill="var(--ink)">~60 s</text><text x="10" y="44" font-size="9" fill="var(--ink)">cell by cell, screen off</text><rect x="120" y="34" width="21" height="14" rx="3" fill="var(--excel-soft)"/><text x="146" y="45" font-size="8.5" fill="var(--ink)">~6 s</text><text x="10" y="70" font-size="9" fill="var(--ink)">array, 1 read, 1 write</text><rect x="120" y="60" width="4" height="14" rx="2" fill="var(--excel)"/><text x="130" y="71" font-size="8.5" fill="var(--ink)">&lt; 1 s</text><text x="170" y="88" font-size="8" text-anchor="middle" fill="var(--muted)">typical times, they vary by computer</text></svg>
<p><b>Habits that matter most:</b></p>
<ul><li><b>No Select or Activate.</b> Work on objects directly (see the Bonus traps).</li>
<li><b>Arrays</b> for anything over a few thousand cells (Advanced: Arrays).</li>
<li><b>Whole-range actions</b> instead of loops: <code>ws.Range("E2:E" &amp; lastRow).NumberFormat = …</code> in one line.</li>
<li><b>Measure:</b> <code>t = Timer</code> at the start, <code>Debug.Print Timer - t</code> at the end, in seconds.</li></ul>`,
      syntax: `Application.ScreenUpdating = False
Application.Calculation = xlCalculationManual
Application.EnableEvents = False
Application.StatusBar = "…"
… work …
Done:   restore all four, also after an error
t = Timer … Debug.Print Timer - t`,
      tryq: { q: "Writing one cell takes about 0.1 ms with the screen off. A loop writes 50,000 cells. About how many seconds does it take?", a: 5, tol: 0.01, e: "50,000 × 0.1 ms = 5,000 ms = 5 seconds. An array write takes a fraction of a second." },
      quiz: [
          { q: "A macro crashed while Calculation was Manual. What does the user notice?", o: ["Formulas stop updating", "Nothing", "The file closes", "Excel speeds up"], a: 0, e: "Restore settings in the handler too." },
          { q: "Which setting stops the flicker?", o: ["ScreenUpdating = False", "EnableEvents = False", "DisplayAlerts = False", "StatusBar = False"], a: 0, e: "The screen is redrawn at the end." },
          { q: "How do you measure how long a macro takes?", o: ["t = Timer, then Timer - t", "MsgBox Now", "Count the lines", "Ctrl+T"], a: 0, e: "Timer gives seconds since midnight." },
          { q: "Which line restores what the user expects?", code: ["Application.ScreenUpdating = False", "\nApplication.Calculation = xlCalculationAutomatic", "\nApplication.EnableEvents = False"], a: 1, e: "Automatic calculation is the normal setting." },
          { q: "The single biggest speed-up for 100,000 rows is usually…", o: ["Reading and writing with arrays", "Shorter variable names", "More comments", "A faster mouse"], a: 0, e: "Fewer calls to the sheet." }
        ]
    },
    'vba-dict': {
      body: `<p>A <b>Dictionary</b> stores pairs of <b>key → value</b>, and finds a key instantly. It is the VBA tool for "total per city", "first order per customer" or "is this ID a duplicate?".</p>
<pre class="code">Dim d As Object, i As Long, data As Variant, k As Variant
Set d = CreateObject("Scripting.Dictionary")
data = ws.Range("A2:G13").Value
For i = 1 To UBound(data, 1)
    d(data(i, 3)) = d(data(i, 3)) + data(i, 5)   ' key: City, add Amount
Next i
For Each k In d.Keys
    Debug.Print k, d(k)
Next k</pre>
<svg viewBox="0 0 340 100" role="img" aria-label="A dictionary collects one total per city in one pass over the rows" style="width:100%;max-width:440px;display:block;margin:12px auto;font-family:inherit"><g font-size="10" fill="var(--ink)"><rect x="10" y="10" width="70" height="16" rx="3" fill="var(--sunk)" stroke="var(--line)" opacity="1"/><text x="45.0" y="20.8" text-anchor="middle" font-size="8" font-weight="700" fill="var(--ink)">City</text><rect x="80" y="10" width="40" height="16" rx="3" fill="var(--sunk)" stroke="var(--line)" opacity="1"/><text x="100.0" y="20.8" text-anchor="middle" font-size="8" font-weight="700" fill="var(--ink)">Amt</text><rect x="10" y="26" width="70" height="16" rx="3" fill="none" stroke="var(--line)" opacity="1"/><text x="45.0" y="36.8" text-anchor="middle" font-size="8" fill="var(--ink)">Chisinau</text><rect x="80" y="26" width="40" height="16" rx="3" fill="none" stroke="var(--line)" opacity="1"/><text x="100.0" y="36.8" text-anchor="middle" font-size="8" fill="var(--ink)">420</text><rect x="10" y="42" width="70" height="16" rx="3" fill="none" stroke="var(--line)" opacity="1"/><text x="45.0" y="52.8" text-anchor="middle" font-size="8" fill="var(--ink)">Balti</text><rect x="80" y="42" width="40" height="16" rx="3" fill="none" stroke="var(--line)" opacity="1"/><text x="100.0" y="52.8" text-anchor="middle" font-size="8" fill="var(--ink)">85</text><rect x="10" y="58" width="70" height="16" rx="3" fill="none" stroke="var(--line)" opacity="1"/><text x="45.0" y="68.8" text-anchor="middle" font-size="8" fill="var(--ink)">Chisinau</text><rect x="80" y="58" width="40" height="16" rx="3" fill="none" stroke="var(--line)" opacity="1"/><text x="100.0" y="68.8" text-anchor="middle" font-size="8" fill="var(--ink)">60</text><rect x="10" y="74" width="70" height="16" rx="3" fill="none" stroke="var(--line)" opacity="1"/><text x="45.0" y="84.8" text-anchor="middle" font-size="8" fill="var(--ink)">…</text><rect x="80" y="74" width="40" height="16" rx="3" fill="none" stroke="var(--line)" opacity="1"/><text x="100.0" y="84.8" text-anchor="middle" font-size="8" fill="var(--ink)">…</text><line x1="126" y1="46" x2="166" y2="46" stroke="var(--excel)" stroke-width="1.4"/><polygon points="166,46 160.6,48.6 160.6,43.4" fill="var(--excel)"/><text x="146" y="40" text-anchor="middle" font-size="8" fill="var(--excel)">d(key) +</text><rect x="170" y="10" width="80" height="16" rx="3" fill="var(--sunk)" stroke="var(--line)" opacity="1"/><text x="210.0" y="20.8" text-anchor="middle" font-size="8" font-weight="700" fill="var(--ink)">Key</text><rect x="250" y="10" width="60" height="16" rx="3" fill="var(--sunk)" stroke="var(--line)" opacity="1"/><text x="280.0" y="20.8" text-anchor="middle" font-size="8" font-weight="700" fill="var(--ink)">Total</text><rect x="170" y="26" width="80" height="16" rx="3" fill="var(--excel-soft)" stroke="var(--line)" opacity="1"/><text x="210.0" y="36.8" text-anchor="middle" font-size="8" fill="var(--ink)">Chisinau</text><rect x="250" y="26" width="60" height="16" rx="3" fill="var(--excel-soft)" stroke="var(--line)" opacity="1"/><text x="280.0" y="36.8" text-anchor="middle" font-size="8" fill="var(--ink)">1020</text><rect x="170" y="42" width="80" height="16" rx="3" fill="var(--excel-soft)" stroke="var(--line)" opacity="1"/><text x="210.0" y="52.8" text-anchor="middle" font-size="8" fill="var(--ink)">Balti</text><rect x="250" y="42" width="60" height="16" rx="3" fill="var(--excel-soft)" stroke="var(--line)" opacity="1"/><text x="280.0" y="52.8" text-anchor="middle" font-size="8" fill="var(--ink)">520</text><rect x="170" y="58" width="80" height="16" rx="3" fill="var(--excel-soft)" stroke="var(--line)" opacity="1"/><text x="210.0" y="68.8" text-anchor="middle" font-size="8" fill="var(--ink)">Cahul</text><rect x="250" y="58" width="60" height="16" rx="3" fill="var(--excel-soft)" stroke="var(--line)" opacity="1"/><text x="280.0" y="68.8" text-anchor="middle" font-size="8" fill="var(--ink)">405</text><rect x="170" y="74" width="80" height="16" rx="3" fill="var(--excel-soft)" stroke="var(--line)" opacity="1"/><text x="210.0" y="84.8" text-anchor="middle" font-size="8" fill="var(--ink)">Orhei</text><rect x="250" y="74" width="60" height="16" rx="3" fill="var(--excel-soft)" stroke="var(--line)" opacity="1"/><text x="280.0" y="84.8" text-anchor="middle" font-size="8" fill="var(--ink)">590</text></g></svg>
<p>Reading a key that does not exist gives an empty value, which counts as 0 when you add: that is why <code>d(key) = d(key) + amount</code> works for the first row too.</p>
<p><b>Useful parts:</b> <code>d.Exists(key)</code> (is it there?), <code>d.Count</code>, <code>d.Keys</code> and <code>d.Items</code> (all keys or values as arrays), <code>d.Remove key</code>. Keys are case-sensitive: set <code>d.CompareMode = vbTextCompare</code> before adding keys to treat "balti" and "Balti" as one.</p>
<p><b>Duplicate check:</b></p>
<pre class="code">If d.Exists(orderID) Then
    ws.Cells(i + 1, 8).Value = "duplicate"
Else
    d.Add orderID, i
End If</pre>
<p><b>Write the result</b> with <code>Application.Transpose(d.Keys)</code> into a column, or build an output array. Dictionaries are the fast way to do in VBA what SUMIFS, COUNTIFS or XLOOKUP do on the sheet, on hundreds of thousands of rows.</p>
<p><b>Collection</b> is VBA's built-in simpler list. It has no Exists and you cannot change items, so prefer the Dictionary for keyed work.</p>`,
      syntax: `Set d = CreateObject("Scripting.Dictionary")
d(key) = d(key) + value      total per key
d.Exists(key) · d.Add key, value · d.Count · d.Keys · d.Items · d.Remove key
d.CompareMode = vbTextCompare   (before adding keys)
ws.Range("J2").Resize(d.Count, 1).Value = Application.Transpose(d.Keys)`,
      tryq: { q: "The loop above runs over all 12 orders. What is d(\"Orhei\")?", a: 590, tol: 0.01, e: "Orhei orders: 520 + 70 = 590." },
      quiz: [
          { q: "After the loop over all 12 orders, d.Count is…", o: ["4", "12", "1", "5"], a: 0, e: "One key per distinct city." },
          { q: "Why does d(key) = d(key) + amount work on the first row of a new city?", o: ["A missing key reads as empty, which counts as 0", "Dictionaries start at 1", "Excel fills it", "It does not work"], a: 0, e: "The key is created with that first amount." },
          { q: "\"balti\" and \"Balti\" should count as one city. You set…", o: ["d.CompareMode = vbTextCompare before adding keys", "d.Count = 1", "UCase on the dictionary", "Option Base 1"], a: 0, e: "Or clean the text first with Trim and proper case." },
          { q: "Which line checks for a duplicate ID?", code: ["d.Add orderID, i", "\nIf d.Exists(orderID) Then", "\nd.Remove orderID"], a: 1, e: "Exists answers True or False." },
          { q: "On 300,000 rows, totals per customer in VBA are fastest with…", o: ["An array plus a Dictionary", "SUMIF in every row", "A loop with Select", "One MsgBox per row"], a: 0, e: "One pass, instant key lookups." }
        ]
    },
    'vba-folder': {
      body: `<p>"Every branch sends an Excel file; combine them" is one of the most common macro requests. The steps: find the files, open each, copy the data under the previous data, close it.</p>
<svg viewBox="0 0 340 66" role="img" aria-label="Combining files: pick a folder, list the files, open each, copy its rows under the last row, close it" style="width:100%;max-width:440px;display:block;margin:12px auto;font-family:inherit"><g font-size="10" fill="var(--ink)"><rect x="5.0" y="14" width="56.4" height="30" rx="3" fill="var(--excel-soft)" stroke="var(--line)" opacity="1"/><text x="33.2" y="31.975" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--ink)">Pick folder</text><text x="33.2" y="58" text-anchor="middle" font-size="8" fill="var(--muted)">FileDialog</text><line x1="62.4" y1="29" x2="72.4" y2="29" stroke="var(--excel)" stroke-width="1.2"/><polygon points="72.4,29 67.0,31.6 67.0,26.4" fill="var(--excel)"/><rect x="73.4" y="14" width="56.4" height="30" rx="3" fill="var(--sql-soft)" stroke="var(--line)" opacity="1"/><text x="101.60000000000001" y="31.975" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--ink)">Dir(*.xlsx)</text><text x="101.60000000000001" y="58" text-anchor="middle" font-size="8" fill="var(--muted)">next file</text><line x1="130.8" y1="29" x2="140.8" y2="29" stroke="var(--excel)" stroke-width="1.2"/><polygon points="140.8,29 135.4,31.6 135.4,26.4" fill="var(--excel)"/><rect x="141.8" y="14" width="56.4" height="30" rx="3" fill="var(--excel-soft)" stroke="var(--line)" opacity="1"/><text x="170.0" y="31.975" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--ink)">Open</text><text x="170.0" y="58" text-anchor="middle" font-size="8" fill="var(--muted)">read-only</text><line x1="199.20000000000002" y1="29" x2="209.20000000000002" y2="29" stroke="var(--excel)" stroke-width="1.2"/><polygon points="209.20000000000002,29 203.8,31.6 203.8,26.4" fill="var(--excel)"/><rect x="210.20000000000002" y="14" width="56.4" height="30" rx="3" fill="var(--sql-soft)" stroke="var(--line)" opacity="1"/><text x="238.4" y="31.975" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--ink)">Copy rows</text><text x="238.4" y="58" text-anchor="middle" font-size="8" fill="var(--muted)">no header</text><line x1="267.6" y1="29" x2="277.6" y2="29" stroke="var(--excel)" stroke-width="1.2"/><polygon points="277.6,29 272.2,31.6 272.2,26.4" fill="var(--excel)"/><rect x="278.6" y="14" width="56.4" height="30" rx="3" fill="var(--excel-soft)" stroke="var(--line)" opacity="1"/><text x="306.8" y="31.975" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--ink)">Close</text><text x="306.8" y="58" text-anchor="middle" font-size="8" fill="var(--muted)">no save</text></g></svg>
<pre class="code">Sub CombineMonthly()
    Dim folder As String, f As String, wb As Workbook, src As Range, r As Long
    With Application.FileDialog(msoFileDialogFolderPicker)
        If .Show = 0 Then Exit Sub                 ' user pressed Cancel
        folder = .SelectedItems(1) &amp; "\\"
    End With
    Set ws = ThisWorkbook.Worksheets("All")
    f = Dir(folder &amp; "*.xlsx")                     ' first file
    Do While f &lt;&gt; ""
        Set wb = Workbooks.Open(folder &amp; f, ReadOnly:=True)
        Set src = wb.Worksheets(1).Range("A1").CurrentRegion
        Set src = src.Offset(1).Resize(src.Rows.Count - 1)      ' without the header
        r = ws.Cells(ws.Rows.Count, "A").End(xlUp).Row + 1
        ws.Cells(r, 1).Resize(src.Rows.Count, src.Columns.Count).Value = src.Value
        ws.Cells(r, 8).Resize(src.Rows.Count, 1).Value = f            ' remember the source file
        wb.Close SaveChanges:=False
        f = Dir()                                  ' next file
    Loop
End Sub</pre>
<p><b>Dir</b> returns the first matching file name, and each call to <code>Dir()</code> without arguments returns the next one, then "" when there are no more.</p>
<p><b>Write the source file name</b> next to each row: when a number looks wrong, you know which branch sent it.</p>
<p><b>Other file tasks:</b> <code>Dir(path) = ""</code> tests if a file exists; <code>MkDir</code> creates a folder; <code>Kill path</code> deletes a file (no Recycle Bin!); <code>FileCopy</code> copies. <code>ThisWorkbook.Path</code> is the folder of your file, useful for relative paths.</p>
<p><b>Check first:</b> do all files have the same columns in the same order? A file with an extra column shifts everything. Compare headers before copying, and skip and list the files that do not match. For files with the same layout every month, <b>Power Query › From Folder</b> (Excel Expert) does this without code.</p>`,
      syntax: `Application.FileDialog(msoFileDialogFolderPicker) · .Show = 0 → Cancel
f = Dir(folder & "*.xlsx")   first file
Do While f <> "" … f = Dir() … Loop
Workbooks.Open(…, ReadOnly:=True) · .Close SaveChanges:=False
Dir(path) = "" → missing · MkDir · Kill (no Recycle Bin) · ThisWorkbook.Path`,
      tryq: { q: "The All sheet has only a header in row 1. The folder holds 3 monthly files, each with a header and 12 data rows. After the macro, what is the last filled row of All?", a: 37, tol: 0.01, e: "3 × 12 = 36 data rows under the header: rows 2 to 37." },
      quiz: [
          { q: "Dir() with no arguments returns…", o: ["The next matching file, or \"\" when none are left", "The first file again", "The folder name", "An error"], a: 0, e: "Call it at the end of each loop pass." },
          { q: "Why write the source file name next to each row?", o: ["To trace a wrong number back to the file that sent it", "Excel requires it", "To sort faster", "To save space"], a: 0, e: "Lineage makes checks easy." },
          { q: "Kill \"C:\\Reports\\old.xlsx\"…", o: ["Deletes the file permanently, without the Recycle Bin", "Closes Excel", "Moves it to Recycle Bin", "Renames it"], a: 0, e: "Be very careful with it." },
          { q: "Which line skips the header of each file?", code: ["Set src = wb.Worksheets(1).Range(\"A1\").CurrentRegion", "\nSet src = src.Offset(1).Resize(src.Rows.Count - 1)", "\nwb.Close SaveChanges:=False"], a: 1, e: "Move down one row and make it one row shorter." },
          { q: "Monthly files with exactly the same layout, no other actions needed. Simplest tool?", o: ["Power Query › From Folder", "A VBA loop", "Copy and paste by hand", "A UserForm"], a: 0, e: "Use VBA when you also need actions or odd layouts." }
        ]
    },
    'vba-pivot': {
      body: `<p>A monthly report is usually: refresh the data, set the filters, update the charts, copy the result. VBA does all of it with one button.</p>
<p><b>Refresh everything</b> (Power Query queries, PivotTables):</p>
<pre class="code">ThisWorkbook.RefreshAll
Application.CalculateUntilAsyncQueriesDone   ' wait for queries to finish</pre>
<p><b>Change a PivotTable filter:</b></p>
<pre class="code">Dim pt As PivotTable
Set pt = ThisWorkbook.Worksheets("Report").PivotTables("ptCity")
pt.PivotFields("Status").ClearAllFilters
pt.PivotFields("Status").CurrentPage = "Delivered"     ' a field in the Filters area
pt.PivotCache.Refresh</pre>
<svg viewBox="0 0 340 66" role="img" aria-label="An automated report: refresh data, set the pivot filter, read the numbers, and the charts update with the pivot" style="width:100%;max-width:440px;display:block;margin:12px auto;font-family:inherit"><g font-size="10" fill="var(--ink)"><rect x="5.0" y="14" width="73.5" height="30" rx="3" fill="var(--excel-soft)" stroke="var(--line)" opacity="1"/><text x="41.75" y="31.975" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--ink)">RefreshAll</text><text x="41.75" y="58" text-anchor="middle" font-size="8" fill="var(--muted)">queries + pivots</text><line x1="79.5" y1="29" x2="89.5" y2="29" stroke="var(--excel)" stroke-width="1.2"/><polygon points="89.5,29 84.1,31.6 84.1,26.4" fill="var(--excel)"/><rect x="90.5" y="14" width="73.5" height="30" rx="3" fill="var(--sql-soft)" stroke="var(--line)" opacity="1"/><text x="127.25" y="31.975" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--ink)">Set filters</text><text x="127.25" y="58" text-anchor="middle" font-size="8" fill="var(--muted)">Status = Delivered</text><line x1="165.0" y1="29" x2="175.0" y2="29" stroke="var(--excel)" stroke-width="1.2"/><polygon points="175.0,29 169.6,31.6 169.6,26.4" fill="var(--excel)"/><rect x="176.0" y="14" width="73.5" height="30" rx="3" fill="var(--excel-soft)" stroke="var(--line)" opacity="1"/><text x="212.75" y="31.975" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--ink)">Read results</text><text x="212.75" y="58" text-anchor="middle" font-size="8" fill="var(--muted)">GetPivotData</text><line x1="250.5" y1="29" x2="260.5" y2="29" stroke="var(--excel)" stroke-width="1.2"/><polygon points="260.5,29 255.1,31.6 255.1,26.4" fill="var(--excel)"/><rect x="261.5" y="14" width="73.5" height="30" rx="3" fill="var(--sql-soft)" stroke="var(--line)" opacity="1"/><text x="298.25" y="31.975" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--ink)">Charts follow</text><text x="298.25" y="58" text-anchor="middle" font-size="8" fill="var(--muted)">linked to pivot</text></g></svg>
<p><b>Read a value from a pivot</b> safely with <code>pt.GetPivotData("Amount", "Category", "Electronics").Value</code>: it finds the cell by its labels, wherever the pivot puts it.</p>
<p><b>Create a pivot from code</b> (when every month needs a new one):</p>
<pre class="code">Dim pc As PivotCache
Set pc = ThisWorkbook.PivotCaches.Create(xlDatabase, ws.Range("A1").CurrentRegion)
Set pt = pc.CreatePivotTable(ThisWorkbook.Worksheets("Report").Range("A3"), "ptCity")
pt.PivotFields("City").Orientation = xlRowField
pt.AddDataField pt.PivotFields("Amount"), "Revenue", xlSum</pre>
<p><b>Charts</b> linked to a pivot or a Table update by themselves. From code you can change a title:</p>
<pre class="code">ws.ChartObjects("chRevenue").Chart.ChartTitle.Text = _
    "Revenue, " &amp; Format(Date, "mmmm yyyy")</pre>
<p><b>Better design:</b> keep the data in an Excel Table, build the pivots and charts once by hand, and let the macro only refresh, filter and export. Code that builds everything from scratch is longer and breaks more often.</p>`,
      syntax: `ThisWorkbook.RefreshAll
Set pt = ws.PivotTables("ptCity")
pt.PivotFields("Status").CurrentPage = "Delivered"
pt.PivotCache.Refresh
pt.GetPivotData("Amount", "Category", "Electronics").Value
PivotCaches.Create(xlDatabase, range).CreatePivotTable(dest, name)
ws.ChartObjects("ch").Chart.ChartTitle.Text = …`,
      tryq: { q: "The pivot shows Amount by Category. The macro sets the Status filter to \"Delivered\". What does GetPivotData(\"Amount\", \"Category\", \"Electronics\") return?", a: 1640, tol: 0.01, e: "Delivered Electronics: 420 + 310 + 520 + 390 = 1,640." },
      quiz: [
          { q: "Why GetPivotData instead of reading cell B5 of the pivot?", o: ["It finds the value by labels, even when the layout changes", "It is the only way", "It refreshes the pivot", "It is shorter"], a: 0, e: "B5 may hold another category next month." },
          { q: "ThisWorkbook.RefreshAll refreshes…", o: ["Queries, connections and PivotTables", "Only formulas", "Only charts", "The VBA code"], a: 0, e: "Wait for async queries before reading results." },
          { q: "A good report macro usually…", o: ["Refreshes, filters and exports a report built once by hand", "Builds every chart from zero each month", "Copies values by hand", "Deletes the data model"], a: 0, e: "Less code, fewer breakages." },
          { q: "Which line sets the filter?", code: ["pt.PivotFields(\"Status\").ClearAllFilters", "\npt.PivotFields(\"Status\").CurrentPage = \"Delivered\"", "\npt.PivotCache.Refresh"], a: 1, e: "CurrentPage is the filter for a field in the Filters area." },
          { q: "A chart based on a PivotTable after the pivot refreshes…", o: ["Updates by itself", "Must be rebuilt", "Is deleted", "Shows old data forever"], a: 0, e: "Pivot charts follow the pivot." }
        ]
    },
    'vba-export': {
      body: `<p>The last step of many reports is sending them. VBA can save PDFs, save clean copies without formulas, and prepare Outlook emails.</p>
<p><b>PDF of a sheet:</b></p>
<pre class="code">Dim path As String
path = ThisWorkbook.Path &amp; "\\Report_" &amp; Format(Date, "yyyy-mm") &amp; ".pdf"
ThisWorkbook.Worksheets("Report").ExportAsFixedFormat Type:=xlTypePDF, Filename:=path</pre>
<p>Set the <b>print area</b> and Page Layout (fit to 1 page wide) once by hand; the PDF follows them.</p>
<p><b>A values-only copy</b> (no formulas, no links to your files, no hidden sheets):</p>
<pre class="code">ThisWorkbook.Worksheets("Report").Copy           ' creates a new workbook with that sheet
With ActiveWorkbook
    .Worksheets(1).UsedRange.Value = .Worksheets(1).UsedRange.Value
    .SaveAs ThisWorkbook.Path &amp; "\\Report_values.xlsx", FileFormat:=xlOpenXMLWorkbook
    .Close False
End With</pre>
<svg viewBox="0 0 340 66" role="img" aria-label="One report per city: filter, save PDF, prepare an email with it attached, then the next city" style="width:100%;max-width:440px;display:block;margin:12px auto;font-family:inherit"><g font-size="10" fill="var(--ink)"><rect x="5.0" y="14" width="73.5" height="30" rx="3" fill="var(--excel-soft)" stroke="var(--line)" opacity="1"/><text x="41.75" y="31.975" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--ink)">Filter city</text><text x="41.75" y="58" text-anchor="middle" font-size="8" fill="var(--muted)">Chisinau…</text><line x1="79.5" y1="29" x2="89.5" y2="29" stroke="var(--excel)" stroke-width="1.2"/><polygon points="89.5,29 84.1,31.6 84.1,26.4" fill="var(--excel)"/><rect x="90.5" y="14" width="73.5" height="30" rx="3" fill="var(--sql-soft)" stroke="var(--line)" opacity="1"/><text x="127.25" y="31.975" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--ink)">PDF</text><text x="127.25" y="58" text-anchor="middle" font-size="8" fill="var(--muted)">Report_Chisinau</text><line x1="165.0" y1="29" x2="175.0" y2="29" stroke="var(--excel)" stroke-width="1.2"/><polygon points="175.0,29 169.6,31.6 169.6,26.4" fill="var(--excel)"/><rect x="176.0" y="14" width="73.5" height="30" rx="3" fill="var(--excel-soft)" stroke="var(--line)" opacity="1"/><text x="212.75" y="31.975" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--ink)">Email draft</text><text x="212.75" y="58" text-anchor="middle" font-size="8" fill="var(--muted)">Display, not Send</text><line x1="250.5" y1="29" x2="260.5" y2="29" stroke="var(--excel)" stroke-width="1.2"/><polygon points="260.5,29 255.1,31.6 255.1,26.4" fill="var(--excel)"/><rect x="261.5" y="14" width="73.5" height="30" rx="3" fill="var(--sql-soft)" stroke="var(--line)" opacity="1"/><text x="298.25" y="31.975" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--ink)">Next city</text><text x="298.25" y="58" text-anchor="middle" font-size="8" fill="var(--muted)">loop</text></g></svg>
<p><b>Email through Outlook</b> (desktop Outlook must be installed):</p>
<pre class="code">Dim ol As Object, m As Object
Set ol = CreateObject("Outlook.Application")
Set m = ol.CreateItem(0)
With m
    .To = ws.Range("B2").Value              ' from a recipients sheet, not typed in the code
    .Subject = "Hristalic Corporation report, " &amp; Format(Date, "mmmm yyyy")
    .Body = "Hello," &amp; vbCrLf &amp; "Please find the report attached."
    .Attachments.Add path
    .Display                                 ' show the draft; .Send sends at once
End With</pre>
<p><b>Use .Display while testing</b> and for anything external. A loop with <code>.Send</code> and one wrong row sends the wrong city's numbers to the wrong person, and cannot be taken back. Check recipients and attachments in a log sheet first. Never send personal data unless it is allowed and needed (Foundations › Privacy).</p>`,
      syntax: `ws.ExportAsFixedFormat Type:=xlTypePDF, Filename:=path
Format(Date, "yyyy-mm") in file names
ws.Copy → new workbook · .UsedRange.Value = .UsedRange.Value · .SaveAs … xlOpenXMLWorkbook
Set ol = CreateObject("Outlook.Application") · ol.CreateItem(0)
.To .Subject .Body .Attachments.Add path
.Display (check) · .Send (no way back)`,
      tryq: { q: "The macro makes, for each of the 4 cities, a PDF and a values-only .xlsx copy, and one email draft per city with both files attached. How many files does it save?", a: 8, tol: 0.01, e: "4 cities × 2 files = 8 files; the 4 emails are drafts, not files." },
      quiz: [
          { q: "Why save a values-only copy before sending?", o: ["No formulas, links or hidden data go out", "It is smaller only", "Outlook needs it", "To make it a PDF"], a: 0, e: "The receiver sees exactly the numbers, nothing else." },
          { q: "While testing an email macro, use…", o: [".Display", ".Send", ".Delete", ".Close"], a: 0, e: "Check the draft before anything leaves." },
          { q: "Format(Date, \"yyyy-mm\") in a file name gives…", o: ["2026-12", "12/2026", "December", "2026"], a: 0, e: "Year first sorts files in date order." },
          { q: "Which line attaches the PDF?", code: [".Subject = \"Hristalic Corporation report\"", "\n.Attachments.Add path", "\n.Display"], a: 1, e: "path is the PDF file just saved." },
          { q: "Recipients should come from…", o: ["A recipients sheet that someone checks", "Typed inside the code", "A random list", "The Immediate window"], a: 0, e: "Easy to update and to review." }
        ]
    },
    'vba-sql': {
      body: `<p>Excel can pull data directly from a database (MySQL, SQL Server, Oracle). Usually the best way is <b>Power Query › Get Data › From Database</b>: no code, refreshable. VBA is useful when the query depends on choices made in the file (a month from a dropdown) or is part of a bigger macro.</p>
<svg viewBox="0 0 340 66" role="img" aria-label="VBA opens a connection, sends a query, receives a recordset and pastes it into a sheet" style="width:100%;max-width:440px;display:block;margin:12px auto;font-family:inherit"><g font-size="10" fill="var(--ink)"><rect x="5.0" y="14" width="73.5" height="30" rx="3" fill="var(--excel-soft)" stroke="var(--line)" opacity="1"/><text x="41.75" y="31.975" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--ink)">Connection</text><text x="41.75" y="58" text-anchor="middle" font-size="8" fill="var(--muted)">ODBC / driver</text><line x1="79.5" y1="29" x2="89.5" y2="29" stroke="var(--excel)" stroke-width="1.2"/><polygon points="89.5,29 84.1,31.6 84.1,26.4" fill="var(--excel)"/><rect x="90.5" y="14" width="73.5" height="30" rx="3" fill="var(--sql-soft)" stroke="var(--line)" opacity="1"/><text x="127.25" y="31.975" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--ink)">SQL query</text><text x="127.25" y="58" text-anchor="middle" font-size="8" fill="var(--muted)">SELECT …</text><line x1="165.0" y1="29" x2="175.0" y2="29" stroke="var(--excel)" stroke-width="1.2"/><polygon points="175.0,29 169.6,31.6 169.6,26.4" fill="var(--excel)"/><rect x="176.0" y="14" width="73.5" height="30" rx="3" fill="var(--excel-soft)" stroke="var(--line)" opacity="1"/><text x="212.75" y="31.975" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--ink)">Recordset</text><text x="212.75" y="58" text-anchor="middle" font-size="8" fill="var(--muted)">rows in memory</text><line x1="250.5" y1="29" x2="260.5" y2="29" stroke="var(--excel)" stroke-width="1.2"/><polygon points="260.5,29 255.1,31.6 255.1,26.4" fill="var(--excel)"/><rect x="261.5" y="14" width="73.5" height="30" rx="3" fill="var(--sql-soft)" stroke="var(--line)" opacity="1"/><text x="298.25" y="31.975" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--ink)">Sheet</text><text x="298.25" y="58" text-anchor="middle" font-size="8" fill="var(--muted)">paste rows</text></g></svg>
<p>VBA uses <b>ADO</b> (ActiveX Data Objects). The connection needs a driver installed on the computer, for MySQL the "MySQL ODBC Connector".</p>
<pre class="code">Dim cn As Object, rs As Object, sql As String
Set cn = CreateObject("ADODB.Connection")
cn.Open "DSN=Hristalic Corporation"                    ' a data source set up in Windows, which holds the login
sql = "SELECT city, SUM(amount) AS revenue " &amp; _
      "FROM orders WHERE status = 'Delivered' " &amp; _
      "GROUP BY city ORDER BY revenue DESC"
Set rs = cn.Execute(sql)
ws.Range("A2").CopyFromRecordset rs     ' all rows in one step
rs.Close: cn.Close</pre>
<p><b>Headers:</b> CopyFromRecordset pastes data only. Write the column names from <code>rs.Fields(i).Name</code> into row 1, or type them once.</p>
<p><b>Never put passwords in the code.</b> Anyone who opens the editor can read them, and files get forwarded. Use a <b>DSN</b> (a named data source configured in Windows ODBC settings), Windows login (integrated security), or ask for the password at run time and do not store it.</p>
<p><b>User input in SQL:</b> building SQL by joining text with what a user typed lets a wrong or malicious input change the query (SQL injection). Use a parameterised command (<code>ADODB.Command</code> with <code>?</code> placeholders), or at least only allow values from a fixed list such as a dropdown of months.</p>
<p><b>Read only:</b> analysis macros should SELECT. Writing to a production database from Excel belongs to engineering work, with permissions and review.</p>`,
      syntax: `Set cn = CreateObject("ADODB.Connection")
cn.Open "DSN=Hristalic Corporation"        no passwords in code
Set rs = cn.Execute("SELECT …")
ws.Range("A2").CopyFromRecordset rs
rs.Fields(i).Name   column headers
rs.Close · cn.Close
User input → ADODB.Command with ? parameters
Often simpler: Power Query › Get Data › From Database`,
      tryq: { q: "The query returns delivered revenue per city for the 4 cities. The macro writes headers in row 1 and CopyFromRecordset at A2. What is the last filled row?", a: 5, tol: 0.01, e: "Header in row 1, four city rows in rows 2 to 5." },
      quiz: [
          { q: "Where should the database password be?", o: ["Not in the code: a DSN, Windows login or asked at run time", "In a comment", "In cell A1", "In the module name"], a: 0, e: "Code is easy to read and files get forwarded." },
          { q: "CopyFromRecordset pastes…", o: ["The data rows, without headers", "Headers only", "The SQL text", "A chart"], a: 0, e: "Write headers from rs.Fields." },
          { q: "A user types a city into a cell and the macro builds WHERE city = '…' from it. The risk is…", o: ["SQL injection: the input can change the query", "Slower Excel", "No risk", "The sheet is hidden"], a: 0, e: "Use parameters or a fixed list of values." },
          { q: "Which line sends the query?", code: ["cn.Open \"DSN=Hristalic Corporation\"", "\nSet rs = cn.Execute(sql)", "\nrs.Close"], a: 1, e: "Execute returns a recordset." },
          { q: "A refreshable table from one fixed query, no other steps. Simplest tool?", o: ["Power Query › From Database", "VBA with ADO", "Copy from MySQL Workbench by hand", "A UDF"], a: 0, e: "Use VBA when the query depends on the file or is part of a bigger macro." }
        ]
    },
    'vba-maintain': {
      body: `<p>A macro used by a team for years needs more than working code. If only you understand it, it becomes a risk when you go on holiday.</p>
<p><b>Structure:</b></p>
<ul><li>One main Sub that reads like a list of steps, calling small Subs: <code>LoadData</code>, <code>CleanData</code>, <code>BuildReport</code>, <code>ExportPDF</code>.</li>
<li><b>Option Explicit</b> everywhere, clear names (<code>lastRow</code>, not <code>x</code>), and comments that say <b>why</b>.</li>
<li><b>Constants</b> for fixed values at the top: <code>Const VAT_RATE As Double = 0.2</code>.</li></ul>
<svg viewBox="0 0 340 66" role="img" aria-label="A maintainable macro: a short main procedure that calls one small procedure per step" style="width:100%;max-width:440px;display:block;margin:12px auto;font-family:inherit"><g font-size="10" fill="var(--ink)"><rect x="5.0" y="14" width="56.4" height="30" rx="3" fill="var(--excel-soft)" stroke="var(--line)" opacity="1"/><text x="33.2" y="31.975" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--ink)">Main</text><text x="33.2" y="58" text-anchor="middle" font-size="8" fill="var(--muted)">the list of steps</text><line x1="62.4" y1="29" x2="72.4" y2="29" stroke="var(--excel)" stroke-width="1.2"/><polygon points="72.4,29 67.0,31.6 67.0,26.4" fill="var(--excel)"/><rect x="73.4" y="14" width="56.4" height="30" rx="3" fill="var(--sql-soft)" stroke="var(--line)" opacity="1"/><text x="101.60000000000001" y="31.975" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--ink)">LoadData</text><text x="101.60000000000001" y="58" text-anchor="middle" font-size="8" fill="var(--muted)">one job</text><line x1="130.8" y1="29" x2="140.8" y2="29" stroke="var(--excel)" stroke-width="1.2"/><polygon points="140.8,29 135.4,31.6 135.4,26.4" fill="var(--excel)"/><rect x="141.8" y="14" width="56.4" height="30" rx="3" fill="var(--excel-soft)" stroke="var(--line)" opacity="1"/><text x="170.0" y="31.975" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--ink)">CleanData</text><text x="170.0" y="58" text-anchor="middle" font-size="8" fill="var(--muted)">one job</text><line x1="199.20000000000002" y1="29" x2="209.20000000000002" y2="29" stroke="var(--excel)" stroke-width="1.2"/><polygon points="209.20000000000002,29 203.8,31.6 203.8,26.4" fill="var(--excel)"/><rect x="210.20000000000002" y="14" width="56.4" height="30" rx="3" fill="var(--sql-soft)" stroke="var(--line)" opacity="1"/><text x="238.4" y="31.975" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--ink)">BuildReport</text><text x="238.4" y="58" text-anchor="middle" font-size="8" fill="var(--muted)">one job</text><line x1="267.6" y1="29" x2="277.6" y2="29" stroke="var(--excel)" stroke-width="1.2"/><polygon points="277.6,29 272.2,31.6 272.2,26.4" fill="var(--excel)"/><rect x="278.6" y="14" width="56.4" height="30" rx="3" fill="var(--excel-soft)" stroke="var(--line)" opacity="1"/><text x="306.8" y="31.975" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--ink)">Export</text><text x="306.8" y="58" text-anchor="middle" font-size="8" fill="var(--muted)">one job</text></g></svg>
<p><b>A Settings sheet</b> holds what changes: folder paths, recipients, the target, the month. People update the sheet, not the code. Read it with named cells:</p>
<pre class="code">folder = ThisWorkbook.Names("ExportFolder").RefersToRange.Value</pre>
<p><b>Logging:</b> write one row per run to a Log sheet: date, user (<code>Environ("USERNAME")</code>), rows processed, result, error. When someone asks "did the report run on Monday?", you know.</p>
<p><b>Sharing macros:</b></p>
<ul><li><b>Personal Macro Workbook</b> (PERSONAL.XLSB): your own macros, available in every file, only on your computer.</li>
<li><b>Add-in (.xlam):</b> macros packed as a file colleagues install once; it can add its own ribbon buttons.</li>
<li><b>Security:</b> companies allow macros from <b>Trusted Locations</b> or files with a <b>digital signature</b>. Ask IT how macros are approved before you share one.</li></ul>
<p><b>Versioning:</b> export modules (.bas files) and keep them in Git (Tools › Git) so changes are reviewed and can be undone.</p>
<p><b>When to move on:</b> VBA does not run in Excel on the web or in Teams. For browser and cloud work, <b>Office Scripts</b> (TypeScript) and <b>Power Automate</b> are the modern options; for heavy data, <b>Python</b> or a database. The habits from this subject carry over.</p>`,
      syntax: `Sub Main(): LoadData: CleanData: BuildReport: ExportPDF: End Sub
Const VAT_RATE As Double = 0.2
Settings sheet + named cells for paths, recipients, month
Log sheet: Now, Environ("USERNAME"), rows, result
PERSONAL.XLSB (you) · .xlam add-in (team) · Trusted Location / signature
Export .bas → Git
Web/cloud: Office Scripts, Power Automate`,
      tryq: { q: "Const VAT_RATE As Double = 0.2. A net price of 250 becomes price * (1 + VAT_RATE). What is the gross price?", a: 300, tol: 0.01, e: "250 × 1.2 = 300. When VAT changes, you edit one line, not twenty." },
      quiz: [
          { q: "The export folder changes every year. Where should it be stored?", o: ["A Settings sheet (named cell) the macro reads", "Typed in five places in the code", "In a comment", "In the file name"], a: 0, e: "People update the sheet, not the code." },
          { q: "A macro used by the whole team, installed once, with its own ribbon button, is best shared as…", o: ["An .xlam add-in", "PERSONAL.XLSB", "An emailed .bas file", "A .csv file"], a: 0, e: "PERSONAL.XLSB is only on your computer." },
          { q: "Why a Log sheet?", o: ["To know when it ran, who ran it and what happened", "To make it faster", "Excel requires it", "To hide errors"], a: 0, e: "Answers \"did it run on Monday?\" in seconds." },
          { q: "Which line makes the main macro easy to read?", code: ["Sub Main()", "\n    LoadData: CleanData: BuildReport: ExportPDF", "\nEnd Sub"], a: 1, e: "Each step is a small Sub with one job." },
          { q: "The team moves to Excel on the web. VBA macros…", o: ["Do not run there; Office Scripts or Power Automate are the options", "Run the same", "Become faster", "Turn into formulas"], a: 0, e: "VBA is desktop only." }
        ]
    },
    'vba-trap-select': {
      body: `<p><b>The trap:</b> recorded macros and copied examples use <code>Select</code>, <code>Activate</code>, <code>ActiveSheet</code> and <code>Range("A1")</code> without a sheet. They depend on what is on screen when the macro starts.</p>
<pre class="code">Sheets("Report").Select
Range("A2:F100").ClearContents        ' clears the Report… if it is still active</pre>
<p>A colleague runs it from the Orders sheet after the first line was edited out, or an event activates another sheet in between: the macro clears the <b>Orders</b> data instead. There is no Undo.</p>
<svg viewBox="0 0 340 94" role="img" aria-label="Range without a sheet hits whatever sheet is active: here the data sheet gets cleared" style="width:100%;max-width:460px;display:block;margin:12px auto;font-family:inherit"><g font-size="10" fill="var(--ink)"><text x="85" y="14" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--ink)">Before</text><text x="260" y="14" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--excel)">After</text><rect x="10.0" y="22" width="75.0" height="16" rx="3" fill="var(--sunk)" stroke="var(--line)" opacity="1"/><text x="47.5" y="32.8" text-anchor="middle" font-size="8" font-weight="700" fill="var(--ink)">Orders (active)</text><rect x="85.0" y="22" width="75.0" height="16" rx="3" fill="var(--sunk)" stroke="var(--line)" opacity="1"/><rect x="10.0" y="38" width="75.0" height="16" rx="3" fill="none" stroke="var(--line)" opacity="1"/><text x="47.5" y="48.8" text-anchor="middle" font-size="8" fill="var(--ink)">1001</text><rect x="85.0" y="38" width="75.0" height="16" rx="3" fill="none" stroke="var(--line)" opacity="1"/><text x="122.5" y="48.8" text-anchor="middle" font-size="8" fill="var(--ink)">420</text><rect x="10.0" y="54" width="75.0" height="16" rx="3" fill="none" stroke="var(--line)" opacity="1"/><text x="47.5" y="64.8" text-anchor="middle" font-size="8" fill="var(--ink)">1002</text><rect x="85.0" y="54" width="75.0" height="16" rx="3" fill="none" stroke="var(--line)" opacity="1"/><text x="122.5" y="64.8" text-anchor="middle" font-size="8" fill="var(--ink)">85</text><rect x="10.0" y="70" width="75.0" height="16" rx="3" fill="none" stroke="var(--line)" opacity="1"/><text x="47.5" y="80.8" text-anchor="middle" font-size="8" fill="var(--ink)">1003</text><rect x="85.0" y="70" width="75.0" height="16" rx="3" fill="none" stroke="var(--line)" opacity="1"/><text x="122.5" y="80.8" text-anchor="middle" font-size="8" fill="var(--ink)">60</text><rect x="185.0" y="22" width="75.0" height="16" rx="3" fill="var(--sunk)" stroke="var(--line)" opacity="1"/><text x="222.5" y="32.8" text-anchor="middle" font-size="8" font-weight="700" fill="var(--ink)">Orders (active)</text><rect x="260.0" y="22" width="75.0" height="16" rx="3" fill="var(--sunk)" stroke="var(--line)" opacity="1"/><rect x="185.0" y="38" width="75.0" height="16" rx="3" fill="var(--excel-soft)" stroke="var(--line)" opacity="1"/><rect x="260.0" y="38" width="75.0" height="16" rx="3" fill="var(--excel-soft)" stroke="var(--line)" opacity="1"/><rect x="185.0" y="54" width="75.0" height="16" rx="3" fill="var(--excel-soft)" stroke="var(--line)" opacity="1"/><rect x="260.0" y="54" width="75.0" height="16" rx="3" fill="var(--excel-soft)" stroke="var(--line)" opacity="1"/><rect x="185.0" y="70" width="75.0" height="16" rx="3" fill="var(--excel-soft)" stroke="var(--line)" opacity="1"/><rect x="260.0" y="70" width="75.0" height="16" rx="3" fill="var(--excel-soft)" stroke="var(--line)" opacity="1"/><line x1="162" y1="53.33333333333333" x2="183" y2="53.33333333333333" stroke="var(--excel)" stroke-width="1.4"/><polygon points="183,53.33333333333333 177.6,55.9 177.6,50.7" fill="var(--excel)"/></g></svg>
<p><b>The fix:</b> always name the workbook and sheet, through a variable, and never select:</p>
<pre class="code">Dim rep As Worksheet
Set rep = ThisWorkbook.Worksheets("Report")
rep.Range("A2:F100").ClearContents</pre>
<p>Search your code for <code>Select</code>, <code>Activate</code>, <code>ActiveSheet</code>, <code>ActiveCell</code> and <code>Selection</code>. Each one is a place where the result depends on the screen.</p>`,
      syntax: `Risky: Sheets("X").Select / Range("A1") / ActiveSheet / Selection
Safe:  Set ws = ThisWorkbook.Worksheets("X") · ws.Range("A1")`,
      tryq: { q: "A macro has 6 lines that use Range(…) without a sheet, 2 with Selection and 1 with ActiveSheet. How many lines depend on what is on screen?", a: 9, tol: 0.01, e: "6 + 2 + 1 = 9 lines to fix." },
      quiz: [
          { q: "Range(\"A2:F100\").ClearContents with no sheet clears…", o: ["The active sheet", "The first sheet", "The Report sheet always", "Nothing"], a: 0, e: "Unqualified ranges follow the screen." },
          { q: "The safe pattern is…", o: ["Set ws = ThisWorkbook.Worksheets(\"Report\"), then ws.Range(…)", "Sheets(\"Report\").Select first", "Activate twice", "Use Selection"], a: 0, e: "Name the object, act on it." },
          { q: "Which word is NOT a warning sign?", code: ["Selection", " · ActiveSheet", " · ThisWorkbook"], a: 2, e: "ThisWorkbook always means the file with the code." }
        ]
    },
    'vba-trap-undo': {
      body: `<p><b>The trap:</b> after a macro, the Undo list is empty. If it deleted 300 rows or overwrote a column of formulas with values, Ctrl+Z cannot bring them back. If the file was then saved, the old version is gone too.</p>
<svg viewBox="0 0 340 66" role="img" aria-label="After a macro runs, Ctrl+Z cannot undo its changes" style="width:100%;max-width:440px;display:block;margin:12px auto;font-family:inherit"><g font-size="10" fill="var(--ink)"><rect x="5.0" y="14" width="73.5" height="30" rx="3" fill="var(--excel-soft)" stroke="var(--line)" opacity="1"/><text x="41.75" y="31.975" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--ink)">Macro runs</text><text x="41.75" y="58" text-anchor="middle" font-size="8" fill="var(--muted)">one click</text><line x1="79.5" y1="29" x2="89.5" y2="29" stroke="var(--excel)" stroke-width="1.2"/><polygon points="89.5,29 84.1,31.6 84.1,26.4" fill="var(--excel)"/><rect x="90.5" y="14" width="73.5" height="30" rx="3" fill="var(--sql-soft)" stroke="var(--line)" opacity="1"/><text x="127.25" y="31.975" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--ink)">Rows deleted</text><text x="127.25" y="58" text-anchor="middle" font-size="8" fill="var(--muted)">300 rows</text><line x1="165.0" y1="29" x2="175.0" y2="29" stroke="var(--excel)" stroke-width="1.2"/><polygon points="175.0,29 169.6,31.6 169.6,26.4" fill="var(--excel)"/><rect x="176.0" y="14" width="73.5" height="30" rx="3" fill="var(--excel-soft)" stroke="var(--line)" opacity="1"/><text x="212.75" y="31.975" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--ink)">Ctrl+Z</text><text x="212.75" y="58" text-anchor="middle" font-size="8" fill="var(--muted)">pressed</text><line x1="250.5" y1="29" x2="260.5" y2="29" stroke="var(--excel)" stroke-width="1.2"/><polygon points="260.5,29 255.1,31.6 255.1,26.4" fill="var(--excel)"/><rect x="261.5" y="14" width="73.5" height="30" rx="3" fill="var(--sql-soft)" stroke="var(--line)" opacity="1"/><text x="298.25" y="31.975" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--ink)">Nothing</text><text x="298.25" y="58" text-anchor="middle" font-size="8" fill="var(--muted)">Undo list empty</text></g></svg>
<p><b>Protect yourself and your users:</b></p>
<ul><li><b>Confirm</b> before deleting or overwriting: <code>If MsgBox("Delete 3 cancelled orders?", vbYesNo) = vbNo Then Exit Sub</code>, with the real count in the message.</li>
<li><b>Work on a copy:</b> copy the sheet first (<code>ws.Copy After:=ws</code>) or save a backup (<code>ThisWorkbook.SaveCopyAs path &amp; "backup_" &amp; Format(Now, "yyyymmdd_hhnn") &amp; ".xlsm"</code>).</li>
<li><b>Mark instead of delete</b> where possible: write "remove" in a column and let a filter hide those rows.</li>
<li><b>Test on a test file,</b> never first on the real one.</li>
<li><b>Do not save automatically</b> at the end of a macro that changes data, so the user can still close without saving.</li></ul>`,
      syntax: `If MsgBox("Delete " & n & " rows?", vbYesNo) = vbNo Then Exit Sub
ThisWorkbook.SaveCopyAs backupPath
ws.Copy After:=ws        copy before changing
Mark rows instead of deleting · test on a copy`,
      tryq: { q: "A macro saves a backup before every run. It runs once every working day, 5 days a week. How many backup files exist after 4 weeks if nobody deletes them?", a: 20, tol: 0.01, e: "5 × 4 = 20. Delete old backups after a while, or keep only the last few." },
      quiz: [
          { q: "After a macro deleted rows, Ctrl+Z…", o: ["Does not bring them back", "Restores them", "Restores the last row only", "Runs the macro again"], a: 0, e: "The Undo list is cleared by macros." },
          { q: "The best confirmation message is…", o: ["\"Delete 3 cancelled orders?\" with the real count", "\"Are you sure?\"", "No message", "\"OK\""], a: 0, e: "The count lets the user spot a mistake." },
          { q: "Which line makes a backup before changes?", code: ["ThisWorkbook.SaveCopyAs backupPath", "\nThisWorkbook.Save", "\nThisWorkbook.Close"], a: 0, e: "SaveCopyAs saves a copy and keeps the current file open." }
        ]
    },
    'vba-trap-loop': {
      body: `<p><b>The trap:</b> a <code>Do While</code> loop whose condition never becomes false runs forever. Excel shows "Not responding".</p>
<pre class="code">i = 2
Do While ws.Cells(i, 1).Value &lt;&gt; ""
    total = total + ws.Cells(i, 5).Value
Loop                ' i never changes: row 2 forever</pre>
<p><b>Break out:</b> press <b>Esc</b> or <b>Ctrl+Break</b> (on laptops often Ctrl+Fn+B or Ctrl+Pause). Excel asks to End or Debug; Debug shows the line it was on. If nothing reacts, close Excel from Task Manager, and unsaved work is lost. Save before running new code.</p>
<svg viewBox="0 0 340 66" role="img" aria-label="A loop that never moves: the counter never changes so the same row is tested again and again" style="width:100%;max-width:440px;display:block;margin:12px auto;font-family:inherit"><g font-size="10" fill="var(--ink)"><rect x="5.0" y="14" width="73.5" height="30" rx="3" fill="var(--excel-soft)" stroke="var(--line)" opacity="1"/><text x="41.75" y="31.975" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--ink)">i = 2</text><text x="41.75" y="58" text-anchor="middle" font-size="8" fill="var(--muted)">start</text><line x1="79.5" y1="29" x2="89.5" y2="29" stroke="var(--excel)" stroke-width="1.2"/><polygon points="89.5,29 84.1,31.6 84.1,26.4" fill="var(--excel)"/><rect x="90.5" y="14" width="73.5" height="30" rx="3" fill="var(--sql-soft)" stroke="var(--line)" opacity="1"/><text x="127.25" y="31.975" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--ink)">test row 2</text><text x="127.25" y="58" text-anchor="middle" font-size="8" fill="var(--muted)">not empty</text><line x1="165.0" y1="29" x2="175.0" y2="29" stroke="var(--excel)" stroke-width="1.2"/><polygon points="175.0,29 169.6,31.6 169.6,26.4" fill="var(--excel)"/><rect x="176.0" y="14" width="73.5" height="30" rx="3" fill="var(--excel-soft)" stroke="var(--line)" opacity="1"/><text x="212.75" y="31.975" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--ink)">add</text><text x="212.75" y="58" text-anchor="middle" font-size="8" fill="var(--muted)">total grows</text><line x1="250.5" y1="29" x2="260.5" y2="29" stroke="var(--excel)" stroke-width="1.2"/><polygon points="260.5,29 255.1,31.6 255.1,26.4" fill="var(--excel)"/><rect x="261.5" y="14" width="73.5" height="30" rx="3" fill="var(--sql-soft)" stroke="var(--line)" opacity="1"/><text x="298.25" y="31.975" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--ink)">i not changed</text><text x="298.25" y="58" text-anchor="middle" font-size="8" fill="var(--muted)">back to test</text></g></svg>
<p><b>Other ways to get stuck:</b> a Change event that writes cells without turning events off (it triggers itself); a For loop where the code changes <code>i</code> inside; deleting rows forward and adjusting i wrongly.</p>
<p><b>Prevent it:</b> make sure the loop moves (<code>i = i + 1</code>); prefer <code>For i = 2 To lastRow</code>, which always ends; add a safety limit while developing: <code>If i &gt; 100000 Then Exit Do</code>; and test with F8 for the first rounds.</p>`,
      syntax: `Esc or Ctrl+Break → End / Debug
Do While … i = i + 1 … Loop     (something must change)
For i = 2 To lastRow           (always ends)
If i > 100000 Then Exit Do     (safety limit)
Save before running new code`,
      tryq: { q: "The fixed loop adds i = i + 1. It starts at i = 2 and stops at the first empty cell in column A, which is row 14. How many times does the body run?", a: 12, tol: 0.01, e: "Rows 2 to 13: 12 rounds." },
      quiz: [
          { q: "Which keys interrupt a running macro?", o: ["Esc or Ctrl+Break", "Ctrl+Z", "F5", "Alt+F11"], a: 0, e: "Then choose End or Debug." },
          { q: "Which loop always ends?", o: ["For i = 2 To lastRow", "Do While True", "Do While x <> \"\" without changing anything", "A Change event writing its own cells"], a: 0, e: "For counts to a fixed end." },
          { q: "Which line is missing in the endless loop?", code: ["Do While ws.Cells(i, 1).Value <> \"\"", "\n    total = total + ws.Cells(i, 5).Value", "\n    i = i + 1", "\nLoop"], a: 2, e: "Without it, the same row is read forever." }
        ]
    },
    'vba-trap-dates': {
      body: `<p><b>The problem:</b> VBA works in <b>US format</b> internally. A text like "03/10/2026" written into a cell or converted with <code>CDate</code> can become <b>10 March</b> instead of 3 October, depending on the computer's settings. And values read from text files often arrive as text "85", which SUM ignores.</p>
<svg viewBox="0 0 340 78" role="img" aria-label="A day-first date text becomes the wrong date unless it is split and built with DateSerial" style="width:100%;max-width:460px;display:block;margin:12px auto;font-family:inherit"><g font-size="10" fill="var(--ink)"><text x="85" y="14" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--ink)">Before</text><text x="260" y="14" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--excel)">After</text><rect x="10.0" y="22" width="75.0" height="16" rx="3" fill="var(--sunk)" stroke="var(--line)" opacity="1"/><text x="47.5" y="32.8" text-anchor="middle" font-size="8" font-weight="700" fill="var(--ink)">Text</text><rect x="85.0" y="22" width="75.0" height="16" rx="3" fill="var(--sunk)" stroke="var(--line)" opacity="1"/><text x="122.5" y="32.8" text-anchor="middle" font-size="8" font-weight="700" fill="var(--ink)">Meant</text><rect x="10.0" y="38" width="75.0" height="16" rx="3" fill="none" stroke="var(--line)" opacity="1"/><text x="47.5" y="48.8" text-anchor="middle" font-size="8" fill="var(--ink)">03/10/2026</text><rect x="85.0" y="38" width="75.0" height="16" rx="3" fill="none" stroke="var(--line)" opacity="1"/><text x="122.5" y="48.8" text-anchor="middle" font-size="8" fill="var(--ink)">3 Oct</text><rect x="10.0" y="54" width="75.0" height="16" rx="3" fill="none" stroke="var(--line)" opacity="1"/><text x="47.5" y="64.8" text-anchor="middle" font-size="8" fill="var(--ink)">21/10/2026</text><rect x="85.0" y="54" width="75.0" height="16" rx="3" fill="none" stroke="var(--line)" opacity="1"/><text x="122.5" y="64.8" text-anchor="middle" font-size="8" fill="var(--ink)">21 Oct</text><rect x="185.0" y="22" width="75.0" height="16" rx="3" fill="var(--sunk)" stroke="var(--line)" opacity="1"/><text x="222.5" y="32.8" text-anchor="middle" font-size="8" font-weight="700" fill="var(--ink)">Written</text><rect x="260.0" y="22" width="75.0" height="16" rx="3" fill="var(--sunk)" stroke="var(--line)" opacity="1"/><text x="297.5" y="32.8" text-anchor="middle" font-size="8" font-weight="700" fill="var(--ink)">Excel</text><rect x="185.0" y="38" width="75.0" height="16" rx="3" fill="var(--excel-soft)" stroke="var(--line)" opacity="1"/><text x="222.5" y="48.8" text-anchor="middle" font-size="8" fill="var(--ink)">10.03.2026</text><rect x="260.0" y="38" width="75.0" height="16" rx="3" fill="var(--excel-soft)" stroke="var(--line)" opacity="1"/><text x="297.5" y="48.8" text-anchor="middle" font-size="8" fill="var(--ink)">10 Mar ✗</text><rect x="185.0" y="54" width="75.0" height="16" rx="3" fill="var(--excel-soft)" stroke="var(--line)" opacity="1"/><text x="222.5" y="64.8" text-anchor="middle" font-size="8" fill="var(--ink)">21/10/2026</text><rect x="260.0" y="54" width="75.0" height="16" rx="3" fill="var(--excel-soft)" stroke="var(--line)" opacity="1"/><text x="297.5" y="64.8" text-anchor="middle" font-size="8" fill="var(--ink)">text ✗</text><line x1="162" y1="48.0" x2="183" y2="48.0" stroke="var(--excel)" stroke-width="1.4"/><polygon points="183,48.0 177.6,50.6 177.6,45.4" fill="var(--excel)"/></g></svg>
<p>"21/10/2026" cannot be a US date (there is no month 21), so it may stay as text, and the column becomes a mix of real dates, wrong dates and text.</p>
<p><b>The fix:</b> never let Excel guess. Split the text and build the date yourself:</p>
<pre class="code">p = Split("03/10/2026", "/")
ws.Cells(i, 2).Value = DateSerial(CLng(p(2)), CLng(p(1)), CLng(p(0)))   ' year, month, day → 3 Oct 2026</pre>
<p>For ISO text "2026-10-03" use <code>DateSerial(Left(t, 4), Mid(t, 6, 2), Right(t, 2))</code>.</p>
<p><b>Numbers:</b> convert with <code>CDbl(Replace(t, ",", "."))</code> only after checking which separator the file uses, and test <code>IsNumeric</code> first. After the macro, check: <code>COUNT</code> of the column should equal the number of rows.</p>`,
      syntax: `Never: cell.Value = "03/10/2026" or CDate("03/10/2026")
p = Split(t, "/") → DateSerial(year, month, day)
ISO: DateSerial(Left(t,4), Mid(t,6,2), Right(t,2))
Numbers: IsNumeric → CDbl · check COUNT = rows`,
      tryq: { q: "The Raw sheet's Date column has 10 rows: 6 ISO texts and 4 day-first texts. After the fix, how many cells hold real dates?", a: 10, tol: 0.01, e: "All 10: both formats are split and built with DateSerial." },
      quiz: [
          { q: "Why can \"03/10/2026\" become 10 March?", o: ["VBA reads date texts in US order, month first", "Excel rounds dates", "The cell is too narrow", "It is a leap year"], a: 0, e: "Build dates with DateSerial instead." },
          { q: "How do you check that a column now holds only numbers or dates?", o: ["COUNT of the column equals the number of rows", "Look at the first cell", "Make it bold", "Sort it"], a: 0, e: "COUNT ignores text." },
          { q: "Which line builds 3 October 2026 for sure?", code: ["ws.Cells(2, 2).Value = \"03/10/2026\"", "\nws.Cells(2, 2).Value = DateSerial(2026, 10, 3)", "\nws.Cells(2, 2).Value = CDate(\"03/10/2026\")"], a: 1, e: "DateSerial(year, month, day) leaves nothing to guess." }
        ]
    }
  },
  examples: {
    'vba-what': { code: "Weekly task by hand: open export, delete 3 columns, format, sort, save as PDF (20 min)\nSame task as a macro: one button (5 seconds)", out: "Saved: about 16 hours a year", why: "VBA automates repeated actions; formulas and Power Query handle calculation and cleaning." },
    'vba-record': { code: "Recorded:\nRows(\"1:1\").Select\nSelection.Font.Bold = True\n\nCleaned:\nRows(1).Font.Bold = True", out: "Same result, one line, no selecting", why: "Record to learn the names, then clean the code." },
    'vba-editor': { code: "Sub Hello()\n    Range(\"H1\").Value = \"Report ready\"\n    Debug.Print \"Done at \" & Now\nEnd Sub", out: "H1: Report ready\nImmediate: Done at 04.12.2026 21:15:03", why: "A Sub runs from top to bottom; F8 shows each step." },
    'vba-objects': { code: "With Worksheets(\"Orders\")\n    .Range(\"A1:F1\").Font.Bold = True\n    Debug.Print .Cells(2, 5).Value\nEnd With", out: "Header row bold\nImmediate: 420", why: "Name the path to the object, then read or set its properties." },
    'vba-vars': { code: "Dim ws As Worksheet, total As Double\nSet ws = Worksheets(\"Orders\")\ntotal = WorksheetFunction.Sum(ws.Range(\"E2:E13\"))\nDebug.Print total", out: "2535", why: "Declare, assign (Set for objects), then use." },
    'vba-if': { code: "amount = ws.Cells(2, 5).Value   ' 420\nIf amount >= 300 Then\n    ws.Cells(2, 7).Value = \"Large\"\nElse\n    ws.Cells(2, 7).Value = \"Small\"\nEnd If", out: "G2: Large", why: "If chooses which lines run." },
    'vba-loops': { code: "total = 0\nFor i = 2 To 13\n    If ws.Cells(i, 3).Value = \"Balti\" Then total = total + ws.Cells(i, 5).Value\nNext i\nDebug.Print total", out: "520", why: "A loop visits every row; If decides what to do with each." },
    'vba-lastrow': { code: "lastRow = ws.Cells(ws.Rows.Count, \"A\").End(xlUp).Row\nDebug.Print lastRow, \"E2:E\" & lastRow", out: "13   E2:E13", why: "Find the end each time; never hard-code it." },
    'vba-msgbox': { code: "If MsgBox(\"Create the October report?\", vbYesNo) = vbYes Then\n    ' … build report …\n    MsgBox \"Done: 12 orders, 2,535 EUR\"\nEnd If", out: "Yes → report built, then \"Done: 12 orders, 2,535 EUR\"\nNo → nothing happens", why: "Ask before acting, report after." },
    'vba-sheets': { code: "For Each city In Array(\"Chisinau\", \"Balti\", \"Cahul\", \"Orhei\")\n    Set ws = ThisWorkbook.Worksheets.Add(After:=ThisWorkbook.Worksheets(ThisWorkbook.Worksheets.Count))\n    ws.Name = city\nNext city", out: "New tabs: Chisinau · Balti · Cahul · Orhei", why: "Create, name and fill sheets from a list." },
    'vba-clean': { code: "ws.Cells(10, 4).Value = UCase(Trim(ws.Cells(10, 4).Value))\nDebug.Print \"[\" & ws.Cells(10, 4).Value & \"]\"", out: "[C01]", why: "\"c01 \" becomes \"C01\", so it matches the Customers sheet." },
    'vba-debug': { code: "On Error GoTo Fail\nSet ws = ThisWorkbook.Worksheets(\"Order\")\nExit Sub\nFail:\nMsgBox \"Report not built: \" & Err.Description", out: "Report not built: Subscript out of range", why: "A clear message instead of the editor popping up." },
    'vba-udf': { code: "=DeliveryFee(E3)    E3 = 60\n=DeliveryFee(E2)    E2 = 420", out: "4.99\n0", why: "A UDF is used in cells like a built-in function." },
    'vba-arrays': { code: "data = ws.Range(\"A2:G13\").Value\nDebug.Print UBound(data, 1); UBound(data, 2); data(1, 3)", out: "12  7  Chisinau", why: "The array mirrors the range: rows, columns, values." },
    'vba-events': { code: "User changes F5 from \"Delivered\" to \"Returned\"\n→ Worksheet_Change runs", out: "H5: 04.12.2026 14:32", why: "An event stamps when each status changed, automatically." },
    'vba-forms': { code: "frmNewOrder.Show\n→ City: Balti · Amount: 130 · Status: Delivered · Add", out: "Row 14: 1013 | 04.12.2026 | Balti | | 130 | Delivered", why: "The form checks the input, then writes one clean row." },
    'vba-fast': { code: "t = Timer\n' … 50,000 rows with an array …\nDebug.Print Format(Timer - t, \"0.00\") & \" s\"", out: "0.21 s", why: "Measure first, then optimise the slow part." },
    'vba-dict': { code: "For Each k In d.Keys: Debug.Print k, d(k): Next k", out: "Chisinau  1020\nBalti     520\nCahul     405\nOrhei     590", why: "One pass over the rows, one total per key." },
    'vba-folder': { code: "Folder: branch_north.xlsx (40 rows), branch_south.xlsx (25 rows)", out: "All: 65 rows, column H shows the file name of each row", why: "One click combines every file and keeps the source." },
    'vba-pivot': { code: "pt.PivotFields(\"Status\").CurrentPage = \"Delivered\"\nDebug.Print pt.GetPivotData(\"Amount\", \"Category\", \"Electronics\").Value", out: "1640", why: "Filters and values by name, not by cell address." },
    'vba-export': { code: "For each city: filter → ExportAsFixedFormat → email .Display", out: "Report_Chisinau.pdf … Report_Orhei.pdf\n4 drafts open in Outlook for review", why: "Files and drafts are prepared; a person presses Send." },
    'vba-sql': { code: "sql = \"SELECT city, SUM(amount) AS revenue FROM orders WHERE status = 'Delivered' GROUP BY city ORDER BY revenue DESC\"\nws.Range(\"A2\").CopyFromRecordset cn.Execute(sql)", out: "Chisinau 680\nOrhei 590\nBalti 475\nCahul 405", why: "The database does the grouping; Excel shows the result." },
    'vba-maintain': { code: "Log sheet after a run:\n04.12.2026 09:02 | hristalic | 12 rows | OK", out: "Anyone can see when the report ran and how many rows it used", why: "Small habits make a macro safe to hand over." },
    'vba-trap-select': { code: "Run from the Orders sheet:\nRange(\"A2:F100\").ClearContents", out: "Orders data cleared, Report untouched", why: "Always name the sheet." },
    'vba-trap-undo': { code: "If MsgBox(\"Delete 3 cancelled orders?\", vbYesNo) = vbNo Then Exit Sub", out: "User sees the count and can stop", why: "Confirm with real numbers before anything irreversible." },
    'vba-trap-loop': { code: "Do While ws.Cells(i, 1).Value <> \"\"\n    total = total + ws.Cells(i, 5).Value\n    i = i + 1\nLoop", out: "total = 2535, loop ends at row 14", why: "Move the counter, or use For." },
    'vba-trap-dates': { code: "p = Split(\"21/10/2026\", \"/\")\nDebug.Print Format(DateSerial(CLng(p(2)), CLng(p(1)), CLng(p(0))), \"d mmm yyyy\")", out: "21 Oct 2026", why: "Split the text, then build the date." }
  }
});
