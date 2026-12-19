/* Standard lists for profile fields (plan B.29): countries (ISO 3166-1 alpha-2 codes), main cities per country,
   professions (based on ESCO occupations, with their ISCO-08 unit group) and industries (NACE Rev. 2 sections).
   The same lists live in Supabase in ONE table, public.ref_lists (docs/ref-lists.sql, made by
   `node tools/build-ref-lists-sql.js`). A value that is not in a list ("Other") is saved as typed and sent to
   ref_lists as 'suggested'; the owner approves it or merges it into an existing value in Admin → New values.
   Profiles keep the label (what people see) and the code (what reports use): country + country_code, etc. */
const REF_COUNTRIES = [
  ['AF','Afghanistan'], ['AX','Åland Islands'], ['AL','Albania'], ['DZ','Algeria'], ['AS','American Samoa'], ['AD','Andorra'], ['AO','Angola'],
  ['AI','Anguilla'], ['AQ','Antarctica'], ['AG','Antigua and Barbuda'], ['AR','Argentina'], ['AM','Armenia'], ['AW','Aruba'], ['AU','Australia'],
  ['AT','Austria'], ['AZ','Azerbaijan'], ['BS','Bahamas'], ['BH','Bahrain'], ['BD','Bangladesh'], ['BB','Barbados'], ['BY','Belarus'],
  ['BE','Belgium'], ['BZ','Belize'], ['BJ','Benin'], ['BM','Bermuda'], ['BT','Bhutan'], ['BO','Bolivia'], ['BA','Bosnia and Herzegovina'],
  ['BW','Botswana'], ['BV','Bouvet Island'], ['BR','Brazil'], ['IO','British Indian Ocean Territory'], ['VG','British Virgin Islands'],
  ['BN','Brunei'], ['BG','Bulgaria'], ['BF','Burkina Faso'], ['BI','Burundi'], ['KH','Cambodia'], ['CM','Cameroon'], ['CA','Canada'],
  ['CV','Cape Verde'], ['BQ','Caribbean Netherlands'], ['KY','Cayman Islands'], ['CF','Central African Republic'], ['TD','Chad'], ['CL','Chile'],
  ['CN','China'], ['CX','Christmas Island'], ['CC','Cocos (Keeling) Islands'], ['CO','Colombia'], ['KM','Comoros'], ['CG','Congo'],
  ['CK','Cook Islands'], ['CR','Costa Rica'], ['CI',"Cote d'Ivoire"], ['HR','Croatia'], ['CU','Cuba'], ['CW','Curaçao'], ['CY','Cyprus'],
  ['CZ','Czechia'], ['DK','Denmark'], ['DJ','Djibouti'], ['DM','Dominica'], ['DO','Dominican Republic'], ['CD','DR Congo'], ['EC','Ecuador'],
  ['EG','Egypt'], ['SV','El Salvador'], ['GQ','Equatorial Guinea'], ['ER','Eritrea'], ['EE','Estonia'], ['SZ','Eswatini'], ['ET','Ethiopia'],
  ['FK','Falkland Islands'], ['FO','Faroe Islands'], ['FJ','Fiji'], ['FI','Finland'], ['FR','France'], ['GF','French Guiana'],
  ['PF','French Polynesia'], ['TF','French Southern Territories'], ['GA','Gabon'], ['GM','Gambia'], ['GE','Georgia'], ['DE','Germany'], ['GH','Ghana'],
  ['GI','Gibraltar'], ['GR','Greece'], ['GL','Greenland'], ['GD','Grenada'], ['GP','Guadeloupe'], ['GU','Guam'], ['GT','Guatemala'], ['GG','Guernsey'],
  ['GN','Guinea'], ['GW','Guinea-Bissau'], ['GY','Guyana'], ['HT','Haiti'], ['HM','Heard and McDonald Islands'], ['HN','Honduras'], ['HK','Hong Kong'],
  ['HU','Hungary'], ['IS','Iceland'], ['IN','India'], ['ID','Indonesia'], ['IR','Iran'], ['IQ','Iraq'], ['IE','Ireland'], ['IM','Isle of Man'],
  ['IL','Israel'], ['IT','Italy'], ['JM','Jamaica'], ['JP','Japan'], ['JE','Jersey'], ['JO','Jordan'], ['KZ','Kazakhstan'], ['KE','Kenya'],
  ['KI','Kiribati'], ['XK','Kosovo'], ['KW','Kuwait'], ['KG','Kyrgyzstan'], ['LA','Laos'], ['LV','Latvia'], ['LB','Lebanon'],
  ['LS','Lesotho'], ['LR','Liberia'], ['LY','Libya'], ['LI','Liechtenstein'], ['LT','Lithuania'], ['LU','Luxembourg'], ['MO','Macao'],
  ['MG','Madagascar'], ['MW','Malawi'], ['MY','Malaysia'], ['MV','Maldives'], ['ML','Mali'], ['MT','Malta'], ['MH','Marshall Islands'],
  ['MQ','Martinique'], ['MR','Mauritania'], ['MU','Mauritius'], ['YT','Mayotte'], ['MX','Mexico'], ['FM','Micronesia'], ['MD','Moldova'],
  ['MC','Monaco'], ['MN','Mongolia'], ['ME','Montenegro'], ['MS','Montserrat'], ['MA','Morocco'], ['MZ','Mozambique'], ['MM','Myanmar'],
  ['NA','Namibia'], ['NR','Nauru'], ['NP','Nepal'], ['NL','Netherlands'], ['NC','New Caledonia'], ['NZ','New Zealand'], ['NI','Nicaragua'],
  ['NE','Niger'], ['NG','Nigeria'], ['NU','Niue'], ['NF','Norfolk Island'], ['KP','North Korea'], ['MK','North Macedonia'],
  ['MP','Northern Mariana Islands'], ['NO','Norway'], ['OM','Oman'], ['PK','Pakistan'], ['PW','Palau'], ['PS','Palestine'], ['PA','Panama'],
  ['PG','Papua New Guinea'], ['PY','Paraguay'], ['PE','Peru'], ['PH','Philippines'], ['PN','Pitcairn Islands'], ['PL','Poland'], ['PT','Portugal'],
  ['PR','Puerto Rico'], ['QA','Qatar'], ['RE','Réunion'], ['RO','Romania'], ['RU','Russia'], ['RW','Rwanda'], ['BL','Saint Barthélemy'],
  ['SH','Saint Helena'], ['KN','Saint Kitts and Nevis'], ['LC','Saint Lucia'], ['MF','Saint Martin'], ['PM','Saint Pierre and Miquelon'],
  ['VC','Saint Vincent and Grenadines'], ['WS','Samoa'], ['SM','San Marino'], ['ST','São Tomé and Príncipe'], ['SA','Saudi Arabia'], ['SN','Senegal'],
  ['RS','Serbia'], ['SC','Seychelles'], ['SL','Sierra Leone'], ['SG','Singapore'], ['SX','Sint Maarten'], ['SK','Slovakia'], ['SI','Slovenia'],
  ['SB','Solomon Islands'], ['SO','Somalia'], ['ZA','South Africa'], ['GS','South Georgia and South Sandwich Islands'], ['KR','South Korea'],
  ['SS','South Sudan'], ['ES','Spain'], ['LK','Sri Lanka'], ['SD','Sudan'], ['SR','Suriname'], ['SJ','Svalbard and Jan Mayen'], ['SE','Sweden'],
  ['CH','Switzerland'], ['SY','Syria'], ['TW','Taiwan'], ['TJ','Tajikistan'], ['TZ','Tanzania'], ['TH','Thailand'], ['TL','Timor-Leste'],
  ['TG','Togo'], ['TK','Tokelau'], ['TO','Tonga'], ['TT','Trinidad and Tobago'], ['TN','Tunisia'], ['TR','Türkiye'], ['TM','Turkmenistan'],
  ['TC','Turks and Caicos Islands'], ['TV','Tuvalu'], ['VI','U.S. Virgin Islands'], ['UG','Uganda'], ['UA','Ukraine'], ['AE','United Arab Emirates'],
  ['GB','United Kingdom'], ['US','United States'], ['UM','United States Minor Outlying Islands'], ['UY','Uruguay'], ['UZ','Uzbekistan'],
  ['VU','Vanuatu'], ['VA','Vatican City'], ['VE','Venezuela'], ['VN','Vietnam'], ['WF','Wallis and Futuna'], ['EH','Western Sahara'], ['YE','Yemen'],
  ['ZM','Zambia'], ['ZW','Zimbabwe'],];
/* Main cities, written the usual English way, so "chisinau" and "Chișinău" both find "Chisinau". */
const REF_CITIES = {
  MD: ['Chisinau', 'Balti', 'Tiraspol', 'Bender', 'Cahul', 'Ungheni', 'Soroca', 'Orhei', 'Comrat', 'Edinet', 'Hincesti', 'Straseni', 'Causeni', 'Ialoveni', 'Floresti', 'Drochia'],
  RO: ['Bucharest', 'Cluj-Napoca', 'Timisoara', 'Iasi', 'Constanta', 'Craiova', 'Brasov', 'Galati', 'Ploiesti', 'Oradea', 'Braila', 'Arad', 'Pitesti', 'Sibiu', 'Bacau', 'Targu Mures', 'Baia Mare', 'Buzau', 'Suceava', 'Botosani'],
  UA: ['Kyiv', 'Kharkiv', 'Odesa', 'Dnipro', 'Lviv', 'Zaporizhzhia', 'Kryvyi Rih', 'Mykolaiv', 'Vinnytsia', 'Poltava', 'Chernivtsi', 'Ivano-Frankivsk', 'Ternopil', 'Uzhhorod', 'Chernihiv', 'Cherkasy'],
  BG: ['Sofia', 'Plovdiv', 'Varna', 'Burgas', 'Ruse', 'Stara Zagora', 'Pleven', 'Sliven', 'Veliko Tarnovo'],
  GE: ['Tbilisi', 'Batumi', 'Kutaisi', 'Rustavi'],
  AM: ['Yerevan', 'Gyumri', 'Vanadzor'],
  AZ: ['Baku', 'Ganja', 'Sumqayit'],
  BY: ['Minsk', 'Gomel', 'Mogilev', 'Vitebsk', 'Grodno', 'Brest'],
  RU: ['Moscow', 'Saint Petersburg', 'Novosibirsk', 'Yekaterinburg', 'Kazan', 'Nizhny Novgorod', 'Samara', 'Rostov-on-Don', 'Krasnodar', 'Voronezh'],
  KZ: ['Almaty', 'Astana', 'Shymkent', 'Karaganda'],
  PL: ['Warsaw', 'Krakow', 'Wroclaw', 'Lodz', 'Poznan', 'Gdansk', 'Szczecin', 'Lublin', 'Katowice', 'Bialystok'],
  CZ: ['Prague', 'Brno', 'Ostrava', 'Plzen', 'Olomouc'],
  SK: ['Bratislava', 'Kosice', 'Presov', 'Zilina'],
  HU: ['Budapest', 'Debrecen', 'Szeged', 'Miskolc', 'Pecs', 'Gyor'],
  DE: ['Berlin', 'Hamburg', 'Munich', 'Cologne', 'Frankfurt', 'Stuttgart', 'Dusseldorf', 'Leipzig', 'Dortmund', 'Essen', 'Bremen', 'Dresden', 'Hanover', 'Nuremberg'],
  AT: ['Vienna', 'Graz', 'Linz', 'Salzburg', 'Innsbruck'],
  CH: ['Zurich', 'Geneva', 'Basel', 'Bern', 'Lausanne'],
  FR: ['Paris', 'Marseille', 'Lyon', 'Toulouse', 'Nice', 'Nantes', 'Strasbourg', 'Montpellier', 'Bordeaux', 'Lille'],
  BE: ['Brussels', 'Antwerp', 'Ghent', 'Charleroi', 'Liege', 'Bruges'],
  NL: ['Amsterdam', 'Rotterdam', 'The Hague', 'Utrecht', 'Eindhoven', 'Groningen'],
  LU: ['Luxembourg'],
  IE: ['Dublin', 'Cork', 'Limerick', 'Galway'],
  GB: ['London', 'Birmingham', 'Manchester', 'Glasgow', 'Leeds', 'Liverpool', 'Edinburgh', 'Bristol', 'Sheffield', 'Cardiff', 'Belfast', 'Newcastle'],
  IT: ['Rome', 'Milan', 'Naples', 'Turin', 'Palermo', 'Genoa', 'Bologna', 'Florence', 'Verona', 'Venice', 'Padua'],
  ES: ['Madrid', 'Barcelona', 'Valencia', 'Seville', 'Zaragoza', 'Malaga', 'Murcia', 'Palma', 'Bilbao', 'Alicante'],
  PT: ['Lisbon', 'Porto', 'Braga', 'Coimbra', 'Faro'],
  GR: ['Athens', 'Thessaloniki', 'Patras', 'Heraklion'],
  CY: ['Nicosia', 'Limassol', 'Larnaca', 'Paphos'],
  TR: ['Istanbul', 'Ankara', 'Izmir', 'Bursa', 'Antalya'],
  RS: ['Belgrade', 'Novi Sad', 'Nis'],
  HR: ['Zagreb', 'Split', 'Rijeka'],
  SI: ['Ljubljana', 'Maribor'],
  LT: ['Vilnius', 'Kaunas', 'Klaipeda'],
  LV: ['Riga', 'Daugavpils'],
  EE: ['Tallinn', 'Tartu'],
  SE: ['Stockholm', 'Gothenburg', 'Malmo', 'Uppsala'],
  NO: ['Oslo', 'Bergen', 'Trondheim', 'Stavanger'],
  DK: ['Copenhagen', 'Aarhus', 'Odense', 'Aalborg'],
  FI: ['Helsinki', 'Espoo', 'Tampere', 'Turku', 'Oulu'],
  IL: ['Tel Aviv', 'Jerusalem', 'Haifa'],
  AE: ['Dubai', 'Abu Dhabi', 'Sharjah'],
  US: ['New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix', 'Philadelphia', 'San Antonio', 'San Diego', 'Dallas', 'San Francisco', 'Seattle', 'Boston', 'Miami', 'Atlanta', 'Washington'],
  CA: ['Toronto', 'Montreal', 'Vancouver', 'Calgary', 'Ottawa', 'Edmonton'],
  AU: ['Sydney', 'Melbourne', 'Brisbane', 'Perth', 'Adelaide'],
  IN: ['Mumbai', 'Delhi', 'Bengaluru', 'Hyderabad', 'Chennai', 'Kolkata', 'Pune'],
  CN: ['Beijing', 'Shanghai', 'Shenzhen', 'Guangzhou', 'Chengdu']
};
/* Professions: common jobs, each with its ISCO-08 unit group (the 4-digit code ESCO uses). The Hristalic job roles
   use their role id as code, so "the job you want" and the Jobs page talk about the same thing. */
const REF_PROFESSIONS = [
  ['data-analyst', 'Data analyst', '2511'], ['bi-analyst', 'BI and reporting analyst', '2511'], ['marketing-analyst', 'Marketing analyst', '2431'],
  ['operations-analyst', 'Operations and inventory analyst', '2421'], ['finance-analyst', 'Finance and business analyst', '2413'], ['data-engineer', 'Data engineer', '2521'], ['data-scientist', 'Data scientist', '2120'],
  ['business-analyst', 'Business analyst', '2421'], ['financial-analyst', 'Financial analyst', '2413'], ['product-analyst', 'Product analyst', '2511'],
  ['database-administrator', 'Database administrator', '2521'], ['statistician', 'Statistician', '2120'], ['economist', 'Economist', '2631'],
  ['software-developer', 'Software developer', '2512'], ['web-developer', 'Web developer', '2513'], ['qa-tester', 'Software tester (QA)', '2519'],
  ['systems-administrator', 'Systems administrator', '2522'], ['it-support', 'IT support technician', '3512'], ['ux-designer', 'UX/UI designer', '2513'],
  ['product-manager', 'Product manager', '1219'], ['project-manager', 'Project manager', '1219'], ['it-manager', 'IT manager', '1330'],
  ['accountant', 'Accountant', '2411'], ['bookkeeper', 'Bookkeeper', '4311'], ['auditor', 'Auditor', '2411'], ['tax-advisor', 'Tax advisor', '2411'],
  ['bank-clerk', 'Bank clerk', '4211'], ['loan-officer', 'Loan officer', '3312'], ['insurance-agent', 'Insurance agent', '3321'],
  ['finance-manager', 'Finance manager', '1211'], ['controller', 'Financial controller', '2411'],
  ['marketing-specialist', 'Marketing specialist', '2431'], ['digital-marketer', 'Digital marketing specialist', '2431'], ['seo-specialist', 'SEO specialist', '2431'],
  ['social-media-manager', 'Social media manager', '2432'], ['content-writer', 'Content writer', '2641'], ['pr-specialist', 'Public relations specialist', '2432'],
  ['marketing-manager', 'Marketing manager', '1221'], ['graphic-designer', 'Graphic designer', '2166'],
  ['sales-representative', 'Sales representative', '3322'], ['shop-assistant', 'Shop sales assistant', '5223'], ['cashier', 'Cashier', '5230'],
  ['sales-manager', 'Sales manager', '1221'], ['account-manager', 'Account manager', '2433'], ['customer-service', 'Customer service agent', '4222'],
  ['call-center-agent', 'Call centre agent', '4222'], ['store-manager', 'Store manager', '1420'], ['ecommerce-specialist', 'E-commerce specialist', '2431'],
  ['hr-specialist', 'HR specialist', '2423'], ['recruiter', 'Recruiter', '2423'], ['hr-manager', 'HR manager', '1212'], ['payroll-clerk', 'Payroll clerk', '4313'],
  ['office-administrator', 'Office administrator', '4110'], ['executive-assistant', 'Executive assistant', '3343'], ['receptionist', 'Receptionist', '4226'],
  ['data-entry-clerk', 'Data entry clerk', '4132'], ['general-manager', 'General manager or director', '1120'],
  ['logistics-specialist', 'Logistics specialist', '3331'], ['supply-chain-manager', 'Supply chain manager', '1324'], ['warehouse-worker', 'Warehouse worker', '4321'],
  ['procurement-specialist', 'Procurement specialist', '3323'], ['driver', 'Driver', '8322'], ['inventory-planner', 'Inventory planner', '4321'],
  ['teacher', 'Teacher', '2330'], ['primary-teacher', 'Primary school teacher', '2341'], ['university-lecturer', 'University lecturer', '2310'],
  ['trainer', 'Trainer', '2424'], ['researcher', 'Researcher', '2120'], ['student', 'Student', ''],
  ['doctor', 'Doctor', '2211'], ['nurse', 'Nurse', '2221'], ['pharmacist', 'Pharmacist', '2262'], ['dentist', 'Dentist', '2261'],
  ['psychologist', 'Psychologist', '2634'], ['social-worker', 'Social worker', '2635'],
  ['lawyer', 'Lawyer', '2611'], ['legal-assistant', 'Legal assistant', '3411'], ['compliance-officer', 'Compliance officer', '2619'],
  ['engineer', 'Engineer', '2149'], ['civil-engineer', 'Civil engineer', '2142'], ['mechanical-engineer', 'Mechanical engineer', '2144'],
  ['electrical-engineer', 'Electrical engineer', '2151'], ['architect', 'Architect', '2161'], ['technician', 'Technician', '3119'],
  ['production-worker', 'Production worker', '9329'], ['quality-inspector', 'Quality inspector', '7543'], ['production-manager', 'Production manager', '1321'],
  ['electrician', 'Electrician', '7411'], ['mechanic', 'Mechanic', '7231'], ['construction-worker', 'Construction worker', '7119'],
  ['chef', 'Chef or cook', '3434'], ['waiter', 'Waiter', '5131'], ['barista', 'Barista', '5132'], ['hotel-receptionist', 'Hotel receptionist', '4224'],
  ['tour-guide', 'Tour guide', '5113'], ['hairdresser', 'Hairdresser', '5141'], ['farmer', 'Farmer', '6111'],
  ['journalist', 'Journalist', '2642'], ['translator', 'Translator', '2643'], ['photographer', 'Photographer', '3431'], ['artist', 'Artist', '2651'],
  ['civil-servant', 'Civil servant', '2422'], ['police-officer', 'Police officer', '5412'], ['military', 'Military', '0110'],
  ['entrepreneur', 'Entrepreneur or business owner', '1120'], ['freelancer', 'Freelancer', '']
];
/* Industries: the 21 sections of NACE Rev. 2, the EU list of economic activities, in plain words. */
const REF_INDUSTRIES = [
  ['nace-a', 'Agriculture, forestry and fishing'], ['nace-b', 'Mining'], ['nace-c', 'Manufacturing'], ['nace-d', 'Energy (electricity and gas)'],
  ['nace-e', 'Water supply and waste'], ['nace-f', 'Construction'], ['nace-g', 'Retail and wholesale trade'], ['nace-h', 'Transport and logistics'],
  ['nace-i', 'Hotels, restaurants and tourism'], ['nace-j', 'IT, telecom and media'], ['nace-k', 'Banking, finance and insurance'], ['nace-l', 'Real estate'],
  ['nace-m', 'Consulting, legal, research and design'], ['nace-n', 'Administrative and support services'], ['nace-o', 'Public administration and defence'],
  ['nace-p', 'Education'], ['nace-q', 'Health and social care'], ['nace-r', 'Arts, entertainment and sport'], ['nace-s', 'Other services'],
  ['nace-t', 'Households as employers'], ['nace-u', 'International organisations']
];
/* Values the owner approved later (status 'active' in ref_lists, not in the lists above). Loaded once from Supabase. */
const REF = { extra: [], loaded: false };
const refNorm = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[șş]/g, 's').replace(/[țţ]/g, 't').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
/* Standard capitalization for a typed value: "  new   york " -> "New York", "cluj-napoca" -> "Cluj-Napoca". */
const refCaps = s => String(s || '').trim().replace(/\s+/g, ' ').toLowerCase().replace(/(^|[\s\-'(])(\p{L})/gu, (m, a, b) => a + b.toUpperCase());
const refSlug = s => refNorm(s).replace(/ /g, '-').slice(0, 40);
/* The options of a list as [code, label]. Cities depend on the country (parent). */
function refOptions(list, parent) {
  const base = list === 'country' ? REF_COUNTRIES : list === 'industry' ? REF_INDUSTRIES : list === 'profession' ? REF_PROFESSIONS.map(p => [p[0], p[1]])
    : list === 'city' ? (REF_CITIES[parent] || []).map(c => [parent + '-' + refSlug(c), c]) : [];
  const have = new Set(base.map(o => o[0]));
  const extra = REF.extra.filter(r => r.list === list && (list !== 'city' || r.parent === parent) && !have.has(r.code)).map(r => [r.code, r.label]);
  return base.concat(extra);
}
const refLabel = (list, code, parent) => { const o = refOptions(list, parent).find(x => x[0] === code); return o ? o[1] : ''; };
/* Finds the list value a typed text means: same letters ignoring case, accents and punctuation. */
function refMatch(list, text, parent) {
  const n = refNorm(text); if (!n) return null;
  return refOptions(list, parent).find(o => refNorm(o[1]) === n || o[0].toLowerCase() === n) || null;
}
async function refLoad() {
  if (REF.loaded || !sbOn()) return; REF.loaded = true;
  try {
    const { data, error } = await SB.client.from('ref_lists').select('list, code, label, parent').eq('status', 'active').like('code', 'new-%');
    if (!error && data) REF.extra = data;
  } catch (e) {}
}
/* Profile fields that use a list: field -> [list, parent field]. */
const REF_FIELDS = { country: ['country'], city: ['city', 'country_code'], job_title: ['profession'], wanted_job: ['profession'], industry: ['industry'] };
/* Values typed with "Other" have no code yet: send them to ref_lists as suggestions and keep the code it returns.
   Needs a logged-in account, so values typed at sign-up are sent at the first login. Returns true when it changed details. */
async function refSuggestNew(d) {
  if (!d || !sbOn() || !SB.user) return false;
  let changed = false;
  for (const f in REF_FIELDS) {
    if (!d[f] || d[f + '_code']) continue;
    const [list, pf] = REF_FIELDS[f], parent = pf ? d[pf] || '' : '';
    if (list === 'city' && !parent) continue;
    const m = refMatch(list, d[f], parent);
    if (m) { d[f] = m[1]; d[f + '_code'] = m[0]; changed = true; continue; }
    try {
      const { data, error } = await withTimeout(SB.client.rpc('suggest_ref_value', { p_list: list, p_label: d[f], p_parent: parent }), 8000);
      if (!error && data) { d[f + '_code'] = data; changed = true; }
    } catch (e) {}
  }
  return changed;
}
/* ---------- Searchable dropdown (combobox) ----------
   A text box that shows matching list values while you type. Arrow keys move, Enter picks, Escape closes.
   The picked code sits in data-code; a typed value that is not in the list has no code ("Other"). */
function refCombo(id, list, d, field, opts) {
  opts = opts || {};
  const val = d[field] || '';
  let code = d[field + '_code'] || '';
  /* Older profiles have only the typed text: find its code now (cities need the country's code first). */
  if (!code && val) { const pc = opts.parent === 'pd-country' ? (d.country_code || (refMatch('country', d.country) || [])[0] || '') : ''; const m = refMatch(list, val, pc); if (m) code = m[0]; }
  return `<div class="combo" data-list="${list}"${opts.parent ? ` data-parent-from="${opts.parent}"` : ''}>
    <input id="${id}" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="${id}-lb" autocomplete="off" maxlength="${opts.max || 80}"
      placeholder="${esc(opts.ph || 'Start typing…')}" value="${esc(val)}" data-code="${esc(code)}">
    <div class="combo-lb" id="${id}-lb" role="listbox" hidden></div>
    ${opts.note ? `<span class="small muted combo-note">${opts.note}</span>` : ''}</div>`;
}
function refComboParent(box) {
  const pf = box.dataset.parentFrom; if (!pf) return '';
  const p = document.getElementById(pf); return p ? p.dataset.code || '' : '';
}
function refComboFill(inp, all) {
  const box = inp.closest('.combo'), lb = box.querySelector('.combo-lb'), list = box.dataset.list, parent = refComboParent(box);
  const n = refNorm(inp.value), opts = refOptions(list, parent);
  const hits = (all || !n ? opts : opts.filter(o => refNorm(o[1]).split(' ').some((w, i, a) => a.slice(i).join(' ').startsWith(n)))).slice(0, 60);
  if (!hits.length) { lb.hidden = true; inp.setAttribute('aria-expanded', 'false'); return; }
  lb.innerHTML = hits.map((o, i) => `<div role="option" id="${inp.id}-o${i}" class="combo-o" data-code="${esc(o[0])}" aria-selected="false">${esc(o[1])}</div>`).join('');
  lb.hidden = false; inp.setAttribute('aria-expanded', 'true'); inp.removeAttribute('aria-activedescendant');
}
function refComboClose(inp) { const lb = inp.closest('.combo').querySelector('.combo-lb'); lb.hidden = true; inp.setAttribute('aria-expanded', 'false'); inp.removeAttribute('aria-activedescendant'); }
function refComboPick(inp, opt) {
  inp.value = opt.textContent; inp.dataset.code = opt.dataset.code; refComboClose(inp);
  inp.dispatchEvent(new Event('change', { bubbles: true }));
}
/* When the text box loses focus: a typed value that matches a list value takes its code and spelling. */
function refComboSettle(inp) {
  const box = inp.closest('.combo'), m = refMatch(box.dataset.list, inp.value, refComboParent(box));
  const before = inp.dataset.code || '';
  if (m) { inp.value = m[1]; inp.dataset.code = m[0]; } else { inp.dataset.code = ''; if (inp.value.trim()) inp.value = refCaps(inp.value); }
  if (before !== (inp.dataset.code || '')) inp.dispatchEvent(new Event('change', { bubbles: true }));
}
document.addEventListener('input', e => { if (e.target.matches && e.target.matches('.combo input')) { e.target.dataset.code = ''; refComboFill(e.target); } });
document.addEventListener('focusin', e => { if (e.target.matches && e.target.matches('.combo input')) refComboFill(e.target, true); });
document.addEventListener('focusout', e => {
  if (!(e.target.matches && e.target.matches('.combo input'))) return;
  const inp = e.target; setTimeout(() => { if (document.activeElement !== inp) { refComboClose(inp); refComboSettle(inp); } }, 150);
});
document.addEventListener('mousedown', e => { const o = e.target.closest && e.target.closest('.combo-o'); if (o) { e.preventDefault(); refComboPick(o.closest('.combo').querySelector('input'), o); } });
document.addEventListener('keydown', e => {
  if (!(e.target.matches && e.target.matches('.combo input'))) return;
  const inp = e.target, lb = inp.closest('.combo').querySelector('.combo-lb'), os = [...lb.querySelectorAll('.combo-o')];
  const cur = os.findIndex(o => o.getAttribute('aria-selected') === 'true');
  const move = i => { os.forEach(o => o.setAttribute('aria-selected', 'false')); const o = os[i]; if (!o) return; o.setAttribute('aria-selected', 'true'); inp.setAttribute('aria-activedescendant', o.id); o.scrollIntoView({ block: 'nearest' }); };
  if (e.key === 'ArrowDown') { e.preventDefault(); if (lb.hidden) refComboFill(inp, true); else move(Math.min(cur + 1, os.length - 1)); }
  else if (e.key === 'ArrowUp') { e.preventDefault(); move(Math.max(cur - 1, 0)); }
  else if (e.key === 'Enter' && !lb.hidden && cur >= 0) { e.preventDefault(); refComboPick(inp, os[cur]); }
  else if (e.key === 'Escape' && !lb.hidden) { e.preventDefault(); refComboClose(inp); }
});
/* Reads a combobox: [label, code]. */
function refComboValue(id) {
  const inp = document.getElementById(id); if (!inp) return ['', ''];
  refComboSettle(inp); return [inp.value.trim().slice(0, 80), inp.dataset.code || ''];
}
/* ---------- Date of birth: Year, Month, Day dropdowns (year first), saved as YYYY-MM-DD ---------- */
const REF_MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
function birthPicker(prefix, value) {
  const [y, m, d] = (value || '').split('-'), now = new Date().getFullYear();
  const years = []; for (let i = now; i >= 1920; i--) years.push(i);
  const days = []; for (let i = 1; i <= 31; i++) days.push(i);
  const o = (v, t, cur) => `<option value="${v}" ${String(v) === String(cur) ? 'selected' : ''}>${t}</option>`;
  return `<div class="row birth" id="${prefix}-birth" role="group" aria-label="Date of birth">
    <select id="${prefix}-by" aria-label="Year"><option value="">Year</option>${years.map(v => o(v, v, y)).join('')}</select>
    <select id="${prefix}-bm" aria-label="Month"><option value="">Month</option>${REF_MONTHS.map((t, i) => o(String(i + 1).padStart(2, '0'), t, m)).join('')}</select>
    <select id="${prefix}-bd" aria-label="Day"><option value="">Day</option>${days.map(v => o(String(v).padStart(2, '0'), v, d)).join('')}</select></div>`;
}
/* Returns 'YYYY-MM-DD', '' when nothing is chosen, or null when only part is chosen or the day does not exist. */
function birthValue(prefix) {
  const g = s => { const el = document.getElementById(prefix + s); return el ? el.value : ''; };
  const y = g('-by'), m = g('-bm'), d = g('-bd');
  if (!y && !m && !d) return '';
  if (!y || !m || !d) return null;
  const dt = new Date(Date.UTC(+y, +m - 1, +d));
  return dt.getUTCMonth() === +m - 1 ? `${y}-${m}-${d}` : null;
}
/* ---------- Admin → New values: values learners typed with "Other" ----------
   Approve = the value joins the list for everyone. Merge = it was another way to write an existing value:
   every learner who used it is moved to the existing value (label and code), and the typed one is hidden. */
const REFA = { rows: null, err: '', msg: '', busy: false };
const REFA_LIST = { country: 'Country', city: 'City', profession: 'Job (title or wanted)', industry: 'Industry' };
async function refaLoad() {
  try {
    const { data, error } = await withTimeout(SB.client.rpc('ref_suggestions'), 15000);
    if (error) throw error;
    REFA.rows = data || []; REFA.err = '';
  } catch (e) {
    REFA.rows = []; REFA.err = /ref_suggestions|PGRST202|42883|does not exist/i.test((e.code || '') + ' ' + (e.message || '')) ? 'missing' : (e.message || String(e));
  }
  if ((location.hash || '').slice(1) === 'admin' && ADM.tab === 'values') route();
}
function viewRefAdmin() {
  const head = `<div class="stack">${admTabs()}<h1>Admin: new values</h1>`;
  if (REFA.rows === null) { refLoad(); refaLoad(); return head + '<p class="lede">Loading…</p></div>'; }
  if (REFA.err === 'missing') return head + `<div class="msg info">The lists table is not set up in Supabase yet. Open Supabase → <b>SQL Editor</b>, paste the script <b>docs/ref-lists.sql</b> from the GitHub repository and press <b>Run</b>. Then press Refresh.</div><div class="row"><button class="btn ghost" data-act="refa-reload">Refresh</button></div></div>`;
  const cname = c => refLabel('country', c) || c || '';
  const rows = REFA.rows.map((r, n) => {
    const opts = refOptions(r.list, r.parent).filter(o => o[0] !== r.code);
    const merge = opts.length ? `<select class="numans" id="refa-into-${n}" aria-label="Merge ${esc(r.label)} into"><option value="">Merge into…</option>${opts.map(o => `<option value="${esc(o[0])}">${esc(o[1])}</option>`).join('')}</select>
      <button class="btn ghost" data-act="refa-merge" data-n="${n}" ${REFA.busy ? 'disabled' : ''}>Merge</button>` : '<span class="small muted">Nothing to merge into</span>';
    return [esc(REFA_LIST[r.list] || r.list), `<b>${esc(r.label)}</b>`, esc(r.list === 'city' ? cname(r.parent) : ''), String(r.people), esc(fmtDay(r.created_at)),
      `<div class="row" style="gap:6px;flex-wrap:wrap"><button class="btn" data-act="refa-ok" data-n="${n}" ${REFA.busy ? 'disabled' : ''}>Approve</button>${merge}</div>`];
  });
  return head + `<p class="lede">Values learners typed because they were not in a list. <b>Approve</b> adds a value to the list for everyone. <b>Merge</b> says it is another way to write a value that is already there: every learner who used it is moved to that value automatically.</p>
  ${REFA.err ? `<div class="msg bad">Could not load: ${esc(REFA.err)}</div>` : ''}${REFA.msg ? `<div class="msg ok">${esc(REFA.msg)}</div>` : ''}
  <div class="row"><button class="btn ghost" data-act="refa-reload">Refresh</button></div>
  ${rows.length ? admTable(['List', 'Typed value', 'Country', 'Learners using it', 'Added', ''], rows) : '<div class="msg info">No new values to check. 🎉</div>'}</div>`;
}
document.addEventListener('click', async e => {
  const b = e.target.closest('[data-act^="refa-"]'); if (!b || !ACC.admin) return;
  const act = b.dataset.act, r = REFA.rows && REFA.rows[+b.dataset.n];
  if (act === 'refa-reload') { REFA.rows = null; REFA.msg = ''; route(); return; }
  if (!r || REFA.busy) return;
  const sel = document.getElementById('refa-into-' + b.dataset.n), into = sel ? sel.value : '';
  if (act === 'refa-merge' && !into) { if (sel) sel.focus(); return; }
  REFA.busy = true; REFA.msg = ''; route();
  try {
    if (act === 'refa-ok') {
      const { error } = await SB.client.from('ref_lists').update({ status: 'active' }).eq('list', r.list).eq('code', r.code);
      if (error) throw error;
      REF.extra.push({ list: r.list, code: r.code, label: r.label, parent: r.parent });
      REFA.msg = `Approved: “${r.label}” is now in the ${(REFA_LIST[r.list] || r.list).toLowerCase()} list.`;
    } else if (act === 'refa-merge') {
      const { data, error } = await SB.client.rpc('merge_ref_value', { p_list: r.list, p_from: r.code, p_into: into });
      if (error) throw error;
      REFA.msg = `Merged: “${r.label}” → “${refLabel(r.list, into, r.parent)}”. ${data || 0} learner profile${data === 1 ? '' : 's'} moved.`;
    }
    REFA.rows = null;
  } catch (err) { REFA.err = err.message || String(err); }
  REFA.busy = false; route();
});
