/* Hristalic content: GA4 (ga4).
   Long lesson texts (explanation, syntax, Try it, quiz) and worked examples. Loaded when this subject opens.
   Lesson titles, summaries and levels are in js/catalog.js. */
addContent('ga4', {
  lessons: {
    'ga4-1': {
      body: `<p><b>Google Analytics 4 (GA4)</b> is Google's free tool for measuring websites and apps. A small piece of code (the <b>Google tag</b>, often added through <b>Google Tag Manager</b>) runs in the visitor's browser and sends every action to Google.</p>
<ul><li><b>Property:</b> one GA4 "account space" for a business, e.g. Hristalic Corporation. Reports, users and settings live here.</li>
<li><b>Data stream:</b> one source sending data into the property: the website, the Android app, the iOS app. One property can combine them, so a person using site and app can be followed across both.</li>
<li><b>Event:</b> <b>everything</b> in GA4 is an event: a page view (<code>page_view</code>), a scroll, a click, an add to cart (<code>add_to_cart</code>), a purchase (<code>purchase</code>). Each event carries <b>parameters</b> with details: page address, product id, value, currency.</li></ul>
<p>This is different from the old Universal Analytics (switched off in 2023), which was built around sessions and page views. In GA4 a session is simply a group of events from one visit.</p>
<p><b>What analysts do with it:</b> answer "where do visitors come from, what do they do, where do they leave, which campaigns bring buyers", check that tracking works, and export raw events to BigQuery for deeper analysis.</p>`,
      syntax: `Property        Hristalic Corporation (all data, reports, settings)\n Data streams   Web: shopline.md · App: Android · App: iOS\n  Events        page_view · scroll · add_to_cart · begin_checkout · purchase\n   Parameters   page_location · item_id · value · currency\n\nevent = what happened · parameter = details about it`,
      tryq: { q: 'A visitor opens the home page, views 2 product pages, adds 1 product to the cart and buys it. Counting page_view, add_to_cart and purchase events only, how many events were sent?', a: 5, tol: 0.01, e: '3 page_view (home + 2 products) + 1 add_to_cart + 1 purchase = 5.' },
      quiz: [
          { q: 'In GA4, a page view is…', o: ['An event called page_view', 'A session', 'A property', 'A data stream'], a: 0, e: 'Everything is an event.' },
          { q: 'A data stream is…', o: ['One source of data, such as the website or the app', 'A report', 'A user', 'A BigQuery table'], a: 0, e: 'A property can have several streams.' },
          { q: 'Parameters are…', o: ['Details sent with an event, like value or item_id', 'Report filters', 'Google accounts', 'Campaign names only'], a: 0, e: 'They describe the event.' }
        ]
    },
    'ga4-2': {
      body: `<p>GA4 events come in four kinds:</p>
<ul><li><b>Automatically collected:</b> sent without any setup: <code>first_visit</code>, <code>session_start</code>, <code>page_view</code> (web), <code>user_engagement</code>.</li>
<li><b>Enhanced measurement:</b> switched on in the data stream settings: scrolls (90% of the page), outbound clicks, site search, video plays, file downloads.</li>
<li><b>Recommended events:</b> names Google defines for common actions, which you send yourself: for shops <code>view_item</code>, <code>add_to_cart</code>, <code>begin_checkout</code>, <code>purchase</code> with an <code>items</code> list, <code>value</code>, <code>currency</code> and <code>transaction_id</code>. Using these exact names unlocks the e-commerce reports.</li>
<li><b>Custom events:</b> your own names for anything else, e.g. <code>size_guide_open</code>. Keep a written <b>tracking plan</b>: event names, parameters, when each fires.</li></ul>
<p><b>Key events</b> (called <b>conversions</b> until 2024): events you mark as important for the business, usually <code>purchase</code>, <code>sign_up</code>, <code>generate_lead</code>. Reports and Google Ads then count and optimise for them.</p>
<p><b>Data quality traps:</b> a purchase sent twice (page reload on the thank-you page; <code>transaction_id</code> lets GA4 remove duplicates), wrong currency, test orders from the team, and tags that stop firing after a website change. Compare GA4 purchases with the orders table regularly: a gap of a few percent is normal (blocked trackers, no consent), a big jump is not.</p>`,
      syntax: `automatic:     first_visit · session_start · page_view · user_engagement\nenhanced:      scroll · click (outbound) · view_search_results · file_download\nrecommended:   view_item · add_to_cart · begin_checkout · purchase\n  purchase params: transaction_id · value · currency · items[]\ncustom:        size_guide_open (your own name, in the tracking plan)\n\nkey event (conversion) = an event marked as important, e.g. purchase`,
      tryq: { q: 'In October the orders table has 1,200 web orders. GA4 shows 1,104 purchase events. What percentage of orders does GA4 capture?', a: 92, tol: 0.1, e: '1,104 / 1,200 = 0.92 = 92%. Some visitors block tracking or decline consent.' },
      quiz: [
          { q: 'Which event name should a shop use for a completed order?', o: ['purchase (recommended event)', 'order_done', 'buy', 'conversion'], a: 0, e: 'Recommended names unlock e-commerce reports.' },
          { q: 'A key event is…', o: ['An event marked as important, e.g. purchase (formerly "conversion")', 'The first event of a session', 'An automatic event', 'A BigQuery table'], a: 0, e: 'Reports and ads count key events.' },
          { q: 'GA4 shows 30% more purchases than the orders table. Most likely…', o: ['Purchases are being sent twice: check transaction_id and the thank-you page', 'GA4 is always right', 'The orders table is missing data', 'Normal consent loss'], a: 0, e: 'Consent loss gives fewer, not more.' }
        ]
    },
    'ga4-3': {
      body: `<p><b>Users:</b> GA4 recognises a browser or app install by a cookie or device id; if people log in, a <b>User-ID</b> can join their devices. <b>Total users</b> = everyone with any event; <b>new users</b> = first visit in the period; <b>active users</b> (GA4's main "Users" number) = users with an engaged session or engagement time. Clearing cookies or switching phone and laptop without login makes one person count as several users.</p>
<p><b>Sessions:</b> a group of events from one visit. A session ends after <b>30 minutes</b> without activity (adjustable). Unlike the old Universal Analytics, a new campaign or midnight does not start a new session.</p>
<p><b>Engaged session:</b> lasted longer than <b>10 seconds</b>, <b>or</b> had a key event, <b>or</b> had at least <b>2 page or screen views</b>.</p>
<ul><li><b>Engagement rate</b> = engaged sessions ÷ sessions.</li>
<li><b>Bounce rate</b> = 1 − engagement rate: the share of sessions that were <b>not</b> engaged. (In Universal Analytics a bounce meant a one-page visit, so old and new bounce rates cannot be compared.)</li>
<li><b>Average engagement time:</b> time the page was actually in focus, not just open in a tab.</li></ul>
<p><b>Thresholds and sampling:</b> when Google signals are on, GA4 hides rows with very few users to protect privacy (<b>thresholding</b>); big explorations may use a sample. For exact numbers, use the BigQuery export.</p>`,
      syntax: `session ends after 30 min without activity\nengaged session: > 10 s  OR  a key event  OR  ≥ 2 page/screen views\nengagement rate = engaged sessions / sessions\nbounce rate     = 1 − engagement rate      (not the old "one-page visit")\nactive users    = users with engagement (GA4's main "Users")`,
      tryq: { q: 'A week has 8,000 sessions, of which 5,200 are engaged. What is the bounce rate in GA4, in %?', a: 35, tol: 0.1, e: 'Engagement rate = 5,200 / 8,000 = 65%. Bounce rate = 100% − 65% = 35%.' },
      quiz: [
          { q: 'A session that lasts 5 seconds with one page view and no key event is…', o: ['Not engaged (a bounce in GA4)', 'Engaged', 'A key event', 'Not a session'], a: 0, e: 'None of the three conditions is met.' },
          { q: 'GA4 bounce rate is…', o: ['1 − engagement rate', 'One-page visits ÷ sessions', 'Users ÷ sessions', 'Always 0'], a: 0, e: 'Not comparable with the old Universal Analytics bounce rate.' },
          { q: 'Why can one person count as 3 users?', o: ['Different devices or cleared cookies without login', 'GA4 counts every event as a user', 'Sessions last 30 minutes', 'Thresholding'], a: 0, e: 'User-ID helps join devices for logged-in users.' }
        ]
    },
    'ga4-4': {
      body: `<p>GA4 records <b>where</b> each visit came from as <b>source</b> (google, facebook, newsletter) and <b>medium</b> (organic, cpc, email, referral), grouped into <b>default channel groups</b>: Organic Search, Paid Search, Paid Social, Email, Direct, Referral and others.</p>
<p><b>UTM tags</b> tell GA4 about your own campaigns. They are added to the link: <code>shopline.md/sale?utm_source=newsletter&amp;utm_medium=email&amp;utm_campaign=black_friday_2026</code>. Without them, an email click may appear as Direct, and the campaign gets no credit. Agree on naming (lower case, no spaces, one list of sources and mediums) or the reports split one campaign into five spellings.</p>
<p><b>Attribution:</b> a buyer may see an Instagram ad, later click a Google ad, and finally come back by typing the address. Which channel "made" the sale?</p>
<ul><li><b>Last click:</b> all credit to the last channel clicked before the purchase (Direct visits are skipped if an earlier channel exists).</li>
<li><b>Data-driven</b> (GA4's default): credit is shared between the touchpoints, based on how they contribute in your own data.</li></ul>
<p>Different models give different "best channels", so always say which model a report uses. Also note GA4's two scopes: <b>first user</b> source (how the user first came) vs <b>session</b> source (how this visit came).</p>`,
      syntax: `link:  https://shopline.md/sale?utm_source=newsletter&utm_medium=email&utm_campaign=black_friday_2026\n\nutm_source    where:  newsletter, facebook, google\nutm_medium    how:    email, cpc, social, referral\nutm_campaign  which:  black_friday_2026\nutm_content / utm_term  optional: ad version, keyword\n\nattribution: last click (all to the last channel) · data-driven (shared, GA4 default)\nscope: first user source  vs  session source`,
      tryq: { q: 'A €200 order had three touchpoints: Instagram ad, Google ad, email. With an equal-share (linear) model, how many euros of revenue does the email get?', a: 66.67, tol: 0.02, e: '€200 / 3 touchpoints = €66.67 each. With last click, email would get all €200.' },
      quiz: [
          { q: 'Without UTM tags, clicks from your own email newsletter often appear as…', o: ['Direct', 'Paid Search', 'Organic Social', 'Referral from Google'], a: 0, e: 'GA4 cannot see where the click came from.' },
          { q: 'utm_medium=cpc means…', o: ['Paid clicks (cost per click)', 'Email', 'Organic search', 'A coupon'], a: 0, e: 'cpc = paid ads.' },
          { q: 'Last-click and data-driven reports disagree on the best channel. You…', o: ['Say which model each report uses and why', 'Pick the one you like', 'Average them', 'Delete one'], a: 0, e: 'Attribution is a model, not a fact.' }
        ]
    },
    'ga4-5': {
      body: `<p><b>Standard reports</b> (Reports menu) answer common questions quickly: acquisition (where users come from), engagement (pages, events), monetization (purchases, revenue), retention. You can add comparisons and filters.</p>
<p><b>Explorations</b> (Explore menu) are for your own analysis: <b>free form</b> tables and charts, <b>funnel exploration</b> (how many go from product view to cart to purchase, and where they drop), <b>path exploration</b> (what people do before or after an event), <b>segment overlap</b> and <b>cohort exploration</b>. They are like pivot tables built on events.</p>
<p><b>Consent and privacy:</b> under GDPR, analytics cookies need the visitor's consent. With <b>Consent Mode</b>, GA4 receives limited signals from people who decline and <b>models</b> part of their behaviour. Numbers are therefore never a full count of people; compare trends, not exact totals with your orders table. Do not send personal data (emails, names, phone numbers) in event parameters: Google forbids it and it breaks GDPR.</p>
<p><b>BigQuery export:</b> GA4 can copy every raw event daily into BigQuery for free (standard properties have a daily limit). There you can query with SQL without thresholds or sampling, join with your orders, and keep data longer than GA4's retention setting (2 or 14 months for explorations). The BigQuery subject shows how to query it.</p>`,
      syntax: `Reports:  Acquisition · Engagement · Monetization · Retention\nExplore:  Free form · Funnel · Path · Segment overlap · Cohort\nconsent:  declined visitors are partly modelled → compare trends, not exact counts\nnever send personal data (email, name, phone) in parameters\nBigQuery export: raw events daily → SQL, no sampling, joins with orders`,
      tryq: { q: 'A funnel exploration shows 10,000 product views, 2,500 add_to_cart and 500 purchases. What is the cart-to-purchase rate in %?', a: 20, tol: 0.1, e: '500 / 2,500 = 0.2 = 20%.' },
      quiz: [
          { q: 'To see where people drop between product view, cart and purchase, use…', o: ['A funnel exploration', 'The realtime report', 'Data stream settings', 'The admin page'], a: 0, e: 'Funnels show drop-offs step by step.' },
          { q: 'Why do GA4 purchases usually not match the orders table exactly?', o: ['Consent, blocked trackers and modelling', 'GA4 deletes orders', 'Orders are always wrong', 'They always match'], a: 0, e: 'Compare trends and the gap over time.' },
          { q: 'When do analysts use the BigQuery export?', o: ['For raw events, no sampling, joins with other data and longer history', 'To make GA4 faster', 'To set up UTM tags', 'Never'], a: 0, e: 'Then SQL does the analysis.' }
        ]
    }
  },
  examples: {
    'ga4-1': { code: `visitor journey on shopline.md\n09:01  page_view       page_location=/            \n09:02  page_view       page_location=/p/smart-watch\n09:03  add_to_cart     item_id=P03  value=260 currency=EUR\n09:05  purchase        transaction_id=1013 value=260`, out: `4 events, 1 session, 1 user\nkey event: purchase (value €260)`, why: 'Everything the visitor did is a list of events with parameters; reports are built by counting and summing these rows.' },
    'ga4-2': { code: `GA4 purchases vs orders table, October\nweek   GA4 purchases   orders   capture\n40          262           286     91.6%\n41          270           293     92.2%\n42          540           291    185.6%\n43          268           290     92.4%`, out: `week 42: purchases doubled while orders did not → duplicate purchase events\ncause: thank-you page reloaded the tag; fix: send transaction_id, fire once`, why: 'A stable gap of about 8% is normal (consent, blockers). A sudden jump in one week is a tracking bug to fix before anyone reads the numbers.' },
    'ga4-3': { code: `landing page        sessions   engaged   engagement   bounce\n/                     5,000     3,500        70%        30%\n/black-friday         3,000     1,200        40%        60%\n/p/smart-watch        2,000     1,500        75%        25%`, out: `/black-friday: 60% of sessions not engaged → check page speed and offer vs ad promise`, why: 'Engagement by landing page shows which pages lose visitors in the first seconds.' },
    'ga4-4': { code: `campaign link check\nhttps://shopline.md/sale?utm_source=Newsletter&utm_medium=Email&utm_campaign=BF 2026\nhttps://shopline.md/sale?utm_source=newsletter&utm_medium=email&utm_campaign=black_friday_2026`, out: `link 1: capitals and a space → appears as a separate source/campaign\nlink 2: follows the naming rules → all clicks in one campaign row`, why: 'Consistent lower-case UTM names keep one campaign in one row; mixed spellings split it into several.' },
    'ga4-5': { code: `Funnel exploration, October (open funnel)\nview_item        10,000\nadd_to_cart       2,500   (25%)\nbegin_checkout    1,000   (40%)\npurchase            500   (50%)`, out: `biggest drop: view_item → add_to_cart (75% leave)\nnext step: compare by device; test clearer delivery info on product pages`, why: 'The funnel points to where a change pays off most, which is the starting point for an A/B test.' }
  }
});
