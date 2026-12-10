'use strict';
/* =========================================================
   Lær norsk – logika aplikace
   ========================================================= */

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const app = $('#app');
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const shuffle = arr => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const sample = (a, n) => shuffle(a).slice(0, n);
const DAY = 864e5;
const dayStr = (d = new Date()) => d.toLocaleDateString('sv');

const FLAG = `<svg viewBox="0 0 22 16"><rect width="22" height="16" fill="#BA0C2F"/><rect x="6" width="4" height="16" fill="#fff"/><rect y="6" width="22" height="4" fill="#fff"/><rect x="7" width="2" height="16" fill="#00205B"/><rect y="7" width="22" height="2" fill="#00205B"/></svg>`;
$$('.flag-svg').forEach(el => el.innerHTML = FLAG);

const TROLL = `<svg viewBox="0 0 120 130" aria-label="Trolli">
  <path d="M30 40 Q20 5 45 22 Q55 0 62 22 Q75 2 82 25 Q100 10 90 42Z" fill="#c76b2b"/>
  <ellipse cx="60" cy="72" rx="40" ry="44" fill="#8fbf6a"/>
  <ellipse cx="18" cy="66" rx="10" ry="15" fill="#7dab5a"/><ellipse cx="102" cy="66" rx="10" ry="15" fill="#7dab5a"/>
  <circle cx="45" cy="60" r="10" fill="#fff"/><circle cx="75" cy="60" r="10" fill="#fff"/>
  <circle cx="47" cy="62" r="5" fill="#1a2340"/><circle cx="77" cy="62" r="5" fill="#1a2340"/>
  <circle cx="49" cy="60" r="1.8" fill="#fff"/><circle cx="79" cy="60" r="1.8" fill="#fff"/>
  <ellipse cx="60" cy="80" rx="13" ry="16" fill="#7aa857"/>
  <path d="M40 98 Q60 114 80 98" stroke="#1a2340" stroke-width="4" fill="none" stroke-linecap="round"/>
  <rect x="50" y="100" width="7" height="8" rx="1" fill="#fff"/><rect x="63" y="100" width="7" height="8" rx="1" fill="#fff"/>
  <circle cx="34" cy="82" r="6" fill="#f29a9a" opacity=".55"/><circle cx="86" cy="82" r="6" fill="#f29a9a" opacity=".55"/>
</svg>`;

/* ---------- Slovíčka ---------- */
const PHRASE_TOPICS = new Set(['kafe', 'butikk', 'vei', 'prat', 'lege', 'telefon', 'kontor', 'folelser2', 'dagen']);
TOPICS.forEach(t => { if (t.phrases) PHRASE_TOPICS.add(t.id); });
const ALL = [];
TOPICS.forEach(t => t.words.forEach((w, i) => ALL.push({
  id: t.id + ':' + i, topic: t.id, no: w[0], cz: w[1], pron: w[2] || '', spoken: w[3] || '', note: w[4] || '', plx: w[5] || ''
})));
const topicById = Object.fromEntries(TOPICS.map(t => [t.id, t]));
const isSentence = w => PHRASE_TOPICS.has(w.topic) || /[.?!…]$/.test(w.no);
function pluralOf(no) {
  const m = no.match(/^(en|ei|et) ([a-zæøå-]+)$/);
  if (!m) return null;
  const [, art, n] = m;
  if (PLURAL_SKIP.has(n)) return null;
  if (PLURAL_IRR[n]) return PLURAL_IRR[n];
  const syl = (n.match(/[aeiouyæøå]+/g) || []).length;
  if (art === 'et' && syl === 1) return [n, n + 'ene'];
  if (n.endsWith('e')) return [n + 'r', n + 'ne'];
  if (n.endsWith('er') && art !== 'et') return [n + 'e', n + 'ne'];
  return [n + 'er', n + 'ene'];
}
ALL.forEach(w => { w.pl = w.plx === '-' ? null : w.plx ? w.plx.split(',') : pluralOf(w.no); });

/* ---------- Stav (localStorage) ---------- */
const KEY = 'laer-norsk-v1';
const DEF = {
  xp: 0, streak: 0, lastDay: null, today: { date: null, xp: 0 }, goal: 30,
  words: {}, ach: [], best: { match: null, blitz: 0 }, flags: {},
  dialogs: {}, tests: {}, sel: 'all', cardDir: 'no', voice: '', rate: 0.9, autoSpeak: true,
  history: {}, reads: {}, custom: [], fav: [], roles: {}, exams: [], gram: {}, gramRead: {}
};
let S;
try { S = Object.assign(structuredClone(DEF), JSON.parse(localStorage.getItem(KEY) || '{}')); }
catch { S = structuredClone(DEF); }
const save = () => { S.updatedAt = Date.now(); localStorage.setItem(KEY, JSON.stringify(S)); if (window.cloudSave) window.cloudSave(); };

if (S.today.date && !S.history[S.today.date]) S.history[S.today.date] = S.today.xp;
const daysAgo = n => dayStr(new Date(Date.now() - n * DAY));
const sumDays = (from, to) => { let s = 0; for (let i = from; i < to; i++) s += S.history[daysAgo(i)] || 0; return s; };

/* ---------- Moje slovíčka a sešit chyb ---------- */
topicById.moje = { id: 'moje', icon: '⭐', name: 'Moje slovíčka', no: 'Mine ord', words: [] };
function rebuildCustom() {
  for (let i = ALL.length - 1; i >= 0; i--) if (ALL[i].topic === 'moje') ALL.splice(i, 1);
  (S.custom || []).forEach(c => {
    const w = { id: c.id, topic: 'moje', no: c.no, cz: c.cz, pron: c.pron || '', spoken: '', note: c.note || '' };
    w.pl = pluralOf(w.no); ALL.push(w);
  });
}
rebuildCustom();
const isFav = id => S.fav.includes(id);
const mineWords = () => ALL.filter(w => w.topic === 'moje' || isFav(w.id));
const mistakeWords = () => ALL.filter(w => { const s = S.words[w.id]; return s && s.bad > 0 && s.box < 3; })
  .sort((a, b) => S.words[b.id].bad - S.words[a.id].bad);

const INTERVALS = [0, 1, 2, 4, 8, 16]; // dny pro boxy 0–5
function markWord(id, ok) {
  const st = S.words[id] || { box: 0, due: 0, ok: 0, bad: 0 };
  if (ok) { st.box = Math.min(5, st.box + 1); st.ok++; }
  else { st.box = 1; st.bad++; }
  st.due = Date.now() + INTERVALS[st.box] * DAY - 3600e3;
  S.words[id] = st; save();
}
const boxOf = id => (S.words[id] ? S.words[id].box : 0);
const known = (min = 2) => Object.values(S.words).filter(w => w.box >= min).length;
const isDue = w => S.words[w.id] && S.words[w.id].due <= Date.now();
const dueWords = () => ALL.filter(isDue);
const topicProgress = t => {
  const ws = ALL.filter(w => w.topic === t.id);
  return Math.round(ws.reduce((s, w) => s + Math.min(boxOf(w.id), 3), 0) / (ws.length * 3) * 100);
};

function currentStreak() {
  if (!S.lastDay) return 0;
  const y = dayStr(new Date(Date.now() - DAY));
  return (S.lastDay === dayStr() || S.lastDay === y) ? S.streak : 0;
}

/* ---------- Úrovně a odznaky ---------- */
const LEVELS = [[0, 'Turist', '🧳', 'turistka'], [100, 'Backpacker', '🎒', 'baťůžkářka'], [250, 'Fjordvandrer', '🥾', 'poutnice po fjordech'], [500, 'Hyttekos', '🏡', 'pohoda na chatě'],
  [900, 'Skiløper', '⛷️', 'lyžařka'], [1400, 'Trollknuser', '🪓', 'přemožitelka trollů'], [2000, 'Viking', '⚔️', 'vikingská bojovnice'], [3000, 'Nordlysjeger', '🌌', 'lovkyně polární záře'], [5000, 'Ekte nordmann', '👑', 'pravá Norka'],
  [7500, 'Fjellgeit', '🐐', 'horská koza – vyleze všude'], [10000, 'Polfarer', '🧭', 'polárnice'], [13000, 'Fyrvokter', '🗼', 'strážkyně majáku'], [16500, 'Skald', '📜', 'skaldka – vikingská pěvkyně'],
  [20000, 'Fossegrim', '🎻', 'houslista z vodopádu'], [25000, 'Valkyrje', '🛡️', 'valkýra'], [31000, 'Jotne', '🏔️', 'obryně z hor'], [38000, 'Midnattssol', '☀️', 'půlnoční slunce'],
  [46000, 'Isbjørn', '🐻‍❄️', 'lední medvědice'], [55000, 'Norne', '🧵', 'sudička, která přede osud'], [65000, 'Draumkvedet', '🌙', 'snová píseň'], [77000, 'Yggdrasil', '🌳', 'strom světa'],
  [90000, 'Allvitende', '🔮', 'vševědoucí'], [105000, 'Norsk legende', '🌟', 'norská legenda'], [125000, 'Udødelig', '♾️', 'nesmrtelná'],
  [150000, 'Kraken', '🐙', 'mořská obluda ze severních vod'], [180000, 'Fenrisulv', '🐺', 'obří vlk Fenrir'], [215000, 'Sleipner', '🐎', 'Ódinův osminohý kůň'],
  [255000, 'Huginn og Muninn', '🐦‍⬛', 'Ódinovi havrani Myšlenka a Paměť'], [300000, 'Mjølner', '🔨', 'Thórovo kladivo'], [350000, 'Bifrost', '🌈', 'duhový most bohů'],
  [410000, 'Valhall', '🏰', 'síň hrdinů'], [475000, 'Ragnarok', '🔥', 'soumrak bohů'], [550000, 'Nordstjerna', '⭐', 'Polárka'],
  [650000, 'Evig nordlys', '🌠', 'věčná polární záře'], [800000, 'Norrøn gudinne', '⚡', 'severská bohyně'], [1000000, 'Millionær i ord', '💰', 'milionářka slov']];
function levelInfo(xp) {
  let i = 0; while (i < LEVELS.length - 1 && xp >= LEVELS[i + 1][0]) i++;
  const c = LEVELS[i], n = LEVELS[i + 1];
  return { i, name: c[1], icon: c[2], cz: c[3], next: n ? n[0] : null, nextName: n ? n[1] : null, nextIcon: n ? n[2] : null, pct: n ? (xp - c[0]) / (n[0] - c[0]) * 100 : 100 };
}
function levelLadder() {
  const L = levelInfo(S.xp);
  return `<div class="ladder">${LEVELS.map(([xp, name, icon, cz], i) => `<div class="rung ${i < L.i ? 'got' : i === L.i ? 'cur' : ''}">
    <span class="ri">${icon}</span><div><b>${name}</b><small>${cz}</small></div><span class="rx">${i <= L.i ? '✓' : xp.toLocaleString('cs') + ' XP'}</span></div>`).join('')}</div>`;
}

const ACH_CATS = [
  ['📖 Slovíčka', /^(w\d|wall|wmaster|mine|fixed)/], ['🔥 Vytrvalost', /^(s\d|days|day\d|goal|week)/], ['💎 XP', /^(first|x\d)/],
  ['🗓️ Plán a lekce', /^(test|plan|pw|topic)/], ['🎓 Zkoušky a gramatika', /^(exam|gram)/], ['🎭 Čtení, dialogy a psaní', /^(read|legends|dialog|role|transl|builder)/],
  ['🎮 Hry a výzvy', /./]];
const ACH = [
  { id: 'first', icon: '🌱', name: 'První krok', desc: 'Získej první XP', test: () => S.xp > 0 },
  { id: 'w25', icon: '🌿', name: '25 slovíček', desc: 'Uč se 25 slov', test: () => known() >= 25 },
  { id: 'w10', icon: '📗', name: '10 slovíček', desc: 'Uč se 10 slov', test: () => known() >= 10 },
  { id: 'w50', icon: '📘', name: '50 slovíček', desc: 'Uč se 50 slov', test: () => known() >= 50 },
  { id: 'w100', icon: '📒', name: 'Stovka slov', desc: 'Uč se 100 slov', test: () => known() >= 100 },
  { id: 'w150', icon: '📚', name: '150 slovíček', desc: 'Uč se 150 slov', test: () => known() >= 150 },
  { id: 'w300', icon: '🎓', name: 'Slovník v hlavě', desc: 'Uč se 300 slov', test: () => known() >= 300 },
  { id: 'w450', icon: '📓', name: '450 slovíček', desc: 'Uč se 450 slov', test: () => known() >= 450 },
  { id: 'w600', icon: '📖', name: '600 slovíček', desc: 'Uč se 600 slov', test: () => known() >= 600 },
  { id: 'w1000', icon: '🗂️', name: 'Tisícovka', desc: 'Uč se 1000 slov', test: () => known() >= 1000 },
  { id: 'w1500', icon: '🧳', name: '1500 slovíček', desc: 'Uč se 1500 slov', test: () => known() >= 1500 },
  { id: 'w2000', icon: '🏛️', name: 'Chodící slovník', desc: 'Uč se 2000 slov', test: () => known() >= 2000 },
  { id: 'w2500', icon: '🗻', name: '2500 slovíček', desc: 'Uč se 2500 slov', test: () => known() >= 2500 },
  { id: 'w3000', icon: '🌌', name: 'Celý vesmír slov', desc: 'Uč se 3000 slov', test: () => known() >= 3000 },
  { id: 'wall', icon: '🌍', name: 'Všechna slovíčka', desc: 'Uč se všechna slovíčka v aplikaci', test: () => known() >= ALL.length },
  { id: 'wmaster500', icon: '🏅', name: 'Mistrovská pětistovka', desc: '500 slov v nejvyšší přihrádce', test: () => known(5) >= 500 },
  { id: 'wmaster1500', icon: '🏆', name: 'Paměť jako slon', desc: '1500 slov v nejvyšší přihrádce', test: () => known(5) >= 1500 },
  { id: 's3', icon: '🔥', name: 'Rozjetá', desc: '3 dny v řadě', test: () => currentStreak() >= 3 },
  { id: 's7', icon: '🌟', name: 'Týden v kuse', desc: '7 dní v řadě', test: () => currentStreak() >= 7 },
  { id: 's14', icon: '🌙', name: 'Dva týdny', desc: '14 dní v řadě', test: () => currentStreak() >= 14 },
  { id: 's21', icon: '🧠', name: 'Nový zvyk', desc: '21 dní v řadě', test: () => currentStreak() >= 21 },
  { id: 's30', icon: '🏆', name: 'Měsíc norštiny', desc: '30 dní v řadě', test: () => currentStreak() >= 30 },
  { id: 's45', icon: '🌄', name: 'Šest týdnů', desc: '45 dní v řadě', test: () => currentStreak() >= 45 },
  { id: 's60', icon: '🌋', name: 'Nezastavitelná', desc: '60 dní v řadě', test: () => currentStreak() >= 60 },
  { id: 's100', icon: '💯', name: 'Stovka', desc: '100 dní v řadě', test: () => currentStreak() >= 100 },
  { id: 's200', icon: '🚀', name: 'Dvě stovky', desc: '200 dní v řadě', test: () => currentStreak() >= 200 },
  { id: 's365', icon: '🎆', name: 'Celý rok', desc: '365 dní v řadě', test: () => currentStreak() >= 365 },
  { id: 's500', icon: '🌠', name: 'Pět set dní', desc: '500 dní v řadě', test: () => currentStreak() >= 500 },
  { id: 'days50', icon: '📆', name: 'Padesátka', desc: 'Uč se celkem 50 dní', test: () => Object.keys(S.history).length >= 50 },
  { id: 'days100', icon: '🗓️', name: 'Sto dní s norštinou', desc: 'Uč se celkem 100 dní', test: () => Object.keys(S.history).length >= 100 },
  { id: 'days200', icon: '📅', name: 'Věrná norštině', desc: 'Uč se celkem 200 dní', test: () => Object.keys(S.history).length >= 200 },
  { id: 'days365', icon: '🎂', name: 'Rok s norštinou', desc: 'Uč se celkem 365 dní', test: () => Object.keys(S.history).length >= 365 },
  { id: 'day200', icon: '☕', name: 'Pilný den', desc: '200 XP za jeden den', test: () => Math.max(0, ...Object.values(S.history)) >= 200 },
  { id: 'day500', icon: '🌋', name: 'Maratonský den', desc: '500 XP za jeden den', test: () => Math.max(0, ...Object.values(S.history)) >= 500 },
  { id: 'day1000', icon: '☄️', name: 'Šílený den', desc: '1000 XP za jeden den', test: () => Math.max(0, ...Object.values(S.history)) >= 1000 },
  { id: 'x500', icon: '💎', name: '500 XP', desc: 'Nasbírej 500 XP', test: () => S.xp >= 500 },
  { id: 'x1000', icon: '💠', name: 'Tisícovka XP', desc: 'Nasbírej 1000 XP', test: () => S.xp >= 1000 },
  { id: 'x2000', icon: '⚔️', name: 'Viking', desc: 'Nasbírej 2000 XP', test: () => S.xp >= 2000 },
  { id: 'x5000', icon: '👑', name: 'Ekte nordmann', desc: 'Nasbírej 5000 XP', test: () => S.xp >= 5000 },
  { id: 'x10k', icon: '🧭', name: 'Polárnice', desc: 'Nasbírej 10 000 XP', test: () => S.xp >= 10000 },
  { id: 'x15k', icon: '📜', name: 'Skaldka', desc: 'Nasbírej 15 000 XP', test: () => S.xp >= 15000 },
  { id: 'x25k', icon: '🛡️', name: 'Valkýra', desc: 'Nasbírej 25 000 XP', test: () => S.xp >= 25000 },
  { id: 'x50k', icon: '🧵', name: 'Sudička', desc: 'Nasbírej 50 000 XP', test: () => S.xp >= 50000 },
  { id: 'x75k', icon: '🌳', name: 'Yggdrasil', desc: 'Nasbírej 75 000 XP', test: () => S.xp >= 75000 },
  { id: 'x100k', icon: '🌟', name: 'Legenda', desc: 'Nasbírej 100 000 XP', test: () => S.xp >= 100000 },
  { id: 'x150k', icon: '🐙', name: 'Kraken', desc: 'Nasbírej 150 000 XP', test: () => S.xp >= 150000 },
  { id: 'x300k', icon: '🔨', name: 'Mjølner', desc: 'Nasbírej 300 000 XP', test: () => S.xp >= 300000 },
  { id: 'x500k', icon: '⭐', name: 'Polárka', desc: 'Nasbírej 500 000 XP', test: () => S.xp >= 500000 },
  { id: 'x1m', icon: '💰', name: 'Milionářka', desc: 'Nasbírej 1 000 000 XP', test: () => S.xp >= 1000000 },
  { id: 'perfect', icon: '🎯', name: 'Bez chyby', desc: 'Kvíz 10/10', test: () => S.flags.perfect },
  { id: 'speed', icon: '⚡', name: 'Bleskurychlá', desc: 'Spojovačka pod 25 s', test: () => S.best.match && S.best.match < 25 },
  { id: 'speed18', icon: '🏎️', name: 'Raketa', desc: 'Spojovačka pod 18 s', test: () => S.best.match && S.best.match < 18 },
  { id: 'blitz', icon: '🌩️', name: 'Bouřka', desc: 'Bleskovka: 15+ bodů', test: () => S.best.blitz >= 15 },
  { id: 'blitz25', icon: '⛈️', name: 'Hromovládkyně', desc: 'Bleskovka: 25+ bodů', test: () => S.best.blitz >= 25 },
  { id: 'builder', icon: '🧱', name: 'Stavitelka vět', desc: 'Slož 10 vět', test: () => (S.flags.sentences || 0) >= 10 },
  { id: 'builder50', icon: '🏗️', name: 'Architektka vět', desc: 'Slož 50 vět', test: () => (S.flags.sentences || 0) >= 50 },
  { id: 'builder200', icon: '🏙️', name: 'Stavitelka měst', desc: 'Slož 200 vět', test: () => (S.flags.sentences || 0) >= 200 },
  { id: 'slang', icon: '😎', name: 'Mluvíš jako Nor', desc: 'Otevři Hovorovou norštinu', test: () => S.flags.slang },
  { id: 'culture', icon: '🏔️', name: 'Kulturní typ', desc: 'Navštiv Kulturu', test: () => S.flags.culture },
  { id: 'listen', icon: '👂', name: 'Dobré ucho', desc: 'Poslech 8/8', test: () => S.flags.listenPerfect },
  { id: 'goat', icon: '🐐', name: 'Ochránkyně kozlů', desc: 'Zachraň 5 kozlů před trollem', test: () => (S.flags.goats || 0) >= 5 },
  { id: 'goat20', icon: '🐐', name: 'Pastýřka', desc: 'Zachraň 20 kozlů před trollem', test: () => (S.flags.goats || 0) >= 20 },
  { id: 'test1', icon: '📝', name: 'První zkouška', desc: 'Splň test prvního týdne', test: () => Object.values(S.tests).some(v => v >= 80) },
  { id: 'pw4', icon: '🪜', name: 'Měsíc plánu', desc: 'Splň testy 4 týdnů', test: () => Object.values(S.tests).filter(v => v >= 80).length >= 4 },
  { id: 'pw8', icon: '🧗', name: 'Dva měsíce plánu', desc: 'Splň testy 8 týdnů', test: () => Object.values(S.tests).filter(v => v >= 80).length >= 8 },
  { id: 'testAll', icon: '🎓', name: 'Připravená na Norsko', desc: 'Splň testy týdnů 1–12', test: () => PLAN.slice(0, 12).every((w, i) => (S.tests[i] || 0) >= 80) },
  { id: 'pw18', icon: '⛰️', name: 'V polovině A2', desc: 'Splň testy 18 týdnů', test: () => Object.values(S.tests).filter(v => v >= 80).length >= 18 },
  { id: 'planA2', icon: '🧭', name: 'Úroveň A2', desc: 'Splň testy týdnů 1–24', test: () => PLAN.slice(0, 24).every((w, i) => (S.tests[i] || 0) >= 80) },
  { id: 'pw30', icon: '🏕️', name: 'V polovině B1', desc: 'Splň testy 30 týdnů', test: () => Object.values(S.tests).filter(v => v >= 80).length >= 30 },
  { id: 'planB1', icon: '🗺️', name: 'Úroveň B1', desc: 'Splň testy týdnů 1–36', test: () => PLAN.slice(0, 36).every((w, i) => (S.tests[i] || 0) >= 80) },
  { id: 'pw42', icon: '🗻', name: 'V polovině B2', desc: 'Splň testy 42 týdnů', test: () => Object.values(S.tests).filter(v => v >= 80).length >= 42 },
  { id: 'test100', icon: '💯', name: 'Na sto procent', desc: 'Test týdne na 100 %', test: () => Object.values(S.tests).some(v => v >= 100) },
  { id: 'planAll', icon: '🏔️', name: 'Celý plán zdolán', desc: 'Splň testy všech týdnů plánu', test: () => PLAN.every((w, i) => (S.tests[i] || 0) >= 80) },
  { id: 'topic10', icon: '📗', name: '10 lekcí', desc: '10 lekcí zvládnutých aspoň na 80 %', test: () => TOPICS.filter(t => topicProgress(t) >= 80).length >= 10 },
  { id: 'topic25', icon: '📘', name: '25 lekcí', desc: '25 lekcí zvládnutých aspoň na 80 %', test: () => TOPICS.filter(t => topicProgress(t) >= 80).length >= 25 },
  { id: 'topic50', icon: '📙', name: '50 lekcí', desc: '50 lekcí zvládnutých aspoň na 80 %', test: () => TOPICS.filter(t => topicProgress(t) >= 80).length >= 50 },
  { id: 'topic100', icon: '📕', name: '100 lekcí', desc: '100 lekcí zvládnutých aspoň na 80 %', test: () => TOPICS.filter(t => topicProgress(t) >= 80).length >= 100 },
  { id: 'topicAll', icon: '🏛️', name: 'Všechny lekce', desc: 'Všechny lekce zvládnuté aspoň na 80 %', test: () => TOPICS.every(t => topicProgress(t) >= 80) },
  { id: 'dialog5', icon: '🎭', name: 'Konverzační typ', desc: 'Dokonči 5 dialogů', test: () => Object.keys(S.dialogs).length >= 5 },
  { id: 'dialog12', icon: '🎬', name: 'Herečka', desc: 'Dokonči 12 dialogů', test: () => Object.keys(S.dialogs).length >= 12 },
  { id: 'dialogAll', icon: '🎭', name: 'Celé divadlo', desc: 'Dokonči všechny dialogy', test: () => DIALOGS.every(d => S.dialogs[d.id] != null) },
  { id: 'tf', icon: '⚖️', name: 'Detektor lží', desc: 'Pravda, nebo lež: 20+ bodů', test: () => (S.best.tf || 0) >= 20 },
  { id: 'tf35', icon: '🕵️', name: 'Detektivka', desc: 'Pravda, nebo lež: 35+ bodů', test: () => (S.best.tf || 0) >= 35 },
  { id: 'read1', icon: '📖', name: 'Čtenářka', desc: 'Přečti první text', test: () => Object.keys(S.reads).length >= 1 },
  { id: 'read6', icon: '📚', name: 'Knihomolka', desc: 'Přečti 6 textů', test: () => Object.keys(S.reads).length >= 6 },
  { id: 'read12', icon: '📰', name: 'Čtenářka novin', desc: 'Přečti 12 textů', test: () => Object.keys(S.reads).length >= 12 },
  { id: 'readAll', icon: '🏛️', name: 'Celá knihovna', desc: 'Přečti všechny texty', test: () => TEXTS.every(t => S.reads[t.id] != null) },
  { id: 'legends', icon: '🧌', name: 'Znalkyně pověstí', desc: 'Přečti všechny pověsti', test: () => TEXTS.filter(t => t.kind === 'legend').every(t => S.reads[t.id] != null) },
  { id: 'mine5', icon: '⭐', name: 'Vlastní slovník', desc: 'Přidej 5 vlastních slovíček', test: () => S.custom.length >= 5 },
  { id: 'mine25', icon: '🌟', name: 'Sběratelka slov', desc: 'Přidej 25 vlastních slovíček', test: () => S.custom.length >= 25 },
  { id: 'fixed10', icon: '🩹', name: 'Poučená z chyb', desc: 'Oprav 10 slov ze sešitu chyb', test: () => Object.values(S.words).filter(w => w.bad > 0 && w.box >= 3).length >= 10 },
  { id: 'fixed50', icon: '🩺', name: 'Chyby? Jaké chyby?', desc: 'Oprav 50 slov ze sešitu chyb', test: () => Object.values(S.words).filter(w => w.bad > 0 && w.box >= 3).length >= 50 },
  { id: 'num', icon: '🔢', name: 'Počtářka', desc: 'Čísla a čas bez chyby', test: () => S.flags.numPerfect },
  { id: 'ear', icon: '🎧', name: 'Hudební sluch', desc: 'Těžké zvuky bez chyby', test: () => S.flags.soundPerfect },
  { id: 'week300', icon: '📈', name: 'Silný týden', desc: '300 XP za 7 dní', test: () => sumDays(0, 7) >= 300 },
  { id: 'week1000', icon: '📊', name: 'Výkonný týden', desc: '1000 XP za 7 dní', test: () => sumDays(0, 7) >= 1000 },
  { id: 'week2500', icon: '🚀', name: 'Raketový týden', desc: '2500 XP za 7 dní', test: () => sumDays(0, 7) >= 2500 },
  { id: 'goal7', icon: '🗓️', name: 'Splněný týden', desc: 'Denní cíl 7 dní po sobě', test: () => [0, 1, 2, 3, 4, 5, 6].every(i => (S.history[daysAgo(i)] || 0) >= S.goal) },
  { id: 'goal30', icon: '🎯', name: 'Splněný měsíc', desc: 'Denní cíl 30 dní po sobě', test: () => Array.from({ length: 30 }, (_, i) => i).every(i => (S.history[daysAgo(i)] || 0) >= S.goal) },
  { id: 'role3', icon: '💬', name: 'Upovídaná', desc: 'Dokonči 3 rozhovory', test: () => Object.keys(S.roles).length >= 3 },
  { id: 'roleAll', icon: '🗣️', name: 'Mluví za ni celé Norsko', desc: 'Dokonči všechny rozhovory', test: () => ROLEPLAYS.every(r => S.roles[r.id] != null) },
  { id: 'transl20', icon: '✍️', name: 'Překladatelka', desc: 'Přelož správně 20 vět', test: () => (S.flags.transl || 0) >= 20 },
  { id: 'transl100', icon: '🖋️', name: 'Tlumočnice', desc: 'Přelož správně 100 vět', test: () => (S.flags.transl || 0) >= 100 },
  { id: 'gram', icon: '📐', name: 'Gramatička', desc: 'Gramatické cvičení 10/10', test: () => S.flags.gramPerfect },
  { id: 'hf100', icon: '🎧', name: 'Ucho na cestách', desc: 'Poslech bez rukou: 100 slov', test: () => (S.flags.hf || 0) >= 100 },
  { id: 'hf500', icon: '🚶‍♀️', name: 'Poslouchám všude', desc: 'Poslech bez rukou: 500 slov', test: () => (S.flags.hf || 0) >= 500 },
  { id: 'exam', icon: '📝', name: 'Zkouška nanečisto', desc: 'Zkouška A2 na 60 % a víc', test: () => (S.exams || []).some(x => examLv(x) === 'A2' && x.p >= 60) },
  { id: 'exam80', icon: '🏅', name: 'Připravená na A2', desc: 'Zkouška A2 na 80 % a víc', test: () => (S.exams || []).some(x => examLv(x) === 'A2' && x.p >= 80) },
  { id: 'examA1', icon: '🌱', name: 'Úroveň A1', desc: 'Závěrečný test A1 na 80 % a víc', test: () => (S.exams || []).some(x => examLv(x) === 'A1' && x.p >= 80) },
  { id: 'examB1', icon: '🥈', name: 'Úroveň B1', desc: 'Závěrečný test B1 na 80 % a víc', test: () => (S.exams || []).some(x => examLv(x) === 'B1' && x.p >= 80) },
  { id: 'examB2', icon: '🥇', name: 'Úroveň B2', desc: 'Závěrečný test B2 na 80 % a víc', test: () => (S.exams || []).some(x => examLv(x) === 'B2' && x.p >= 80) },
  { id: 'examAll', icon: '🏆', name: 'Všechny úrovně', desc: 'Závěrečné testy A1–B2 na 80 % a víc', test: () => ['A1', 'A2', 'B1', 'B2'].every(l => (S.exams || []).some(x => examLv(x) === l && x.p >= 80)) },
  { id: 'exam95', icon: '💎', name: 'Téměř dokonalá', desc: 'Kterýkoli závěrečný test na 95 % a víc', test: () => (S.exams || []).some(x => x.p >= 95) },
  { id: 'gram10', icon: '🧠', name: 'Pochopená gramatika', desc: '10 kapitol gramatiky na 80 % a víc', test: () => gramDone() >= 10 },
  { id: 'gramRead10', icon: '📑', name: 'Studentka gramatiky', desc: 'Otevři 10 kapitol gramatiky', test: () => Object.keys(S.gramRead || {}).length >= 10 },
  { id: 'gramAll', icon: '🎓', name: 'Profesorka gramatiky', desc: 'Všechny kapitoly gramatiky na 80 % a víc', test: () => gramDone() >= GRAMMAR_GUIDE.length }
];
function checkAch() {
  ACH.forEach(a => {
    if (!S.ach.includes(a.id) && a.test()) { S.ach.push(a.id); toast(`${a.icon} Odznak: ${a.name}!`, true); }
  });
  save();
}

function addXP(n, ev) {
  if (n <= 0) return;
  const before = levelInfo(S.xp).i;
  const td = dayStr();
  if (S.lastDay !== td) {
    S.streak = S.lastDay === dayStr(new Date(Date.now() - DAY)) ? S.streak + 1 : 1;
    S.lastDay = td;
  }
  if (S.today.date !== td) S.today = { date: td, xp: 0 };
  const hadGoal = S.today.xp >= S.goal;
  S.xp += n; S.today.xp += n;
  S.history[td] = (S.history[td] || 0) + n;
  for (const k in S.history) if (Date.now() - new Date(k) > 70 * DAY) delete S.history[k];
  if (!hadGoal && S.today.xp >= S.goal) { toast('🎉 Denní cíl splněn! Bra jobba!', true); confetti(); }
  const after = levelInfo(S.xp);
  if (after.i > before) { toast(`${after.icon} Nová úroveň: ${after.name}!`, true); confetti(); }
  if (ev && ev.target && ev.target.getBoundingClientRect) floatXP(n, ev.target);
  save(); updatePill(); checkAch();
}

/* ---------- UI pomocníci ---------- */
function toast(msg, gold) {
  const t = document.createElement('div');
  t.className = 'toast' + (gold ? ' gold' : ''); t.textContent = msg;
  $('#toasts').appendChild(t); setTimeout(() => t.remove(), 2800);
}
function confetti(n = 70) {
  const colors = ['#BA0C2F', '#fff', '#00205B', '#2cf5b0', '#7b5cff', '#ffcc4d'];
  for (let i = 0; i < n; i++) {
    const c = document.createElement('div'); c.className = 'confetti';
    c.style.left = Math.random() * 100 + 'vw'; c.style.background = colors[i % colors.length];
    c.style.animationDuration = 2 + Math.random() * 2 + 's'; c.style.animationDelay = Math.random() * .5 + 's';
    document.body.appendChild(c); setTimeout(() => c.remove(), 5000);
  }
}
function floatXP(n, el) {
  const r = el.getBoundingClientRect();
  const f = document.createElement('div'); f.className = 'xp-float'; f.textContent = '+' + n + ' XP';
  f.style.left = r.left + 20 + 'px'; f.style.top = r.top + 'px';
  document.body.appendChild(f); setTimeout(() => f.remove(), 1000);
}
function updatePill() { const L = levelInfo(S.xp); $('#xpPill').textContent = `${L.icon} ${S.xp} XP · 🔥 ${currentStreak()}${window.cloud && window.cloud.user ? ' · ☁️' : ''}`; }
const dots = box => '<div class="dots" title="Úroveň znalosti">' + [1, 2, 3, 4, 5].map(i => `<i class="${box >= i ? 'on' : ''}"></i>`).join('') + '</div>';
const back = (href = '#practice', label = 'Zpět na cvičení') => `<a class="back" href="${href}">← ${label}</a>`;

/* ---------- Řeč (Web Speech API) ---------- */
let NO_VOICES = [];
function loadVoices() {
  if (!('speechSynthesis' in window)) return;
  NO_VOICES = speechSynthesis.getVoices().filter(v => /^(nb|no|nn)\b/i.test(v.lang) || /norw|norsk/i.test(v.name));
  const vi = document.getElementById('vinfo'); if (vi) vi.textContent = voiceInfo();
}
if ('speechSynthesis' in window) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
function pickVoice() {
  return NO_VOICES.find(v => v.name === S.voice) || NO_VOICES.find(v => /natural|online/i.test(v.name)) || NO_VOICES[0];
}
function voiceInfo() {
  if (!('speechSynthesis' in window)) return '🔇 Tento prohlížeč neumí přehrávat řeč – zkus Chrome nebo Samsung Internet.';
  const all = speechSynthesis.getVoices();
  if (!all.length) return '🔍 Prohlížeč zatím nenabídl žádné hlasy. Zkus ▶️ Test – na mobilu může mluvit i bez hlasu v seznamu.';
  return `🔍 Prohlížeč nabízí ${all.length} hlasů, z toho norských: ${NO_VOICES.length}.`;
}
const ttsClean = text => String(text).replace(/…|\.\.\./g, '').replace(/\s*\/\s*/g, ', ').replace(/[()«»]/g, '').replace(/'/g, '');
let warnedVoice = false;
function speak(text, rate) {
  if (!('speechSynthesis' in window)) { toast('Tvůj prohlížeč neumí přehrávat řeč 😢'); return; }
  const clean = ttsClean(text);
  const u = new SpeechSynthesisUtterance(clean);
  u.lang = 'nb-NO'; u.rate = rate || S.rate;
  const v = pickVoice(); if (v) u.voice = v;
  else if (!warnedVoice) { warnedVoice = true; toast('Nemáš nainstalovaný norský hlas – návod najdeš v Profilu.'); }
  speechSynthesis.cancel(); speechSynthesis.speak(u);
}
document.addEventListener('click', e => {
  const fv = e.target.closest('[data-fav]');
  if (fv) {
    e.stopPropagation(); const id = fv.dataset.fav;
    S.fav = isFav(id) ? S.fav.filter(x => x !== id) : [...S.fav, id]; save();
    fv.classList.toggle('on', isFav(id)); fv.textContent = isFav(id) ? '★' : '☆';
    toast(isFav(id) ? '⭐ Přidáno do Mých slovíček' : 'Odebráno z Mých slovíček'); return;
  }
  const dl = e.target.closest('[data-del]');
  if (dl) {
    e.stopPropagation(); const c = S.custom.find(x => x.id === dl.dataset.del);
    if (c && confirm(`Smazat „${c.no}“ z Mých slovíček?`)) { S.custom = S.custom.filter(x => x !== c); delete S.words[c.id]; rebuildCustom(); save(); router(); }
    return;
  }
  const el = e.target.closest('[data-say]');
  if (el) { e.stopPropagation(); speak(el.dataset.say, el.dataset.rate ? +el.dataset.rate : undefined); return; }
  const s = e.target.closest('.say');
  if (s) speak(s.textContent);
});

/* ---------- Výběr slov pro cvičení ---------- */
function getPool(sel = S.sel) {
  if (sel === 'all') return ALL;
  if (sel === 'mine') { const p = mineWords(); return p.length ? p : ALL; }
  if (sel === 'mistakes') { const p = mistakeWords(); return p.length ? p : ALL; }
  if (sel === 'words') return ALL.filter(w => !isSentence(w));
  if (sel === 'learned') { const p = ALL.filter(w => S.words[w.id]); return p.length >= 8 ? p : ALL; }
  const p = ALL.filter(w => w.topic === sel);
  return p.length >= 4 ? p : ALL;
}
function distractors(w, field, n = 3) {
  const same = shuffle(ALL.filter(x => x.topic === w.topic && x[field] !== w[field]));
  const other = shuffle(ALL.filter(x => x.topic !== w.topic && x[field] !== w[field] && isSentence(x) === isSentence(w)));
  const out = [];
  for (const x of [...same, ...other]) { if (!out.includes(x[field])) out.push(x[field]); if (out.length >= n) break; }
  return out;
}
function selectHTML() {
  return `<select id="sel">
    <option value="all">🌍 Všechna slovíčka a fráze</option>
    <option value="words">🔤 Jen slovíčka (bez vět)</option>
    <option value="learned">🔁 Už procvičovaná</option>
    <option value="mine">⭐ Moje slovíčka (${mineWords().length})</option>
    <option value="mistakes">❌ Sešit chyb (${mistakeWords().length})</option>
    <optgroup label="Témata">${TOPICS.map(t => `<option value="${t.id}">${t.icon} ${esc(t.name)}</option>`).join('')}</optgroup>
  </select>`;
}

/* ---------- Normalizace odpovědí ---------- */
function norm(s) {
  return s.toLowerCase().replace(/[.,!?;:„“"'…()]/g, '')
    .replace(/æ/g, 'ae').replace(/ø/g, 'oe').replace(/å/g, 'aa').replace(/\s+/g, ' ').trim();
}
const stripArt = s => s.replace(/^(en|ei|et|aa)\s+/, '');
const stripArtRaw = s => s.replace(/^(en|ei|et|å)\s+/i, '');
function lev(a, b) {
  const m = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) m[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++)
    m[i][j] = Math.min(m[i - 1][j] + 1, m[i][j - 1] + 1, m[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return m[a.length][b.length];
}
function checkTyped(input, w) {
  const inp = stripArt(norm(input));
  if (!inp) return 'bad';
  const vs = [...w.no.split('/'), ...(w.spoken ? w.spoken.split('/') : [])].map(v => stripArt(norm(v))).filter(Boolean);
  if (vs.includes(inp)) return 'ok';
  if (vs.some(v => v.length > 3 && lev(v, inp) <= (v.length > 9 ? 2 : 1))) return 'close';
  return 'bad';
}

/* ---------- Router ---------- */
let timers = [];
const later = (fn, ms) => { const t = setTimeout(fn, ms); timers.push(t); return t; };
const every = (fn, ms) => { const t = setInterval(fn, ms); timers.push(t); return t; };
let keyHandler = null;
function clearAll() { timers.forEach(t => { clearTimeout(t); clearInterval(t); }); timers = []; keyHandler = null; }
document.addEventListener('keydown', e => { if (keyHandler && !e.target.matches('input, select')) keyHandler(e); });

const routes = {
  home: renderHome, topics: renderTopics, topic: renderTopic, practice: renderPractice,
  flash: renderFlash, quiz: renderQuiz, write: renderWrite, listen: renderListen, match: renderMatch,
  build: renderBuild, spoken: renderSpokenQuiz, blitz: renderBlitz,
  gap: renderGap, order: renderOrder, gender: renderGender, tf: renderTF, dict: t => renderWrite(t, 'dict'), troll: renderTroll, verbs: renderVerbs, def: renderDef, plural: renderPlural, test: renderTest,
  slovnik: renderLexicon, dialogs: renderDialogs, dialog: renderDialog,
  plan: renderPlan, slang: renderSlang, grammar: renderGrammar, pron: renderPron, culture: renderCulture, profile: renderProfile,
  cteni: renderReading, text: renderText, moje: renderMine, chyby: renderMistakes, tall: renderNumbers, lyder: renderSounds,
  poslech: renderHandsfree, rozhovory: renderRoleplays, rozhovor: renderRoleplay, preklad: renderTranslate, gram: renderGram, zkouska: renderExam
};
const GAME_ROUTES = ['flash', 'quiz', 'write', 'listen', 'match', 'build', 'spoken', 'blitz', 'gap', 'order', 'gender', 'tf', 'dict', 'troll', 'verbs', 'def', 'plural', 'tall', 'lyder', 'moje', 'chyby', 'poslech', 'preklad', 'gram', 'zkouska'];
function currentRoute() { const r = (location.hash.slice(1) || 'home').split('/')[0]; return routes[r] ? r : 'home'; }
function router() {
  clearAll();
  if ('speechSynthesis' in window) speechSynthesis.cancel();
  const [, ...args] = (location.hash.slice(1) || 'home').split('/');
  const route = currentRoute();
  routes[route](...args.map(decodeURIComponent));
  const navR = GAME_ROUTES.includes(route) ? 'practice' : route === 'topic' ? 'topics' : route === 'dialog' ? 'dialogs' : route === 'text' ? 'cteni' : ['rozhovory', 'rozhovor'].includes(route) ? 'dialogs' : route === 'test' ? 'plan' : route;
  $$('#nav a').forEach(a => a.classList.toggle('active', a.dataset.r === navR));
  app.style.animation = 'none'; void app.offsetWidth; app.style.animation = '';
  scrollTo(0, 0);
}
addEventListener('hashchange', router);

/* =========================================================
   STRÁNKY
   ========================================================= */
const GREETINGS = [
  'Hei hei! Jeg er Trolli. Klar for litt norsk?',
  'Hva skjer? Dneska se naučíme něco nového!',
  'God dag! Každý den kousek – a za chvíli mluvíš!',
  'Morn! Klikni na mě a něco ti řeknu norsky.',
  'Ut på tur, aldri sur! Jdeme na to?',
  'Skjer\'a? Dneska zkus Bleskovku! ⚡'
];
const TROLL_SAYS = ['Hei! Jeg heter Trolli.', 'Lykke til!', 'Du er flink!', 'Så koselig!', 'Ha det bra!', 'Takk for i dag!'];

function wordOfDay() {
  const pool = ALL.filter(w => !isSentence(w));
  const d = dayStr(); let h = 0; for (const c of d) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return pool[h % pool.length];
}

function renderHome() {
  const L = levelInfo(S.xp), due = dueWords().length, wod = wordOfDay();
  const todayXp = S.today.date === dayStr() ? S.today.xp : 0;
  const goalPct = Math.min(100, Math.round(todayXp / S.goal * 100));
  const wk = currentWeek();
  const next = topicById[PLAN[wk][1].find(id => topicProgress(topicById[id]) < 60) || PLAN[wk][1][0]];
  app.innerHTML = `
  <section class="hero card">
    <div class="mascot" id="mascot" title="Klikni na mě!">${TROLL}</div>
    <div>
      <div class="bubble">${esc(GREETINGS[Math.random() * GREETINGS.length | 0])}</div>
      <h1>Lær norsk!</h1>
      <p class="muted">Norština od úplného začátku: spisovná <b>bokmål</b> i to, jak Norové <b>opravdu mluví</b>.
      Slovíčka, výslovnost, hry a kousek norské duše.</p>
    </div>
  </section>

  <section class="stats-row">
    <a class="card stat" href="#profile" style="color:inherit;text-decoration:none"><div class="big">${L.icon}</div><b>${L.name}</b><br><small class="muted">${L.cz} · úroveň ${L.i + 1} z ${LEVELS.length}</small>
      <div class="bar"><i style="width:${L.pct}%"></i></div>
      <small>${S.xp} XP${L.next ? ` · další: ${L.nextIcon} ${L.nextName} za ${L.next - S.xp} XP` : ' · maximum! 🏆'}</small></a>
    <div class="card stat"><div class="big">🔥 ${currentStreak()}</div><b>dní v řadě</b><br><small>Uč se každý den a oheň neuhasne.</small></div>
    <div class="card stat"><div class="ring" style="--p:${goalPct}"><b>${todayXp}/${S.goal}</b></div><b>Denní cíl</b><br><small>${goalPct >= 100 ? 'Splněno! 🎉' : 'XP dnes'}</small></div>
    <div class="card stat"><div class="big">📖 ${known()}</div><b>naučených slov</b><br><small>z ${ALL.length} slovíček a frází</small></div>
  </section>

  <section class="grid2">
    <div class="card wod">
      <small>✨ SLOVO DNE</small>
      <div class="row" style="margin:6px 0"><button class="play" data-say="${esc(wod.no)}">🔊</button><span class="no">${esc(wod.no)}</span></div>
      <div><b>${esc(wod.cz)}</b></div>
      <div class="meta">${wod.pron ? `<span class="pron">🗣️ [${esc(wod.pron)}]</span>` : ''}${wod.spoken ? `<span class="spoken" data-say="${esc(wod.spoken)}">💬 hovorově: <b>${esc(wod.spoken)}</b></span>` : ''}</div>
      ${wod.note ? `<div class="note">💡 ${esc(wod.note)}</div>` : ''}
    </div>
    <div class="card actions">
      <a class="btn primary" href="#topic/${next.id}">▶️ Pokračovat: ${next.icon} ${esc(next.name)}</a>
      <a class="btn" href="#plan">🗓️ Plán na ${PLAN.length} týdnů – teď týden ${wk + 1}: ${esc(PLAN[wk][0])}</a>
      <a class="btn aur" href="#flash">🃏 Opakování kartiček ${due ? `(${due} čeká)` : ''}</a>
      <a class="btn" href="#blitz">⚡ Bleskovka – 60 sekund</a>
      ${window.cloud && window.cloud.configured && !window.cloud.user ? '<a class="btn aur" href="#profile">☁️ Přihlas se – postup se zálohuje</a>' : ''}
      <a class="btn" href="#dialogs">🎭 Dialogy – poslechni si celý rozhovor</a>
      <a class="btn" href="#cteni">📖 Čtení – pověsti a texty ze života</a>
      <a class="btn" href="#rozhovory">💬 Rozhovory – mluvíš ty</a>
      <a class="btn" href="#poslech">🎧 Poslech bez rukou – do sluchátek</a>
      <a class="btn" href="#zkouska">🎓 Závěrečné testy A1–B2</a>
      ${mistakeWords().length ? `<a class="btn" href="#chyby">❌ Sešit chyb (${mistakeWords().length} k opravě)</a>` : ''}
      <a class="btn" href="#slang">💬 Jak mluví Norové doopravdy</a>
    </div>
  </section>

  ${S.xp === 0 ? `<section class="card info" style="margin-top:14px">
    <h3>👋 Neumíš ani slovo? Perfektní start!</h3>
    <ol>
      <li>Projdi <a href="#pron">Výslovnost</a> – 5 minut a budeš vědět, jak se čte å, ø, æ.</li>
      <li>Otevři lekci <a href="#topic/hilsen">Pozdravy</a> a klikej na 🔊.</li>
      <li>Zahraj si <a href="#practice">cvičení</a> – kartičky si samy pamatují, co umíš.</li>
    </ol></section>` : ''}`;
  $('#mascot').onclick = () => { const s = TROLL_SAYS[Math.random() * TROLL_SAYS.length | 0]; $('.bubble').textContent = s; speak(s); };
}

function renderTopics() {
  const card = t => {
    const p = topicProgress(t);
    return `<a class="card topic-card" href="#topic/${t.id}">
      <div class="emoji">${t.icon}</div><h3>${esc(t.name)}</h3><div class="no-name">${esc(t.no)}</div>
      <div class="bar"><i style="width:${p}%"></i></div><small>${t.words.length} položek · ${p} %</small></a>`;
  };
  app.innerHTML = `
    <div class="page-head"><div class="emoji">📚</div><div><h1>Lekce</h1><p class="muted">Klikni na téma, poslechni si slovíčka a pak je procvič.</p></div></div>
    ${TOPIC_LEVELS.map(([lv, title, desc]) => {
      const ts = TOPICS.filter(t => (t.level || 'A') === lv);
      const words = ts.filter(t => !PHRASE_TOPICS.has(t.id)), phr = ts.filter(t => PHRASE_TOPICS.has(t.id));
      const ex = lv === 'A' ? ['A1', 'A2'] : [lv];
      return `<h2 class="level-title"><span class="lvl">${lv === 'A' ? 'A1–A2' : lv}</span> ${title}</h2><p class="muted">${desc}</p>
        <div class="row">${ex.map(l => `<a class="btn small" href="#zkouska/${l}">🎓 Závěrečný test ${l}</a>`).join('')}</div>
        <h3 class="section-title">Slovíčka</h3><div class="grid">${words.map(card).join('')}</div>
        ${phr.length ? `<h3 class="section-title">Fráze do situací</h3><div class="grid">${phr.map(card).join('')}</div>` : ''}`;
    }).join('')}`;
}
const TOPIC_LEVELS = [
  ['A', 'Základy', 'Každodenní slovíčka a fráze pro začátek.'],
  ['B1', 'Mírně pokročilí', 'Práce, úřady, bydlení, názory: abys zvládla běžný život v Norsku.'],
  ['B2', 'Pokročilí', 'Abstraktní témata, debata, idiomy a plynulá konverzace.']
];

function wordRow(w, showTopic) {
  const box = boxOf(w.id);
  const t = topicById[w.topic];
  return `<div class="card word ${box >= 3 ? 'known' : ''}">
    <button class="play" data-say="${esc(w.no)}" title="Přehrát">🔊</button>
    <div class="wtxt">
      <div class="no">${esc(w.no)} ${w.topic === 'moje' ? `<button class="fav" data-del="${w.id}" title="Smazat">✕</button>` : `<button class="fav ${isFav(w.id) ? 'on' : ''}" data-fav="${w.id}" title="Moje slovíčka">${isFav(w.id) ? '★' : '☆'}</button>`}</div><div class="cz">${esc(w.cz)}</div>
      <div class="meta">${w.pron ? `<span class="pron" title="Přibližná výslovnost">🗣️ [${esc(w.pron)}]</span>` : ''}
      ${w.spoken ? `<span class="spoken" data-say="${esc(w.spoken)}" title="Přehrát hovorovou verzi">💬 hovorově: <b>${esc(w.spoken)}</b></span>` : ''}
      ${w.pl ? `<span class="pl" data-say="${esc(w.pl.join(', '))}" title="Množné číslo: neurčité · určité">📚 mn. č.: <b>${esc(w.pl[0])} · ${esc(w.pl[1])}</b></span>` : ''}
      ${showTopic ? `<a class="tag" href="${t.id === 'moje' ? '#moje' : '#topic/' + t.id}">${t.icon} ${esc(t.name)}</a>` : ''}
      <span class="spoken" style="background:rgba(255,255,255,.08);color:var(--muted)" data-say="${esc(w.no)}" data-rate="0.55">🐢 pomalu</span></div>
      ${w.note ? `<div class="note">💡 ${esc(w.note)}</div>` : ''}
    </div>${dots(box)}</div>`;
}

function renderTopic(id) {
  const t = topicById[id]; if (!t) return renderTopics();
  const ws = ALL.filter(w => w.topic === id);
  if (!S.flags['seen_' + id]) { S.flags['seen_' + id] = true; addXP(5); }
  app.innerHTML = `${back('#topics', 'Všechna témata')}
    <div class="page-head"><div class="emoji">${t.icon}</div><div><h1>${esc(t.name)}</h1><p class="muted"><i>${esc(t.no)}</i> · ${ws.length} položek · ${topicProgress(t)} % zvládnuto</p></div></div>
    <div class="row" style="margin-bottom:16px">
      <a class="btn primary" href="#flash/${id}">🃏 Kartičky</a>
      <a class="btn" href="#quiz/${id}">🎯 Kvíz</a>
      <a class="btn" href="#write/${id}">✍️ Psaní</a>
      <a class="btn" href="#listen/${id}">👂 Poslech</a>
      <a class="btn" href="#match/${id}">🧩 Spojovačka</a>
      <a class="btn" href="#dict/${id}">🎧 Diktát</a>
      <a class="btn" href="#gender/${id}">🏷️ Člen</a>
      ${ws.some(w => w.pl) ? `<a class="btn" href="#plural/${id}">📚 Množné č.</a>` : ''}
    </div>
    <p class="muted">💬 <span style="color:#ffe39a">Žluté štítky</span> ukazují, jak se to řekne v běžné řeči. 🗣️ Výslovnost je přibližná, psaná česky – vždycky si to i poslechni.</p>
    <div class="word-list">${ws.map(wordRow).join('')}</div>`;
}

/* ---------- Přehled cvičení ---------- */
const EXERCISES = [
  ['flash', '🃏', 'Kartičky', 'Chytré opakování – aplikace si pamatuje, co umíš.'],
  ['quiz', '🎯', 'Kvíz', '10 otázek, 4 možnosti. Zvládneš to bez chyby?'],
  ['write', '✍️', 'Psaní', 'Napiš norsky. Na å, ø, æ máš tlačítka.'],
  ['listen', '👂', 'Poslech', 'Poslechni si a vyber, co to znamená.'],
  ['match', '🧩', 'Spojovačka', 'Spoj dvojice na čas. Překonej svůj rekord!'],
  ['build', '🧱', 'Skládání vět', 'Poskládej norskou větu ze slov.'],
  ['spoken', '😎', 'Spisovně × hovorově', 'Poznáš, co Nor říká, když mluví po svém?'],
  ['blitz', '⚡', 'Bleskovka', '60 sekund, co nejvíc správně. Kombo násobí XP!'],
  ['gap', '🕳️', 'Doplň větu', 'Které slovo ve větě chybí?'],
  ['order', '🔀', 'Slovosled', 'Která věta je správně? Trénuj pravidlo V2.'],
  ['gender', '🏷️', 'Člen en / ei / et', 'Hádej rod podstatných jmen.'],
  ['tf', '⚖️', 'Pravda, nebo lež?', '45 sekund – sedí překlad, nebo ne?'],
  ['dict', '🎧', 'Diktát', 'Poslechni si slovo a napiš ho.'],
  ['troll', '🐐', 'Kozel a troll', 'Šibenice podle norské pohádky. Zachraň kozla!'],
  ['verbs', '🔁', 'Slovesné tvary', 'gå – gikk – har gått. Procvič nepravidelná slovesa.'],
  ['def', '🎯', 'Určitý tvar', 'en bil → bilen, ei bok → boka. Lepíš člen na konec.'],
  ['plural', '📚', 'Množné číslo', 'en bil – biler – bilene. Včetně nepravidelných.']
];
const EXTRA = [
  ['chyby', '❌', 'Sešit chyb', 'Slova, ve kterých chybuješ, dokud je neopravíš.'],
  ['moje', '⭐', 'Moje slovíčka', 'Přidej vlastní slova a procvičuj oblíbená.'],
  ['tall', '🔢', 'Čísla a čas', 'Ceny, hodiny a data: poslouchej a vyber.'],
  ['lyder', '👂', 'Těžké zvuky', 'lys, nebo lus? Trénuj ucho na podobná slova.'],
  ['poslech', '🎧', 'Poslech bez rukou', 'Do sluchátek cestou: slovo, pauza, překlad.'],
  ['rozhovory', '💬', 'Rozhovory', 'Mluvíš ty: vyber odpověď a rozhovor pokračuje.'],
  ['preklad', '✍️', 'Překlad vět', 'Přelož celou větu do norštiny.'],
  ['gram', '📐', 'Gramatika', 'Předložky, přídavná jména, zájmena.'],
  ['zkouska', '🎓', 'Závěrečné testy A1–B2', 'Čtení, poslech, gramatika, psaní a mluvení jako u zkoušky Norskprøven.']
];
function renderPractice() {
  const nm = mistakeWords().length;
  app.innerHTML = `
    <div class="page-head"><div class="emoji">🎮</div><div><h1>Cvičení</h1><p class="muted">Vyber, co chceš procvičovat, a pusť se do hry.</p></div></div>
    <h3 class="section-title" style="margin-top:0">Trénink na míru</h3>
    <div class="grid">${EXTRA.map(e => `<a class="card ex-card" href="#${e[0]}"><div class="emoji">${e[1]}</div><h3>${e[2]}${e[0] === 'chyby' && nm ? ` (${nm})` : ''}</h3><small>${e[3]}</small></a>`).join('')}</div>
    <h3 class="section-title">Hry se slovíčky</h3>
    <div class="card row" style="margin-bottom:16px"><b>Procvičovat:</b> ${selectHTML()}</div>
    <div class="grid">${EXERCISES.map(e => `<a class="card ex-card" href="#${e[0]}"><div class="emoji">${e[1]}</div><h3>${e[2]}</h3><small>${e[3]}</small></a>`).join('')}</div>`;
  const sel = $('#sel'); sel.value = S.sel;
  sel.onchange = () => { S.sel = sel.value; save(); };
}

/* ---------- Výsledková obrazovka ---------- */
function showResult({ score, total, xp, again, extra = '' }) {
  const pct = total ? score / total : 1;
  const msg = pct === 1 ? 'Perfekt! Du er kjempeflink! 🤩' : pct >= .7 ? 'Bra jobba! 💪' : pct >= .4 ? 'Ikke verst! Jde ti to.' : 'Øvelse gjør mester – cvičení dělá mistra!';
  if (pct >= .8) confetti();
  app.innerHTML = `<div class="game"><div class="card result">
    <div class="mascot" style="width:110px;margin:0 auto">${TROLL}</div>
    <div class="score">${score}${total ? ' / ' + total : ''}</div>
    <h2>${msg}</h2>${extra}
    <p class="muted">Získáno <b style="color:var(--gold)">+${xp} XP</b></p>
    <div class="row" style="justify-content:center"><a class="btn primary" href="${again}" id="again">🔁 Znovu</a><a class="btn" href="#practice">🎮 Jiné cvičení</a></div>
  </div></div>`;
  $('#again').onclick = e => { e.preventDefault(); if (location.hash === again) router(); else location.hash = again; };
}

/* ---------- Kartičky ---------- */
function renderFlash(topic) {
  const pool = getPool(topic || S.sel);
  const rev = shuffle(pool.filter(isDue)).slice(0, 20);
  const fresh = pool.filter(w => !S.words[w.id]).slice(0, 10);
  let queue = [...rev, ...fresh];
  let practiceMode = false;
  if (!queue.length) { queue = sample(pool, 10); practiceMode = true; }
  const total = queue.length; let done = 0, xp = 0, flipped = false;
  const retry = new Set();
  const again = '#flash' + (topic ? '/' + topic : '');

  app.innerHTML = `<div class="game">${back()}
    <div class="game-top"><div class="progress"><div class="bar"><i id="pb" style="width:0"></i></div><small id="cnt"></small></div>
    <button class="btn small" id="dir"></button></div>
    ${practiceMode ? '<p class="muted center">Všechno máš zopakované 🎉 – tady je pár náhodných kartiček navíc.</p>' : ''}
    <div class="flip" id="flip"><div class="flip-inner"><div class="face front" id="front"></div><div class="face back" id="backf"></div></div></div>
    <div class="row" style="justify-content:center" id="btns"></div>
    <p class="center muted"><small>Mezerník = otočit · 1 = nevím · 2 = vím</small></p></div>`;

  const dirLabel = () => { $('#dir').textContent = '🔄 ' + (S.cardDir === 'no' ? 'NO → CZ' : 'CZ → NO'); };
  dirLabel();
  $('#dir').onclick = () => { S.cardDir = S.cardDir === 'no' ? 'cz' : 'no'; save(); dirLabel(); show(); };
  const flipEl = $('#flip');
  function show() {
    if (!queue.length) {
      return showResult({ score: done, total: 0, xp, again, extra: `<p>Prošla jsi ${total} kartiček. Ty, které neumíš, ti připomenu brzy znovu.</p>` });
    }
    const w = queue[0]; flipped = false; flipEl.classList.remove('flipped');
    const noSide = `<button class="play big" data-say="${esc(w.no)}">🔊</button><div class="big">${esc(w.no)}</div>${w.pron ? `<div class="pron">[${esc(w.pron)}]</div>` : ''}`;
    const czSide = `<div class="big">${esc(w.cz)}</div>`;
    const extra = `${w.spoken ? `<div class="spoken" data-say="${esc(w.spoken)}">💬 hovorově: <b>${esc(w.spoken)}</b></div>` : ''}${w.pl ? `<div class="pl">📚 ${esc(w.pl[0])} · ${esc(w.pl[1])}</div>` : ''}${w.note ? `<div class="note">💡 ${esc(w.note)}</div>` : ''}`;
    if (S.cardDir === 'no') {
      $('#front').innerHTML = noSide + '<div class="hint">Klikni pro otočení</div>';
      $('#backf').innerHTML = czSide + `<div>${esc(w.no)}</div>` + extra;
      if (S.autoSpeak) later(() => speak(w.no), 250);
    } else {
      $('#front').innerHTML = czSide + '<div class="hint">Vybav si to norsky… a otoč</div>';
      $('#backf').innerHTML = noSide + extra;
    }
    $('#btns').innerHTML = `<button class="btn primary" id="flipBtn">👀 Otočit</button>`;
    $('#flipBtn').onclick = flip;
    $('#pb').style.width = (done / total * 100) + '%';
    $('#cnt').textContent = `${done} / ${total}`;
  }
  function flip() {
    if (flipped || !queue.length) return; flipped = true; flipEl.classList.add('flipped');
    const w = queue[0];
    if (S.cardDir === 'cz' && S.autoSpeak) speak(w.no);
    $('#btns').innerHTML = `<button class="btn" id="no">😬 Nevím</button><button class="btn aur" id="yes">😊 Vím!</button>`;
    $('#no').onclick = () => answer(false); $('#yes').onclick = e => answer(true, e);
  }
  function answer(ok, e) {
    const w = queue.shift();
    if (!practiceMode || ok) markWord(w.id, ok && !retry.has(w.id));
    if (ok) { done++; const g = retry.has(w.id) ? 2 : 5; xp += g; addXP(g, e); }
    else { retry.add(w.id); queue.splice(Math.min(queue.length, 3), 0, w); }
    show();
  }
  flipEl.onclick = e => { if (!e.target.closest('[data-say]')) flip(); };
  keyHandler = e => {
    if (e.code === 'Space') { e.preventDefault(); flip(); }
    else if (flipped && e.key === '1') answer(false);
    else if (flipped && e.key === '2') answer(true);
  };
  show();
}

/* ---------- Obecná hra s výběrem z možností ---------- */
function mcGame({ title, questions, again, xpPer = 10, onEnd, extra, backTo }) {
  let i = 0, score = 0, xp = 0, combo = 0, readyAt = 0;
  app.innerHTML = `<div class="game">${backTo ? back(...backTo) : back()}
    <div class="game-top"><div class="progress"><div class="bar"><i id="pb"></i></div><small id="cnt"></small></div><div class="combo" id="combo"></div></div>
    <div class="card prompt" id="prompt"></div>
    <div class="options" id="opts"></div>
    <div class="feedback" id="fb"></div></div>`;
  function show() {
    if (i >= questions.length) {
      if (onEnd) onEnd(score, questions.length);
      return showResult({ score, total: questions.length, xp, again, extra: extra ? extra(score, questions.length) : '' });
    }
    const q = questions[i];
    $('#pb').style.width = (i / questions.length * 100) + '%';
    $('#cnt').textContent = `${title} · ${i + 1} / ${questions.length}`;
    $('#prompt').innerHTML = q.prompt;
    $('#fb').textContent = ''; $('#fb').className = 'feedback';
    const opts = q.fixed ? q.options : shuffle([q.answer, ...q.wrong]);
    $('#opts').innerHTML = opts.map((o, k) => `<button class="opt" data-o="${esc(o)}">${k + 1}. ${esc(o)}</button>`).join('');
    $$('.opt').forEach(b => b.onclick = e => pick(b, e));
    if (document.activeElement) document.activeElement.blur();
    readyAt = Date.now() + 450; /* ochrana proti dvojitému ťuknutí: nechtěný klik na další otázku */
    if (q.onShow) q.onShow();
  }
  function pick(b, e) {
    if (Date.now() < readyAt || b.disabled) return;
    const q = questions[i]; const ok = b.dataset.o === q.answer || (q.alsoOk || []).includes(b.dataset.o);
    /* když vybere tvar, který je taky správně (např. „en“ u ženského rodu), zelená je jen její volba, hlavní tvar dostane „taky správně“ */
    $$('.opt').forEach(x => { x.disabled = true; if (x.dataset.o === q.answer) x.classList.add(ok && x !== b ? 'also' : 'correct'); });
    b.classList.add('picked'); if (ok) b.classList.add('correct');
    const explain = q.explain ? `<br><small>${q.explain}</small>` : '';
    if (ok) {
      combo++; score++; const g = xpPer + (combo >= 3 ? 5 : 0); xp += g; addXP(g, e);
      $('#fb').className = 'feedback ok'; $('#fb').innerHTML = ['Riktig! ✅', 'Flott! 🌟', 'Supert! 🎉', 'Bra! 👍'][Math.random() * 4 | 0] + explain;
    } else {
      combo = 0; b.classList.add('wrong');
      $('#fb').className = 'feedback bad'; $('#fb').innerHTML = `Tvoje odpověď <b>${esc(b.dataset.o)}</b> není správně. Správně je: <b>${esc(q.answer)}</b>` + explain;
    }
    $('#combo').textContent = combo >= 2 ? `🔥 x${combo}` : '';
    if (q.wordId) markWord(q.wordId, ok);
    if (q.sayAfter && S.autoSpeak) speak(q.sayAfter);
    i++; later(show, ok ? 1000 : 2800);
  }
  keyHandler = e => { const btn = $$('.opt')[+e.key - 1]; if (btn && !btn.disabled) btn.click(); };
  show();
}

function wordQuestion(w) {
  if (Math.random() < .5) return {
    prompt: `<div class="label">Co znamená…</div><div class="q">${esc(w.no)}</div><button class="play" data-say="${esc(w.no)}">🔊</button>`,
    answer: w.cz, wrong: distractors(w, 'cz'), wordId: w.id
  };
  return {
    prompt: `<div class="label">Jak se norsky řekne…</div><div class="q">${esc(w.cz)}</div>`,
    answer: w.no, wrong: distractors(w, 'no'), wordId: w.id, sayAfter: w.no
  };
}

function renderQuiz(topic) {
  const qs = sample(getPool(topic || S.sel), 10).map(wordQuestion);
  mcGame({ title: 'Kvíz', questions: qs, again: '#quiz' + (topic ? '/' + topic : ''),
    onEnd: (s, t) => { if (s === t && t >= 10) { S.flags.perfect = true; checkAch(); } } });
}

function renderListen(topic) {
  const qs = sample(getPool(topic || S.sel), 8).map(w => ({
    prompt: `<div class="label">Poslechni si a vyber význam</div>
      <div class="row" style="justify-content:center;margin:14px 0"><button class="play big" data-say="${esc(w.no)}">🔊</button>
      <button class="play" data-say="${esc(w.no)}" data-rate="0.55" title="Pomalu">🐢</button></div>`,
    answer: w.cz, wrong: distractors(w, 'cz'), wordId: w.id,
    onShow: () => later(() => speak(w.no), 300)
  }));
  mcGame({ title: 'Poslech', questions: qs, again: '#listen' + (topic ? '/' + topic : ''), xpPer: 12,
    onEnd: (s, t) => { if (s === t) { S.flags.listenPerfect = true; checkAch(); } } });
  if (!NO_VOICES.length) $('#fb').innerHTML = '<small>⚠️ Nemáš norský hlas, bude to znít divně. Návod je v <a href="#profile">Profilu</a>.</small>';
}

function renderSpokenQuiz() {
  const qs = sample(SLANG, 8).map(s => {
    const others = sample(SLANG.filter(x => x !== s), 3);
    if (Math.random() < .5) return {
      prompt: `<div class="label">Nor řekne hovorově:</div><div class="q" style="color:#ffe39a">${esc(s[1])}</div><button class="play" data-say="${esc(s[1])}">🔊</button><div class="muted" style="margin-top:8px">Jak se to řekne spisovně?</div>`,
      answer: s[0], wrong: others.map(x => x[0]), sayAfter: s[0]
    };
    return {
      prompt: `<div class="label">Co znamená:</div><div class="q" style="color:#ffe39a">${esc(s[1])}</div><button class="play" data-say="${esc(s[1])}">🔊</button>`,
      answer: s[2], wrong: others.map(x => x[2])
    };
  });
  mcGame({ title: 'Hovorově', questions: qs, again: '#spoken', xpPer: 12 });
}

/* ---------- Psaní ---------- */
function renderWrite(topic, mode = 'write') {
  const dict = mode === 'dict';
  let pool = getPool(topic || S.sel);
  if (dict) { const short = pool.filter(w => w.no.length <= 22); if (short.length >= 6) pool = short; }
  const items = sample(pool, 10);
  const name = dict ? 'Diktát' : 'Psaní';
  let i = 0, score = 0, xp = 0, answered = false, hinted = false;
  app.innerHTML = `<div class="game">${back()}
    <div class="game-top"><div class="progress"><div class="bar"><i id="pb"></i></div><small id="cnt"></small></div></div>
    <div class="card prompt"><div class="label">${dict ? 'Poslechni si a napiš, co slyšíš' : 'Napiš norsky'}</div>
    ${dict ? `<div class="row" style="justify-content:center;margin:12px 0"><button class="play big" id="say1">🔊</button><button class="play" id="say2" title="Pomalu">🐢</button></div>` : ''}
    <div class="q" id="q"></div><small class="muted">Člen (en/ei/et/å) psát nemusíš. Bez háčků to taky vezmu: aa = å, oe = ø, ae = æ.</small>
    ${dict && !NO_VOICES.length ? '<br><small>⚠️ Nemáš norský hlas, diktát bude znít divně. Návod je v <a href="#profile">Profilu</a>.</small>' : ''}</div>
    <div class="spacer"></div>
    <input type="text" class="answer-input" id="inp" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="sem napiš odpověď…">
    <div class="keys">${['æ', 'ø', 'å'].map(k => `<button data-k="${k}">${k}</button>`).join('')}</div>
    <div class="row" style="justify-content:center"><button class="btn" id="hint">💡 Nápověda</button><button class="btn primary" id="go">Zkontrolovat ↵</button></div>
    <div class="feedback" id="fb"></div></div>`;
  const inp = $('#inp');
  $$('.keys button').forEach(b => b.onclick = () => {
    const s = inp.selectionStart, e = inp.selectionEnd;
    inp.value = inp.value.slice(0, s) + b.dataset.k + inp.value.slice(e);
    inp.focus(); inp.setSelectionRange(s + 1, s + 1);
  });
  function show() {
    if (i >= items.length) return showResult({ score, total: items.length, xp, again: '#' + mode + (topic ? '/' + topic : '') });
    const w = items[i]; answered = false; hinted = false;
    $('#q').textContent = dict ? '' : w.cz; inp.value = '';
    if (dict) later(() => speak(w.no), 300); inp.className = 'answer-input'; inp.disabled = false; inp.focus();
    $('#fb').innerHTML = ''; $('#fb').className = 'feedback';
    $('#go').textContent = 'Zkontrolovat ↵';
    $('#pb').style.width = (i / items.length * 100) + '%'; $('#cnt').textContent = `${name} · ${i + 1} / ${items.length}`;
  }
  if (dict) {
    $('#say1').onclick = () => speak(items[i].no);
    $('#say2').onclick = () => speak(items[i].no, 0.55);
  }
  $('#hint').onclick = () => {
    if (answered) return; hinted = true;
    const ans = stripArtRaw(items[i].no.split('/')[0].trim());
    $('#fb').className = 'feedback close'; $('#fb').textContent = `Začíná na: ${ans.slice(0, Math.max(1, Math.ceil(ans.length / 3)))}…`;
  };
  function check(e) {
    if (answered) { i++; return show(); }
    const w = items[i]; const r = checkTyped(inp.value, w);
    answered = true; inp.disabled = true;
    const sp = w.spoken ? `<br><small>💬 hovorově: ${esc(w.spoken)}</small>` : '';
    if (r !== 'bad') {
      score++; const g = hinted ? 5 : r === 'ok' ? 15 : 8; xp += g; addXP(g, e);
      inp.className = 'answer-input ok';
      $('#fb').className = 'feedback ' + (r === 'ok' ? 'ok' : 'close');
      $('#fb').innerHTML = (r === 'ok' ? 'Riktig! ✅ ' : 'Skoro! Malý překlep 😉 Správně: ') + `<b>${esc(w.no)}</b>${sp}`;
    } else {
      inp.className = 'answer-input bad';
      $('#fb').className = 'feedback bad'; $('#fb').innerHTML = `Správně: <b>${esc(w.no)}</b>${sp}`;
    }
    markWord(w.id, r !== 'bad');
    if (dict) $('#q').textContent = w.cz;
    speak(w.no);
    $('#go').textContent = 'Další →'; $('#go').focus();
  }
  $('#go').onclick = check;
  inp.onkeydown = e => { if (e.key === 'Enter') check(e); };
  keyHandler = e => { if (e.key === 'Enter' && answered) { e.preventDefault(); check(e); } };
  show();
}

/* ---------- Spojovačka ---------- */
function renderMatch(topic) {
  const seen = new Set(); const words = [];
  for (const w of shuffle(getPool(topic || S.sel))) {
    if (seen.has(w.cz) || seen.has(w.no) || w.no.length > 28) continue;
    seen.add(w.cz); seen.add(w.no); words.push(w); if (words.length === 6) break;
  }
  const left = shuffle(words), right = shuffle(words);
  let sel = null, found = 0, mistakes = 0;
  const start = Date.now();
  app.innerHTML = `<div class="game">${back()}
    <div class="game-top"><h2>🧩 Spojovačka</h2><div class="timer-big" id="tm">0.0 s</div></div>
    <p class="muted">Spoj norské slovo s českým. ${S.best.match ? `Rekord: <b>${S.best.match.toFixed(1)} s</b>` : ''}</p>
    <div class="match">
      <div style="display:flex;flex-direction:column;gap:10px">${left.map(w => `<button class="tile" data-id="${w.id}" data-side="no">${esc(w.no)}</button>`).join('')}</div>
      <div style="display:flex;flex-direction:column;gap:10px">${right.map(w => `<button class="tile" data-id="${w.id}" data-side="cz">${esc(w.cz)}</button>`).join('')}</div>
    </div></div>`;
  const tick = every(() => { const el = $('#tm'); if (el) el.textContent = ((Date.now() - start) / 1000).toFixed(1) + ' s'; }, 100);
  $$('.tile').forEach(t => t.onclick = e => {
    if (t.classList.contains('matched')) return;
    if (t.dataset.side === 'no') speak(t.textContent);
    if (!sel) { sel = t; t.classList.add('sel'); return; }
    if (sel === t) { t.classList.remove('sel'); sel = null; return; }
    if (sel.dataset.side === t.dataset.side) { sel.classList.remove('sel'); sel = t; t.classList.add('sel'); return; }
    const a = sel, b = t; sel = null; a.classList.remove('sel');
    if (a.dataset.id === b.dataset.id) {
      a.classList.add('matched'); b.classList.add('matched'); found++;
      markWord(a.dataset.id, true); addXP(5, e);
      later(() => { a.classList.add('done'); b.classList.add('done'); }, 400);
      if (found === words.length) {
        clearInterval(tick);
        const time = (Date.now() - start) / 1000;
        const rec = !S.best.match || time < S.best.match;
        if (rec) S.best.match = time;
        const bonus = time < 25 ? 20 : time < 40 ? 10 : 5; addXP(bonus); save(); checkAch();
        later(() => showResult({ score: found, total: words.length, xp: found * 5 + bonus, again: '#match' + (topic ? '/' + topic : ''),
          extra: `<p>Čas: <b>${time.toFixed(1)} s</b> ${rec ? '🏆 Nový rekord!' : ''} · chyb: ${mistakes}</p>` }), 500);
      }
    } else {
      mistakes++; a.classList.add('wrong'); b.classList.add('wrong');
      later(() => { a.classList.remove('wrong'); b.classList.remove('wrong'); }, 400);
    }
  });
}

/* ---------- Skládání vět ---------- */
const PROPER = new Set(['Anna', 'Oslo', 'Tsjekkia', 'Norge', 'Bergen']);
const tokens = s => s.replace(/[.?!]$/, '').split(' ');
function renderBuild() {
  const items = sample(SENTENCES, 5);
  let i = 0, score = 0, xp = 0;
  app.innerHTML = `<div class="game">${back()}
    <div class="game-top"><div class="progress"><div class="bar"><i id="pb"></i></div><small id="cnt"></small></div></div>
    <div class="card prompt"><div class="label">Slož norsky</div><div class="q" id="q" style="font-size:1.6rem"></div></div>
    <div class="build-line" id="line"></div>
    <div class="word-bank" id="bank"></div>
    <div class="spacer"></div>
    <div class="row" style="justify-content:center"><button class="btn" id="clr">↩️ Vymazat</button><button class="btn primary" id="go">Zkontrolovat</button></div>
    <div class="feedback" id="fb"></div>
    <p class="muted center"><small>💡 Pamatuj: sloveso je vždycky na 2. místě!</small></p></div>`;
  let answer = [], chips = [], done = false;
  function show() {
    if (i >= items.length) {
      S.flags.sentences = (S.flags.sentences || 0) + score; save(); checkAch();
      return showResult({ score, total: items.length, xp, again: '#build' });
    }
    const [no, cz] = items[i]; done = false; answer = [];
    const tk = tokens(no).map((t, k) => (k === 0 && !PROPER.has(t)) ? t.toLowerCase() : t);
    do { chips = shuffle(tk.map((t, k) => ({ t, k }))); } while (chips.length > 1 && chips.every((c, k) => c.k === k));
    $('#q').textContent = cz; $('#fb').textContent = ''; $('#line').className = 'build-line';
    $('#go').textContent = 'Zkontrolovat';
    $('#pb').style.width = (i / items.length * 100) + '%'; $('#cnt').textContent = `Věty · ${i + 1} / ${items.length}`;
    draw();
  }
  function draw() {
    $('#bank').innerHTML = chips.map((c, k) => `<button class="chip ${answer.includes(k) ? 'used' : ''}" data-k="${k}">${esc(c.t)}</button>`).join('');
    $('#line').innerHTML = answer.map((k, pos) => `<button class="chip" data-pos="${pos}">${esc(chips[k].t)}</button>`).join('') || '<span class="muted">Klikej na slova dole…</span>';
    $$('#bank .chip').forEach(b => b.onclick = () => { if (done) return; answer.push(+b.dataset.k); speak(chips[+b.dataset.k].t); draw(); });
    $$('#line .chip').forEach(b => b.onclick = () => { if (done) return; answer.splice(+b.dataset.pos, 1); draw(); });
  }
  $('#clr').onclick = () => { if (!done) { answer = []; draw(); } };
  $('#go').onclick = e => {
    if (done) { i++; return show(); }
    if (answer.length < chips.length) { $('#fb').className = 'feedback close'; $('#fb').textContent = 'Použij všechna slova 🙂'; return; }
    const [no, , alts = []] = items[i];
    const mine = answer.map(k => chips[k].t).join(' ').toLowerCase();
    const okList = [no, ...alts].map(s => tokens(s).join(' ').toLowerCase());
    done = true;
    if (okList.includes(mine)) {
      score++; xp += 15; addXP(15, e);
      $('#line').className = 'build-line ok'; $('#fb').className = 'feedback ok'; $('#fb').innerHTML = `Perfekt! ✅ <b>${esc(no)}</b>`;
    } else {
      $('#line').className = 'build-line bad'; $('#fb').className = 'feedback bad'; $('#fb').innerHTML = `Správně: <b>${esc(no)}</b>`;
    }
    speak(no); $('#go').textContent = 'Další →';
  };
  show();
}

/* ---------- Bleskovka ---------- */
function renderBlitz() {
  const pool = getPool().filter(w => w.cz.length < 40);
  let score = 0, combo = 0, xp = 0, left = 60, running = false;
  app.innerHTML = `<div class="game">${back()}
    <div class="game-top"><div class="timer-big" id="tm">60</div><div><b id="sc">0</b> bodů</div><div class="combo" id="combo"></div></div>
    <div class="card prompt" id="prompt"><div class="q">⚡ Bleskovka</div><p class="muted">60 sekund. Co znamená norské slovo? Každá správná odpověď = bod. Kombo 5+ = dvojnásobné XP!<br>Rekord: <b>${S.best.blitz}</b></p>
    <button class="btn primary" id="start">Start!</button></div>
    <div class="options" id="opts"></div></div>`;
  function next() {
    if (!running) return;
    const w = pool[Math.random() * pool.length | 0];
    $('#prompt').innerHTML = `<div class="q">${esc(w.no)}</div>`;
    const opts = shuffle([w.cz, ...distractors(w, 'cz')]);
    $('#opts').innerHTML = opts.map((o, k) => `<button class="opt" data-o="${esc(o)}">${k + 1}. ${esc(o)}</button>`).join('');
    const shownAt = Date.now();
    $$('.opt').forEach(b => b.onclick = () => {
      if (!running || b.disabled || Date.now() - shownAt < 200) return;
      $$('.opt').forEach(x => x.disabled = true);
      if (b.dataset.o === w.cz) {
        score++; combo++; xp += combo >= 5 ? 4 : 2; markWord(w.id, true);
        b.classList.add('correct', 'picked');
      } else {
        combo = 0; b.classList.add('wrong'); markWord(w.id, false);
        const g = $('.game'); g.classList.remove('flash-red'); void g.offsetWidth; g.classList.add('flash-red');
      }
      $('#sc').textContent = score; $('#combo').textContent = combo >= 2 ? `🔥 x${combo}` : '';
      later(next, 200);
    });
  }
  $('#start').onclick = () => {
    running = true; next();
    every(() => {
      left--; $('#tm').textContent = left;
      if (left <= 0) {
        running = false; clearAll();
        const rec = score > S.best.blitz; if (rec) S.best.blitz = score;
        addXP(xp); save(); checkAch();
        showResult({ score, total: 0, xp, again: '#blitz', extra: `<p>${rec ? '🏆 Nový rekord!' : `Rekord: ${S.best.blitz}`}</p>` });
      }
    }, 1000);
  };
  keyHandler = e => { const b = $$('.opt')[+e.key - 1]; if (b && !b.disabled) b.click(); };
}

/* ---------- Doplň větu ---------- */
function renderGap() {
  const allTok = [...new Set(SENTENCES.flatMap(s => tokens(s[0]).filter(t => !PROPER.has(t)).map(t => t.toLowerCase())))];
  const qs = sample(SENTENCES, 8).map(([no, cz]) => {
    const tk = tokens(no);
    const cand = tk.map((t, k) => k).filter(k => !PROPER.has(tk[k]) && tk[k].length > 1);
    const k = cand.length ? cand[Math.random() * cand.length | 0] : 0;
    const ans = tk[k].toLowerCase();
    const shown = tk.map((t, j) => j === k ? '<span class="gap">_____</span>' : esc(t)).join(' ') + esc(no.slice(-1));
    return {
      prompt: `<div class="label">Doplň chybějící slovo</div><div class="q" style="font-size:1.5rem">${shown}</div><div class="muted">${esc(cz)}</div>`,
      answer: ans, wrong: sample(allTok.filter(t => t !== ans), 3), sayAfter: no
    };
  });
  mcGame({ title: 'Doplň větu', questions: qs, again: '#gap', xpPer: 12 });
}

/* ---------- Slovosled (která věta je správně) ---------- */
function capSentence(tk) {
  const t = tk.map(x => PROPER.has(x) ? x : x.toLowerCase());
  t[0] = t[0][0].toUpperCase() + t[0].slice(1);
  return t.join(' ');
}
function renderOrder() {
  const pool = SENTENCES.filter(s => s[0].endsWith('.') && tokens(s[0]).length >= 3);
  const qs = sample(pool, 8).map(([no, cz, alts = []]) => {
    const tk = tokens(no), end = no.slice(-1), n = tk.length;
    const okSet = new Set([no, ...alts].map(s => capSentence(tokens(s)).toLowerCase()));
    const sw = (a, b) => { const t = [...tk]; [t[a], t[b]] = [t[b], t[a]]; return t; };
    const mv = (from, to) => { const t = [...tk]; const [x] = t.splice(from, 1); t.splice(to, 0, x); return t; };
    const vars = [];
    [sw(0, 1), sw(1, 2), mv(1, n - 1), mv(0, n - 1), sw(n - 2, n - 1)].forEach(t => {
      const s = capSentence(t);
      if (!okSet.has(s.toLowerCase()) && !vars.includes(s)) vars.push(s);
    });
    return {
      prompt: `<div class="label">Která věta je správně?</div><div class="q" style="font-size:1.4rem">${esc(cz)}</div><small class="muted">Pamatuj: sloveso na 2. místě, „ikke“ hned za slovesem.</small>`,
      answer: capSentence(tk) + end, wrong: sample(vars, 3).map(s => s + end), sayAfter: no
    };
  });
  mcGame({ title: 'Slovosled', questions: qs, again: '#order', xpPer: 12 });
}

/* ---------- Člen en / ei / et ---------- */
const hasArt = w => /^(en|ei|et) /.test(w.no);
function genderQuestion(w) {
  const art = w.no.split(' ')[0], noun = w.no.slice(art.length + 1);
  return {
    prompt: `<div class="label">Který člen patří ke slovu?</div><div class="q">___ ${esc(noun)}</div><div class="muted">${esc(w.cz)}</div>`,
    fixed: true, options: ['en', 'ei', 'et'], answer: art, wrong: [], alsoOk: art === 'ei' ? ['en'] : [],
    explain: `<b>${esc(w.no)}</b>${art === 'ei' ? ' – ženský rod; v bokmål smíš napsat i „en“.' : art === 'et' ? ' – střední rod.' : ' – mužský rod.'}`,
    sayAfter: w.no, wordId: w.id
  };
}
function renderGender(topic) {
  let pool = getPool(topic || S.sel).filter(hasArt);
  if (pool.length < 6) pool = ALL.filter(hasArt);
  mcGame({ title: 'Člen', questions: sample(pool, 10).map(genderQuestion), again: '#gender' + (topic ? '/' + topic : '') });
}

/* ---------- Množné číslo ---------- */
function pluralQuestion(w) {
  const n = w.no.split(' ')[1];
  const defQ = Math.random() < .4;
  const answer = defQ ? w.pl[1] : w.pl[0];
  const cands = defQ ? [n + 'ene', n + 'ne', n + 'a', w.pl[0] + 'ne', n + 'en', n + 'et', w.pl[0]] : [n + 'er', n, n + 'e', n + 'r', n + 'ene', n + 's'];
  const wrong = [...new Set(cands.filter(c => c !== answer))].slice(0, 3);
  return {
    prompt: `<div class="label">${defQ ? 'Určité množné číslo: ty konkrétní (víc kusů)' : 'Množné číslo: víc kusů'}</div><div class="q">${esc(w.no)}</div><div class="muted">${esc(w.cz)} → ${defQ ? 'ty / ta (konkrétní, víc kusů)' : 'víc kusů (dva, mnoho…)'}</div>
      <small class="hint-line">💡 ${defQ ? 'en bil → bilene · et hus → husene' : 'en bil → biler · et hus → hus · ei jente → jenter'}</small>`,
    answer, wrong, sayAfter: w.pl.join(', '), wordId: w.id,
    explain: `${esc(w.no)} – ${esc(w.pl[0])} – ${esc(w.pl[1])} <a href="#grammar/flertall">Vysvětlení</a>`
  };
}
function renderPlural(topic) {
  let pool = getPool(topic || S.sel).filter(w => w.pl);
  if (pool.length < 6) pool = ALL.filter(w => w.pl);
  mcGame({ title: 'Množné číslo', questions: sample(pool, 10).map(pluralQuestion), again: '#plural' + (topic ? '/' + topic : ''), xpPer: 12 });
}

/* ---------- Pravda, nebo lež? ---------- */
function renderTF() {
  const pool = getPool().filter(w => !isSentence(w));
  let score = 0, wrongN = 0, left = 45, running = false, cur = null, xp = 0;
  app.innerHTML = `<div class="game">${back()}
    <div class="game-top"><div class="timer-big" id="tm">45</div><div><b id="sc">0</b> správně · <span id="wr">0</span> chyb</div></div>
    <div class="card prompt" id="prompt"><div class="q">⚖️ Pravda, nebo lež?</div>
      <p class="muted">Sedí překlad? Máš 45 sekund. Klávesy: ← lež, → pravda.<br>Rekord: <b>${S.best.tf || 0}</b></p>
      <button class="btn primary" id="start">Start!</button></div>
    <div class="row" style="justify-content:center;gap:16px;margin-top:14px" id="tfb"></div>
    <div class="feedback" id="fb"></div></div>`;
  function next() {
    const w = pool[Math.random() * pool.length | 0];
    const truth = Math.random() < .5;
    cur = { w, truth };
    $('#prompt').innerHTML = `<div class="q">${esc(w.no)}</div><div style="font-size:1.5rem">= ${esc(truth ? w.cz : distractors(w, 'cz', 1)[0])} ?</div>`;
  }
  function answer(v) {
    if (!running) return;
    const ok = v === cur.truth;
    if (ok) { score++; xp += 2; $('#fb').className = 'feedback ok'; $('#fb').textContent = '✓'; }
    else {
      wrongN++; $('#fb').className = 'feedback bad'; $('#fb').innerHTML = `${esc(cur.w.no)} = <b>${esc(cur.w.cz)}</b>`;
      const g = $('.game'); g.classList.remove('flash-red'); void g.offsetWidth; g.classList.add('flash-red');
    }
    markWord(cur.w.id, ok);
    $('#sc').textContent = score; $('#wr').textContent = wrongN;
    next();
  }
  $('#start').onclick = () => {
    running = true;
    $('#tfb').innerHTML = `<button class="btn tf-btn" id="lie">❌ Lež</button><button class="btn aur tf-btn" id="truth">✅ Pravda</button>`;
    $('#lie').onclick = () => answer(false); $('#truth').onclick = () => answer(true);
    next();
    every(() => {
      left--; $('#tm').textContent = left;
      if (left <= 0) {
        running = false; clearAll();
        const rec = score > (S.best.tf || 0); if (rec) S.best.tf = score;
        addXP(xp); save(); checkAch();
        showResult({ score, total: score + wrongN, xp, again: '#tf', extra: `<p>${rec ? '🏆 Nový rekord!' : `Rekord: ${S.best.tf}`}</p>` });
      }
    }, 1000);
  };
  keyHandler = e => { if (e.key === 'ArrowLeft') answer(false); else if (e.key === 'ArrowRight') answer(true); };
}

/* ---------- Kozel a troll (šibenice) ---------- */
function renderTroll() {
  const LETTERS = 'abcdefghijklmnopqrstuvwxyzæøå'.split('');
  const MAX = 7;
  const pool = getPool().filter(w => !isSentence(w))
    .map(w => ({ w, word: stripArtRaw(w.no.split('/')[0].trim()).toLowerCase() }))
    .filter(x => /^[a-zæøå -]{3,14}$/.test(x.word));
  let saved = 0;
  function newRound() {
    const { w, word } = pool[Math.random() * pool.length | 0];
    const guessed = new Set(); let miss = 0, over = false;
    app.innerHTML = `<div class="game">${back()}
      <div class="game-top"><h2>🐐 Kozel a troll</h2><div>Zachráněno: <b>${saved}</b></div></div>
      <p class="muted">Podle norské pohádky <i>De tre bukkene Bruse</i>: uhodni slovo dřív, než troll dojde ke kozlovi!<br>Nápověda: <b>${esc(w.cz)}</b></p>
      <div class="bridge"><div class="troll" id="troll">${TROLL}</div><div class="goat">🐐</div></div>
      <div class="hang-word" id="hw"></div>
      <div class="letters">${LETTERS.map(l => `<button data-l="${l}">${l}</button>`).join('')}</div>
      <div class="feedback" id="fb"></div>
      <div class="row" style="justify-content:center" id="nx"></div></div>`;
    const draw = () => {
      $('#hw').innerHTML = [...word].map(c => (c === ' ' || c === '-') ? `<span class="sp">${c === '-' ? '-' : ''}</span>` : `<span>${guessed.has(c) ? c : ''}</span>`).join('');
      $('#troll').style.left = (miss / MAX * 70) + '%';
    };
    const end = () => {
      $('#nx').innerHTML = `<button class="btn primary" id="nxb">Další slovo →</button>`;
      $('#nxb').onclick = newRound; $('#nxb').focus();
    };
    function guess(l) {
      if (over || guessed.has(l)) return;
      guessed.add(l);
      const b = $(`.letters [data-l="${l}"]`); b.disabled = true;
      if (word.includes(l)) b.classList.add('hit'); else { miss++; b.classList.add('miss'); }
      draw();
      if ([...word].every(c => c === ' ' || c === '-' || guessed.has(c))) {
        over = true; saved++; addXP(10, { target: b }); markWord(w.id, true);
        S.flags.goats = (S.flags.goats || 0) + 1; save(); checkAch();
        $('#fb').className = 'feedback ok'; $('#fb').innerHTML = `Kozel je zachráněn! 🎉 <b>${esc(w.no)}</b>`;
        speak(w.no); end();
      } else if (miss >= MAX) {
        over = true; markWord(w.id, false);
        [...word].forEach(c => guessed.add(c)); draw();
        $('#fb').className = 'feedback bad'; $('#fb').innerHTML = `Troll kozla chytil! 😱 Slovo bylo: <b>${esc(w.no)}</b>`;
        speak(w.no); end();
      }
    }
    $$('.letters button').forEach(b => b.onclick = () => guess(b.dataset.l));
    keyHandler = e => { const k = e.key.toLowerCase(); if (LETTERS.includes(k)) guess(k); else if (e.key === 'Enter' && over) newRound(); };
    draw();
  }
  newRound();
}

/* ---------- Slovesné tvary ---------- */
function renderVerbs() {
  const FORMS = [[1, 'přítomný čas', 'I dag … jeg'], [2, 'minulý čas', 'I går … jeg'], [3, 'perfektum', 'Jeg …']];
  const qs = sample(VERB_FORMS, 10).map(v => {
    const [k, name] = FORMS[Math.random() * 3 | 0];
    const others = shuffle(VERB_FORMS.filter(x => x !== v && x[k] !== v[k])).map(x => x[k]);
    const wrong = [...new Set(others)].slice(0, 3);
    return {
      prompt: `<div class="label">${name}</div><div class="q">${esc(v[0])}</div><div class="muted">${esc(v[4])}</div>`,
      answer: v[k], wrong, sayAfter: v.slice(0, 4).join(', '),
      explain: `${esc(v[0])} – ${esc(v[1])} – ${esc(v[2])} – ${esc(v[3])}`
    };
  });
  mcGame({ title: 'Slovesné tvary', questions: qs, again: '#verbs', xpPer: 12 });
}

/* ---------- Určitý tvar ---------- */
const DEF_SKIP = new Set(['rom', 'tre', 'kilo', 'sentrum', 'museum', 'teater', 'kjøpesenter', 'treningssenter', 'nummer', 'værvarsel', 'menneske', 'politibetjent', 'soverom', 'isbre', 'sykdom', 'drøm', 'klem', 'skje', 'halv']);
function defForm(art, n) {
  const e = n.endsWith('e');
  if (art === 'en') return e ? n + 'n' : n + 'en';
  if (art === 'ei') return e ? n.slice(0, -1) + 'a' : n + 'a';
  return e ? n + 't' : n + 'et';
}
const defOk = w => /^(en|ei|et) [a-zæøå-]+$/.test(w.no) && !DEF_SKIP.has(w.no.split(' ')[1]);
function defQuestion(w) {
  const [art, n] = w.no.split(' ');
  const forms = ['en', 'ei', 'et'].map(a => defForm(a, n));
  const answer = defForm(art, n);
  return {
    prompt: `<div class="label">Určitý tvar: ten konkrétní, o kterém se ví</div><div class="q">${esc(w.no)}</div><div class="muted">${esc(w.cz)} → ten / ta / to ${esc(w.cz)}</div>
      <small class="hint-line">💡 Norsky se „ten“ lepí na konec slova: en bil → bil<b>en</b> · ei bok → bok<b>a</b> · et hus → hus<b>et</b></small>`,
    answer, wrong: [...new Set(forms.filter(f => f !== answer))].concat([n + 'ene']).slice(0, 3),
    alsoOk: art === 'ei' ? [defForm('en', n)] : [], wordId: w.id, sayAfter: answer,
    explain: (art === 'ei' ? `${esc(w.no)} → <b>${esc(answer)}</b> (ženský rod; v bokmål jde i ${esc(defForm('en', n))}).` : `${esc(w.no)} → <b>${esc(answer)}</b> (${art === 'et' ? 'střední rod: + -et' : 'mužský rod: + -en'}).`) + ` <a href="#grammar/rod">Vysvětlení</a>`
  };
}
function renderDef(topic) {
  let pool = getPool(topic || S.sel).filter(defOk);
  if (pool.length < 6) pool = ALL.filter(defOk);
  mcGame({ title: 'Určitý tvar', questions: sample(pool, 10).map(defQuestion), again: '#def' + (topic ? '/' + topic : '') });
}

/* ---------- Kontrolní test týdne ---------- */
function renderTest(nStr) {
  const wi = Math.max(0, (+nStr || 1) - 1), week = PLAN[wi];
  if (!week) return renderPlan();
  const words = ALL.filter(x => week[1].includes(x.topic));
  const nouns = words.filter(x => x.pl && defOk(x));
  const grammar = sample(nouns, 5).map((x, i) => [genderQuestion, defQuestion, pluralQuestion][i % 3](x));
  const vocab = sample(words, 15 - grammar.length).map(wordQuestion);
  const qs = shuffle([...vocab, ...grammar]);
  mcGame({
    title: `Test – týden ${wi + 1}`, questions: qs, again: '#test/' + (wi + 1), xpPer: 10,
    onEnd: (s, t) => { S.tests[wi] = Math.max(S.tests[wi] || 0, Math.round(s / t * 100)); save(); checkAch(); },
    extra: (s, t) => s / t >= .8
      ? `<p class="feedback ok">✅ Test splněn (${Math.round(s / t * 100)} %)! Týden ${wi + 1} je hotový.</p>${PLAN[wi + 1] ? `<p><a class="btn aur" href="#plan">🗓️ Na týden ${wi + 2}: ${esc(PLAN[wi + 1][0])}</a></p>` : '<p>🎓 Prošla jsi celým plánem. Gratuluju!</p>'}`
      : `<p class="feedback bad">Na splnění potřebuješ 80 % (máš ${Math.round(s / t * 100)} %). Zopakuj si kartičky z tohoto týdne a zkus to znovu.</p>`
  });
}

/* ---------- Týdenní plán ---------- */
const PLAN = [
  ['Ahoj, Norsko!', ['hilsen', 'tall', 'laere'], 'Začni stránkou <a href="#pron">Výslovnost</a>. Nauč se pozdravit, poděkovat a počítat do dvaceti.'],
  ['Já a moje rodina', ['pronomen', 'familie', 'verb'], 'Přečti si gramatiku 1 a 3: členy a slovesa. Zkus o sobě říct 3 věty.'],
  ['Jídlo a nákupy', ['mat', 'mat2', 'kafe'], 'Objednej si v duchu kafe: „Jeg tar en kaffe, takk.“'],
  ['Doma', ['hjem', 'bolig', 'farger', 'ting'], 'Pojmenuj norsky 10 věcí, které vidíš kolem sebe.'],
  ['Čas a můj den', ['tid', 'klokka', 'maned', 'dagen'], 'Řekni norsky, kolik je hodin, kdykoli se podíváš na hodinky.'],
  ['Spojky a otázky', ['smaord', 'sporsmal', 'prat'], 'Malá slova jsou lepidlo řeči. Teď už poskládáš celé věty – zkus <a href="#build">Skládání vět</a>.'],
  ['Akce a popis', ['verb2', 'adj', 'adj2', 'folk'], 'Gramatika 4–5: slovosled V2 a zápor. Popiš norsky kamarádku.'],
  ['Na cestě', ['reise', 'vei', 'land', 'byen', 'bil'], 'Představ se: odkud jsi, jaké jazyky mluvíš, kam jedeš.'],
  ['Příroda a počasí', ['natur', 'natur2', 'vaer2', 'dyr', 'klaer'], 'Každé ráno řekni norsky, jaké je počasí. Norové o něm mluví pořád!'],
  ['Práce a peníze', ['jobb', 'yrker', 'tall2', 'kontor', 'verb3'], 'Gramatika 6: minulý čas. Řekni, co jsi včera dělala.'],
  ['Zdraví a telefon', ['kropp', 'helse', 'lege', 'teknologi', 'telefon'], 'Nacvič si telefonát: domluv si schůzku na zítra v pět.'],
  ['Mluvím jako Nor', ['fritid', 'kjokken', 'butikk', 'fest', 'mening', 'folelser2', 'sosial'], 'Projdi <a href="#slang">Hovorově</a> a pusť si seriál na NRK s norskými titulky. Pak si zkus <a href="#zkouska/A1">závěrečný test A1</a>.'],
  /* ---- A2 ---- */
  ['Domácnost', ['husarbeid', 'a2_hus', 'a2_mobler', 'bad'], 'Gramatika: <a href="#grammar/modal">způsobová slovesa</a> (må, kan, vil, skal). Popiš, co musíš tento týden doma udělat.'],
  ['Kutilství a zahrada', ['verktoy', 'hage', 'materialer', 'a2_retning'], 'Přečti si text <a href="#text/oppussing">Víkend s renovací</a>. Gramatika: <a href="#grammar/sted">místo a směr</a> – inne × inn, ute × ut.'],
  ['Jídlo a pečení', ['norskmat', 'a2_frukt', 'a2_bakeri', 'mengde'], 'Gramatika: <a href="#grammar/futur">budoucí čas</a>. Napiš norsky recept na svůj oblíbený koláč.'],
  ['Restaurace a obchody', ['a2_restaurant', 'kjop', 'a2_reklamasjon'], 'Zahraj si v duchu reklamaci: co je rozbité, kdy jsi to koupila a co chceš. Zkus i <a href="#rozhovory">rozhovory na výběr</a>.'],
  ['Pošta, banka a služby', ['a2_post', 'a2_bank', 'a2_frisor', 'a2_avtale'], 'Gramatika: <a href="#grammar/perfektum">perfektum</a> – „Jeg har sendt pakken.“ Domluv si norsky schůzku na příští týden.'],
  ['Škola, děti a zvířata', ['skole', 'a2_barn', 'a2_kjaeledyr'], 'Gramatika: <a href="#grammar/grad">stupňování</a> – større, størst. Porovnej dvě zvířata.'],
  ['Sport a koníčky', ['sport', 'musikk', 'a2_hobby'], 'Gramatika: <a href="#grammar/refleksiv">zvratná slovesa</a> – å glede seg, å kose seg. Napiš, co děláš ve volném čase.'],
  ['Cestování', ['flyplass', 'a2_ferie', 'hytte', 'trafikk'], 'Dialog <a href="#dialog/trikken">V tramvaji</a>. Gramatika: <a href="#grammar/tid">časové výrazy</a> – for to år siden, om en uke.'],
  ['Město a krajina', ['a2_bygninger', 'geografi', 'dyr2', 'a2_vinter'], 'Přečti si <a href="#text/lofoten">Výlet na Lofoty</a>. Gramatika: <a href="#grammar/det">„det“ jako podmět</a> – det snør, det er kaldt.'],
  ['Tělo a zdraví', ['kropp2', 'a2_apotek', 'nod'], 'Dialog <a href="#dialog/ulykke">Nehoda na kole</a>. Nauč se tísňová čísla 110, 112 a 113.'],
  ['Lidé, láska a svátky', ['kjaerlighet', 'aret', 'hoflighet', 'a2_klaer2'], 'Přečti si <a href="#text/jul">Vánoce v Norsku</a> a dialogy <a href="#dialog/julaften">Štědrý večer</a> a <a href="#dialog/date">První rande</a>. Gramatika: <a href="#grammar/konj">spojky</a>.'],
  ['Slovesa a popis A2', ['verb4', 'a2_verb5', 'a2_adverb', 'adj3'], 'Gramatika: <a href="#grammar/leddsetning">vedlejší věty</a> a <a href="#grammar/demonstrativ">den/det/de her</a>. Na konci zkus <a href="#zkouska/A2">závěrečný test A2</a>.'],
  /* ---- B1 ---- */
  ['Práce a porady', ['b1_jobb', 'b1_jobbfraser', 'b1_arbeidsplass', 'b1_mote'], 'Gramatika: <a href="#grammar/som">vztažné věty se som</a>. Dialog <a href="#dialog/intervju">Pracovní pohovor</a>.'],
  ['Hledání práce a studium', ['b1_jobbsok', 'b1_utdanning', 'b1_brev'], 'Přečti si text o prvním dni v práci v <a href="#cteni">Čtení</a> a napiš krátký motivační dopis.'],
  ['Bydlení a opravy', ['b1_bolig', 'b1_flytting', 'b1_handverk'], 'Gramatika: <a href="#grammar/passiv">trpný rod</a> – „Leies ut“. Text <a href="#text/lekkasje">E-mail kvůli vodě</a>, dialogy <a href="#dialog/visning">Prohlídka bytu</a> a <a href="#dialog/rorlegger">Instalatér</a>.'],
  ['Úřady a NAV', ['b1_samfunn', 'b1_nav', 'b1_telefonfraser'], 'Nacvič si telefonát na úřad: představ se, řekni důvod a požádej o písemné potvrzení.'],
  ['Peníze, daně a pojištění', ['b1_okonomi', 'b1_skatt', 'b1_forsikring', 'b1_forbruker'], 'Gramatika: <a href="#grammar/indirekte">nepřímá řeč</a> – „Hun sa at …“. Převyprávěj, co ti řekli v bance.'],
  ['Zdraví a pohyb', ['b1_helse', 'b1_sykdom', 'b1_tannlege', 'b1_trening'], 'Dialog <a href="#dialog/fastlegen">U praktické lékařky</a>. Popiš norsky, jak se o sebe staráš.'],
  ['Rodina a výchova', ['b1_familieliv', 'b1_oppdragelse', 'b1_psyke'], 'Gramatika: <a href="#grammar/hypotetisk">podmínky a „kdyby“</a>: co bys dělala jinak, kdybys byla rodič/učitel?'],
  ['Lidé a komunikace', ['b1_folk', 'b1_karakter', 'b1_kommunikasjon'], 'Popiš norsky povahu tří lidí, které znáš. Použij aspoň 10 přídavných jmen.'],
  ['Příroda, cesty a řízení', ['b1_natur', 'b1_reise', 'b1_trafikk'], 'Přečti si text o chatě v <a href="#cteni">Čtení</a>. Gramatika: <a href="#grammar/partikkelverb">frázová slovesa</a>.'],
  ['Volný čas, média a hodnoty', ['b1_media', 'b1_underholdning', 'b1_frivillig', 'b1_religion'], 'Přečti jeden článek na NRK a napiš krátkou recenzi filmu nebo seriálu. Gramatika: <a href="#grammar/partisipp">příčestí</a>.'],
  ['Slovesa a vazby B1', ['b1_verb', 'b1_verb2', 'b1_preposisjon', 'b1_mengdeord'], 'Vazby s předložkami se uč vždycky celé: „å være glad i“, „å glede seg til“. Udělej si z nich kartičky.'],
  ['Diskutuj a řeš situace', ['b1_mening', 'b1_situasjon', 'b1_bind', 'b1_adj'], 'Gramatika: <a href="#grammar/sverb">synes × tror × mener</a>. Na konci zkus <a href="#zkouska/B1">závěrečný test B1</a>.'],
  /* ---- B2 ---- */
  ['Společnost a demokracie', ['b2_politikk', 'b2_demokrati', 'b2_migrasjon'], 'Gramatika: <a href="#grammar/orddannelse">tvoření slov</a> – rozlušti „stortingsvalg“ nebo „oppholdstillatelse“.'],
  ['Ekonomika a podnikání', ['b2_naeringsliv', 'b2_finans', 'b2_markedsforing'], 'Přečti si text o ropném fondu v <a href="#cteni">Čtení</a>. Dialog <a href="#dialog/lonn">Vyjednávání o platu</a>.'],
  ['Právo, práce a bezpečnost', ['b2_jus', 'b2_arbeidsliv', 'b2_sikkerhet'], 'Vysvětli norsky, jak funguje norský „trepartssamarbeid“ (odbory, zaměstnavatelé, stát).'],
  ['Klima a příroda', ['b2_miljo', 'b2_klima', 'b2_primaer'], 'Napiš 150 slov: „Bør Norge slutte å lete etter olje?“ Použij spojky na jedné straně – na druhé straně.'],
  ['Věda a technologie', ['b2_vitenskap', 'b2_teknologi', 'b2_romfart'], 'Přečti si <a href="#text/friluftsstudie">Pomáhá příroda psychice?</a> a všimni si opatrných formulací.'],
  ['Zdravotnictví a psychika', ['b2_helse', 'b2_medisin', 'b2_psykologi'], 'Připrav dvouminutovou prezentaci o tom, jak předcházet vyhoření.'],
  ['Školství a město', ['b2_skolepolitikk', 'b2_byutvikling', 'b2_abstrakt'], 'Porovnej norský a český školský systém v krátkém textu.'],
  ['Kultura a dějiny', ['b2_kultur', 'b2_historie', 'b2_kunst'], 'Přečti si <a href="#text/selvstendighet">Cesta k nezávislosti</a> a text o Jantelovu. Dialogy <a href="#dialog/middag">Debata u večeře</a> a <a href="#dialog/vikingmuseum">V muzeu Vikingů</a>.'],
  ['Literatura a filozofie', ['b2_litteratur', 'b2_filosofi', 'b2_substantiv', 'b2_adj2'], 'Přečti si krátkou povídku nebo báseň Jona Fosseho a shrň ji norsky v pěti větách.'],
  ['Stavba textu', ['b2_argument', 'b2_konnektorer', 'b2_verb', 'b2_verb2'], 'Gramatika: <a href="#grammar/stil">styl</a>. Napiš argumentační text s úvodem, dvěma argumenty a závěrem.'],
  ['Idiomy a přísloví', ['b2_idiom', 'b2_idiom2', 'b2_ordtak', 'b2_adj'], 'Každý den použij jeden idiom nebo přísloví ve větě.'],
  ['Mluvím jako rodilá mluvčí', ['b2_samtale', 'b2_uttrykk', 'b2_formell'], 'Gramatika: <a href="#grammar/smaord">částice jo, da, vel, nok</a>. Dialog <a href="#dialog/nabokonflikt">Spor se sousedem</a> a na závěr <a href="#zkouska/B2">závěrečný test B2</a>. 🎓']
];
const PLAN_PHASES = [[0, 'A1', 'Úplné základy'], [12, 'A2', 'Běžný život'], [24, 'B1', 'Samostatnost'], [36, 'B2', 'Plynulost']];
const weekProgress = w => Math.round(w[1].reduce((s, id) => s + topicProgress(topicById[id]), 0) / w[1].length);
const weekPassed = i => (S.tests[i] || 0) >= 80;
const currentWeek = () => { const i = PLAN.findIndex((w, k) => !weekPassed(k)); return i < 0 ? PLAN.length - 1 : i; };
function renderPlan() {
  const cur = currentWeek();
  app.innerHTML = `
    <div class="page-head"><div class="emoji">🗓️</div><div><h1>Plán na ${PLAN.length} týdnů</h1><p class="muted">Od nuly až k úrovni B2: na každou úroveň (A1, A2, B1, B2) je 12 týdnů. Po prvních 12 týdnech se domluvíš, po 24 zvládneš běžný život v Norsku. Stačí 20–30 minut denně.</p></div></div>
    <div class="card info"><p>💡 <b>Jak na to:</b> každý týden projdi jeho lekce, poslechni si slovíčka a procvičuj kartičky,
    a nakonec splň <b>test týdne</b> (aspoň 80 %) – pak se odemkne další týden. Opakování kartiček dělej <b>každý den</b> – to je tajemství, proč si slova zapamatuješ.
    A mluv nahlas, i když tě nikdo neslyší!</p></div>
    <div class="plan">${PLAN.map((w, i) => {
      const p = weekProgress(w), done = weekPassed(i);
      const dlg = DIALOGS.filter(d => d.week === i + 1);
      const ph = PLAN_PHASES.find(x => x[0] === i);
      return `${ph ? `<h2 class="level-title"><span class="lvl">${ph[1]}</span> ${ph[2]}</h2>` : ''}<div class="card plan-week ${i === cur ? 'current' : ''} ${done ? 'done' : ''}">
        <div class="plan-num">${done ? '✓' : i + 1}</div>
        <div class="plan-body"><h3>Týden ${i + 1}: ${w[0]} ${i === cur ? '<span class="now">teď</span>' : ''}</h3>
          <div class="row">${w[1].map(id => { const t = topicById[id]; return `<a class="btn small" href="#topic/${id}">${t.icon} ${esc(t.name)} <small>${topicProgress(t)} %</small></a>`; }).join('')}</div>
          ${dlg.length ? `<div class="row" style="margin-top:8px">${dlg.map(d => `<a class="btn small" href="#dialog/${d.id}">🎭 ${esc(d.title)}${S.dialogs[d.id] != null ? ' ✓' : ''}</a>`).join('')}</div>` : ''}
          <p class="muted" style="margin:8px 0 0">${w[2]}</p>
          <div class="bar"><i style="width:${p}%"></i></div>
          <div class="row" style="justify-content:space-between"><small>procvičeno ${p} %</small>
          <a class="btn small ${done ? '' : 'primary'}" href="#test/${i + 1}">📝 Test týdne${S.tests[i] != null ? ` (${S.tests[i]} %)` : ''}</a></div></div></div>`;
    }).join('')}</div>`;
}

/* ---------- Slovník ---------- */
const fold = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ø/g, 'o').replace(/æ/g, 'ae');
const headword = w => stripArtRaw(w.no).toLowerCase();
let lexQuery = '';
function renderLexicon() {
  const idx = ALL.map(w => ({ w, k: fold([w.no, w.cz, w.spoken, w.pl ? w.pl.join(' ') : ''].join(' | ')), h: fold(headword(w)), c: fold(w.cz) }));
  app.innerHTML = `
    <div class="page-head"><div class="emoji">📖</div><div><h1>Slovník</h1><p class="muted">${ALL.length} slovíček a frází. Hledej česky i norsky – háčky ani å/ø/æ psát nemusíš.</p></div></div>
    <input type="search" class="answer-input search" id="lq" placeholder="🔍 např. pes, hund, děkuji, takk…" autocomplete="off" value="${esc(lexQuery)}">
    <div class="abc">${'abcdefghijklmnopqrstuvwyzæøå'.split('').map(l => `<button data-l="${l}">${l}</button>`).join('')}</div>
    <div id="lres"></div>`;
  const inp = $('#lq'), res = $('#lres');
  const show = (list, label) => {
    res.innerHTML = `<p class="muted">${label}</p><div class="word-list">${list.slice(0, 80).map(w => wordRow(w, true)).join('')}</div>${list.length > 80 ? `<p class="muted center">… a dalších ${list.length - 80}. Zpřesni hledání.</p>` : ''}`;
  };
  const run = () => {
    lexQuery = inp.value; const q = fold(inp.value.trim());
    if (!q) { res.innerHTML = '<p class="muted center">Napiš slovo, nebo klikni na písmeno.</p>'; return; }
    const hits = idx.filter(x => x.k.includes(q));
    hits.sort((a, b) => ((b.h === q || b.c === q) - (a.h === q || a.c === q)) || ((b.h.startsWith(q) || b.c.startsWith(q)) - (a.h.startsWith(q) || a.c.startsWith(q))) || a.h.localeCompare(b.h, 'nb'));
    show(hits.map(x => x.w), hits.length ? `Nalezeno: ${hits.length}` : 'Nic jsem nenašla 😕 Zkus jiný tvar slova.');
  };
  let t; inp.oninput = () => { clearTimeout(t); t = setTimeout(run, 150); };
  $$('.abc button').forEach(b => b.onclick = () => {
    inp.value = ''; lexQuery = '';
    const list = ALL.filter(w => headword(w).startsWith(b.dataset.l) && !isSentence(w)).sort((x, y) => headword(x).localeCompare(headword(y), 'nb'));
    show(list, `Na „${b.dataset.l.toUpperCase()}“: ${list.length} slov`);
  });
  run(); inp.focus();
}

/* ---------- Dialogy ---------- */
function renderDialogs() {
  app.innerHTML = `
    <div class="page-head"><div class="emoji">🎭</div><div><h1>Dialogy</h1><p class="muted">Skutečné rozhovory z každodenního života. Poslechni si je, přečti a odpověz na otázky.</p></div></div>
    <a class="card topic-card row" href="#rozhovory" style="margin-bottom:14px"><span class="emoji">💬</span><div><h3 style="margin:0">Rozhovory: teď mluvíš ty</h3><small class="muted">V kavárně, u lékaře, na nádraží… Vybíráš odpovědi a rozhovor pokračuje podle tebe.</small></div></a>
    ${[['', 'Základy (A1–A2)', DIALOGS.filter(d => !d.level)], ['b', 'Pokročilí (B1–B2)', DIALOGS.filter(d => d.level)]].map(([k, title, list]) => `
    <h3 class="section-title">${title}</h3>
    <div class="grid2" style="margin-top:0">${list.map(d => `
      <a class="card topic-card" href="#dialog/${d.id}"><div class="row"><span class="emoji">${d.icon}</span><div>
        <h3 style="margin:0">${esc(d.title)}</h3><div class="no-name">${esc(d.no)}</div></div></div>
        <p class="muted" style="margin:8px 0 0">${esc(d.setting)}</p>
        <small>${d.level ? `<span class="lvl">${d.level}</span>` : `Týden ${d.week}`} · ${d.lines.length} replik${S.dialogs[d.id] != null ? ` · ✓ ${S.dialogs[d.id]}/${d.questions.length}` : ''}</small></a>`).join('')}</div>`).join('')}`;
}
function renderDialog(id) {
  const d = DIALOGS.find(x => x.id === id);
  if (!d) return renderDialogs();
  const speakers = [...new Set(d.lines.map(l => l[0]))];
  let slow = false, token = 0;
  app.innerHTML = `${back('#dialogs', 'Všechny dialogy')}
    <div class="page-head"><div class="emoji">${d.icon}</div><div><h1>${esc(d.title)}</h1><p class="muted"><i>${esc(d.no)}</i> · ${esc(d.setting)}</p></div></div>
    <div class="row" style="margin-bottom:14px"><button class="btn primary" id="playAll">▶️ Přehrát celý dialog</button>
      <button class="btn" id="slow">🐢 Pomalu: ne</button><button class="btn" id="tr">👁️ Ukázat překlad</button></div>
    <p class="muted"><small>Tip: nejdřív poslouchej bez překladu. Kliknutím na repliku uvidíš češtinu jen u ní.</small></p>
    <div class="dialog hide-cz" id="dlg">${d.lines.map((l, i) => `
      <div class="line ${speakers.indexOf(l[0]) % 2 ? 'right' : ''}" data-i="${i}">
        <div class="who">${esc(l[0])}</div>
        <div class="bubble2"><div class="lno">${esc(l[1])} <button class="mini" data-line="${i}" title="Přehrát">🔊</button></div><div class="lcz">${esc(l[2])}</div></div>
      </div>`).join('')}</div>
    ${d.note ? `<p class="note">💡 ${esc(d.note)}</p>` : ''}
    <h3 class="section-title">Rozuměla jsi?</h3>
    <div id="qs">${d.questions.map((q, qi) => `<div class="card qblock" data-q="${qi}"><b>${qi + 1}. ${esc(q[0])}</b>
      <div class="options">${shuffle(q.slice(1)).map(o => `<button class="opt" data-o="${esc(o)}">${esc(o)}</button>`).join('')}</div></div>`).join('')}</div>
    <div id="dres"></div>`;
  const lineEl = i => $(`.line[data-i="${i}"]`);
  function sayLine(i, onend) {
    const l = d.lines[i];
    $$('.line').forEach(x => x.classList.remove('speaking')); lineEl(i).classList.add('speaking');
    if (!('speechSynthesis' in window)) return;
    const u = new SpeechSynthesisUtterance(l[1].replace(/[«»…]/g, ''));
    u.lang = 'nb-NO'; const v = pickVoice(); if (v) u.voice = v;
    u.rate = slow ? 0.6 : S.rate; u.pitch = speakers.indexOf(l[0]) % 2 ? 1.35 : 0.9;
    u.onend = u.onerror = () => { lineEl(i) && lineEl(i).classList.remove('speaking'); if (onend) onend(); };
    speechSynthesis.speak(u);
  }
  $$('.mini').forEach(b => b.onclick = e => { e.stopPropagation(); token++; speechSynthesis.cancel(); sayLine(+b.dataset.line); });
  $$('.line').forEach(el => el.onclick = () => el.classList.toggle('show'));
  $('#tr').onclick = () => { const dl = $('#dlg'); dl.classList.toggle('hide-cz'); $('#tr').textContent = dl.classList.contains('hide-cz') ? '👁️ Ukázat překlad' : '🙈 Skrýt překlad'; };
  $('#slow').onclick = () => { slow = !slow; $('#slow').textContent = '🐢 Pomalu: ' + (slow ? 'ano' : 'ne'); };
  $('#playAll').onclick = () => {
    const my = ++token; speechSynthesis.cancel();
    if (!NO_VOICES.length) toast('Nemáš norský hlas – návod je v Profilu.');
    const step = i => { if (my !== token || i >= d.lines.length || !$('#dlg')) return; sayLine(i, () => later(() => step(i + 1), 350)); };
    step(0);
  };
  let answered = 0, correct = 0;
  $$('.qblock').forEach(qb => {
    const q = d.questions[+qb.dataset.q];
    $$('.opt', qb).forEach(b => b.onclick = e => {
      const ok = b.dataset.o === q[1];
      $$('.opt', qb).forEach(x => { x.disabled = true; if (x.dataset.o === q[1]) x.classList.add('correct'); });
      b.classList.add('picked'); if (!ok) b.classList.add('wrong');
      answered++; if (ok) { correct++; addXP(10, e); }
      if (answered === d.questions.length) {
        S.dialogs[d.id] = Math.max(S.dialogs[d.id] || 0, correct); save(); checkAch();
        if (correct === d.questions.length) confetti();
        $('#dres').innerHTML = `<div class="card center" style="margin-top:14px"><h3>${correct === d.questions.length ? 'Perfekt! Rozuměla jsi všemu 🤩' : `Správně ${correct} z ${d.questions.length}`}</h3>
          <div class="row" style="justify-content:center"><a class="btn" href="#dialogs">🎭 Další dialog</a><button class="btn" id="again">🔁 Znovu</button></div></div>`;
        $('#again').onclick = () => router();
      }
    });
  });
}

/* ---------- Hovorová norština ---------- */
function renderSlang() {
  if (!S.flags.slang) { S.flags.slang = true; addXP(5); }
  app.innerHTML = `
    <div class="page-head"><div class="emoji">💬</div><div><h1>Jak mluví Norové doopravdy</h1><p class="muted">Ve škole tě naučí bokmål. Na ulici ale uslyšíš tohle.</p></div></div>
    <div class="card info">
      <h3>🤔 Proč se mluvená norština liší od psané?</h3>
      <p>Norové mluví <b>nářečím</b> – v televizi, v parlamentu, všude. Neexistuje jedna „správná“ výslovnost.
      Píše se většinou <b>bokmål</b>, ale v řeči se slova zkracují, slévají a mění. Tady najdeš nejčastější tvary hlavně z okolí Osla (<i>østlandsk</i>), kterým rozumí každý.</p>
      <a class="btn small aur" href="#spoken">😎 Otestuj se: Spisovně × hovorově</a>
    </div>
    <h3 class="section-title">Spisovně → hovorově</h3>
    <div class="grid2" style="margin-top:0">${SLANG.map(s => `
      <div class="card slang-card">
        <div class="formal"><span class="say">${esc(s[0])}</span></div>
        <div class="arrow">→</div>
        <div class="sp" data-say="${esc(s[1])}" style="cursor:pointer">🔊 ${esc(s[1])}</div>
        <div class="cz">${esc(s[2])}${s[3] ? `<br><small>💡 ${esc(s[3])}</small>` : ''}</div>
      </div>`).join('')}</div>
    <h3 class="section-title">Citoslovce a výplňová slova</h3>
    <div class="chips-wrap">${INTERJ.map(x => `<div class="interj" data-say="${esc(x[2])}"><b>${esc(x[0])}</b> – ${esc(x[1])}<small>„${esc(x[2])}“ 🔊</small></div>`).join('')}</div>
    <h3 class="section-title">Nářečí (zjednodušeně)</h3>
    <div class="card table-wrap"><table>
      <tr>${DIALECTS.head.map(h => `<th>${h}</th>`).join('')}</tr>
      ${DIALECTS.rows.map(r => `<tr>${r.map((c, k) => `<td>${k ? `<span class="say">${esc(c)}</span>` : `<b>${esc(c)}</b>`}</td>`).join('')}</tr>`).join('')}
    </table><small>Na západě a severu začínají otázky na <b>k-</b> (ka, kem, kor) místo <b>hv-</b>. Podle toho hned poznáš, odkud kdo je!</small></div>`;
}

const GOALS = [[20, 'pohodově'], [30, 'běžně'], [50, 'poctivě'], [100, 'intenzivně'], [150, 'naplno'], [200, 'maraton'], [300, 'šampionka'], [500, 'nezastavitelná']];
/* ---------- Gramatika (průvodce po kapitolách) ---------- */
const GRAM_LV = [['A1', 'Úplné základy'], ['A2', 'Základy'], ['B1', 'Mírně pokročilí'], ['B2', 'Pokročilí']];
const gramDone = () => GRAMMAR_GUIDE.filter(g => (S.gram[g.id] || 0) >= 80).length;
function renderGrammar(id, mode) {
  const k = GRAMMAR_GUIDE.findIndex(g => g.id === id);
  if (k < 0) return renderGrammarList();
  const g = GRAMMAR_GUIDE[k];
  if (mode === 'quiz') return grammarQuiz(g);
  S.gramRead[g.id] = 1; save();
  const prev = GRAMMAR_GUIDE[k - 1], next = GRAMMAR_GUIDE[k + 1], best = S.gram[g.id];
  app.innerHTML = `${back('#grammar', 'Všechny kapitoly')}
    <div class="page-head"><div class="emoji">${g.icon}</div><div><h1>${k + 1}. ${esc(g.title)}</h1><p class="muted"><span class="lvl">${g.lv}</span> ${esc(g.desc)}</p></div></div>
    <div class="card gram-body">${g.html.replace(/<table>/g, '<div class="table-wrap"><table>').replace(/<\/table>/g, '</table></div>')}</div>
    <div class="card"><h3 style="margin-top:0">🗣️ Příklady (${g.ex.length})</h3><p class="muted" style="margin-top:0">Klikni na větu a poslechni si ji.</p>
      <ul class="gram-ex">${g.ex.map(([no, cz]) => `<li><button class="play" data-say="${esc(no)}">🔊</button><div><b class="say">${esc(no)}</b><br><small class="muted">${esc(cz)}</small></div></li>`).join('')}</ul></div>
    ${g.mistakes.length ? `<div class="card"><h3 style="margin-top:0">⚠️ Na tohle si dej pozor</h3>
      <div class="table-wrap"><table class="gram-mis"><tr><th>❌ Špatně</th><th>✅ Správně</th><th>Proč</th></tr>
      ${g.mistakes.map(([bad, ok, why]) => `<tr><td class="bad">${esc(bad)}</td><td><span class="say">${esc(ok)}</span></td><td>${esc(why)}</td></tr>`).join('')}</table></div></div>` : ''}
    <div class="card"><h3 style="margin-top:0">✏️ Vyzkoušej si to</h3>
      <p>${g.quiz.length} otázek přímo k této kapitole.${best != null ? ` Tvůj nejlepší výsledek: <b>${best} %</b>${best >= 80 ? ' ✅' : ''}.` : ''}</p>
      <div class="row"><a class="btn primary" href="#grammar/${g.id}/quiz">✏️ Kvíz ke kapitole</a>${g.drills.map(([h, l]) => `<a class="btn" href="${h}">${l}</a>`).join('')}</div></div>
    <div class="row" style="justify-content:space-between">
      ${prev ? `<a class="btn" href="#grammar/${prev.id}">← ${k}. ${esc(prev.title)}</a>` : '<span></span>'}
      ${next ? `<a class="btn aur" href="#grammar/${next.id}">${k + 2}. ${esc(next.title)} →</a>` : ''}</div>`;
}
function renderGrammarList() {
  const n = GRAMMAR_GUIDE.length, done = gramDone();
  let num = 0;
  app.innerHTML = `
    <div class="page-head"><div class="emoji">📐</div><div><h1>Gramatika bez bolení hlavy</h1><p class="muted">${n} kapitol od úplných základů po B2. Každá má vysvětlení, tabulky, příklady k poslechu, časté chyby a vlastní kvíz.</p></div></div>
    <div class="card"><div class="row" style="justify-content:space-between;align-items:center"><div><b>Splněné kvízy: ${done} / ${n}</b><br><small class="muted">Kapitola se počítá jako splněná od 80 %.</small></div>
      <div class="progress" style="flex:1;max-width:320px"><div class="bar"><i style="width:${done / n * 100}%"></i></div></div></div></div>
    ${GRAM_LV.map(([lv, name]) => `<h2 class="level-title"><span class="lvl">${lv}</span> ${name}</h2>
      <div class="grid">${GRAMMAR_GUIDE.map((g, i) => [g, i]).filter(([g]) => g.lv === lv).map(([g, i]) => {
        const best = S.gram[g.id];
        return `<a class="card ex-card gram-card" href="#grammar/${g.id}"><div class="emoji">${g.icon}</div><h3>${i + 1}. ${esc(g.title)}</h3><small>${esc(g.desc)}</small>
          <div class="gram-st">${best != null ? (best >= 80 ? `✅ ${best} %` : `✏️ ${best} %`) : S.gramRead[g.id] ? '👀 přečteno' : ''}</div></a>`;
      }).join('')}</div>`).join('')}
    <h2 class="level-title">🧰 Příručka a cvičení</h2>
    <details class="card"><summary>📋 Tabulka sloves (${VERB_FORMS.length})</summary>
      <div class="table-wrap"><table><tr><th>Infinitiv</th><th>Přítomný</th><th>Minulý</th><th>Perfektum</th><th>Česky</th></tr>
      ${VERB_FORMS.map(v => `<tr>${v.slice(0, 4).map(f => `<td><span class="say">${esc(f)}</span></td>`).join('')}<td>${esc(v[4])}</td></tr>`).join('')}
      </table></div></details>
    <div class="row"><a class="btn primary" href="#gram">📐 Gramatická cvičení</a><a class="btn" href="#plural">🔢 Množné číslo</a><a class="btn" href="#build">🧱 Skládání vět</a><a class="btn" href="#order">🔀 Slovosled</a><a class="btn" href="#verbs">🔁 Slovesné tvary</a><a class="btn" href="#def">🎯 Určitý tvar</a><a class="btn" href="#gender">🏷️ Člen</a></div>`;
}
function grammarQuiz(g) {
  const qs = shuffle(g.quiz.slice()).map(([q, ans, wrong, hint, explain]) => ({
    prompt: `<div class="label">${esc(g.title)}</div><div class="q">${q.includes('___') ? gapHTML(q) : esc(q)}</div><div class="muted">${esc(hint)}</div>`,
    fixed: true, options: shuffle([ans, ...wrong]), answer: ans, wrong: [], explain: esc(explain),
    sayAfter: q.includes('___') && !/[→=]/.test(q) ? q.replace('___', ans).replace(/\s*\(.*?\)\s*$/, '') : null
  }));
  const k = GRAMMAR_GUIDE.indexOf(g), next = GRAMMAR_GUIDE[k + 1];
  mcGame({ title: 'Kvíz: ' + g.title, questions: qs, again: `#grammar/${g.id}/quiz`, xpPer: 10, backTo: [`#grammar/${g.id}`, 'Zpět ke kapitole'],
    onEnd: (s, t) => { const p = Math.round(s / t * 100); S.gram[g.id] = Math.max(S.gram[g.id] || 0, p); save(); checkAch(); },
    extra: (s, t) => `<p><a class="btn" href="#grammar/${g.id}">📖 Zpět ke kapitole</a>${next && s / t >= .8 ? ` <a class="btn aur" href="#grammar/${next.id}">Další kapitola: ${esc(next.title)} →</a>` : ''}</p>` });
}

/* ---------- Výslovnost ---------- */
function renderPron() {
  app.innerHTML = `
    <div class="page-head"><div class="emoji">👄</div><div><h1>Výslovnost</h1><p class="muted">Norština se nečte, jak se píše – ale pravidla jsou jasná. Klikni na příklady.</p></div></div>
    <div class="card info"><p>🎵 Norština zní „zpěvně“, protože má melodii. Neboj se přehánět – zní to pak víc norsky!
    Hlas v aplikaci pochází z tvého prohlížeče. ${NO_VOICES.length ? '✅ Norský hlas máš.' : '⚠️ Norský hlas zatím nemáš – návod je v <a href="#profile">Profilu</a>.'}</p></div>
    <div class="grid" style="margin-top:14px">${PRON.map(p => `
      <div class="card pron-card"><div class="sym">${esc(p[0])}</div><div>${esc(p[1])}</div>
      <div class="ex">${p[2].map(e => `<button data-say="${esc(e[0])}">🔊 ${esc(e[0])}<small>${esc(e[1])}</small></button>`).join('')}</div></div>`).join('')}</div>`;
}

/* ---------- Kultura ---------- */
function renderCulture() {
  if (!S.flags.culture) { S.flags.culture = true; addXP(5); }
  app.innerHTML = `
    <div class="page-head"><div class="emoji">🏔️</div><div><h1>Norsko a Norové</h1><p class="muted">Jazyk je i kultura. Tohle tě učebnice nenaučí.</p></div></div>
    <div class="grid2" style="margin-top:0">${CULTURE.map(c => `
      <div class="card culture-card"><div class="row"><span class="emoji">${c.icon}</span><div><h3 style="margin:0">${esc(c.title)}</h3>
      <div class="no say">${esc(c.no)}</div></div></div><p>${esc(c.text)}</p></div>`).join('')}</div>
    <h3 class="section-title">Doporučené zdroje</h3>
    <div class="grid2" style="margin-top:0">${RESOURCES.map(r => `<a class="card topic-card" href="${r[1]}" target="_blank" rel="noopener"><h3>🔗 ${esc(r[0])}</h3><small>${esc(r[2])}</small></a>`).join('')}</div>`;
}

/* =========================================================
   ČTENÍ, MOJE SLOVÍČKA, SEŠIT CHYB, ČÍSLA, ZVUKY
   ========================================================= */
function questionBlocks(questions) {
  return questions.map((q, qi) => `<div class="card qblock" data-q="${qi}"><b>${qi + 1}. ${esc(q[0])}</b>
    <div class="options">${shuffle(q.slice(1)).map(o => `<button class="opt" data-o="${esc(o)}">${esc(o)}</button>`).join('')}</div></div>`).join('');
}
function bindQuestions(questions, finish) {
  let answered = 0, correct = 0;
  $$('.qblock').forEach(qb => {
    const q = questions[+qb.dataset.q];
    $$('.opt', qb).forEach(b => b.onclick = e => {
      const ok = b.dataset.o === q[1];
      $$('.opt', qb).forEach(x => { x.disabled = true; if (x.dataset.o === q[1]) x.classList.add('correct'); });
      b.classList.add('picked'); if (!ok) b.classList.add('wrong');
      answered++; if (ok) { correct++; addXP(10, e); }
      if (answered === questions.length) finish(correct);
    });
  });
}

/* ---------- Čtení ---------- */
function renderReading() {
  const card = t => {
    const r = S.reads[t.id];
    return `<a class="card topic-card read-card" href="#text/${t.id}">
      ${t.art ? `<div class="thumb">${ART[t.art]}</div>` : ''}
      <div class="row"><span class="emoji">${t.icon}</span><div><h3 style="margin:0">${esc(t.title)}</h3><div class="no-name">${esc(t.no)}</div></div></div>
      <p class="muted" style="margin:8px 0 4px">${esc(t.intro)}</p>
      <small><span class="lvl">${t.level}</span> ${t.paras.flat().length} vět${r != null ? ` · ✓ ${r}/${t.questions.length}` : ''}</small></a>`;
  };
  app.innerHTML = `
    <div class="page-head"><div class="emoji">📖</div><div><h1>Čtení</h1><p class="muted">Krátké texty v jednoduché norštině. Klikni na větu a uvidíš překlad, nebo si nech celý text přečíst nahlas.</p></div></div>
    <h3 class="section-title">🧌 Pověsti a pohádky</h3>
    <div class="grid2" style="margin-top:0">${TEXTS.filter(t => t.kind === 'legend').map(card).join('')}</div>
    <h3 class="section-title">☕ Ze života</h3>
    <div class="grid2" style="margin-top:0">${TEXTS.filter(t => t.kind === 'life').map(card).join('')}</div>
    <h3 class="section-title">📰 Pokročilejší texty (B1–B2)</h3>
    <p class="muted" style="margin-top:-6px">Články, komentáře a e-maily, jaké potkáš v norských novinách i v práci.</p>
    <div class="grid2" style="margin-top:0">${TEXTS.filter(t => t.kind === 'adv').map(card).join('')}</div>`;
}
function renderText(id) {
  const t = TEXTS.find(x => x.id === id);
  if (!t) return renderReading();
  const sents = [];
  const parasHTML = t.paras.map(p => `<p class="para">${p.map(s => {
    const i = sents.push(s) - 1;
    return `<span class="sent" data-i="${i}">${esc(s[0])}<span class="scz">${esc(s[1])}</span></span>`;
  }).join(' ')}</p>`).join('');
  let slow = false, token = 0, running = false;
  app.innerHTML = `${back('#cteni', 'Všechny texty')}
    ${t.art ? `<div class="art-wrap">${ART[t.art]}</div>` : ''}
    <div class="page-head"><div class="emoji">${t.icon}</div><div><h1>${esc(t.title)}</h1><p class="muted"><i>${esc(t.no)}</i> · úroveň <span class="lvl">${t.level}</span></p></div></div>
    <div class="row" style="margin-bottom:10px"><button class="btn primary" id="readAll">▶️ Přečíst nahlas</button>
      <button class="btn" id="slow">🐢 Pomalu: ne</button><button class="btn" id="tr">👁️ Ukázat celý překlad</button></div>
    <p class="muted"><small>Tip: nejdřív zkus číst sama. Kliknutím na větu uvidíš její překlad a uslyšíš ji.</small></p>
    <div class="card reader" id="reader">${parasHTML}</div>
    <div class="card" style="margin-top:14px"><h3 style="margin-top:0">🔑 Slovíčka z textu</h3>
      <div class="chips-wrap">${t.gloss.map(g => `<div class="interj" data-say="${esc(g[0])}"><b>${esc(g[0])}</b> – ${esc(g[1])} 🔊</div>`).join('')}</div></div>
    ${t.note ? `<p class="note">💡 ${esc(t.note)}</p>` : ''}
    <h3 class="section-title">Rozuměla jsi?</h3>
    <div id="qs">${questionBlocks(t.questions)}</div>
    <div id="dres"></div>`;
  const clean = s => s.replace(/^[A-ZÆØÅ][a-zæøå]+: /, '').replace(/[«»–]/g, ' ').replace(/😊/g, '');
  const stopAll = () => { token++; running = false; speechSynthesis.cancel(); $('#readAll').textContent = '▶️ Přečíst nahlas'; };
  function say(i, onend) {
    $$('.sent').forEach(x => x.classList.remove('speaking'));
    const el = $(`.sent[data-i="${i}"]`);
    if (!el || !('speechSynthesis' in window)) return;
    el.classList.add('speaking');
    const u = new SpeechSynthesisUtterance(clean(sents[i][0]));
    u.lang = 'nb-NO'; const v = pickVoice(); if (v) u.voice = v;
    u.rate = slow ? 0.6 : S.rate;
    u.onend = u.onerror = () => { el.classList.remove('speaking'); if (onend) onend(); };
    speechSynthesis.speak(u);
  }
  $$('.sent').forEach(el => el.onclick = () => { el.classList.toggle('show'); stopAll(); say(+el.dataset.i); });
  $('#tr').onclick = () => { const r = $('#reader'); r.classList.toggle('show-cz'); $('#tr').textContent = r.classList.contains('show-cz') ? '🙈 Skrýt překlad' : '👁️ Ukázat celý překlad'; };
  $('#slow').onclick = () => { slow = !slow; $('#slow').textContent = '🐢 Pomalu: ' + (slow ? 'ano' : 'ne'); };
  $('#readAll').onclick = () => {
    if (running) return stopAll();
    if (!('speechSynthesis' in window)) return toast('Tvůj prohlížeč neumí přehrávat řeč 😢');
    stopAll(); const my = token; running = true; $('#readAll').textContent = '⏹️ Zastavit';
    const step = i => {
      if (my !== token || !$('#reader')) return;
      if (i >= sents.length) return stopAll();
      say(i, () => later(() => step(i + 1), 300));
    };
    step(0);
  };
  bindQuestions(t.questions, correct => {
    if (S.reads[t.id] == null) addXP(15);
    S.reads[t.id] = Math.max(S.reads[t.id] || 0, correct); save(); checkAch();
    const all = correct === t.questions.length;
    if (all) confetti();
    const next = TEXTS[(TEXTS.indexOf(t) + 1) % TEXTS.length];
    $('#dres').innerHTML = `<div class="card center" style="margin-top:14px"><h3>${all ? 'Perfekt! Rozuměla jsi všemu 🤩' : `Správně ${correct} z ${t.questions.length}`}</h3>
      <p class="muted">Za přečtení textu máš bonus +15 XP (jen poprvé).</p>
      <div class="row" style="justify-content:center"><a class="btn primary" href="#text/${next.id}">➡️ Další: ${esc(next.title)}</a><a class="btn" href="#cteni">📖 Všechny texty</a></div></div>`;
  });
}

/* ---------- Moje slovíčka ---------- */
function renderMine() {
  const mine = ALL.filter(w => w.topic === 'moje'), favs = ALL.filter(w => w.topic !== 'moje' && isFav(w.id));
  const n = mine.length + favs.length;
  app.innerHTML = `${back()}
    <div class="page-head"><div class="emoji">⭐</div><div><h1>Moje slovíčka</h1><p class="muted">Přidej slova, která potkáš ve filmu, v práci nebo od kamarádů. Hvězdičkou ☆ u kteréhokoli slovíčka v lekcích si ho sem uložíš taky.</p></div></div>
    <form class="card account-form" id="addForm" style="max-width:none">
      <h3 style="margin:0">➕ Přidat slovíčko</h3>
      <div class="form-grid">
        <input class="field" id="fNo" placeholder="Norsky, např. en elg" required autocomplete="off">
        <input class="field" id="fCz" placeholder="Česky, např. los" required autocomplete="off">
        <input class="field" id="fPron" placeholder="Výslovnost (nepovinné)" autocomplete="off">
        <input class="field" id="fNote" placeholder="Poznámka (nepovinné)" autocomplete="off">
      </div>
      <div class="row"><button class="btn primary" type="submit">➕ Přidat</button><button class="btn small" type="button" id="fSay">🔊 Poslechnout</button></div>
    </form>
    ${n ? `<div class="row" style="margin:14px 0"><b>Procvičit (${n}):</b><a class="btn primary" href="#flash/mine">🃏 Kartičky</a><a class="btn" href="#quiz/mine">🎯 Kvíz</a><a class="btn" href="#write/mine">✍️ Psaní</a><a class="btn" href="#listen/mine">👂 Poslech</a></div>` : ''}
    <h3 class="section-title">Moje vlastní (${mine.length})</h3>
    ${mine.length ? `<div class="word-list">${mine.map(w => wordRow(w)).join('')}</div>` : '<p class="muted">Zatím žádná. Přidej první nahoře.</p>'}
    <h3 class="section-title">Oblíbená z lekcí (${favs.length})</h3>
    ${favs.length ? `<div class="word-list">${favs.map(w => wordRow(w, true)).join('')}</div>` : '<p class="muted">U slovíček v lekcích nebo ve slovníku klikni na ☆.</p>'}`;
  $('#addForm').onsubmit = e => {
    e.preventDefault();
    const no = $('#fNo').value.trim(), cz = $('#fCz').value.trim();
    if (!no || !cz) return;
    const dup = ALL.find(w => w.no.toLowerCase() === no.toLowerCase());
    if (dup && !confirm(`„${dup.no}“ už v aplikaci je (${dup.cz}). Přidat i tak?`)) return;
    S.custom.push({ id: 'moje:' + Date.now().toString(36), no, cz, pron: $('#fPron').value.trim(), note: $('#fNote').value.trim() });
    rebuildCustom(); save(); addXP(2); toast('⭐ Přidáno do Mých slovíček'); router();
  };
  $('#fSay').onclick = () => { const v = $('#fNo').value.trim(); if (v) speak(v); };
}

/* ---------- Sešit chyb ---------- */
function renderMistakes() {
  const list = mistakeWords();
  const fixed = Object.values(S.words).filter(w => w.bad > 0 && w.box >= 3).length;
  app.innerHTML = `${back()}
    <div class="page-head"><div class="emoji">❌</div><div><h1>Sešit chyb</h1><p class="muted">Sem se samo zapíše každé slovo, ve kterém uděláš chybu. Když ho potom několikrát po sobě zvládneš, ze sešitu zmizí.</p></div></div>
    <div class="card row" style="margin-bottom:14px;justify-content:space-between">
      <div><b style="font-size:1.4rem">${list.length}</b> slov k opravě · <b style="color:var(--green)">${fixed}</b> už opraveno 🩹</div>
      ${list.length ? `<div class="row"><a class="btn primary" href="#flash/mistakes">🃏 Kartičky</a><a class="btn" href="#quiz/mistakes">🎯 Kvíz</a><a class="btn" href="#write/mistakes">✍️ Psaní</a><a class="btn" href="#listen/mistakes">👂 Poslech</a></div>` : ''}
    </div>
    ${list.length ? `<div class="word-list">${list.map(w => wordRow(w, true).replace('<div class="wtxt">', `<div class="wtxt"><span class="badbadge">❌ ${S.words[w.id].bad}×</span>`)).join('')}</div>`
      : '<div class="card center"><h3>Sešit je prázdný 🎉</h3><p class="muted">Buď zatím nemáš žádné chyby, nebo jsi všechny opravila. Bra jobba!</p></div>'}`;
}

/* ---------- Čísla, ceny, hodiny, data ---------- */
const NO_ONES = ['null', 'en', 'to', 'tre', 'fire', 'fem', 'seks', 'sju', 'åtte', 'ni', 'ti', 'elleve', 'tolv', 'tretten', 'fjorten', 'femten', 'seksten', 'sytten', 'atten', 'nitten'];
const NO_TENS = ['', '', 'tjue', 'tretti', 'førti', 'femti', 'seksti', 'sytti', 'åtti', 'nitti'];
function noNum(n) {
  if (n < 20) return NO_ONES[n];
  if (n < 100) return NO_TENS[n / 10 | 0] + (n % 10 ? NO_ONES[n % 10] : '');
  if (n < 1000) { const h = n / 100 | 0, r = n % 100; return (h === 1 ? 'hundre' : NO_ONES[h] + ' hundre') + (r ? ' og ' + noNum(r) : ''); }
  const k = n / 1000 | 0, r = n % 1000;
  return (k === 1 ? 'tusen' : noNum(k) + ' tusen') + (r ? (r < 100 ? ' og ' : ' ') + noNum(r) : '');
}
const hourWord = h => (h === 1 ? 'ett' : noNum(h));
function noTime(h, m) {
  const n = h % 12 + 1;
  return {
    0: 'klokka ' + hourWord(h), 5: 'fem over ' + hourWord(h), 10: 'ti over ' + hourWord(h), 15: 'kvart over ' + hourWord(h),
    20: 'ti på halv ' + hourWord(n), 25: 'fem på halv ' + hourWord(n), 30: 'halv ' + hourWord(n), 35: 'fem over halv ' + hourWord(n),
    40: 'ti over halv ' + hourWord(n), 45: 'kvart på ' + hourWord(n), 50: 'ti på ' + hourWord(n), 55: 'fem på ' + hourWord(n)
  }[m];
}
const NO_ORD = ['første', 'andre', 'tredje', 'fjerde', 'femte', 'sjette', 'sjuende', 'åttende', 'niende', 'tiende', 'ellevte', 'tolvte', 'trettende', 'fjortende', 'femtende', 'sekstende', 'syttende', 'attende', 'nittende', 'tjuende'];
const noOrd = d => (d <= 20 ? NO_ORD[d - 1] : d < 30 ? 'tjue' + NO_ORD[d - 21] : d === 30 ? 'trettiende' : 'tretti' + NO_ORD[d - 31]);
const NO_MONTHS = ['januar', 'februar', 'mars', 'april', 'mai', 'juni', 'juli', 'august', 'september', 'oktober', 'november', 'desember'];
const CZ_MONTHS = ['ledna', 'února', 'března', 'dubna', 'května', 'června', 'července', 'srpna', 'září', 'října', 'listopadu', 'prosince'];
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const swapDigits = n => +String(n).replace(/(\d)(\d)$/, '$2$1');
const wrapH = h => ((h - 1 + 12) % 12) + 1;
const NUM_MODES = {
  n1: { icon: '1️⃣', name: 'Čísla 0–100', desc: 'tretten × tretti, førtito, sytti…', gen: () => rnd(0, 100),
    show: v => String(v), say: v => noNum(v), near: v => [swapDigits(v), v + 10, v - 10, v + 1, v - 1].filter(x => x >= 0 && x <= 100) },
  n2: { icon: '🔢', name: 'Velká čísla a roky', desc: 'hundre og…, tusen, to tusen og tjuefem', gen: () => [rnd(101, 999), rnd(1001, 9999), rnd(1950, 2030)][rnd(0, 2)],
    show: v => v.toLocaleString('cs'), say: v => noNum(v), near: v => [swapDigits(v), v + 100, v - 100, v + 10, v + 1000].filter(x => x > 100 && x < 10000) },
  kr: { icon: '💰', name: 'Ceny v korunách', desc: 'Kolik to stojí? Pozor na podobná čísla.', gen: () => rnd(12, 499),
    show: v => v + ' kr', say: v => noNum(v) + ' kroner', near: v => [swapDigits(v), v + 10, v - 10, v + 100, v + 1].filter(x => x > 0) },
  tid: { icon: '🕒', name: 'Kolik je hodin?', desc: 'halv fire = 3:30! Kvart over, ti på halv…', gen: () => ({ h: rnd(1, 12), m: 5 * rnd(0, 11) }),
    show: v => `${v.h}:${String(v.m).padStart(2, '0')}`, say: v => noTime(v.h, v.m),
    near: v => [{ h: wrapH(v.h + 1), m: v.m }, { h: wrapH(v.h - 1), m: v.m }, { h: v.h, m: (v.m + 30) % 60 }, { h: v.h, m: (v.m + 10) % 60 }, { h: v.h, m: (v.m + 50) % 60 }] },
  dato: { icon: '📅', name: 'Data', desc: 'den sjuende desember, den tjueførste mai…', gen: () => ({ d: rnd(1, 31), mo: rnd(0, 11) }),
    show: v => `${v.d}. ${CZ_MONTHS[v.mo]}`, say: v => `den ${noOrd(v.d)} ${NO_MONTHS[v.mo]}`,
    near: v => [{ d: v.d, mo: (v.mo + 1) % 12 }, { d: v.d % 31 + 1, mo: v.mo }, { d: (v.d + 9) % 31 + 1, mo: v.mo }, { d: v.d, mo: (v.mo + 11) % 12 }] }
};
function renderNumbers(mode) {
  const M = NUM_MODES[mode];
  if (!M) {
    const ex = [[3, 0], [3, 15], [3, 20], [3, 30], [3, 35], [3, 45], [3, 55]];
    app.innerHTML = `${back()}
      <div class="page-head"><div class="emoji">🔢</div><div><h1>Čísla a čas</h1><p class="muted">Ceny, hodiny a data uslyšíš v Norsku každý den. Poslouchej a vyber správně.</p></div></div>
      <div class="grid">${Object.entries(NUM_MODES).map(([k, m]) => `<a class="card ex-card" href="#tall/${k}"><div class="emoji">${m.icon}</div><h3>${m.name}</h3><small>${m.desc}</small></a>`).join('')}</div>
      <div class="grid2">
        <div class="card"><h3 style="margin-top:0">🕒 Jak Norové říkají čas</h3>
          <div class="table-wrap"><table>${ex.map(([h, m]) => `<tr><td><b>${h}:${String(m).padStart(2, '0')}</b></td><td><span class="say">${noTime(h, m)}</span></td></tr>`).join('')}</table></div>
          <small>Od :20 do :40 se počítá od <b>půl další hodiny</b>: ti på halv fire = 10 minut před půl čtvrté = 3:20.</small></div>
        <div class="card"><h3 style="margin-top:0">🔢 Čísla v kostce</h3>
          <p style="margin:0">Desítky jdou <b>před</b> jednotkami, jako v češtině: <span class="say">tjuefem</span> (25), <span class="say">førtito</span> (42).</p>
          <p>Pozor na <span class="say">tretten</span> (13) × <span class="say">tretti</span> (30), <span class="say">sytten</span> (17) × <span class="say">sytti</span> (70).</p>
          <p style="margin:0">Mezi stovky a zbytek patří <b>og</b>: <span class="say">to hundre og femti</span> (250). Rok 2025 = <span class="say">to tusen og tjuefem</span>.</p></div>
      </div>`;
    return;
  }
  const qs = Array.from({ length: 10 }, () => {
    const v = M.gen(), ans = M.show(v), seen = new Set([ans]), others = [];
    for (const x of [...shuffle(M.near(v)), ...Array.from({ length: 20 }, M.gen)]) {
      const s = M.show(x); if (!seen.has(s)) { seen.add(s); others.push(x); }
      if (others.length >= 3) break;
    }
    const said = M.say(v);
    if (Math.random() < .7) return {
      prompt: `<div class="label">Poslechni si a vyber</div>
        <div class="row" style="justify-content:center;margin:14px 0"><button class="play big" data-say="${esc(said)}">🔊</button>
        <button class="play" data-say="${esc(said)}" data-rate="0.55" title="Pomalu">🐢</button></div>`,
      answer: ans, wrong: others.map(M.show), explain: '🗣️ ' + esc(said),
      onShow: () => later(() => speak(said), 300)
    };
    return { prompt: `<div class="label">Jak se to řekne norsky?</div><div class="q">${esc(ans)}</div>`, answer: said, wrong: others.map(M.say), sayAfter: said };
  });
  mcGame({ title: M.name, questions: qs, again: '#tall/' + mode, xpPer: 10,
    onEnd: (s, t) => { if (s === t) { S.flags.numPerfect = true; checkAch(); } } });
}

/* ---------- Těžké zvuky ---------- */
function renderSounds(arg) {
  if (arg === 'test') {
    const qs = Array.from({ length: 10 }, () => {
      const g = SOUND_PAIRS[rnd(0, SOUND_PAIRS.length - 1)], pair = g.pairs[rnd(0, g.pairs.length - 1)], w = pair[rnd(0, 1)];
      const label = x => `${x[0]} – ${x[1]}`;
      return {
        prompt: `<div class="label">Které slovo slyšíš? <small>(${esc(g.title)})</small></div>
          <div class="row" style="justify-content:center;margin:14px 0"><button class="play big" data-say="${esc(w[0])}">🔊</button>
          <button class="play" data-say="${esc(w[0])}" data-rate="0.55" title="Pomalu">🐢</button></div>`,
        fixed: true, options: shuffle(pair.map(label)), answer: label(w), wrong: [], explain: esc(g.tip),
        onShow: () => later(() => speak(w[0], 0.8), 300)
      };
    });
    mcGame({ title: 'Těžké zvuky', questions: qs, again: '#lyder/test', xpPer: 8,
      onEnd: (s, t) => { if (s === t) { S.flags.soundPerfect = true; checkAch(); } } });
    if (!NO_VOICES.length) $('#fb').innerHTML = '<small>⚠️ Bez norského hlasu tohle cvičení nefunguje dobře. Návod je v <a href="#profile">Profilu</a>.</small>';
    return;
  }
  app.innerHTML = `${back()}
    <div class="page-head"><div class="emoji">🎧</div><div><h1>Těžké zvuky</h1><p class="muted">Dvojice slov, která se liší jen jedním zvukem. Nejdřív si je poslechni, pak zkus test, jestli je rozeznáš.</p></div></div>
    <a class="btn primary" href="#lyder/test" style="margin-bottom:14px">▶️ Spustit test (10 otázek)</a>
    <div class="grid2" style="margin-top:0">${SOUND_PAIRS.map(g => `<div class="card"><h3 style="margin:0 0 4px">${esc(g.title)}</h3><p class="muted" style="margin:0 0 10px">${esc(g.tip)}</p>
      ${g.pairs.map(p => `<div class="pair">${p.map(w => `<button class="interj" data-say="${esc(w[0])}" data-rate="0.8"><b>${esc(w[0])}</b> – ${esc(w[1])} 🔊</button>`).join('<span class="vs">×</span>')}</div>`).join('')}</div>`).join('')}</div>
    <p class="muted"><small>Hlas z prohlížeče není dokonalý: nejlépe zní hlasy v Edge nebo v Androidu. Norská melodie slov (tonémy) se tu trénovat nedá.</small></p>`;
}

/* =========================================================
   POSLECH BEZ RUKOU, ROZHOVORY, PŘEKLAD VĚT, GRAMATIKA, ZKOUŠKA
   ========================================================= */
const czVoice = () => ('speechSynthesis' in window ? speechSynthesis.getVoices().find(v => /^cs/i.test(v.lang)) : null);
function speakP(text, lang = 'nb-NO', rate) {
  return new Promise(res => {
    if (!('speechSynthesis' in window)) return res();
    const u = new SpeechSynthesisUtterance(ttsClean(text));
    u.lang = lang; u.rate = rate || S.rate;
    const v = lang === 'nb-NO' ? pickVoice() : czVoice(); if (v) u.voice = v;
    let done = false; const fin = () => { if (!done) { done = true; res(); } };
    u.onend = u.onerror = fin; setTimeout(fin, 4000 + text.length * 180);
    speechSynthesis.speak(u);
  });
}
const wait = ms => new Promise(r => later(r, ms));

/* ---------- Poslech bez rukou ---------- */
function renderHandsfree() {
  const st = S.hf || (S.hf = { dir: 'no', pause: 3, rep: true, n: 20 });
  app.innerHTML = `${back()}
    <div class="page-head"><div class="emoji">🎧</div><div><h1>Poslech bez rukou</h1><p class="muted">Pusť si to do sluchátek cestou, při vaření nebo na procházce. Aplikace řekne slovo norsky, nechá ti chvilku na odpověď a pak řekne překlad.</p></div></div>
    <div class="card hf-set">
      <label>Co poslouchat: ${selectHTML().replace('id="sel"', 'id="hfSel"')}</label>
      <label>Směr: <select id="hfDir"><option value="no">norsky → česky</option><option value="cz">česky → norsky</option></select></label>
      <label>Pauza na přemýšlení: <select id="hfPause">${[2, 3, 5, 8].map(s => `<option value="${s}">${s} s</option>`).join('')}</select></label>
      <label>Počet slov: <select id="hfN">${[10, 20, 50, 100].map(s => `<option value="${s}">${s}</option>`).join('')}</select></label>
      <label><input type="checkbox" id="hfRep"> Norštinu zopakovat pomalu</label>
    </div>
    <div class="card hf-card" id="hf">
      <div class="hf-no" id="hfNo">🎧</div><div class="hf-cz" id="hfCz">Nastav si poslech a zmáčkni Start.</div>
      <div class="bar" style="margin:14px 0 6px"><i id="hfBar" style="width:0"></i></div><small class="muted" id="hfCnt"></small>
      <div class="row" style="justify-content:center;margin-top:12px"><button class="btn primary" id="hfGo">▶️ Start</button><button class="btn" id="hfSkip" disabled>⏭️ Další</button></div>
    </div>
    <p class="muted"><small>💡 Obrazovka zůstane rozsvícená, aby poslech nepřestal. ${czVoice() ? '' : '⚠️ Nemáš český hlas, překlad nemusí znít dobře. Zvol raději směr „česky → norsky“ nebo jen sleduj text.'}</small></p>`;
  $('#hfSel').value = S.sel; $('#hfDir').value = st.dir; $('#hfPause').value = st.pause; $('#hfN').value = st.n; $('#hfRep').checked = st.rep;
  const store = () => { st.dir = $('#hfDir').value; st.pause = +$('#hfPause').value; st.n = +$('#hfN').value; st.rep = $('#hfRep').checked; S.sel = $('#hfSel').value; save(); };
  $$('.hf-set select, .hf-set input').forEach(el => el.onchange = store);
  let running = false, paused = false, skip = false, lock = null, heard = 0;
  const alive = () => $('#hf') && running;
  const pauseWait = async () => { while (paused && alive()) await wait(250); };
  const nap = async ms => { const end = Date.now() + ms; while (Date.now() < end && alive() && !skip) await wait(100); };
  async function run() {
    const items = sample(getPool($('#hfSel').value), st.n);
    try { lock = await navigator.wakeLock?.request('screen'); } catch { lock = null; }
    addEventListener('hashchange', () => { try { lock && lock.release(); } catch { /* nic */ } }, { once: true });
    for (let i = 0; i < items.length && alive(); i++) {
      await pauseWait(); skip = false;
      const w = items[i];
      $('#hfBar').style.width = (i / items.length * 100) + '%'; $('#hfCnt').textContent = `${i + 1} / ${items.length}`;
      const first = st.dir === 'no' ? w.no : w.cz;
      $('#hfNo').textContent = first; $('#hfCz').textContent = '…'; $('#hfCz').classList.add('wait');
      if (st.dir === 'no') { await speakP(w.no); if (st.rep && !skip) { await nap(700); await speakP(w.no, 'nb-NO', 0.6); } }
      else await speakP(w.cz, 'cs-CZ', 1);
      await nap(st.pause * 1000); if (!alive()) break;
      const second = st.dir === 'no' ? w.cz : w.no;
      $('#hfCz').textContent = second; $('#hfCz').classList.remove('wait');
      if (!skip) {
        if (st.dir === 'no') await speakP(w.cz, 'cs-CZ', 1);
        else { await speakP(w.no); if (st.rep && !skip) { await nap(700); await speakP(w.no, 'nb-NO', 0.6); } }
      }
      heard++; await nap(1300);
    }
    if ($('#hf')) {
      $('#hfBar').style.width = '100%';
      if (heard) { addXP(heard); S.flags.hf = (S.flags.hf || 0) + heard; save(); checkAch(); }
      $('#hfNo').textContent = '🎉'; $('#hfCz').classList.remove('wait');
      $('#hfCz').textContent = heard ? `Hotovo! Slyšela jsi ${heard} slov (+${heard} XP).` : 'Zastaveno.';
      $('#hfGo').textContent = '▶️ Znovu'; $('#hfSkip').disabled = true;
    }
    running = false; paused = false; heard = 0;
    try { lock && lock.release(); } catch { /* nic */ }
  }
  $('#hfGo').onclick = () => {
    if (!running) { running = true; $('#hfGo').textContent = '⏸️ Pauza'; $('#hfSkip').disabled = false; run(); return; }
    paused = !paused; $('#hfGo').textContent = paused ? '▶️ Pokračovat' : '⏸️ Pauza';
    if (paused) speechSynthesis.cancel();
  };
  $('#hfSkip').onclick = () => { skip = true; speechSynthesis.cancel(); };
}

/* ---------- Rozhovory na výběr ---------- */
function renderRoleplays() {
  app.innerHTML = `${back('#dialogs', 'Dialogy')}
    <div class="page-head"><div class="emoji">💬</div><div><h1>Rozhovory</h1><p class="muted">Tentokrát mluvíš ty. Nor ti něco řekne a ty vybereš odpověď. Podle toho, co zvolíš, pokračuje rozhovor dál.</p></div></div>
    <div class="grid2" style="margin-top:0">${ROLEPLAYS.map(r => `
      <a class="card topic-card" href="#rozhovor/${r.id}"><div class="row"><span class="emoji">${r.icon}</span><div>
        <h3 style="margin:0">${esc(r.title)}</h3><div class="no-name">${esc(r.no)}</div></div></div>
        <p class="muted" style="margin:8px 0 4px">${esc(r.setting)}</p>
        <small><span class="lvl">${r.level}</span>${S.roles[r.id] != null ? ` · ✓ napoprvé správně ${S.roles[r.id]} %` : ''}</small></a>`).join('')}</div>`;
}
function renderRoleplay(id) {
  const r = ROLEPLAYS.find(x => x.id === id);
  if (!r) return renderRoleplays();
  let first = 0, total = 0, missed = false;
  app.innerHTML = `${back('#rozhovory', 'Všechny rozhovory')}
    <div class="page-head"><div class="emoji">${r.icon}</div><div><h1>${esc(r.title)}</h1><p class="muted"><i>${esc(r.no)}</i> · ${esc(r.setting)}</p></div></div>
    <div class="row" style="margin-bottom:10px"><button class="btn" id="hint">👁️ Česky: ne</button><button class="btn" id="restart">🔁 Začít znovu</button></div>
    <div class="dialog hide-cz" id="chat"></div>
    <div id="choices"></div><div class="feedback" id="rfb"></div><div id="rres"></div>`;
  const chat = $('#chat');
  chat.onclick = e => { const l = e.target.closest('.line'); if (l && !e.target.closest('[data-say]')) l.classList.toggle('show'); };
  const add = (who, no, cz, right) => {
    chat.insertAdjacentHTML('beforeend', `<div class="line ${right ? 'right' : ''}"><div class="who">${esc(who)}</div>
      <div class="bubble2"><div class="lno">${esc(no)} <button class="mini" data-say="${esc(no)}" title="Přehrát">🔊</button></div><div class="lcz">${esc(cz)}</div></div></div>`);
  };
  const showCz = () => !chat.classList.contains('hide-cz');
  function step(key) {
    const n = r.nodes[key];
    add(r.who, n.npc[0], n.npc[1]); speak(n.npc[0]);
    if (n.end) return finish();
    missed = false; $('#rfb').textContent = ''; $('#rfb').className = 'feedback';
    $('#choices').innerHTML = `<div class="label center muted" style="margin:6px 0">Co odpovíš?</div><div class="options">${shuffle(n.opts).map(o =>
      `<button class="opt" data-o="${esc(o[0])}">${esc(o[0])}<small class="ocz" ${showCz() ? '' : 'hidden'}>${esc(o[1])}</small></button>`).join('')}</div>`;
    $$('#choices .opt').forEach(b => b.onclick = e => {
      const o = n.opts.find(x => x[0] === b.dataset.o);
      if (!o[2]) {
        b.classList.add('wrong'); b.disabled = true; missed = true;
        $('#rfb').className = 'feedback bad'; $('#rfb').innerHTML = '🤔 ' + esc(o[3] || 'Tohle se sem nehodí.');
        return;
      }
      total++; if (!missed) { first++; addXP(5, e); }
      $('#choices').innerHTML = ''; $('#rfb').textContent = '';
      add('Ty', o[0], o[1], true); speak(o[0]);
      chat.lastElementChild.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      later(() => { step(o[2]); chat.lastElementChild.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }, 900 + o[0].length * 55);
    });
  }
  function finish() {
    const pct = total ? Math.round(first / total * 100) : 100;
    S.roles[r.id] = Math.max(S.roles[r.id] || 0, pct); save(); checkAch();
    if (pct === 100) confetti();
    const next = ROLEPLAYS[(ROLEPLAYS.indexOf(r) + 1) % ROLEPLAYS.length];
    $('#choices').innerHTML = '';
    $('#rres').innerHTML = `<div class="card center" style="margin-top:14px"><h3>${pct === 100 ? 'Perfektní rozhovor! 🤩' : 'Rozhovor zvládnutý! 👏'}</h3>
      <p class="muted">Napoprvé správně ${first} z ${total} odpovědí. Zkus to znovu a vyber jiné odpovědi, rozhovor se může vyvinout jinak.</p>
      <div class="row" style="justify-content:center"><button class="btn" id="again2">🔁 Znovu</button><a class="btn primary" href="#rozhovor/${next.id}">➡️ ${esc(next.title)}</a></div></div>`;
    $('#again2').onclick = () => router();
  }
  $('#hint').onclick = () => {
    chat.classList.toggle('hide-cz'); $('#hint').textContent = '👁️ Česky: ' + (showCz() ? 'ano' : 'ne');
    $$('.ocz').forEach(x => { x.hidden = !showCz(); });
  };
  $('#restart').onclick = () => router();
  step('start');
}

/* ---------- Překlad vět ---------- */
function sentencePool() {
  const seen = new Set(), out = [];
  const push = (no, cz, alts, id) => { const k = norm(no); if (seen.has(k) || no.includes('…')) return; seen.add(k); out.push({ no, cz, alts, id }); };
  SENTENCES.forEach(([no, cz]) => push(no, cz, [no]));
  ALL.filter(w => isSentence(w) && w.topic !== 'moje').forEach(w => {
    const vs = w.no.split('/').map(s => s.trim()).filter(Boolean);
    if (!/[.?!]$/.test(vs[0]) || vs[0].split(' ').length < 2) return;
    push(vs[0], w.cz, [...vs, ...(w.spoken ? w.spoken.split('/').map(s => s.trim()) : [])], w.id);
  });
  return out;
}
function checkSentence(input, alts) {
  const ni = norm(input); if (!ni) return 'bad';
  const cs = alts.map(norm);
  if (cs.includes(ni)) return 'ok';
  if (cs.some(c => lev(c, ni) <= Math.max(1, Math.floor(c.length / 12)))) return 'close';
  const bag = s => s.split(' ').sort().join(' ');
  if (cs.some(c => bag(c) === bag(ni))) return 'order';
  return 'bad';
}
function renderTranslate() {
  const items = sample(sentencePool(), 8);
  let i = 0, score = 0, xp = 0, answered = false, hints = 0;
  app.innerHTML = `<div class="game">${back()}
    <div class="game-top"><div class="progress"><div class="bar"><i id="pb"></i></div><small id="cnt"></small></div></div>
    <div class="card prompt"><div class="label">Přelož do norštiny</div><div class="q" id="q"></div>
      <small class="muted">Velká písmena ani tečku řešit nemusíš. aa = å, oe = ø, ae = æ. Věta jde často přeložit víc způsoby a aplikace zná jen některé, takže porovnej svou verzi se správnou.</small></div>
    <div class="spacer"></div>
    <input type="text" class="answer-input" id="inp" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="napiš celou větu norsky…">
    <div class="keys">${['æ', 'ø', 'å'].map(k => `<button data-k="${k}">${k}</button>`).join('')}</div>
    <div class="row" style="justify-content:center"><button class="btn" id="hint">💡 Další slovo</button><button class="btn primary" id="go">Zkontrolovat ↵</button></div>
    <div class="feedback" id="fb"></div></div>`;
  const inp = $('#inp');
  $$('.keys button').forEach(b => b.onclick = () => {
    const s = inp.selectionStart, e = inp.selectionEnd;
    inp.value = inp.value.slice(0, s) + b.dataset.k + inp.value.slice(e); inp.focus(); inp.setSelectionRange(s + 1, s + 1);
  });
  function show() {
    if (i >= items.length) return showResult({ score, total: items.length, xp, again: '#preklad' });
    const it = items[i]; answered = false; hints = 0;
    $('#q').textContent = it.cz; inp.value = ''; inp.className = 'answer-input'; inp.disabled = false; inp.focus();
    $('#fb').innerHTML = ''; $('#fb').className = 'feedback'; $('#go').textContent = 'Zkontrolovat ↵';
    $('#pb').style.width = (i / items.length * 100) + '%'; $('#cnt').textContent = `Překlad vět · ${i + 1} / ${items.length}`;
  }
  $('#hint').onclick = () => {
    if (answered) return;
    const words = items[i].no.split(' '); hints = Math.min(words.length, hints + 1);
    $('#fb').className = 'feedback close'; $('#fb').textContent = 'Začátek: ' + words.slice(0, hints).join(' ') + ' …';
  };
  function check(e) {
    if (answered) { i++; return show(); }
    const it = items[i], r = checkSentence(inp.value, it.alts);
    answered = true; inp.disabled = true;
    const target = new Set(norm(it.no).split(' '));
    const mine = inp.value.trim().split(/\s+/).filter(Boolean);
    const mineN = new Set(mine.map(norm));
    const yours = mine.map(w => target.has(norm(w)) ? esc(w) : `<span class="wrongw">${esc(w)}</span>`).join(' ');
    const right = it.no.split(' ').map(w => mineN.has(norm(w)) ? esc(w) : `<b class="missw">${esc(w)}</b>`).join(' ');
    if (r === 'ok' || r === 'close') {
      score++; const g = Math.max(4, (r === 'ok' ? 15 : 10) - hints * 3); xp += g; addXP(g, e);
      S.flags.transl = (S.flags.transl || 0) + 1; save(); checkAch();
      inp.className = 'answer-input ok'; $('#fb').className = 'feedback ' + (r === 'ok' ? 'ok' : 'close');
      $('#fb').innerHTML = (r === 'ok' ? 'Riktig! ✅' : 'Skoro! Malý překlep 😉') + `<br><b>${esc(it.no)}</b>`;
    } else {
      inp.className = 'answer-input bad'; $('#fb').className = 'feedback bad';
      $('#fb').innerHTML = (r === 'order' ? '🔀 Slova máš správně, jen <b>pořadí</b> ne. Pamatuj: sloveso je na 2. místě (V2).<br>' : '')
        + (mine.length ? `<small>Tvoje: ${yours}</small><br>` : '') + `Správně: ${right}`;
    }
    if (it.id) markWord(it.id, r === 'ok' || r === 'close');
    speak(it.no); $('#go').textContent = 'Další →'; $('#go').focus();
  }
  $('#go').onclick = check;
  inp.onkeydown = e => { if (e.key === 'Enter') check(e); };
  keyHandler = e => { if (e.key === 'Enter' && answered) { e.preventDefault(); check(e); } };
  show();
}

/* ---------- Gramatická cvičení ---------- */
const gapHTML = s => esc(s).replace('___', '<span class="gap">___</span>');
function genPrep(q) {
  return { q: gapHTML(q[0]), hint: q[2], answer: q[1], options: shuffle([q[1], ...sample(PREPS.filter(p => p !== q[1] && !(q[4] || []).includes(p)), 3)]),
    alsoOk: q[4], explain: q[3], full: q[0].replace('___', q[1]) };
}
function genAdj() {
  const nn = ADJ_NOUNS[rnd(0, ADJ_NOUNS.length - 1)], A = ADJ[nn[5][rnd(0, nn[5].length - 1)]];
  const [art, noun, pl, def, cz] = nn, kind = ['ind', 'ind', 'pl', 'def'][rnd(0, 3)];
  let phrase, ans, explain;
  if (kind === 'ind') {
    phrase = `${art} ___ ${noun}`; ans = art === 'et' ? A[1] : A[0];
    explain = art === 'et' ? (A[1] === A[0] ? `Rod et dostává -t, ale ${A[0]} ho nemá (-ig, -sk zůstávají).` : 'Rod et: přídavné jméno dostane -t.') : 'Rod en/ei: základní tvar.';
  } else if (kind === 'pl') { phrase = `to ___ ${pl}`; ans = A[2]; explain = 'Množné číslo: přídavné jméno končí na -e.'; }
  else { phrase = `${art === 'et' ? 'det' : 'den'} ___ ${def}`; ans = A[2]; explain = `Určitý tvar: ${art === 'et' ? 'det' : 'den'} + tvar na -e + podstatné jméno s koncovkou.`; }
  return { q: gapHTML(phrase), hint: `${A[3]} · ${cz}`, answer: ans, options: shuffle([...new Set(A.slice(0, 3))]), explain, full: phrase.replace('___', ans) };
}
function genPron(q) {
  return { q: gapHTML(q[0]), hint: q[3], answer: q[1], options: shuffle([q[1], ...q[2]]), alsoOk: q[5], explain: q[4], full: q[0].replace('___', q[1]) };
}
const GRAM_MODES = {
  prep: { icon: '📍', name: 'Předložky', desc: 'i, på, til, med… Kdy které?', make: () => sample(PREP_Q, 10).map(genPrep) },
  adj: { icon: '🎨', name: 'Přídavná jména', desc: 'en stor bil · et stort hus · store biler', make: () => Array.from({ length: 10 }, genAdj) },
  pron: { icon: '👤', name: 'Zájmena', desc: 'jeg/meg, min/mitt/mine, sin × hennes', make: () => sample(PRON_Q, 10).map(genPron) }
};
function renderGram(mode) {
  const M = GRAM_MODES[mode];
  if (!M) {
    app.innerHTML = `${back()}
      <div class="page-head"><div class="emoji">📐</div><div><h1>Gramatická cvičení</h1><p class="muted">Tři věci, ve kterých Češi v norštině chybují nejčastěji.</p></div></div>
      <div class="grid">${Object.entries(GRAM_MODES).map(([k, m]) => `<a class="card ex-card" href="#gram/${k}"><div class="emoji">${m.icon}</div><h3>${m.name}</h3><small>${m.desc}</small></a>`).join('')}</div>
      <div class="grid2">
        <div class="card"><h3 style="margin-top:0">📍 Předložky v kostce</h3><ul style="margin:0;padding-left:18px">
          <li><b>i</b>: města a země, uvnitř, měsíce, doba trvání (i Oslo, i mai, i to år)</li>
          <li><b>på</b>: povrch, místa jako kavárna/škola/práce, dny (på bordet, på kafé, på mandag)</li>
          <li><b>til</b>: kam (til Bergen) · <b>fra</b>: odkud · <b>med</b>: s, dopravním prostředkem</li></ul></div>
        <div class="card"><h3 style="margin-top:0">🎨 Přídavná jména v kostce</h3>
          <div class="table-wrap"><table><tr><th>en/ei</th><th>et</th><th>množné / určité</th></tr>
          <tr><td><span class="say">en stor bil</span></td><td><span class="say">et stort hus</span></td><td><span class="say">store biler</span></td></tr>
          <tr><td><span class="say">ei ny bok</span></td><td><span class="say">et nytt eple</span></td><td><span class="say">den nye boka</span></td></tr></table></div>
          <small>Výjimky: -ig a -sk nemají -t (et billig hus, et norsk ord).</small></div>
      </div>`;
    return;
  }
  const qs = M.make().map(g => ({
    prompt: `<div class="label">${M.name}</div><div class="q">${g.q}</div><div class="muted">${esc(g.hint)}</div>`,
    fixed: true, options: g.options, answer: g.answer, wrong: [], alsoOk: g.alsoOk, explain: esc(g.explain), sayAfter: g.full
  }));
  mcGame({ title: M.name, questions: qs, again: '#gram/' + mode, xpPer: 10,
    onEnd: (s, t) => { if (s === t) { S.flags.gramPerfect = true; checkAch(); } } });
}

/* ---------- Závěrečné testy A1–B2 ---------- */
const EXAM_LEVELS = ['A1', 'A2', 'B1', 'B2'];
function examLv(x) { return x.lv || 'A2'; }
function examWordPool(lv) {
  if (lv === 'A1') { const ids = new Set(PLAN.slice(0, 6).flatMap(w => w[1])); return ALL.filter(w => ids.has(w.topic) && !isSentence(w)); }
  if (lv === 'A2') return ALL.filter(w => !topicById[w.topic]?.level && w.topic !== 'moje' && !isSentence(w));
  return ALL.filter(w => topicById[w.topic]?.level === lv && !PHRASE_TOPICS.has(w.topic));
}
function genGap(g) {
  return { q: gapHTML(g[0]), answer: g[1], options: shuffle(g.slice(1, 5)), explain: g[5], full: g[0].replace('___', g[1]) };
}
function genIdiom(lv) {
  const pool = ALL.filter(w => topicById[w.topic]?.level === lv && PHRASE_TOPICS.has(w.topic));
  const w = pool[rnd(0, pool.length - 1)];
  const wrong = shuffle(pool.filter(x => x.cz !== w.cz)).slice(0, 3).map(x => x.cz);
  return { q: `Co znamená: <i>${esc(w.no)}</i>`, answer: w.cz, options: shuffle([w.cz, ...wrong]), explain: w.note };
}
function renderExam(lvArg, mode) {
  const lv = lvArg === 'start' ? 'A2' : lvArg;
  const E = LEVEL_EXAMS[lv];
  if (!E) {
    const best = l => Math.max(-1, ...(S.exams || []).filter(x => examLv(x) === l).map(x => x.p));
    app.innerHTML = `${back()}
      <div class="page-head"><div class="emoji">🎓</div><div><h1>Závěrečné testy</h1><p class="muted">Na konci každé úrovně si ověř, jestli ji máš opravdu zvládnutou.</p></div></div>
      <div class="card info"><h3 style="margin-top:0">Jak vypadá oficiální zkouška</h3>
        <p style="margin:0">Testy kopírují stavbu oficiální zkoušky <b>Norskprøven A1–B2</b>, kterou pořádá norské ministerstvo školství (HK-dir).
        Ta má čtyři části: <b>čtení</b>, <b>poslech</b>, <b>psaní</b> a <b>ústní část</b>, kterou skládáš ve dvojici s dalším uchazečem.
        U skutečné zkoušky se nepropadá: dostaneš úroveň, kterou jsi zvládla. V poslechu se nahrávky do B1 pouštějí dvakrát, na B2 jen jednou, a tak to funguje i tady.</p>
        <p class="muted" style="margin:8px 0 0"><small>Pro práci a trvalý pobyt se obvykle chce A2–B1, pro občanství ústní B1, pro studium na univerzitě B2. Aktuální podmínky vždy ověř na udi.no nebo hkdir.no.</small></p></div>
      <div class="grid2">${EXAM_LEVELS.map(l => { const b = best(l); return `
        <a class="card topic-card" href="#zkouska/${l}"><div class="row"><span class="lvl" style="font-size:1rem">${l}</span><h3 style="margin:0">${LEVEL_EXAMS[l].name}</h3></div>
          <p class="muted" style="margin:8px 0 4px">${LEVEL_EXAMS[l].time} minut · psaní ${LEVEL_EXAMS[l].writeLen}</p>
          <small>${b < 0 ? 'Zatím nesplněno' : b >= 80 ? `✅ Splněno (${b} %)` : `Nejlepší výsledek ${b} %`}</small></a>`; }).join('')}</div>`;
    return;
  }
  if (mode !== 'start') {
    const hist = (S.exams || []).filter(x => examLv(x) === lv).slice(-5).reverse();
    app.innerHTML = `${back('#zkouska', 'Závěrečné testy')}
      <div class="page-head"><div class="emoji">📝</div><div><h1>${E.name}</h1><p class="muted">Cvičný test podle stavby oficiální zkoušky Norskprøven. Výsledek je jen orientační.</p></div></div>
      <div class="card info"><h3 style="margin-top:0">Jak to probíhá</h3><ol style="margin:0;padding-left:18px">
        <li><b>Čtení</b>: 2 texty, 6 otázek</li>
        <li><b>Poslech</b>: 3 nahrávky, 6 otázek. Každou si pustíš ${E.plays === 1 ? '<b>jen jednou</b>, jako na B2 u skutečné zkoušky' : 'nejvýš dvakrát, jako u skutečné zkoušky'}.</li>
        <li><b>Slovíčka a gramatika</b>: ${E.words + E.gaps + E.prep + E.adj + E.pron + E.idioms} otázek</li>
        <li><b>Psaní</b>: ${E.writeLen}. Zhodnotíš si ho sama podle vzoru.</li>
        <li><b>Ústní část</b>: odpověz nahlas a pak si poslechni vzor.</li></ol>
        <p style="margin:10px 0 0">Odpovědi se vyhodnotí až na konci. Počítej asi s ${E.time} minutami. 80 % a víc znamená, že máš úroveň ${lv} zvládnutou.</p>
        <a class="btn primary" href="#zkouska/${lv}/start" style="margin-top:12px">📝 Začít test</a></div>
      ${hist.length ? `<h3 class="section-title">Tvoje výsledky</h3><div class="card">${hist.map(h => `<div class="row" style="justify-content:space-between"><span>${new Date(h.d).toLocaleDateString('cs')}</span><b style="color:${h.p >= 80 ? 'var(--green)' : h.p >= 60 ? 'var(--gold)' : '#ff9aa8'}">${h.p} %</b></div>`).join('')}</div>` : ''}`;
    return;
  }
  const qs = [];
  const block = (sec, q) => qs.push({ sec, ...q }) - 1;
  const reads = sample(E.read, 2), listens = sample(E.listen, 3), write = E.write[rnd(0, E.write.length - 1)], speakT = E.speak[rnd(0, E.speak.length - 1)];
  const mcq = q => ({ q: esc(q[0]), answer: q[1], options: shuffle(q.slice(1)) });
  const qHTML = i => { const q = qs[i]; return `<div class="card qblock" data-i="${i}"><b>${i + 1}. ${q.q}</b>${q.hint ? ` <span class="muted">${esc(q.hint)}</span>` : ''}
    <div class="options">${q.options.map(o => `<button class="opt" data-o="${esc(o)}">${esc(o)}</button>`).join('')}</div><div class="qexp"></div></div>`; };
  let html = `${back('#zkouska/' + lv, E.name)}<div class="page-head"><div class="emoji">📝</div><div><h1>${E.name}</h1><p class="muted">Odpověz na všechno a dole klikni na Vyhodnotit.</p></div></div>`;
  html += `<h3 class="section-title">1 · Čtení</h3>`;
  reads.forEach(t => { html += `<div class="card exam-text"><h3 style="margin-top:0">${esc(t.title)}</h3><p style="margin:0">${esc(t.text)}</p></div>`; t.q.forEach(q => { html += qHTML(block('read', mcq(q))); }); });
  html += `<h3 class="section-title">2 · Poslech</h3><p class="muted"><small>${E.plays === 1 ? 'Na úrovni B2 zazní každá nahrávka jen jednou. Nejdřív si přečti otázky, pak pusť nahrávku.' : 'Každou nahrávku si můžeš pustit dvakrát. Přečti si nejdřív otázky.'}</small></p>`;
  listens.forEach((t, k) => {
    html += `<div class="card row"><b>Nahrávka ${k + 1}</b><button class="btn small" data-lsay="${k}">🔊 Přehrát (${E.plays}×)</button>${E.slow ? `<label class="muted"><input type="checkbox" class="lslow"> 🐢 pomalu</label>` : ''}
      <div class="transcript" hidden>📄 ${esc(t.text)}</div></div>`;
    t.q.forEach(q => { html += qHTML(block('listen', mcq(q))); });
  });
  html += `<h3 class="section-title">3 · Slovíčka a gramatika</h3>`;
  sample(examWordPool(lv), E.words).forEach(w => { html += qHTML(block('gram', { q: `Jak se norsky řekne „${esc(w.cz)}“?`, answer: w.no, options: shuffle([w.no, ...distractors(w, 'no')]) })); });
  [...sample(E.gap, E.gaps).map(genGap), ...sample(PREP_Q, E.prep).map(genPrep), ...Array.from({ length: E.adj }, genAdj),
   ...sample(PRON_Q, E.pron).map(genPron), ...Array.from({ length: E.idioms }, () => genIdiom(lv))]
    .forEach(g => { html += qHTML(block('gram', g)); });
  html += `<h3 class="section-title">4 · Psaní</h3>
    <div class="card"><p style="margin-top:0"><b>${esc(write.task)}</b> <span class="muted">(${E.writeLen})</span></p>
      <textarea class="field write-area" id="wr" placeholder="Piš norsky…" spellcheck="false"></textarea>
      <div class="row" style="justify-content:space-between"><small class="muted" id="wc">0 slov</small><div class="keys" style="margin:0">${['æ', 'ø', 'å'].map(k => `<button data-k="${k}">${k}</button>`).join('')}</div></div>
      <div id="wmodel" hidden><p class="muted" style="margin-bottom:4px">Vzorová odpověď:</p><p class="say-block">${esc(write.model)} <button class="mini" data-say="${esc(write.model)}">🔊</button></p>
        <p class="muted" style="margin-bottom:4px">Zkontroluj si:</p>
        ${E.checks.map(c => `<label class="check"><input type="checkbox"> ${c}</label>`).join('')}</div></div>
    <h3 class="section-title">5 · Ústní část</h3>
    <div class="card"><p style="margin-top:0"><b>${esc(speakT[0])}</b></p>
      <p class="muted" style="margin:0">Mluv nahlas aspoň ${lv === 'A1' ? 'půl minuty' : lv === 'A2' ? 'minutu' : 'dvě minuty'}. U skutečné zkoušky mluvíš s dalším uchazečem a zkoušející hodnotí, jak plynule a srozumitelně se domluvíš.</p>
      <div id="smodel" hidden><p class="muted" style="margin-bottom:4px">Takhle by mohla znít dobrá odpověď:</p><p class="say-block">${esc(speakT[1])} <button class="mini" data-say="${esc(speakT[1])}">🔊</button></p></div></div>
    <div class="center" style="margin:18px 0"><button class="btn primary" id="evaluate">✅ Vyhodnotit test</button></div><div id="eres"></div>`;
  app.innerHTML = html;
  const plays = listens.map(() => 0);
  $$('[data-lsay]').forEach(b => b.onclick = e => {
    e.stopPropagation();
    const k = +b.dataset.lsay; if (plays[k] >= E.plays) return;
    plays[k]++; const slowBox = $('.lslow', b.parentNode);
    speak(listens[k].text, slowBox && slowBox.checked ? 0.65 : undefined);
    const left = E.plays - plays[k];
    b.textContent = left ? `🔊 Přehrát (${left}×)` : '🔇 Už přehráno'; b.disabled = !left;
  });
  const wr = $('#wr');
  wr.oninput = () => { const n = (wr.value.match(/\S+/g) || []).length; $('#wc').textContent = `${n} slov`; };
  $$('.keys button').forEach(b => b.onclick = () => {
    const s = wr.selectionStart, e = wr.selectionEnd;
    wr.value = wr.value.slice(0, s) + b.dataset.k + wr.value.slice(e); wr.focus(); wr.setSelectionRange(s + 1, s + 1); wr.oninput();
  });
  $$('.qblock .opt').forEach(b => b.onclick = () => { if (b.disabled) return; $$('.opt', b.parentNode).forEach(x => x.classList.remove('sel')); b.classList.add('sel'); });
  let done = false;
  $('#evaluate').onclick = e => {
    if (done) return;
    const missing = $$('.qblock').filter(qb => !$('.opt.sel', qb)).length;
    if (missing && $('#evaluate').dataset.warned !== '1') {
      $('#evaluate').dataset.warned = '1'; $('#evaluate').textContent = `⚠️ Chybí ${missing} odpovědí – přesto vyhodnotit`;
      return;
    }
    done = true;
    const res = { read: [0, 0], listen: [0, 0], gram: [0, 0] };
    $$('.qblock').forEach(qb => {
      const q = qs[+qb.dataset.i], sel = $('.opt.sel', qb), ok = sel && (sel.dataset.o === q.answer || (q.alsoOk || []).includes(sel.dataset.o));
      res[q.sec][1]++; if (ok) res[q.sec][0]++;
      $$('.opt', qb).forEach(x => { x.disabled = true; if (x.dataset.o === q.answer) x.classList.add(ok && x !== sel ? 'also' : 'correct'); });
      if (sel) { sel.classList.remove('sel'); sel.classList.add('picked'); sel.classList.add(ok ? 'correct' : 'wrong'); }
      if (q.explain) $('.qexp', qb).innerHTML = `<small>💡 ${esc(q.explain)}</small>`;
    });
    $$('.transcript').forEach(t => { t.hidden = false; });
    $('#wmodel').hidden = false; $('#smodel').hidden = false;
    const good = res.read[0] + res.listen[0] + res.gram[0], all = res.read[1] + res.listen[1] + res.gram[1];
    const pct = Math.round(good / all * 100);
    S.exams = [...(S.exams || []), { d: dayStr(), p: pct, lv }].slice(-40); save();
    addXP(good * 3, e); checkAch();
    if (pct >= 80) confetti();
    const prev = EXAM_LEVELS[EXAM_LEVELS.indexOf(lv) - 1], next = EXAM_LEVELS[EXAM_LEVELS.indexOf(lv) + 1];
    const bar = (name, [a, b]) => `<div class="exam-bar"><span>${name}</span><div class="bar"><i style="width:${Math.round(a / b * 100)}%"></i></div><b>${a}/${b}</b></div>`;
    const verdict = pct >= 80 ? `Gratuluju! Úroveň ${lv} máš zvládnutou 🇳🇴` : pct >= 60 ? `Blízko ${lv}! Zaměř se na části, kde jsi ztratila nejvíc bodů.` : `Zatím spíš ${prev || 'začátek A1'}. Projdi si lekce ${lv} a zkus to za pár týdnů znovu.`;
    $('#eres').innerHTML = `<div class="card center"><div class="score">${pct} %</div><h3>${verdict}</h3>
      ${bar('📖 Čtení', res.read)}${bar('👂 Poslech', res.listen)}${bar('📐 Slovíčka a gramatika', res.gram)}
      <p class="muted">Psaní a ústní část si zkontroluj podle vzoru výše. +${good * 3} XP</p>
      <div class="row" style="justify-content:center">${pct >= 80 && next ? `<a class="btn primary" href="#zkouska/${next}">➡️ Další: test ${next}</a>` : ''}<a class="btn ${pct >= 80 && next ? '' : 'primary'}" href="#zkouska/${lv}/start" id="examAgain">🔁 Nový test</a><a class="btn" href="#zkouska">🎓 Všechny testy</a></div></div>`;
    $('#examAgain').onclick = ev => { ev.preventDefault(); router(); };
    $('#eres').scrollIntoView({ behavior: 'smooth' });
  };
}

/* ---------- Týdenní přehled ---------- */
function weekChart() {
  const days = [6, 5, 4, 3, 2, 1, 0].map(i => { const d = new Date(Date.now() - i * DAY); return { d, xp: S.history[dayStr(d)] || 0 }; });
  const mx = Math.max(S.goal, ...days.map(x => x.xp));
  const thisW = sumDays(0, 7), lastW = sumDays(7, 14), hit = days.filter(x => x.xp >= S.goal).length, diff = thisW - lastW;
  return `<div class="week">${days.map(x => `<div class="${x.xp >= S.goal ? 'hit' : ''}"><small>${x.xp || ''}</small><i style="height:${Math.max(2, x.xp / mx * 72)}%"></i><span>${x.d.toLocaleDateString('cs', { weekday: 'short' })}</span></div>`).join('')}</div>
    <p class="muted" style="margin:8px 0 0">Za 7 dní: <b style="color:var(--text)">${thisW} XP</b>${lastW || thisW ? ` (${diff >= 0 ? '▲' : '▼'} ${Math.abs(diff)} oproti předchozím 7 dnům)` : ''} · denní cíl splněn ${hit}× ze 7 · <span style="color:var(--gold)">■</span> = splněný cíl</p>`;
}

/* ---------- Profil ---------- */
function renderProfile() {
  const L = levelInfo(S.xp);
  const boxes = [0, 1, 2, 3, 4, 5].map(b => b === 0 ? ALL.length - Object.keys(S.words).length : Object.values(S.words).filter(w => w.box === b).length);
  const mx = Math.max(1, ...boxes);
  const labels = ['nové', 'učím se', 'úr. 2', 'úr. 3', 'úr. 4', 'umím'];
  app.innerHTML = `
    <div class="page-head"><div class="emoji">${L.icon}</div><div><h1>${L.name}</h1><p class="muted">${S.xp} XP · 🔥 ${currentStreak()} dní · spojovačka: ${S.best.match ? S.best.match.toFixed(1) + ' s' : '—'} · bleskovka: ${S.best.blitz}</p></div></div>
    <div class="card" id="account" style="margin-bottom:14px"></div>
    <div class="card" style="margin-bottom:14px"><h3 style="margin-top:0">🪜 Cesta úrovní (${L.i + 1} / ${LEVELS.length})</h3>
      <p class="muted" style="margin-top:-4px">${L.next ? `Do další úrovně ${L.nextIcon} <b>${L.nextName}</b> ti chybí ${L.next - S.xp} XP.` : 'Máš nejvyšší úroveň. Klobouk dolů! 🎩'}</p>${levelLadder()}</div>
    <div class="card" style="margin-bottom:14px"><h3 style="margin-top:0">📅 Posledních 7 dní</h3>${weekChart()}</div>
    <div class="grid2" style="margin-top:0">
      <div class="card"><h3>📊 Jak umíš slovíčka</h3>
        <div class="boxes">${boxes.map((n, b) => `<div><i style="height:${n / mx * 80}%"></i>${n}<br>${labels[b]}</div>`).join('')}</div></div>
      <div class="card"><h3>⚙️ Nastavení</h3>
        <p><label>Denní cíl: <select id="goal">${GOALS.concat(GOALS.some(([g]) => g === S.goal) ? [] : [[S.goal, 'vlastní']]).map(([g, n]) => `<option ${S.goal === g ? 'selected' : ''} value="${g}">${g} XP · ${n}</option>`).join('')}<option value="custom">Vlastní…</option></select></label>
          <br><small class="muted">📈 Za posledních 7 dní máš průměrně ${Math.round(sumDays(0, 7) / 7)} XP denně.</small></p>
        <p><label>Hlas: <select id="voice">${NO_VOICES.length ? NO_VOICES.map(v => `<option ${S.voice === v.name ? 'selected' : ''}>${esc(v.name)}</option>`).join('') : '<option>— žádný norský hlas —</option>'}</select></label>
        <button class="btn small" data-say="Hei! Jeg heter Trolli, og jeg snakker norsk.">▶️ Test</button></p>
        <p class="muted" id="vinfo" style="font-size:.85em;margin-top:-4px">${voiceInfo()}</p>
        <p><label>Rychlost řeči: <input type="range" id="rate" min="0.5" max="1.2" step="0.05" value="${S.rate}"> <span id="rv">${S.rate}</span></label></p>
        <p><label><input type="checkbox" id="auto" ${S.autoSpeak ? 'checked' : ''}> Automaticky přehrávat slova ve cvičeních</label></p>
        <button class="btn small" id="reset" style="border-color:var(--red)">🗑️ Smazat můj postup</button>
      </div>
    </div>
    ${NO_VOICES.length ? '' : `<div class="card info" style="margin-top:14px"><h3>🔊 Jak získat norský hlas</h3>
      ${/OPR\//.test(navigator.userAgent) ? `<p><b>Používáš Operu.</b> Opera čte hlasy, které jsou nainstalované ve Windows. Stačí jednou přidat norštinu:</p>
      <ol><li>Stiskni <b>Win + I</b> (Nastavení Windows) → <b>Čas a jazyk</b> → <b>Řeč</b>.</li>
      <li>U „Spravovat hlasy“ klikni na <b>Přidat hlasy</b>, vyhledej <b>norština</b> / <b>Norsk (bokmål)</b> a nainstaluj.</li>
      <li>Úplně zavři Operu (i ikonu v liště) a znovu ji otevři.</li>
      <li>Vrať se sem – v poli <b>Hlas</b> uvidíš „Microsoft Jon – Norwegian“. Klikni na ▶️ Test.</li></ol>` : ''}
      <ul><li><b>Nejkvalitnější hlasy:</b> otevři aplikaci v <b>Microsoft Edge</b> – má přirozené norské hlasy zdarma (Pernille, Finn).</li>
      <li><b>Windows (Opera, Chrome, Firefox):</b> Nastavení → Čas a jazyk → Řeč → Přidat hlasy → Norština (bokmål). Pak prohlížeč úplně zavři a otevři.</li>
      <li><b>Android:</b> Nastavení → Převod textu na řeč → Google → nainstalovat norštinu.</li>
      <li><b>iPhone / Mac:</b> Nastavení → Zpřístupnění → Předčítání → Hlasy → Norština.</li></ul></div>`}
    <h3 class="section-title">Odznaky (${S.ach.length} / ${ACH.length})</h3>
    <div class="bar" style="margin:-4px 0 14px"><i style="width:${S.ach.length / ACH.length * 100}%"></i></div>
    ${(() => { const used = new Set(); return ACH_CATS.map(([title, re]) => {
      const list = ACH.filter(x => !used.has(x.id) && re.test(x.id)); list.forEach(x => used.add(x.id));
      if (!list.length) return '';
      const got = list.filter(x => S.ach.includes(x.id)).length;
      return `<h3 class="ach-cat">${title} <small class="muted">${got} / ${list.length}</small></h3>
      <div class="grid">${list.map(a => `<div class="card ach ${S.ach.includes(a.id) ? 'got' : ''}"><div class="emoji">${a.icon}</div><b>${a.name}</b><br><small>${a.desc}</small></div>`).join('')}</div>`;
    }).join(''); })()}`;
  renderAccount();
  $('#goal').onchange = e => {
    let v = e.target.value;
    if (v === 'custom') { v = parseInt(prompt('Kolik XP denně chceš získat?', S.goal), 10); if (!(v >= 10 && v <= 5000)) { e.target.value = S.goal; return; } }
    S.goal = +v; save(); renderProfile();
  };
  $('#voice').onchange = e => { S.voice = e.target.value; save(); };
  $('#rate').oninput = e => { S.rate = +e.target.value; $('#rv').textContent = S.rate; save(); };
  $('#auto').onchange = e => { S.autoSpeak = e.target.checked; save(); };
  $('#reset').onclick = () => {
    if (confirm('Opravdu smazat všechen postup, XP a odznaky? Nejde to vrátit.')) {
      localStorage.removeItem(KEY); S = structuredClone(DEF); updatePill(); router(); toast('Postup smazán. Začínáme znovu! 🌱');
    }
  };
}

/* ---------- Účet (Firebase) ---------- */
function renderAccount() {
  const el = $('#account'); if (!el) return;
  const c = window.cloud || {};
  const keepEmail = $('#acEmail') ? $('#acEmail').value : '';
  const status = c.status ? `<p class="feedback ${/✓|📧/.test(c.status) ? 'ok' : 'bad'}" style="text-align:left">${esc(c.status)}</p>` : '';
  if (!c.ready) { el.innerHTML = '<h3>☁️ Účet</h3><p class="muted">Načítám…</p>'; return; }
  if (!c.configured) {
    el.innerHTML = `<h3>☁️ Účet a záloha</h3><p class="muted" style="margin:0">Přihlášení zatím není zapnuté. Postup se ukládá jen v tomto prohlížeči.</p>${status}`;
    return;
  }
  if (c.user) {
    el.innerHTML = `<h3>☁️ Účet</h3><p style="margin:0 0 6px">Přihlášena jako <b>${esc(c.user.email)}</b></p>
      <p class="muted" style="margin:0 0 10px">Postup se ukládá automaticky. ${c.lastSync ? 'Naposledy uloženo v ' + c.lastSync.toLocaleTimeString('cs') + '.' : ''}</p>${status}
      <div class="row"><button class="btn small" id="acSync">🔄 Uložit teď</button><button class="btn small" id="acOut">🚪 Odhlásit se</button></div>`;
    $('#acSync').onclick = () => c.syncNow();
    $('#acOut').onclick = () => c.signOut();
    return;
  }
  el.innerHTML = `<h3>☁️ Přihlášení</h3>
    <p class="muted" style="margin:0 0 10px">Přihlas se a tvůj postup se bude ukládat na server – stejný v počítači i v mobilu.</p>
    <form id="acForm" class="account-form">
      <input type="email" id="acEmail" class="field" placeholder="E-mail" autocomplete="email" value="${esc(keepEmail)}" required>
      <input type="password" id="acPw" class="field" placeholder="Heslo (aspoň 6 znaků)" autocomplete="current-password">
      <div class="row"><button class="btn primary" type="submit">Přihlásit se</button><button class="btn" type="button" id="acUp">✨ Vytvořit účet</button><button class="btn small" type="button" id="acReset">Zapomenuté heslo</button></div>
    </form>${status}`;
  const busy = on => $$('#acForm button').forEach(b => b.disabled = on);
  const go = async fn => { busy(true); await fn($('#acEmail').value.trim(), $('#acPw').value); busy(false); };
  $('#acForm').onsubmit = e => { e.preventDefault(); go(c.signIn); };
  $('#acUp').onclick = () => go(c.signUp);
  $('#acReset').onclick = () => { if (!$('#acEmail').value.trim()) { toast('Nejdřív napiš svůj e-mail.'); return; } go(e => c.reset(e)); };
}
window.reloadState = () => {
  try { S = Object.assign(structuredClone(DEF), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch { /* ponech */ }
  rebuildCustom(); updatePill(); router();
};
window.addEventListener('cloudchange', () => { updatePill(); if (currentRoute() === 'profile') renderAccount(); });

/* ---------- Start ---------- */
updatePill();
router();
// Hlasy se v některých prohlížečích načtou se zpožděním – překresli stránky, které je ukazují.
setTimeout(() => { loadVoices(); if (['profile', 'pron'].includes(currentRoute())) router(); }, 800);
