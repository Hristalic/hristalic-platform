/* Hristalic: Hristalic Corporation practice data (fictional), the MySQL setup script and the dataset pages. */
/* ---------------- Data: Hristalic Corporation (fictional online shop), October 2026 ---------------- */
const ORDERS = [
  [1001,'2026-10-02','C01','Chisinau','Electronics',420,'Delivered'],
  [1002,'2026-10-03','C02','Balti','Home',85,'Delivered'],
  [1003,'2026-10-05','C03','Chisinau','Fashion',60,'Returned'],
  [1004,'2026-10-07','C04','Cahul','Electronics',310,'Delivered'],
  [1005,'2026-10-09','C02','Balti','Fashion',45,'Cancelled'],
  [1006,'2026-10-12','C05','Chisinau','Home',150,'Delivered'],
  [1007,'2026-10-15','C06','Orhei','Electronics',520,'Delivered'],
  [1008,'2026-10-18','C04','Cahul','Home',95,'Delivered'],
  [1009,'2026-10-21','C01','Chisinau','Electronics',280,'Returned'],
  [1010,'2026-10-24','C07','Balti','Electronics',390,'Delivered'],
  [1011,'2026-10-27','C06','Orhei','Fashion',70,'Delivered'],
  [1012,'2026-10-30','C08','Chisinau','Fashion',110,'Delivered']
];
const CUSTOMERS = [
  ['C01','Maria Popescu','maria.p@example.com'],['C02','Andrei Rusu',null],['C03','Elena Ceban','elena.c@example.com'],
  ['C04','Victor Lungu','victor.l@example.com'],['C05','Irina Moraru',null],['C06','Dan Cojocaru','dan.c@example.com'],
  ['C07','Olga Turcan','olga.t@example.com'],['C08','Sergiu Botnaru','sergiu.b@example.com']
];
const q = v => v === null ? 'NULL' : typeof v === 'number' ? v : "'" + v + "'";
const PRODUCTS = [
  ['P01','Wireless headphones','Electronics',80],['P02','Bluetooth speaker','Electronics',60],['P03','Smart watch','Electronics',260],
  ['P04','Phone case','Electronics',20],['P05','Desk lamp','Home',25],['P06','Bed linen set','Home',60],['P07','Coffee maker','Home',90],
  ['P08','Denim jacket','Fashion',60],['P09','Sneakers','Fashion',70],['P10','Wool scarf','Fashion',45],['P11','Tablet','Electronics',310],
  ['P12','Throw pillow','Home',35],['P13','Leather belt','Fashion',40],['P14','Fitness tracker','Electronics',260]
];
const ORDER_ITEMS = [
  [1001,'P03',1,260],[1001,'P01',2,80],[1002,'P05',1,25],[1002,'P06',1,60],[1003,'P08',1,60],[1004,'P11',1,310],[1005,'P10',1,45],
  [1006,'P07',1,90],[1006,'P06',1,60],[1007,'P03',2,260],[1008,'P12',1,35],[1008,'P06',1,60],[1009,'P03',1,260],[1009,'P04',1,20],
  [1010,'P11',1,310],[1010,'P01',1,80],[1011,'P09',1,70],[1012,'P09',1,70],[1012,'P13',1,40]
];
const EMPLOYEES = [
  ['E01','Mihai Grosu','Management',null,6000,'2019-03-01'],['E02','Ana Rotaru','Sales','E01',4200,'2020-06-15'],
  ['E03','Cristina Lupu','Finance','E01',4200,'2020-09-01'],['E04','Victoria Popa','Operations','E01',4500,'2019-11-10'],
  ['E05','Ion Bivol','Sales','E02',2600,'2022-02-01'],['E06','Radu Ceban','Sales','E02',2300,'2023-05-20'],
  ['E07','Diana Munteanu','Analytics','E03',2800,'2021-08-16'],['E08','Pavel Rusu','Analytics','E07',1900,'2024-09-02'],
  ['E09','Alina Cojocaru','Analytics','E07',2300,'2024-01-15'],['E10','Sorin Lungu','Operations','E04',2100,'2022-11-07'],
  ['E11','Tatiana Botnaru','Operations','E04',2100,'2025-03-03'],['E12','Nicu Turcan','Finance','E03',2500,'2023-10-30']
];
/* Messy and reference tables (added 2026-11-29): real-life problems for Expert and Bonus lessons */
const RAW_CONTACTS = [
  [1,'Maria Popescu','Chisinau','+373 69 123 456','maria.p@example.com','2026-10-01','SUMMER_26','50% off headphones'],
  [2,'andrei  rusu','Balti ','069-123-457','','03/10/2026','WINTER26','Free delivery over 500'],
  [3,' Elena Ceban','Chisinau','(069) 123 458','ELENA.C@EXAMPLE.COM','2026-10-05',null,'Order 1003 returned, refund 60 EUR'],
  [4,'Victor Lungu','Cahul','069 12 34 59','victor.l@example.com ','07/10/2026',null,null],
  [5,'Dan Cojocaru','Orhei','+37369123460','dan.c@example','2026-10-15','DAN_GIFT',"Dan's gift, 15% off"],
  [6,'Olga Turcan','Balti ','069123461','olga.t@example.com','24/10/2026','BLACKFRI','50 EUR voucher'],
  [7,'Sergiu Botnaru','Chisinau\r','069 123 462','sergiu.b@example.com','2026-10-30',null,'Order 1009 returned, refund 280 EUR'],
  [8,'Maria Popescu','Chisinau','069123456','maria.p@example.com','21/10/2026',null,'Call customer back tomorrow'],
  [9,'Irina Moraru','﻿Chisinau',null,null,'2026-10-12',null,null],
  [10,'Nina Grosu','Ba​lti','069 123 463','nina.g@example.com','31/10/2026','SUMMER_26',null],
  [11,'Pavel Ceban','Balti','069 123 464','pavel.c@example.com','2026-10-31',null,null]
];
const WEB_EVENTS = [
  [1,'v1','visit','2026-10-01 22:05:00',null,null],[2,'v1','product','2026-10-01 22:12:00',null,null],[3,'v1','cart','2026-10-01 22:25:00',null,null],[4,'v1','order','2026-10-01 22:30:00',1001,420],
  [5,'v2','visit','2026-10-30 13:40:00',null,null],[6,'v2','product','2026-10-30 13:52:00',null,null],[7,'v2','product','2026-10-30 13:55:00',null,null],[8,'v2','cart','2026-10-30 14:02:00',null,null],[9,'v2','order','2026-10-30 14:10:00',1012,110],
  [10,'v3','visit','2026-10-30 18:00:00',null,null],[11,'v3','product','2026-10-30 18:04:00',null,null],[12,'v3','cart','2026-10-30 18:09:00',null,null],
  [13,'v4','visit','2026-10-31 08:00:00',null,null],
  [14,'v5','visit','2026-10-31 09:20:00',null,null],[15,'v5','product','2026-10-31 09:30:00',null,null],[16,'v5','cart','2026-10-31 09:40:00',null,null],[17,'v5','order','2026-10-31 09:45:00',1013,80],
  [18,'v6','visit','2026-10-31 22:50:00',null,null],[19,'v6','product','2026-10-31 23:05:00',null,null],[20,'v6','cart','2026-10-31 23:20:00',null,null],[21,'v6','order','2026-10-31 23:30:00',1014,200],
  [22,'v7','visit','2026-10-31 12:00:00',null,null],[23,'v7','product','2026-10-31 12:10:00',null,null]
];
const ORDERS_RAW = [
  [1,1001,'2026-10-02','C01',420,'Delivered','2026-11-01 06:00:00'],[2,1001,'2026-10-02','C01',420,'Delivered','2026-11-01 06:00:00'],
  [3,1002,'03/10/2026','C02',85,'Delivered','2026-11-01 06:00:00'],[4,1003,'2026-10-05','C03',60,'Delivered','2026-11-01 06:00:00'],
  [5,1003,'2026-10-05','C03',60,'Returned','2026-11-02 06:00:00'],[6,1009,'21/10/2026','C01',280,'Delivered','2026-11-01 06:00:00'],
  [7,1009,'21/10/2026','C01',280,'Returned','2026-11-02 06:00:00'],[8,1010,'24/10/2026','C07',390,'Delivered','2026-11-01 06:00:00'],
  [9,1013,'31/10/2026',null,80,'Delivered','2026-11-02 06:00:00'],[10,1014,'2026-11-01','c01 ',200,'Delivered','2026-11-02 06:00:00']
];
const ORDERS_IMPORT = [
  [1,'M-2001','2026-10-03','ana.b@example.com','85.00','2026-10-06'],[2,'M-2002','2026-10-04','ion.c@example.com','€120','2026-10-08'],
  [3,'M-2003','2026-10-06','test@shopline.md','1','1900-01-01'],[4,'M-2004','2026-10-08','lia.d@example.com','1.250,00','2026-10-12'],
  [5,'M-2005','2026-10-09','radu.ceban@shopline.md','45 EUR','2026-10-10'],[6,'M-2006','2026-10-11','vlad.e@example.com','N/A',null],
  [7,'M-2007','2026-10-12','dora.f@example.com','0','1900-01-01'],[8,'TEST-01','2026-10-13','qa@shopline.md','999','2026-10-13'],
  [9,'M-2008','2026-10-15','ana.b@example.com','310','-'],[10,'M-2009','2026-10-18','nina.g@example.com','-',''],
  [11,'M-2010','2026-10-20','ion.c@example.com','9.50','2026-10-22'],[12,'M-2011','2026-10-21','eva.h@example.com','100','2026-10-25']
];
const CAMPAIGNS = [['Autumn sale','2026-10-01','2026-10-10',10],['Early Black Friday','2026-10-20','2026-10-26',15],['Halloween','2026-10-29','2026-10-31',20]];
const AMOUNT_BANDS = [['S','Small: under 100 EUR',0,100],['M','Medium: 100 to 299 EUR',100,300],['L','Large: 300 EUR and more',300,100000]];
const qs = v => v === null ? 'NULL' : typeof v === 'number' ? v : "'" + String(v).replace(/'/g, "''") + "'";
const insS = (t, rows) => `INSERT INTO ${t} VALUES ${rows.map(r => '(' + r.map(qs).join(',') + ')').join(',')};`;
const ins = (t, rows) => `INSERT INTO ${t} VALUES ${rows.map(r => '(' + r.map(q).join(',') + ')').join(',')};`;
const SCHEMA = `CREATE TABLE orders(order_id INT, order_date DATE, customer_id VARCHAR(10), city VARCHAR(50), category VARCHAR(30), amount REAL, status VARCHAR(20));
CREATE TABLE customers(customer_id VARCHAR(10), name VARCHAR(100), email VARCHAR(100));
INSERT INTO orders VALUES ${ORDERS.map(r => '(' + r.map(q).join(',') + ')').join(',')};
INSERT INTO customers VALUES ${CUSTOMERS.map(r => '(' + r.map(q).join(',') + ')').join(',')};
CREATE TABLE products(product_id VARCHAR(10), name VARCHAR(100), category VARCHAR(30), price REAL);
CREATE TABLE order_items(order_id INT, product_id VARCHAR(10), qty INT, unit_price REAL);
CREATE TABLE employees(emp_id VARCHAR(10), name VARCHAR(100), department VARCHAR(50), manager_id VARCHAR(10), salary REAL, hire_date DATE);
${ins('products', PRODUCTS)}
${ins('order_items', ORDER_ITEMS)}
${ins('employees', EMPLOYEES)}
CREATE TABLE raw_contacts(row_id INT, full_name VARCHAR(100), city VARCHAR(50), phone VARCHAR(30), email VARCHAR(100), signup_text VARCHAR(20), promo_code VARCHAR(20), note VARCHAR(200));
CREATE TABLE web_events(event_id INT, visitor_id VARCHAR(10), event VARCHAR(20), created_at_utc DATETIME, order_id INT, amount REAL);
CREATE TABLE orders_raw(load_id INT, order_id INT, order_date_text VARCHAR(20), customer_id VARCHAR(10), amount REAL, status VARCHAR(20), loaded_at DATETIME);
CREATE TABLE orders_import(import_id INT, order_ref VARCHAR(20), order_date DATE, customer_email VARCHAR(100), amount_text VARCHAR(20), delivered_text VARCHAR(20));
CREATE TABLE campaigns(campaign VARCHAR(50), start_date DATE, end_date DATE, discount_pct INT);
CREATE TABLE amount_bands(band_code VARCHAR(5), description VARCHAR(50), min_amount REAL, max_amount REAL);
${insS('raw_contacts', RAW_CONTACTS)}
${insS('web_events', WEB_EVENTS)}
${insS('orders_raw', ORDERS_RAW)}
${insS('orders_import', ORDERS_IMPORT)}
${insS('campaigns', CAMPAIGNS)}
${insS('amount_bands', AMOUNT_BANDS)}`;

/* Excel sheet: A OrderID, B Date, C City, D Category, E Amount, F Status. Row 1 = headers, rows 2-13 = data. */


/* ---------------- MySQL setup: script, CSVs and zip ---------------- */
const myq = v => v === null ? 'NULL' : typeof v === 'number' ? v : "'" + String(v).replace(/'/g, "''") + "'";
const myIns = (t, rows) => `INSERT INTO ${t} VALUES\n  ${rows.map(r => '(' + r.map(myq).join(', ') + ')').join(',\n  ')};`;
const MYSQL_SCRIPT = `-- Hristalic Corporation practice data for MySQL 8 (fictional data, made up for learning)
-- Run the whole file in MySQL Workbench: File > Open SQL Script, then Execute (lightning icon).
CREATE DATABASE IF NOT EXISTS shopline;
USE shopline;
DROP TABLE IF EXISTS order_items, orders, customers, products, employees, raw_contacts, web_events, orders_raw, orders_import, campaigns, amount_bands;

CREATE TABLE customers (
  customer_id VARCHAR(10) PRIMARY KEY,
  name        VARCHAR(100) NOT NULL,
  email       VARCHAR(100)
);
CREATE TABLE orders (
  order_id    INT PRIMARY KEY,
  order_date  DATE NOT NULL,
  customer_id VARCHAR(10) NOT NULL,
  city        VARCHAR(50),
  category    VARCHAR(50),
  amount      DECIMAL(10,2),
  status      VARCHAR(20),
  FOREIGN KEY (customer_id) REFERENCES customers(customer_id)
);
CREATE TABLE products (
  product_id VARCHAR(10) PRIMARY KEY,
  name       VARCHAR(100) NOT NULL,
  category   VARCHAR(50),
  price      DECIMAL(10,2)
);
CREATE TABLE order_items (
  order_id   INT,
  product_id VARCHAR(10),
  qty        INT,
  unit_price DECIMAL(10,2),
  PRIMARY KEY (order_id, product_id),
  FOREIGN KEY (order_id) REFERENCES orders(order_id),
  FOREIGN KEY (product_id) REFERENCES products(product_id)
);
CREATE TABLE employees (
  emp_id     VARCHAR(10) PRIMARY KEY,
  name       VARCHAR(100) NOT NULL,
  department VARCHAR(50),
  manager_id VARCHAR(10),
  salary     DECIMAL(10,2),
  hire_date  DATE,
  FOREIGN KEY (manager_id) REFERENCES employees(emp_id)
);

${myIns('customers', CUSTOMERS)}
${myIns('orders', ORDERS)}
${myIns('products', PRODUCTS)}
${myIns('order_items', ORDER_ITEMS)}
${myIns('employees', EMPLOYEES)}

-- Messy and reference tables: copies of real-life problems, kept on purpose for practice.
-- raw_contacts: a CRM import with extra spaces, invisible characters, mixed formats and a duplicate person.
-- No keys and no NOT NULL here: raw imports usually arrive without them.
CREATE TABLE raw_contacts (
  row_id      INT,
  full_name   VARCHAR(100),
  city        VARCHAR(50),
  phone       VARCHAR(30),
  email       VARCHAR(100),
  signup_text VARCHAR(20),
  promo_code  VARCHAR(20),
  note        VARCHAR(200)
);
-- web_events: website tracking, one row per step of a visit, time in UTC.
CREATE TABLE web_events (
  event_id       INT PRIMARY KEY,
  visitor_id     VARCHAR(10),
  event          VARCHAR(20),
  created_at_utc DATETIME,
  order_id       INT,
  amount         DECIMAL(10,2)
);
-- orders_raw: an order export loaded twice, dates as text, messy customer keys.
CREATE TABLE orders_raw (
  load_id         INT PRIMARY KEY,
  order_id        INT,
  order_date_text VARCHAR(20),
  customer_id     VARCHAR(10),
  amount          DECIMAL(10,2),
  status          VARCHAR(20),
  loaded_at       DATETIME
);
-- orders_import: orders from a marketplace partner, every value as text, with placeholders and test orders.
CREATE TABLE orders_import (
  import_id      INT PRIMARY KEY,
  order_ref      VARCHAR(20),
  order_date     DATE,
  customer_email VARCHAR(100),
  amount_text    VARCHAR(20),
  delivered_text VARCHAR(20)
);
CREATE TABLE campaigns (
  campaign     VARCHAR(50) PRIMARY KEY,
  start_date   DATE,
  end_date     DATE,
  discount_pct INT
);
CREATE TABLE amount_bands (
  band_code   VARCHAR(5) PRIMARY KEY,
  description VARCHAR(50),
  min_amount  DECIMAL(10,2),
  max_amount  DECIMAL(10,2)
);
${myIns('raw_contacts', RAW_CONTACTS)}
${myIns('web_events', WEB_EVENTS)}
${myIns('orders_raw', ORDERS_RAW)}
${myIns('orders_import', ORDERS_IMPORT)}
${myIns('campaigns', CAMPAIGNS)}
${myIns('amount_bands', AMOUNT_BANDS)}

-- Check: you should see 8, 12, 14, 19, 12, 11, 23, 10, 12, 3 and 3 rows.
SELECT 'customers' AS table_name, COUNT(*) AS row_count FROM customers
UNION ALL SELECT 'orders', COUNT(*) FROM orders
UNION ALL SELECT 'products', COUNT(*) FROM products
UNION ALL SELECT 'order_items', COUNT(*) FROM order_items
UNION ALL SELECT 'employees', COUNT(*) FROM employees
UNION ALL SELECT 'raw_contacts', COUNT(*) FROM raw_contacts
UNION ALL SELECT 'web_events', COUNT(*) FROM web_events
UNION ALL SELECT 'orders_raw', COUNT(*) FROM orders_raw
UNION ALL SELECT 'orders_import', COUNT(*) FROM orders_import
UNION ALL SELECT 'campaigns', COUNT(*) FROM campaigns
UNION ALL SELECT 'amount_bands', COUNT(*) FROM amount_bands;
`;
const CSV_TABLES = {
  customers: [['customer_id', 'name', 'email'], CUSTOMERS], orders: [['order_id', 'order_date', 'customer_id', 'city', 'category', 'amount', 'status'], ORDERS],
  products: [['product_id', 'name', 'category', 'price'], PRODUCTS], order_items: [['order_id', 'product_id', 'qty', 'unit_price'], ORDER_ITEMS],
  employees: [['emp_id', 'name', 'department', 'manager_id', 'salary', 'hire_date'], EMPLOYEES],
  raw_contacts: [['row_id', 'full_name', 'city', 'phone', 'email', 'signup_text', 'promo_code', 'note'], RAW_CONTACTS],
  web_events: [['event_id', 'visitor_id', 'event', 'created_at_utc', 'order_id', 'amount'], WEB_EVENTS],
  orders_raw: [['load_id', 'order_id', 'order_date_text', 'customer_id', 'amount', 'status', 'loaded_at'], ORDERS_RAW],
  orders_import: [['import_id', 'order_ref', 'order_date', 'customer_email', 'amount_text', 'delivered_text'], ORDERS_IMPORT],
  campaigns: [['campaign', 'start_date', 'end_date', 'discount_pct'], CAMPAIGNS],
  amount_bands: [['band_code', 'description', 'min_amount', 'max_amount'], AMOUNT_BANDS]
};
const csvOf = ([head, rows]) => [head, ...rows].map(r => r.map(v => v === null ? '' : /[",\n\r]/.test(String(v)) ? '"' + String(v).replace(/"/g, '""') + '"' : v).join(',')).join('\r\n') + '\r\n';
function zipStore(files) { // files: [[name, string]] -> Uint8Array (zip, no compression)
  const enc = new TextEncoder(), crcT = [];
  for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; crcT[n] = c >>> 0; }
  const crc = b => { let c = 0xFFFFFFFF; for (const x of b) c = crcT[(c ^ x) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; };
  const parts = [], central = []; let off = 0;
  const u16 = v => [v & 255, (v >>> 8) & 255], u32 = v => [v & 255, (v >>> 8) & 255, (v >>> 16) & 255, (v >>> 24) & 255];
  for (const [name, text] of files) {
    const nb = enc.encode(name), data = enc.encode(text), c = crc(data);
    const common = [...u16(20), ...u16(0x0800), ...u16(0), ...u16(0), ...u16(0x21), ...u32(c), ...u32(data.length), ...u32(data.length), ...u16(nb.length), ...u16(0)];
    const local = new Uint8Array([...u32(0x04034b50), ...common, ...nb]);
    central.push(new Uint8Array([...u32(0x02014b50), ...u16(20), ...common, ...u16(0), ...u16(0), ...u16(0), ...u32(0), ...u32(off), ...nb]));
    parts.push(local, data); off += local.length + data.length;
  }
  const cdSize = central.reduce((a, b) => a + b.length, 0);
  const end = new Uint8Array([...u32(0x06054b50), ...u16(0), ...u16(0), ...u16(files.length), ...u16(files.length), ...u32(cdSize), ...u32(off), ...u16(0)]);
  const all = [...parts, ...central, end], out = new Uint8Array(all.reduce((a, b) => a + b.length, 0)); let p = 0;
  for (const b of all) { out.set(b, p); p += b.length; }
  return out;
}
const setupZip = () => zipStore([['shopline_mysql.sql', MYSQL_SCRIPT], ...Object.entries(CSV_TABLES).map(([t, d]) => [t + '.csv', csvOf(d)]), ['README.txt', 'Hristalic Corporation practice data (fictional).\r\nshopline_mysql.sql creates the database "shopline" with 11 tables (5 clean Hristalic Corporation tables, 4 messy ones and 2 small reference tables) and loads all rows.\r\nThe CSV files hold the same data for the Table Data Import Wizard, Excel or Python.\r\n']]);
async function offerDownload(filename, data, out) {
  let dl = null;
  try { dl = window.claude && typeof window.claude.use === 'function' ? await window.claude.use('downloads') : null; } catch (e) { dl = null; }
  if (!dl && !(window.claude && typeof window.claude.use === 'function')) {
    /* Public website: a normal browser download. */
    try { const blob = data instanceof Blob ? data : new Blob([data], { type: 'application/octet-stream' }); const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = filename; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000); out.innerHTML = `<div class="msg ok">${esc(filename)} is ready. Check your Downloads folder.</div>`; return; } catch (e) {}
  }
  if (!dl) { const ta = document.getElementById('mysql-script'); out.innerHTML = `<div class="msg info">Downloads are not available in this view.${ta ? ' Copy the script from the box below instead.' : ''}</div>`; if (ta) ta.closest('details').open = true; return; }
  try { await dl.save({ filename, data }); out.innerHTML = `<div class="msg ok">${esc(filename)} is ready. Check your Downloads folder.</div>`; }
  catch (e) { out.innerHTML = e && e.code === 'declined' ? '<div class="msg info">Download cancelled.</div>' : '<div class="msg bad">The file could not be saved here. Copy the script from the box below instead.</div>'; }
}
const DATASETS = {
  customers: { what: 'One row per customer of the Hristalic Corporation web shop.', cols: [['customer_id', 'VARCHAR(10)', 'Primary key: customer code, e.g. C01'], ['name', 'VARCHAR(100)', 'Full name'], ['email', 'VARCHAR(100)', 'Can be empty (NULL): 2 customers have no email']] },
  orders: { what: 'One row per order placed in October 2026.', cols: [['order_id', 'INT', 'Primary key: order number, 1001 to 1012'], ['order_date', 'DATE', 'Day the order was placed'], ['customer_id', 'VARCHAR(10)', 'Foreign key: who ordered (customers)'], ['city', 'VARCHAR(50)', 'Delivery city'], ['category', 'VARCHAR(50)', 'Electronics, Home or Fashion'], ['amount', 'DECIMAL(10,2)', 'Order total in EUR'], ['status', 'VARCHAR(20)', 'Delivered, Returned or Cancelled']] },
  products: { what: 'One row per product in the catalogue.', cols: [['product_id', 'VARCHAR(10)', 'Primary key: product code, e.g. P01'], ['name', 'VARCHAR(100)', 'Product name'], ['category', 'VARCHAR(50)', 'Electronics, Home or Fashion'], ['price', 'DECIMAL(10,2)', 'List price in EUR']] },
  order_items: { what: 'One row per product inside an order (the lines of the receipt).', cols: [['order_id', 'INT', 'Part of the primary key; foreign key to orders'], ['product_id', 'VARCHAR(10)', 'Part of the primary key; foreign key to products'], ['qty', 'INT', 'How many pieces'], ['unit_price', 'DECIMAL(10,2)', 'Price per piece paid in this order, EUR']] },
  employees: { what: 'One row per Hristalic Corporation employee.', cols: [['emp_id', 'VARCHAR(10)', 'Primary key: employee code, e.g. E01'], ['name', 'VARCHAR(100)', 'Full name'], ['department', 'VARCHAR(50)', 'Sales, Finance, Analytics, Operations, Management'], ['manager_id', 'VARCHAR(10)', 'Foreign key to employees: the boss (empty for the CEO)'], ['salary', 'DECIMAL(10,2)', 'Monthly salary in EUR'], ['hire_date', 'DATE', 'First working day']] },
  raw_contacts: { messy: true, what: '<b>Messy on purpose.</b> A customer list imported from an old CRM, before cleaning. It has extra spaces, invisible characters in city, phones in 5 formats, broken and empty emails, dates in two formats, and Maria Popescu twice.', cols: [['row_id', 'INT', 'Row number of the import (not a customer key)'], ['full_name', 'VARCHAR(100)', 'Name as typed: extra spaces, small letters'], ['city', 'VARCHAR(50)', 'City; some values hide a non-breaking space, a carriage return, a BOM or a zero-width space'], ['phone', 'VARCHAR(30)', 'Phone in mixed formats, one NULL'], ['email', 'VARCHAR(100)', "Email: valid, empty text '', NULL, upper case, missing .com, trailing space"], ['signup_text', 'VARCHAR(20)', 'Sign-up date stored as text: YYYY-MM-DD or DD/MM/YYYY'], ['promo_code', 'VARCHAR(20)', 'Promo code; some contain _ (a LIKE wildcard)'], ['note', 'VARCHAR(200)', 'Free text from the sales team: %, apostrophes, order numbers and amounts inside']] },
  web_events: { messy: true, what: '<b>Website tracking.</b> One row per step of a visit (visit, product, cart, order), with the time in <b>UTC</b>. Moldova is UTC+2 in winter, so late-evening events fall on the next day in local time. Orders 1013 and 1014 (31 October) are not in the orders table yet.', cols: [['event_id', 'INT', 'Primary key'], ['visitor_id', 'VARCHAR(10)', 'Anonymous visitor, v1 to v7'], ['event', 'VARCHAR(20)', 'visit, product, cart or order'], ['created_at_utc', 'DATETIME', 'When it happened, in UTC'], ['order_id', 'INT', 'Only on order events'], ['amount', 'DECIMAL(10,2)', 'Only on order events, EUR']] },
  orders_raw: { messy: true, what: '<b>Messy on purpose.</b> An order export from the old shop system, loaded every morning. Some orders were loaded twice (exact copies, or a later copy with a new status), dates are text in two formats, and two rows have bad customer keys (NULL and \'c01 \').', cols: [['load_id', 'INT', 'Primary key of the load row'], ['order_id', 'INT', 'Order number; can repeat'], ['order_date_text', 'VARCHAR(20)', 'Order date as text: YYYY-MM-DD or DD/MM/YYYY'], ['customer_id', 'VARCHAR(10)', 'Customer key: one NULL, one written \'c01 \''], ['amount', 'DECIMAL(10,2)', 'Order total, EUR'], ['status', 'VARCHAR(20)', 'Delivered or Returned; can change between loads'], ['loaded_at', 'DATETIME', 'When this copy was loaded']] },
  orders_import: { messy: true, what: '<b>Messy on purpose.</b> Orders sent by a marketplace partner as a text file. Amounts are text in many forms (€120, 1.250,00, 45 EUR), missing values hide behind placeholders (N/A, -, 0, 1900-01-01), and test and staff orders are mixed in with real ones.', cols: [['import_id', 'INT', 'Primary key: row number of the import'], ['order_ref', 'VARCHAR(20)', 'Partner order number; TEST-… marks a test'], ['order_date', 'DATE', 'Day of the order'], ['customer_email', 'VARCHAR(100)', 'Buyer; @shopline.md addresses are Hristalic Corporation staff or tests'], ['amount_text', 'VARCHAR(20)', 'Amount as text, in several formats and with placeholders'], ['delivered_text', 'VARCHAR(20)', 'Delivery date as text; 1900-01-01, - and empty mean unknown']] },
  campaigns: { what: 'Reference table: Hristalic Corporation marketing campaigns in October 2026.', cols: [['campaign', 'VARCHAR(50)', 'Primary key: campaign name'], ['start_date', 'DATE', 'First day'], ['end_date', 'DATE', 'Last day (included)'], ['discount_pct', 'INT', 'Discount in %']] },
  amount_bands: { what: 'Reference table: order size bands used in reports.', cols: [['band_code', 'VARCHAR(5)', 'Primary key: S, M or L'], ['description', 'VARCHAR(50)', 'Label for reports'], ['min_amount', 'DECIMAL(10,2)', 'Lowest amount in the band (included)'], ['max_amount', 'DECIMAL(10,2)', 'Upper limit (not included)']] }
};
function viewDatasets(k) {
  const card = t => { const [head, rows] = CSV_TABLES[t], d = DATASETS[t];
    return `<div class="card stack"><div class="row" style="justify-content:space-between;align-items:center"><h3 style="margin:0"><code>${t}</code>${d.messy ? ' <span class="small muted">· practice for cleaning</span>' : ''}</h3><span class="small muted">${rows.length} rows · ${head.length} columns</span></div>
    <p class="small" style="margin:0">${d.what}</p>
    <div class="tbl-wrap"><table class="data"><thead><tr><th>Column</th><th>Type (MySQL)</th><th>Meaning</th></tr></thead><tbody>${d.cols.map(([c, ty, m]) => `<tr><td><code>${c}</code></td><td class="small">${ty}</td><td class="small">${m}</td></tr>`).join('')}</tbody></table></div>
    <details><summary>Preview the first 3 rows</summary><div class="tbl-wrap"><table class="data"><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.slice(0, 3).map(r => `<tr>${r.map(v => `<td>${v === null ? '<span class="muted">NULL</span>' : esc(v)}</td>`).join('')}</tr>`).join('')}</tbody></table></div></details>
    <div class="row"><button class="btn ghost" data-act="dl-csv" data-t="${t}">Download ${t}.csv</button></div><div id="dl-out-${t}" aria-live="polite"></div></div>`; };
  return trackHeader(k, 'data') + `<section class="stack" style="--tc:${TRACKS[k].color}">
  <div class="stack"><h2>The datasets used in this course</h2><p class="muted">Every SQL lesson, test and task runs on the tables of <b>Hristalic Corporation</b>, a fictional Moldovan web shop: <b>5 clean tables</b> (customers, orders, products, order_items, employees), <b>4 messy tables</b> that copy real-life problems on purpose (raw_contacts, web_events, orders_raw, orders_import; used in the Expert and Bonus lessons) and <b>2 small reference tables</b> (campaigns, amount_bands). The data is made up, so you can download and share it freely. Each file is a CSV in UTF-8 with a header row and commas between values; open it in Excel, Google Sheets, Python or MySQL Workbench.</p></div>
  <div class="card stack"><h3>How the tables connect</h3>
    <pre class="code">customers 1 ──< orders 1 ──< order_items >── 1 products
(customer_id)    (order_id)        (product_id)

employees ── manager_id points to another employee's emp_id</pre>
    <p class="small muted" style="margin:0">One customer can have many orders; one order has many items; each item is one product. Keys are explained in <a href="#sql-theory-${TRACKS.sql.lessons.findIndex(l => l.id === 'sql-keys') + 1}">Keys: primary key and foreign key</a>.</p>
    <div class="row"><button class="btn" data-act="dl-setup" data-f="zip">Download everything (.zip: 5 CSVs + MySQL script)</button></div><div id="dl-out" aria-live="polite"></div></div>
  ${Object.keys(CSV_TABLES).map(card).join('')}
  <p class="small muted">To load the tables into MySQL on your own computer, follow the <a href="#${k}-setup">Setup</a> tab.</p></section>`;
}
function viewSetupSql(k) {
  const step = (n, title, body) => `<div class="card stack"><span class="step-n">Step ${n}</span><h3>${title}</h3>${body}</div>`;
  return trackHeader(k, 'setup') + `<section class="stack" style="--tc:${TRACKS[k].color}">
  <div class="stack"><h2>Set up MySQL on your computer</h2><p class="muted">The exercises on this site run in your browser, so you can start without installing anything. At work you will query a real database server. Do this setup once to practise the same queries in <b>MySQL Server</b> with <b>MySQL Workbench</b>, the tools most junior analyst courses use. It takes about 20 minutes.</p></div>
  <div class="card stack"><h3>Why MySQL?</h3>
    <p class="small">There are many database systems (see <a href="#sql-theory-1">What is SQL?</a>). We chose <b>MySQL</b> for learning because:</p>
    <ul class="small"><li><b>Free and easy to install:</b> the Community edition installs in minutes on Windows, macOS or Linux, with <b>Workbench</b>, a free visual editor, from the same installer.</li>
    <li><b>Easy to manage:</b> one server, one root user, clear menus for users, backups (Data Export) and imports. It runs fine on an ordinary laptop.</li>
    <li><b>Very widely used:</b> behind a large share of websites and web shops (WordPress and most PHP sites use it), so it often appears in job ads, and help for any error is one search away.</li>
    <li><b>Standard SQL:</b> what you learn here moves almost unchanged to PostgreSQL, SQL Server or a cloud warehouse.</li></ul>
    <p class="small"><b>Its disadvantages, compared with others:</b></p>
    <ul class="small"><li><b>Fewer analysis features than PostgreSQL:</b> no FULL OUTER JOIN, no materialized views, fewer extensions for statistics, maps and advanced data types.</li>
    <li><b>Not built for very large analysis:</b> MySQL stores data row by row, ideal for a web shop saving orders. Warehouses such as BigQuery, Snowflake or Redshift store it column by column and add up billions of rows much faster. Big companies often copy data from MySQL into such a warehouse for reports.</li>
    <li><b>Microsoft companies use SQL Server:</b> its dialect (T-SQL) differs in details like <code>TOP</code>, <code>GETDATE()</code> and <code>EXEC</code>, so expect small changes there.</li>
    <li><b>Owned by Oracle:</b> the free edition is enough for learning and many companies, but some features (enterprise backup, monitoring) are paid. MariaDB is a free, nearly identical alternative.</li>
    <li><b>Some loose defaults in older versions:</b> old MySQL settings could silently cut too-long text or accept odd dates, and old versions ignored CHECK rules. MySQL 8 is much stricter, which is why we install a current version.</li></ul></div>
  <div class="card stack"><h3>Your own server vs the company's server</h3>
    <p class="small">Installing MySQL creates a <b>local server</b>: a database server running on your own computer, reachable only from it at <code>localhost</code> (port 3306). You are its administrator (the <b>root</b> user), so you can create, change and delete anything. It is your sandbox: break it, reinstall it, nobody is affected.</p>
    <p class="small">At work you connect to a <b>production server</b>: a shared machine in the company's data centre or cloud that the real website and reports depend on. It runs 24/7, holds real customer data and is backed up and monitored. You never get root there. The data team gives you <b>credentials</b>, often read-only, and you connect over the company network or VPN.</p>
    <div class="tbl-wrap"><table class="data"><thead><tr><th>To connect you need</th><th>Local (your computer)</th><th>Production (example)</th></tr></thead><tbody>
      <tr><td>Host</td><td>localhost</td><td>db.shopline.internal</td></tr>
      <tr><td>Port</td><td>3306</td><td>3306</td></tr>
      <tr><td>User</td><td>root</td><td>analyst_ana (read-only)</td></tr>
      <tr><td>Password</td><td>the one you set</td><td>from IT, never shared or saved in files</td></tr></tbody></table></div>
    <p class="small muted">Why companies separate test and production environments, and the rules analysts follow: <a href="#datathink-theory-20">Data thinking › Test and production environments</a>.</p></div>
  ${step(1, 'Install MySQL Server', `
    <details open><summary>Windows</summary><ol class="small">
      <li>Go to <b>dev.mysql.com/downloads/mysql</b> and pick <b>MySQL Community Server 8.4 LTS</b>, operating system <b>Microsoft Windows</b>. Download the <b>MSI Installer</b>. When asked to log in, click <b>No thanks, just start my download</b>.</li>
      <li>Run the installer and choose <b>Typical</b>. At the end, leave <b>Run MySQL Configurator</b> ticked.</li>
      <li>In the Configurator keep the defaults (port <b>3306</b>, run as a Windows service, start at system startup). Set a <b>root password</b> and write it down: you will need it every time.</li>
      <li>Click <b>Execute</b> and wait until every step shows a green tick, then <b>Finish</b>.</li>
    </ol></details>
    <details><summary>macOS</summary><ol class="small">
      <li>Go to <b>dev.mysql.com/downloads/mysql</b>, pick <b>MySQL Community Server 8.4 LTS</b>, operating system <b>macOS</b>. Download the <b>DMG</b> for your Mac: <b>ARM, 64-bit</b> for Apple silicon (M1 to M4), <b>x86, 64-bit</b> for Intel. Apple menu › About This Mac tells you which.</li>
      <li>Open the DMG and run the <b>.pkg</b>. When asked, keep <b>Use Strong Password Encryption</b>, set a <b>root password</b> and write it down.</li>
      <li>The server starts by itself. To start or stop it later: System Settings › <b>MySQL</b> (at the bottom of the list).</li>
      <li>Prefer the Terminal? <code>brew install mysql</code>, then <code>brew services start mysql</code> and <code>mysql_secure_installation</code> to set the root password.</li>
    </ol></details>`)}
  ${step(2, 'Install MySQL Workbench', `<ol class="small">
      <li>Go to <b>dev.mysql.com/downloads/workbench</b> and download the version for your system (Windows MSI, or the macOS DMG for your chip).</li>
      <li>Windows: if the installer asks for the <b>Microsoft Visual C++ Redistributable</b>, install it from Microsoft and run the Workbench installer again. macOS: drag <b>MySQLWorkbench</b> into Applications.</li>
      <li>Open Workbench. Under <b>MySQL Connections</b> click <b>Local instance 3306</b> and type your root password (tick <b>Save password</b>). A warning about an untested server version is normal: click <b>Continue Anyway</b>.</li>
    </ol>`)}
  ${step(3, 'Load the Hristalic Corporation data', `<p class="small">One script creates the database <code>shopline</code> with the same 5 tables you use on this site (customers, orders, products, order_items, employees), with primary and foreign keys.</p>
    <div class="row"><button class="btn" data-act="dl-setup" data-f="zip">Download Hristalic Corporation data (.zip)</button><button class="btn ghost" data-act="dl-setup" data-f="orders">orders.csv only</button></div>
    <div id="dl-out" aria-live="polite"></div>
    <ol class="small">
      <li>Unzip the file. It holds <code>shopline_mysql.sql</code>, five CSV files with the same data and a short README.</li>
      <li>In Workbench: <b>File › Open SQL Script…</b> and choose <code>shopline_mysql.sql</code>.</li>
      <li>Click the <b>lightning bolt</b> (Execute) above the script. Workbench runs every statement in order.</li>
      <li>In the <b>Schemas</b> panel on the left, click the refresh icon. You should see <b>shopline</b> with 5 tables.</li>
    </ol>
    <details><summary>Can't download? Copy the script instead</summary><p class="small muted">Select all the text, copy it, paste it into a new SQL tab in Workbench (File › New Query Tab) and execute.</p><textarea class="sql" id="mysql-script" readonly rows="12" aria-label="MySQL script for the Hristalic Corporation data">${esc(MYSQL_SCRIPT)}</textarea></details>
    <details><summary>Using the CSV files instead</summary><p class="small">Create the tables first (the CREATE TABLE part of the script), then right-click a table › <b>Table Data Import Wizard</b>, choose its CSV and follow the steps. Load customers and products before orders and order_items, because of the foreign keys.</p></details>`)}
  ${step(4, 'Import the CSV files from Datasets (optional)', `<p class="small">Instead of the script you can load each table from its CSV file in the <a href="#${k}-data">Datasets</a> tab. This is how you will load most files at work, so it is worth trying once. The important part is the <b>encoding</b>, so that letters like ă, â, î, ș, ț arrive correctly.</p>
    <ol class="small">
      <li><b>Create the database with full UTF-8</b> (skip if the script already created it): <pre class="code">CREATE DATABASE IF NOT EXISTS shopline
  CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci;
USE shopline;</pre> <code>utf8mb4</code> stores every letter and emoji; the old <code>utf8</code> does not. The collation <code>_ai_ci</code> compares without accents and capitals.</li>
      <li><b>Create the empty tables:</b> run only the CREATE TABLE part of <code>shopline_mysql.sql</code>. Every table inherits utf8mb4 from the database.</li>
      <li><b>Import with the wizard:</b> in the Schemas panel open shopline › Tables, right-click <b>customers</b> › <b>Table Data Import Wizard</b>. Choose <code>customers.csv</code> › <b>Use existing table</b> › on the settings page check that <b>Encoding</b> is <b>utf-8</b> and that every CSV column is mapped to the right table column › Next › Next.</li>
      <li><b>Order matters</b> because of the foreign keys: customers, products, employees first, then orders, then order_items.</li>
      <li><b>Check:</b> <code>SELECT COUNT(*) FROM orders;</code> should give 12, and the counts must match the Datasets tab for every table.</li></ol>
    <details><summary>The same with SQL: LOAD DATA</summary><p class="small">Faster for big files. Your connection must allow local files: run <code>SET GLOBAL local_infile = 1;</code> once as root, and in Workbench edit the connection › <b>Advanced</b> › Others: <code>OPT_LOCAL_INFILE=1</code>.</p>
<pre class="code">LOAD DATA LOCAL INFILE 'C:/Users/you/Downloads/customers.csv'
INTO TABLE customers
CHARACTER SET utf8mb4                 -- read the file as UTF-8
FIELDS TERMINATED BY ',' OPTIONALLY ENCLOSED BY '"'
LINES TERMINATED BY '\\r\\n'
IGNORE 1 LINES                        -- skip the header row
(customer_id, name, @email)
SET email = NULLIF(@email, '');       -- empty cell -> NULL, not ''</pre>
<p class="small muted">Use forward slashes in Windows paths. Without the last two lines, empty emails would load as empty text instead of NULL.</p></details>
    <details><summary>Diacritics look broken (È™ instead of ș, or ??)</summary><ul class="small">
      <li>Your file was not UTF-8. In Excel save it as <b>CSV UTF-8 (Comma delimited)</b>, not plain CSV, and import again.</li>
      <li>Check the settings: <code>SHOW VARIABLES LIKE 'character_set%';</code> should show utf8mb4 for the database, client and connection.</li>
      <li>Check the column: <code>SHOW CREATE TABLE customers;</code> should end with <code>CHARSET=utf8mb4</code>.</li>
      <li>Background on encodings, collations and broken letters: <a href="#sql-theory-${TRACKS.sql.lessons.findIndex(l => l.id === 'sql-encoding') + 1}">Character sets and encodings</a> (bonus lesson).</li></ul></details>`)}
  ${step(5, 'Check that it works', `<p class="small">Open a new query tab and run:</p>
    <pre class="code">USE shopline;
SELECT city, SUM(amount) AS revenue
FROM orders
WHERE status = 'Delivered'
GROUP BY city
ORDER BY revenue DESC;</pre>
    <p class="small">You should get 4 rows, from highest to lowest: <b>Chisinau 680.00, Orhei 590.00, Balti 475.00, Cahul 405.00</b>. If you see them, you are ready: every query from the lessons, drills and job tasks works here too.</p>`)}
  <div class="card stack"><h3>On this site vs in MySQL</h3><p class="small muted">The site runs SQLite in your browser. Almost everything you write works the same in MySQL. The differences you may meet:</p>
    <div class="tbl-wrap"><table class="data"><thead><tr><th>What</th><th>On this site (SQLite)</th><th>In MySQL</th></tr></thead><tbody>
      <tr><td>Month of a date</td><td><code>strftime('%m', order_date)</code></td><td><code>MONTH(order_date)</code>, <code>DATE_FORMAT(order_date, '%Y-%m')</code></td></tr>
      <tr><td>Joining text</td><td><code>name || ' ' || city</code></td><td><code>CONCAT(name, ' ', city)</code></td></tr>
      <tr><td>Dividing whole numbers</td><td><code>5 / 2</code> gives 2</td><td><code>5 / 2</code> gives 2.5000</td></tr>
      <tr><td>Comparing text</td><td><code>'Chisinau' = 'chisinau'</code> is false</td><td>true (case-insensitive by default)</td></tr>
      <tr><td>Dates</td><td>stored as text 'YYYY-MM-DD'</td><td>real DATE type, same format</td></tr>
    </tbody></table></div></div>
  <div class="card stack"><h3>If something goes wrong</h3><ul class="small">
    <li><b>Access denied for user 'root'</b>: the password is wrong. Retype it carefully, or rerun the Configurator (Windows) to reset it.</li>
    <li><b>Can't connect to MySQL server on 'localhost' (10061)</b>: the server isn't running. Windows: open <b>Services</b> and start <b>MySQL84</b>. macOS: System Settings › MySQL › Start.</li>
    <li><b>Port 3306 already in use</b>: another MySQL is installed. Use it, or choose port 3307 in the Configurator and in the Workbench connection.</li>
    <li><b>Error 1050 table already exists</b>: you ran part of the script twice. Run the whole file again; it drops and recreates the tables.</li>
  </ul></div>
  <div class="row"><a class="btn" href="#${k}-theory">Go to the SQL lessons</a></div>
</section>`;
}
