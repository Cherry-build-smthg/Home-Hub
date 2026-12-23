// app.js: Home Hub screens and behaviour. Data comes from data.js.
import { PEOPLE } from './firebase-config.js';
import * as D from './data.js';

const VER = 'v1.1.3';
const U = { me: PEOPLE.me.name, wife: PEOPLE.wife.name };
const $ = s => document.querySelector(s);
const ph = $('#app');

// ---------- Constants ----------
const TABS = [['today', 'Home'], ['dates', 'Dates', 'Important dates'], ['places', 'Places', 'Places to visit'], ['grocery', 'Grocery', 'Groceries'], ['todo', 'To do', 'Tasks and reminders'], ['money', 'Money', 'Money']];
const SN = { dates: 'date', places: 'place', tasks: 'task', grocery: 'item', remind: 'reminder' };
const SC = {
  lt: { today: '#c8643b', dates: '#b9821a', places: '#4f8460', tasks: '#3f72a0', todo: '#3f72a0', grocery: '#a84c72', remind: '#7a5cae', money: '#1f7a7a' },
  dk: { today: '#e8875c', dates: '#e3b456', places: '#7fb08e', tasks: '#72a3cf', todo: '#72a3cf', grocery: '#d67fa0', remind: '#a98bd8', money: '#5cc4c4' }
};
const TAGC = {
  lt: ['#d6453d', '#3f72a0', '#4f8460', '#d1648f', '#7a5cae', '#d49a1f', '#2b8a8a', '#8a6a4f', '#5c6b7a', '#e07b39'],
  dk: ['#ff6b5b', '#72a3cf', '#7fb08e', '#ee8bb0', '#a98bd8', '#e3b456', '#5cc4c4', '#c4a07f', '#9aa8b8', '#f29a5c']
};
const DEFAULT_LBL = [{ id: 'L1', n: 'Race', c: 0 }, { id: 'L2', n: 'Family', c: 1 }, { id: 'L3', n: 'Bills', c: 2 }, { id: 'L4', n: 'Couple', c: 3 }, { id: 'L5', n: 'Travel', c: 4 }, { id: 'L6', n: 'Birthday', c: 5 }];
const CATS = [{ id: 'g', n: 'Groceries', lt: '#4f8460', dk: '#7fb08e' }, { id: 'd', n: 'Dining', lt: '#e07b39', dk: '#f29a5c' }, { id: 'b', n: 'Bills', lt: '#3f72a0', dk: '#72a3cf' }, { id: 't', n: 'Transport', lt: '#7a5cae', dk: '#a98bd8' }, { id: 'f', n: 'Fun', lt: '#d1648f', dk: '#ee8bb0' }, { id: 'o', n: 'Other', lt: '#5c6b7a', dk: '#9aa8b8' }];
const CARDS = [['week', 'Week strip'], ['overdue', 'Overdue banner'], ['dates', 'Important dates'], ['tasks', 'Tasks'], ['grocery', 'Groceries'], ['remind', 'Reminders today'], ['place', 'Next place to visit'], ['money', 'Money']];
const REM = [[-1, 'No reminder'], [0, 'On the day'], [1, '1 day before'], [3, '3 days before'], [7, '1 week before'], [14, '2 weeks before'], [30, '1 month before']];
const REMD = [[0, 'On the day'], [1, '1 day before'], [3, '3 days before'], [7, '1 week before'], [14, '2 weeks before'], [30, '1 month before']];
const WHEN = [[0, 'At the time'], [10, '10 min before'], [30, '30 min before'], [60, '1 hour before'], [1440, '1 day before']];
const REP = [['none', 'No repeat'], ['daily', 'Daily'], ['weekly', 'Weekly'], ['monthly', 'Monthly']];
const TAGS = [['', 'None'], ['Food', 'Food'], ['Cafe', 'Cafe'], ['Trip', 'Trip'], ['Photo spot', 'Photo spot'], ['Nature', 'Nature'], ['Shopping', 'Shopping']];
const ICON = {
  today: `<path d='M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z'/>`,
  dates: `<rect x='3.5' y='5' width='17' height='15.5' rx='3'/><path d='M3.5 10h17M8 3v4M16 3v4'/>`,
  places: `<path d='M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z'/><circle cx='12' cy='10' r='2.5'/>`,
  tasks: `<rect x='3.5' y='3.5' width='17' height='17' rx='4'/><path d='M8 12l3 3 5-6'/>`,
  grocery: `<path d='M3 4h2.5l2.2 10.5h10.3L20 7H6.4'/><circle cx='9' cy='19' r='1.5'/><circle cx='17' cy='19' r='1.5'/>`,
  remind: `<path d='M6 16v-5a6 6 0 0 1 12 0v5l1.5 2h-15z'/><path d='M10 20.5a2 2 0 0 0 4 0'/>`,
  money: `<rect x='3' y='6' width='18' height='13' rx='3'/><path d='M3 10h18M16 14.5h2'/>`,
  swap: `<path d='M7 8h12l-3-3M17 16H5l3 3'/>`,
  todo: `<rect x='3.5' y='3.5' width='17' height='17' rx='4'/><path d='M8 12l3 3 5-6'/>`,
  sun: `<circle cx='12' cy='12' r='4'/><path d='M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4'/>`,
  moon: `<path d='M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z'/>`,
  refresh: `<path d='M20 11a8 8 0 1 0-2.3 5.7'/><path d='M20 4v7h-7'/>`,
  auto: `<circle cx='12' cy='12' r='8.5'/><path d='M12 3.5v17a8.5 8.5 0 0 0 0-17z' fill='currentColor'/>`
};
const svg = (k, s) => `<svg width='${s}' height='${s}' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.9' stroke-linecap='round' stroke-linejoin='round' aria-hidden='true'>${ICON[k]}</svg>`;

// ---------- State ----------
const defLay = () => CARDS.map(c => ({ id: c[0], on: c[0] === 'place' ? 0 : 1 }));
const st = { scr: 'tab', tab: 'today', viewer: null, filter: 'all', theme: 'lt', mode: null, type: null, editId: null, f: {}, back: null, pk: null };
let items = [], LBL = DEFAULT_LBL.map(l => ({ ...l })), LAY = defLay(), loading = true;
let unsubs = [], notice = '';

// Day / dark mode: Auto follows the iPhone setting. The top icon switches Auto > Day > Dark.
const mq = window.matchMedia('(prefers-color-scheme: dark)');
let themePref = 'auto';
try { themePref = localStorage.getItem('hh-theme') || 'auto'; } catch (x) { }
if (['auto', 'light', 'dark'].indexOf(themePref) < 0) themePref = 'auto';
function applyTheme() {
  const dark = themePref === 'dark' || (themePref === 'auto' && mq.matches);
  st.theme = dark ? 'dk' : 'lt'; document.documentElement.classList.toggle('dk', dark);
  document.querySelectorAll('meta[name="theme-color"]').forEach(m => m.setAttribute('content', dark ? '#121a17' : '#fbf7f2'));
}
applyTheme();
mq.addEventListener('change', () => { applyTheme(); render(); });
function themeBtn() {
  const rf = $('#hh-rf'); if (rf && !rf.firstChild) rf.innerHTML = svg('refresh', 19);
  const b = $('#hh-th'); if (!b) return;
  b.innerHTML = svg(themePref === 'dark' ? 'moon' : (themePref === 'light' ? 'sun' : 'auto'), 19);
  b.setAttribute('aria-label', 'Colour mode: ' + (themePref === 'auto' ? 'Auto' : (themePref === 'light' ? 'Day' : 'Dark')) + '. Tap to change');
}

// ---------- Date and text helpers ----------
const today = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
const toIso = d => d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
const iso = o => { const d = today(); d.setDate(d.getDate() + o); return toIso(d); };
function parse(s) { const p = String(s || '').split('-'); if (p.length !== 3) return null; const d = new Date(+p[0], +p[1] - 1, +p[2]); return isNaN(d.getTime()) ? null : d; }
function fmt(s, m) { const d = parse(s); if (!d) return ''; const o = m === 'y' ? { day: 'numeric', month: 'short', year: 'numeric' } : (m === 'dm' ? { day: 'numeric', month: 'short' } : { weekday: 'short', day: 'numeric', month: 'short' }); return d.toLocaleDateString('en-GB', o); }
const diff = s => { const d = parse(s); return d ? Math.round((d - today()) / 86400000) : 0; };
// dinfo: where a date sits today. n = days until it starts (0 while it is ongoing), span = extra days after the first day.
function dinfo(i) {
  const t = today(), d = parse(i.date); if (!d) return { n: 0, span: 0, on: false, day: 0, start: null };
  const e = parse(i.endDate), span = (e && i.endDate > i.date) ? Math.round((e - d) / 86400000) : 0;
  let s = d;
  if (i.yearly) { for (let y = t.getFullYear() - 1; y <= t.getFullYear() + 1; y++) { const c = new Date(y, d.getMonth(), d.getDate()); s = c; if (Math.round((c - t) / 86400000) + span >= 0) break; } }
  const n = Math.round((s - t) / 86400000);
  if (n < 0 && n + span >= 0) return { n: 0, span, on: true, day: 1 - n, start: s };
  return { n, span, on: false, day: 0, start: s };
}
const dleft = i => dinfo(i).n;
function dcovers(i, ds) { const inf = dinfo(i); if (!inf.start) return false; const a = toIso(inf.start), b = toIso(new Date(inf.start.getFullYear(), inf.start.getMonth(), inf.start.getDate() + inf.span)); return ds >= a && ds <= b; }
const remList = i => (Array.isArray(i.reminders) ? i.reminders : (i.remind >= 0 ? [i.remind] : []));
function addRep(s, r) { const d = parse(s); if (r === 'daily') d.setDate(d.getDate() + 1); else if (r === 'weekly') d.setDate(d.getDate() + 7); else if (r === 'monthly') d.setMonth(d.getMonth() + 1); return toIso(d); }
function rel(s) { const n = diff(s); if (n === 0) return 'Today'; if (n === 1) return 'Tomorrow'; if (n > 1) return 'in ' + n + ' days'; if (n === -1) return '1 day overdue'; return (-n) + ' days overdue'; }
const pad = n => (n >= 0 && n < 10 ? '0' + n : String(n));
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/'/g, '&#39;');
const mkey = s => String(s).slice(0, 7);
function mname(k) { const d = parse(k + '-01'); return d ? d.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' }) : k; }
function rm(c) { const neg = c < 0; c = Math.abs(Math.round(c)); let s = String(Math.floor(c / 100)), o = ''; while (s.length > 3) { o = ',' + s.slice(-3) + o; s = s.slice(0, -3); } return (neg ? '-' : '') + 'RM ' + s + o + '.' + ('0' + (c % 100)).slice(-2); }
const plain = c => (Math.round(c) / 100).toFixed(2);
function toC(v) { const n = parseFloat(String(v == null ? '' : v).split(',').join('')); if (!isFinite(n)) return NaN; return Math.round(n * 100); }
const col = k => SC[st.theme][k];
const rgba = (h, a) => 'rgba(' + parseInt(h.substr(1, 2), 16) + ',' + parseInt(h.substr(3, 2), 16) + ',' + parseInt(h.substr(5, 2), 16) + ',' + a + ')';
const tint = (k, a) => rgba(col(k), a || (st.theme === 'dk' ? .2 : .13));
const paint = (el, k) => { el.style.setProperty('--ac', col(k)); el.style.setProperty('--tn', tint(k)); };
const pv = k => '--ac:' + col(k) + ';--tn:' + tint(k);
const lbl = id => LBL.find(l => l.id === id) || null;
const lcol = L => TAGC[st.theme][L.c % 10];
function ltag(id) { const L = lbl(id); return L ? `<span class='tg lb'><span class='sq' style='background:${lcol(L)}'></span>${esc(L.n)}</span>` : ''; }
const cat = id => CATS.find(c => c.id === id) || null;
const ccol = c => (st.theme === 'dk' ? c.dk : c.lt);
const lab = (a, v) => { const x = a.find(r => String(r[0]) === String(v)); return x ? x[1] : ''; };

// ---------- Who can see what ----------
const find = id => items.find(i => i.id === id);
const vis = i => i.scope === 'household' || i.owner === st.viewer;
const who = p => (p === st.viewer ? 'You' : U[p]);
const whoTxt = v => (v === 'both' ? 'Both' : who(v));
const who2 = p => U[p] + (p === st.viewer ? ' (you)' : '');
const alertsMe = r => (r.scope === 'personal' ? r.owner === st.viewer : (r.alert === 'both' || r.alert === st.viewer));
const assignedMe = t => t.scope === 'personal' || t.assign === 'both' || t.assign === st.viewer;
const op = i => !i.done, dn = i => i.done;

function attention() {
  const td = iso(0), out = [];
  items.forEach(i => {
    if (!vis(i)) return;
    if (i.type === 'remind') { if (i.done || !alertsMe(i)) return; if (i.date <= td) out.push(i); return; }
    if (i.type === 'tasks') { if (i.done || !assignedMe(i)) return; if ((i.date && i.date <= td) || i.prio) out.push(i); return; }
    if (i.type === 'dates') {
      const inf = dinfo(i), n = inf.n; if (inf.on && inf.day > 1) return;
      if (Array.isArray(i.reminders)) { if (i.reminders.indexOf(n) >= 0) out.push(i); }
      else if (i.remind >= 0 && n >= 0 && n <= i.remind) out.push(i);
    }
  });
  return out;
}
function overdue() { const td = iso(0); return items.filter(i => vis(i) && !i.done && i.date && i.date < td && ((i.type === 'tasks' && assignedMe(i)) || (i.type === 'remind' && alertsMe(i)))); }
function dotsFor(ds) {
  const o = [];
  items.forEach(i => {
    if (!vis(i)) return; let hit = false;
    if (i.type === 'dates') hit = dcovers(i, ds);
    else if ((i.type === 'tasks' && assignedMe(i)) || (i.type === 'remind' && alertsMe(i))) hit = !i.done && i.date === ds;
    if (hit && o.indexOf(i.type) < 0) o.push(i.type);
  });
  return o.slice(0, 3);
}
const chip = i => { const d = diff(i.date); return `<span class='ch ${d < 0 ? 'od' : (d === 0 ? 'hot' : '')}'>${rel(i.date)}</span>`; };
// Dates saved by v1.0.1 carried a hidden 09:00. Only dates saved by v1.1 (they have a reminders list) can have a real time.
const dtm = i => (Array.isArray(i.reminders) ? String(i.time || '') : '');
const dtm2 = i => (dtm(i) ? String(i.endTime || '') : '');
function dwhen(i, yr) {
  const m = yr ? 'y' : 'dm'; let s = fmt(i.date, m);
  if (i.endDate && i.endDate > i.date) s += ' to ' + fmt(i.endDate, m);
  if (dtm(i)) s += ' · ' + dtm(i) + (dtm2(i) ? ' to ' + dtm2(i) : '');
  return s;
}
const dsub = i => (i.yearly ? dwhen(i, false) + ' · every year' : dwhen(i, true));
function greet() { const h = new Date().getHours(); return (h < 12 ? 'Good morning, ' : (h < 18 ? 'Good afternoon, ' : 'Good evening, ')) + U[st.viewer]; }
const sortTasks = (a, b) => { if (a.prio !== b.prio) return a.prio ? -1 : 1; return (a.date || '9999').localeCompare(b.date || '9999'); };

// ---------- Money maths (all amounts in sen, so no rounding errors) ----------
const eqS = (a, p) => { const lo = Math.floor(a / 2), hi = a - lo; return p === 'me' ? { me: hi, wife: lo } : { me: lo, wife: hi }; };
function bal() { let b = 0; items.forEach(i => { if (i.type === 'exp') { if (i.paid === 'me') b += i.sh.wife; else b -= i.sh.me; } else if (i.type === 'set') { if (i.from === 'wife') b -= i.amt; else b += i.amt; } }); return b; }
function balInfo() { const b = bal(), v = st.viewer; return { b, mine: v === 'me' ? b : -b, abs: Math.abs(b), other: v === 'me' ? 'wife' : 'me' }; }
const net = i => (i.paid === st.viewer ? i.amt : 0) - i.sh[st.viewer];
function lastSet() { let b = null; items.forEach(i => { if (i.type === 'set' && (!b || i.date > b.date)) b = i; }); return b; }
function monthSum() { const k = mkey(iso(0)), r = { k, t: 0, me: 0, wife: 0 }; items.forEach(i => { if (i.type === 'exp' && mkey(i.date) === k) { r.t += i.amt; r[i.paid] += i.amt; } }); return r; }
const owes = (from, to, c) => (from === st.viewer ? 'You will owe ' : U[from] + ' will owe ') + (to === st.viewer ? 'you' : U[to]) + ' ' + rm(c);
const splitTxt = i => (i.kind === 'equal' ? 'Split equally' : (i.kind === 'custom' ? 'Custom split' : 'Only for ' + (i.only === st.viewer ? 'you' : U[i.only])));

// ---------- Saving (optimistic: the screen updates at once, the cloud follows) ----------
function fail(e) { toast('Could not save. ' + (e && e.code ? e.code : 'Check your connection')); }
function commit(it) { const i = items.findIndex(x => x.id === it.id); if (i >= 0) items[i] = it; else items.unshift(it); D.saveItem(it).catch(fail); }
function drop(id) { items = items.filter(x => x.id !== id); D.removeItem(id).catch(fail); }
function pruneGroceries() { // keep "Recently bought" tidy: one entry per name, newest 30
  const seen = {};
  items.filter(i => i.type === 'grocery' && i.done).sort((a, b) => b.doneAt - a.doneAt).forEach((i, n) => {
    const k = i.title.toLowerCase(); if (seen[k] || n >= 30) drop(i.id); seen[k] = 1;
  });
}
function saveLay() { D.saveLayout(st.viewer, LAY).catch(fail); }

// ---------- Home cards ----------
const cname = id => (CARDS.find(c => c[0] === id) || [id, id])[1];
const card = (k, title, see, body) => `<div class='hl'><span>${title}</span>${see ? `<button type='button' class='see' data-a='tab' data-v='${see}' style='color:${col(k)}'>See all ›</button>` : ''}</div><div class='box' style='${pv(k)};background:${tint(k, st.theme === 'dk' ? .18 : .1)}'>${body}</div>`;
const HC = {
  week() {
    let h = `<div class='wk'>`;
    for (let o = 0; o < 7; o++) {
      const ds = iso(o), dd = parse(ds), ty = dotsFor(ds);
      h += `<div class='dy${o === 0 ? ' on' : ''}'><small>${dd.toLocaleDateString('en-GB', { weekday: 'short' }).toUpperCase()}</small><b>${dd.getDate()}</b><span class='dots'>${ty.map(k => `<i style='background:${o === 0 ? 'currentColor' : col(k)}'></i>`).join('')}</span></div>`;
    }
    return h + '</div>';
  },
  overdue() {
    const od = overdue(); if (!od.length) return '';
    return `<button type='button' class='ob' data-a='odgo'><b>${od.length} overdue</b><span>${esc(od.map(i => i.title).join(', '))}</span><em aria-hidden='true'>›</em></button>`;
  },
  dates() {
    const l = items.filter(i => i.type === 'dates' && vis(i) && dleft(i) >= 0).sort((a, b) => dleft(a) - dleft(b)).slice(0, 3);
    return card('dates', 'Important dates', 'dates', l.length ? l.map(i => { const inf = dinfo(i), n = inf.n; return `<div class='rw tp' data-a='dv' data-id='${i.id}' tabindex='0' role='button'><div class='m'><div class='t'>${esc(i.title)}</div><div class='s'>${dsub(i)}</div>${i.lbl ? `<div class='tgs'>${ltag(i.lbl)}</div>` : ''}</div><div class='cd'><b class='sf'>${inf.on ? 'Now' : pad(n)}</b><small>${inf.on ? 'day ' + inf.day + '/' + (inf.span + 1) : (n === 0 ? 'today' : 'days')}</small></div><span class='chev' aria-hidden='true'>›</span></div>`; }).join('') : `<div class='none'>No upcoming dates.</div>`);
  },
  tasks() {
    const tk = items.filter(i => i.type === 'tasks' && vis(i) && !i.done && assignedMe(i)).sort(sortTasks);
    return card('tasks', 'Tasks · ' + tk.length + ' open', 'todo', tk.length ? tk.slice(0, 3).map(i => {
      const sub = []; if (i.prio) sub.push('Priority'); if (i.scope === 'household') sub.push(whoTxt(i.assign)); if (i.repeat !== 'none') sub.push(i.repeat);
      return `<div class='rw'><button type='button' class='ck' data-a='tg' data-id='${i.id}' aria-label='Mark done'></button><div class='m' data-a='ed' data-id='${i.id}' tabindex='0' role='button'><div class='t'>${esc(i.title)}</div>${sub.length ? `<div class='s'>${esc(sub.join(' · '))}</div>` : ''}</div>${i.date && diff(i.date) <= 7 ? chip(i) : ''}</div>`;
    }).join('') : `<div class='none'>No open tasks. Nice!</div>`);
  },
  grocery() {
    const gr = items.filter(i => i.type === 'grocery' && vis(i) && !i.done);
    return card('grocery', 'Groceries · ' + gr.length + ' to buy', 'grocery', gr.length ? `<div class='gcs'>${gr.map(i => `<button type='button' class='gc' data-a='tg' data-id='${i.id}' aria-label='Tick off ${esc(i.title)}'>${esc(i.title)}</button>`).join('')}</div><div class='hint'>Tap an item to tick it off</div>` : `<div class='none'>Everything is bought.</div>`);
  },
  remind() {
    const l = items.filter(i => i.type === 'remind' && vis(i) && !i.done && alertsMe(i) && i.date === iso(0)).sort((a, b) => a.time.localeCompare(b.time));
    return card('remind', 'Reminders today', 'todo', l.length ? l.map(i => `<div class='rw'><button type='button' class='ck' data-a='tg' data-id='${i.id}' aria-label='Mark done'></button><div class='m' data-a='ed' data-id='${i.id}' tabindex='0' role='button'><div class='t'>${esc(i.title)}</div><div class='s'>${i.time}${i.repeat !== 'none' ? ' · ' + i.repeat : ''}</div></div></div>`).join('') : `<div class='none'>No reminders today.</div>`);
  },
  place() {
    const pl = items.filter(i => i.type === 'places' && vis(i) && !i.done);
    if (!pl.length) return card('places', 'Next place to visit', 'places', `<div class='none'>No places saved yet.</div>`);
    const p = pl[0];
    return card('places', 'Next place to visit', 'places', `<div class='pl'><div class='ic2' style='background:${col('places')};color:var(--on)'>${svg('places', 19)}</div><div class='m' data-a='ed' data-id='${p.id}' tabindex='0' role='button'><div class='t' style='font-weight:700'>${esc(p.title)}</div>${p.note ? `<div class='s'>${esc(p.note)}</div>` : ''}<div class='tgs'>${p.tag ? `<span class='tg'>${esc(p.tag)}</span>` : ''}${p.link ? `<button type='button' class='tg lk' data-a='lk' data-id='${p.id}'>Open link ↗</button>` : ''}</div></div></div>`);
  },
  money() {
    const bi = balInfo(), head = bi.abs ? (bi.mine > 0 ? U[bi.other] + ' owes you' : 'You owe ' + U[bi.other]) : 'All settled', amc = bi.abs && bi.mine < 0 ? 'var(--rd)' : 'var(--ac)';
    return `<div class='hl'><span>Money</span><button type='button' class='see' data-a='openm' style='color:${col('money')}'>Open ›</button></div><div class='mc' style='${pv('money')}' data-a='openm' tabindex='0' role='button' aria-label='Open Money'><div class='ml'>${head}</div><div class='mamt sf' style='color:${amc}'>${bi.abs ? rm(bi.abs) : 'RM 0.00'}</div><div class='mbs'>${bi.abs ? `<button type='button' class='mb pr' data-a='settle'>Settle up</button>` : ''}<button type='button' class='mb' data-a='addexp'>Add expense</button></div></div>`;
  }
};
const vHome = () => LAY.filter(c => c.on).map(c => HC[c.id]()).join('') + `<button type='button' class='eh' data-a='eh'>Edit Home</button><div class='who'>Signed in as ${esc(U[st.viewer])} · <button type='button' class='linkb' data-a='so'>Sign out</button></div>`;

// ---------- Lists ----------
function row(i) {
  const k = i.type, isD = k === 'dates';
  const chk = isD ? '' : `<button type='button' class='ck${i.done ? ' on' : ''}' data-a='tg' data-id='${i.id}' aria-label='${i.done ? 'Mark not done' : 'Mark done'}'>${i.done ? '✓' : ''}</button>`;
  const sub = [], mt = []; let right = '', vn = '';
  if (isD) { const inf = dinfo(i), n = inf.n; sub.push(dsub(i)); if (i.lbl) mt.push(ltag(i.lbl)); right = `<div class='cd'><b class='sf'>${inf.on ? 'Now' : (n < 0 ? 'Past' : pad(n))}</b><small>${inf.on ? 'day ' + inf.day + '/' + (inf.span + 1) : (n < 0 ? '' : (n === 0 ? 'today' : 'days'))}</small></div><span class='chev' aria-hidden='true'>›</span>`; }
  if (k === 'places') { if (i.note) sub.push(i.note); if (i.tag) mt.push(`<span class='tg'>${esc(i.tag)}</span>`); if (i.link) mt.push(`<button type='button' class='tg lk' data-a='lk' data-id='${i.id}'>Open link ↗</button>`); if (i.done && i.rating) mt.push(`<span class='stars' aria-label='${i.rating} stars'>${'★'.repeat(i.rating)}${'☆'.repeat(5 - i.rating)}</span>`); if (i.done && i.vnote) vn = `<div class='s'>Note: ${esc(i.vnote)}</div>`; }
  if (k === 'tasks') { if (i.date) sub.push('Due ' + fmt(i.date)); if (i.repeat !== 'none') sub.push('repeats ' + i.repeat); if (i.prio) mt.push(`<span class='tg pr'>⚑ Priority</span>`); if (i.scope === 'household') mt.push(`<span class='tg'>👤 ${whoTxt(i.assign)}</span>`); if (!i.done && i.date && diff(i.date) <= 1) right = chip(i); }
  if (k === 'grocery' && i.note) sub.push(i.note);
  if (k === 'remind') { sub.push(fmt(i.date) + ' · ' + i.time); if (i.repeat !== 'none') sub.push(i.repeat); mt.push(`<span class='tg'>🔔 ${i.scope === 'personal' ? 'You' : whoTxt(i.alert)}${i.when ? ' · ' + lab(WHEN, i.when) : ''}</span>`); if (!i.done) right = chip(i); }
  if (i.scope === 'personal') mt.push(`<span class='tg pv'>Private</span>`);
  const body = `<div class='t'>${esc(i.title)}</div>${sub.length ? `<div class='s'>${esc(sub.join(' · '))}</div>` : ''}${vn}${mt.length ? `<div class='tgs'>${mt.join('')}</div>` : ''}`;
  if (isD) return `<div class='rw tp' data-a='dv' data-id='${i.id}' tabindex='0' role='button'><div class='m'>${body}</div>${right}</div>`;
  return `<div class='rw${i.done ? ' done' : ''}'>${chk}<div class='m' data-a='ed' data-id='${i.id}' tabindex='0' role='button'>${body}</div>${right}</div>`;
}
function listFor(t, pre) {
  const td = iso(0); let h = '';
  const l = items.filter(i => i.type === t && vis(i) && (st.filter === 'all' || i.scope === st.filter));
  const P = pre ? (t === 'tasks' ? 'Tasks · ' : 'Reminders · ') : '';
  const grp = (n, a) => { if (a.length) h += `<div class='gh'>${P}${n}</div><div class='gp'>${a.map(row).join('')}</div>`; };
  if (t === 'dates') { const dk = i => { const n = dleft(i); return n < 0 ? 100000 - n : n; }; l.sort((a, b) => dk(a) - dk(b)); grp('Coming up', l.filter(i => dleft(i) >= 0)); grp('Past', l.filter(i => dleft(i) < 0)); }
  else if (t === 'places') { grp('To visit', l.filter(op)); grp('Visited', l.filter(dn)); }
  else if (t === 'tasks') { grp('To do', l.filter(op).sort(sortTasks)); grp('Done', l.filter(dn)); }
  else if (t === 'grocery') {
    const open = l.filter(op);
    if (open.length) grp('To buy', open); else h += `<div class='empty'>List is empty. Tap + or add back below.</div>`;
    const seen = {};
    const rec = l.filter(dn).sort((a, b) => b.doneAt - a.doneAt).filter(i => { const k = i.title.toLowerCase(); if (seen[k]) return false; seen[k] = 1; return true; }).slice(0, 12);
    if (rec.length) h += `<div class='gh'>Recently bought · tap to add back</div><div class='chips'>${rec.map(i => `<button type='button' data-a='ra' data-id='${i.id}'>+ ${esc(i.title)}</button>`).join('')}</div>`;
  } else {
    const o2 = l.filter(op).sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
    grp('Due now', o2.filter(i => i.date <= td)); grp('Upcoming', o2.filter(i => i.date > td)); grp('Done', l.filter(dn));
  }
  return h;
}
function vList() {
  const t = st.tab; let h = '';
  (t === 'todo' ? ['tasks', 'remind'] : [t]).forEach(k => { h += listFor(k, t === 'todo'); });
  if (t === 'dates' && upcoming().length) h += `<button type='button' class='eh' data-a='icalall'>Add all upcoming dates to iPhone Calendar</button><div class='hint' style='text-align:center'>A share sheet opens. Look for Calendar, or tap Save to Files, then open the file and tap Add All.</div>`;
  return h || `<div class='empty'>Nothing here yet. Tap + to add ${t === 'todo' ? 'a task or reminder' : 'a ' + SN[t]}.</div>`;
}
function expRow(i) {
  const n = net(i), sub = (i.paid === st.viewer ? 'You' : U[i.paid]) + ' paid · ' + splitTxt(i) + ' · ' + fmt(i.date, 'dm'), c = cat(i.cat), cc = c ? ccol(c) : col('money');
  const nt = n > 0 ? `<small class='pos'>you lent ${rm(n)}</small>` : (n < 0 ? `<small class='neg'>you borrowed ${rm(-n)}</small>` : `<small>no balance change</small>`);
  return `<div class='rw tp' data-a='exp' data-id='${i.id}' tabindex='0' role='button'><div class='ic' style='background:${rgba(cc, .18)};color:${cc}'>${svg('money', 18)}</div><div class='m'><div class='t'>${esc(i.title)}</div><div class='s'>${esc(sub)}</div>${c ? `<div class='tgs'><span class='tg lb'><span class='sq' style='background:${ccol(c)}'></span>${c.n}</span></div>` : ''}</div><div class='am'><b>${rm(i.amt)}</b>${nt}</div></div>`;
}
function setRow(i) {
  const w = (i.from === st.viewer ? 'You' : U[i.from]) + ' paid ' + (i.to === st.viewer ? 'you' : U[i.to]), sub = i.how + ' · ' + fmt(i.date, 'dm') + (i.note ? ' · ' + i.note : '');
  return `<div class='rw tp' data-a='set' data-id='${i.id}' tabindex='0' role='button'><div class='ic' style='background:${tint('money')};color:${col('money')}'>${svg('swap', 18)}</div><div class='m'><div class='t'>${esc(w)}</div><div class='s'>${esc(sub)}</div><div class='tgs'><span class='tg'>Settlement</span></div></div><div class='am'><b style='color:${col('money')}'>${rm(i.amt)}</b></div></div>`;
}
function vMoney() {
  const bi = balInfo(), ls = lastSet(); let h = '';
  const lb = bi.abs ? (bi.mine > 0 ? U[bi.other].toUpperCase() + ' OWES YOU' : 'YOU OWE ' + U[bi.other].toUpperCase()) : 'ALL SETTLED';
  h += `<div class='hero'><div class='hl2'>${lb}</div><div class='hamt sf'>${bi.abs ? rm(bi.abs) : 'RM 0.00 ✓'}</div><div class='hsub'>${ls ? 'Last settled ' + fmt(ls.date, 'dm') : 'No settlements yet'}</div><div class='hbs'>${bi.abs ? `<button type='button' class='hb pr' data-a='settle'>Settle up</button>` : ''}<button type='button' class='hb' data-a='addexp'>Add expense</button></div></div>`;
  const ms = monthSum(), v = st.viewer, o = v === 'me' ? 'wife' : 'me', pct = ms.t ? Math.round(ms[v] / ms.t * 100) : 0;
  h += `<div class='mcard'><div class='mt1'>${mname(ms.k)} · spent together</div><div class='mt2 sf'>${rm(ms.t)}</div><div class='bar' aria-hidden='true'><i style='width:${pct}%;background:${col('money')}'></i><i style='width:${100 - pct}%;background:${rgba(col('money'), .35)}'></i></div><div class='mt3'><span>You paid <b>${rm(ms[v])}</b></span><span>${U[o]} paid <b>${rm(ms[o])}</b></span></div></div>`;
  const list = items.filter(i => i.type === 'exp' || i.type === 'set').sort((a, b) => (a.date === b.date ? 0 : (a.date < b.date ? 1 : -1)));
  if (!list.length) h += `<div class='empty'>No expenses yet. Tap + to add one.</div>`;
  let cur = '', rows = [];
  const flush = () => { if (rows.length) h += `<div class='gh'>${mname(cur)}</div><div class='gp'>${rows.join('')}</div>`; rows = []; };
  list.forEach(i => { const k = mkey(i.date); if (k !== cur) { flush(); cur = k; } rows.push(i.type === 'exp' ? expRow(i) : setRow(i)); });
  flush(); return h;
}

// ---------- Main render ----------
function render() {
  if (!st.viewer) return;
  const t = st.tab, mn = t === 'money', home = t === 'today', key = t;
  paint(ph, key);
  const T = TABS.find(x => x[0] === t);
  $('#hh-dt').innerHTML = esc(today().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })) + ` <span class='ver'>${VER}</span>`;
  themeBtn();
  $('#hh-h1').textContent = mn ? 'Money' : (home ? greet() : T[2]);
  $('#hh-sub').innerHTML = (home || mn) ? '' : `<div class='seg' role='group' aria-label='Filter'>${[['all', 'All'], ['household', 'Household'], ['personal', 'Personal']].map(f => `<button type='button' data-a='fl' data-v='${f[0]}' class='${st.filter === f[0] ? 'on' : ''}' aria-pressed='${st.filter === f[0]}'>${f[1]}</button>`).join('')}</div>`;
  $('#hh-ct').innerHTML = loading ? `<div class='empty'>Loading…</div>` : (mn ? vMoney() : (home ? vHome() : vList()));
  const ac = attention().length, at = t;
  $('#hh-tb').innerHTML = TABS.map(x => { const on = x[0] === at, c = col(x[0]); return `<button type='button' data-a='tab' data-v='${x[0]}' aria-label='${x[1]}' ${on ? `aria-current='page'` : ''}><span class='bx' style='background:${on ? c : tint(x[0], st.theme === 'dk' ? .16 : .14)};color:${on ? (st.theme === 'dk' ? '#121a17' : '#ffffff') : c}'>${svg(x[0], 21)}</span><span style='color:${c};font-weight:${on ? 700 : 500}'>${x[1]}</span>${x[0] === 'today' && ac ? `<b class='bdg'>${ac}</b>` : ''}</button>`; }).join('');
}
let tt = null;
function toast(m) { const e = $('#hh-tt'); e.textContent = m; e.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => e.classList.remove('show'), 2600); }

// ---------- Forms (bottom sheet) ----------
function pills(k, o, lb, cls) {
  let h = `<div class='lbl'>${lb}</div><div class='pg ${cls || ''}' role='group' aria-label='${lb}'>`;
  o.forEach(x => { const on = String(st.f[k]) === String(x[0]); h += `<button type='button' data-a='pk' data-k='${k}' data-v='${esc(x[0])}' class='${on ? 'on' : ''}' aria-pressed='${on}'>${x[1]}</button>`; });
  return h + '</div>';
}
function multi(k, o, lb) {
  const cur = Array.isArray(st.f[k]) ? st.f[k] : [];
  let h = `<div class='lbl'>${lb}</div><div class='pg' role='group' aria-label='${lb}'>`;
  o.forEach(x => { const on = cur.indexOf(x[0]) >= 0; h += `<button type='button' data-a='mp' data-k='${k}' data-v='${x[0]}' class='${on ? 'on' : ''}' aria-pressed='${on}'>${x[1]}</button>`; });
  return h + `</div><div class='hint'>Tick as many as you like. For real phone alerts, add the date to your iPhone Calendar.</div>`;
}
const inp = (k, lb, ty, pl, ex) => `<label for='hh-f-${k}'>${lb}</label><input class='in' id='hh-f-${k}' data-f='${k}' type='${ty || 'text'}' ${ex || ''} maxlength='120' value='${esc(st.f[k] == null ? '' : st.f[k])}' placeholder='${pl || ''}'>`;
const area = (k, lb, pl) => `<label for='hh-f-${k}'>${lb}</label><textarea class='in' id='hh-f-${k}' data-f='${k}' rows='3' maxlength='300' placeholder='${pl || ''}'>${esc(st.f[k] || '')}</textarea>`;
function stars() { let h = `<div class='lbl'>Your rating</div><div class='pg st' role='group' aria-label='Rating'>`; for (let n = 1; n <= 5; n++) h += `<button type='button' data-a='pk' data-k='rating' data-v='${n}' class='${n <= st.f.rating ? 'on' : ''}' aria-label='${n} star${n > 1 ? 's' : ''}'>★</button>`; return h + '</div>'; }
const btns = (del, sv) => `<div class='err' id='hh-er' aria-live='polite'></div><div class='btns'><button type='button' data-a='cn'>Cancel</button>${del ? `<button type='button' class='dl' data-a='dl'>Delete</button>` : ''}<button type='button' class='sv' data-a='sv'>${sv}</button></div>`;
const whoOpts = () => [['me', who('me')], ['wife', who('wife')], ['both', 'Both']];
const lblOpts = () => [['', 'None']].concat(LBL.map(L => [L.id, `<span class='sq' style='background:${lcol(L)}'></span>${esc(L.n)}`]));
function splitPills() {
  const f = st.f, cur = f.kind === 'only' ? 'only:' + f.only : f.kind;
  const o = [['equal', 'Equally'], ['custom', 'Custom'], ['only:me', 'Only ' + U.me], ['only:wife', 'Only ' + U.wife]];
  let h = `<div class='lbl'>How to split</div><div class='pg' role='group' aria-label='How to split'>`;
  o.forEach(x => { const on = cur === x[0]; h += `<button type='button' data-a='sp' data-k='sp' data-v='${x[0]}' class='${on ? 'on' : ''}' aria-pressed='${on}'>${x[1]}</button>`; });
  return h + '</div>';
}
function customBlock() {
  const pc = st.f.cmode === 'pct';
  return `<div class='lbl'>Custom split by</div><div class='pg'><button type='button' data-a='cm' data-k='cm' data-v='amt' class='${pc ? '' : 'on'}'>RM amount</button><button type='button' data-a='cm' data-k='cm' data-v='pct' class='${pc ? 'on' : ''}'>Percent</button></div><div class='two'><div>${inp('cme', U.me + (pc ? ' (%)' : ' (RM)'), 'text', '', `inputmode='decimal'`)}</div><div>${inp('cwife', U.wife + (pc ? ' (%)' : ' (RM)'), 'text', '', `inputmode='decimal'`)}</div></div>`;
}
function calc(f) {
  const a = toC(f.amt); if (!(a > 0)) return { err: 'Enter an amount to see the split.', soft: true }; if (a > 100000000) return { err: 'That amount is too large.' };
  let s;
  if (f.kind === 'equal') s = eqS(a, f.paid);
  else if (f.kind === 'only') { s = { me: 0, wife: 0 }; s[f.only] = a; }
  else if (f.cmode === 'pct') { const p = parseFloat(f.cme); if (!isFinite(p) || p < 0 || p > 100) return { err: 'Enter a percent between 0 and 100.' }; const m = Math.round(a * p / 100); s = { me: m, wife: a - m }; }
  else { const m2 = toC(f.cme), w2 = toC(f.cwife); if (!(m2 >= 0) || !(w2 >= 0)) return { err: 'Enter both amounts.' }; if (m2 + w2 !== a) return { err: 'Shares add up to ' + rm(m2 + w2) + ', but the total is ' + rm(a) + '.' }; s = { me: m2, wife: w2 }; }
  return { a, s };
}
const syncIn = () => $('#hh-pn').querySelectorAll('[data-f]').forEach(e => { st.f[e.dataset.f] = e.value; });
const bad = m => { const e = $('#hh-er'); if (e) e.textContent = m; };
function updHint() {
  const el = $('#hh-res'); if (!el) return; syncIn(); const f = st.f;
  if (st.mode === 'exp') { const c = calc(f); if (c.err) { el.className = c.soft ? 'res' : 'res bad'; el.textContent = c.err; return; } const o = f.paid === 'me' ? 'wife' : 'me'; el.className = 'res'; el.textContent = c.s[o] ? owes(o, f.paid, c.s[o]) : 'No balance change. The person who paid carries the whole amount.'; }
  else if (st.mode === 'settle') { const a = toC(f.amt), b = Math.abs(bal()); if (!(a > 0)) { el.className = 'res bad'; el.textContent = 'Enter the amount paid.'; return; } if (a > b) { el.className = 'res bad'; el.textContent = 'That is more than the balance of ' + rm(b) + '.'; return; } el.className = 'res'; el.textContent = a === b ? 'This clears the balance. All settled.' : 'Partly settled. ' + rm(b - a) + ' will still be owed.'; }
}
function renderSheet() {
  const f = st.f, t = st.type, M = st.mode; let h = `<div class='grab'></div>`;
  if (M === 'visit') { h += `<h2 class='sf'>Mark as visited</h2><div class='s'>${esc(f.title)}</div>` + stars() + inp('vnote', 'Notes after visiting', 'text', 'How was it?') + btns(false, 'Save as visited'); }
  else if (M === 'exp') {
    h += `<h2 class='sf'>${st.editId ? 'Edit' : 'New'} expense</h2>` + inp('title', 'What was it for?', 'text', 'e.g. Dinner, petrol, groceries') + inp('amt', 'Amount (RM)', 'text', '0.00', `inputmode='decimal'`) + pills('paid', [['me', who2('me')], ['wife', who2('wife')]], 'Who paid') + splitPills();
    if (f.kind === 'custom') h += customBlock();
    h += pills('cat', [['', 'None']].concat(CATS.map(c => [c.id, `<span class='sq' style='background:${ccol(c)}'></span>${c.n}`])), 'Category (optional)') + inp('date', 'Date', 'date') + `<div class='res' id='hh-res' aria-live='polite'></div>` + btns(!!st.editId, 'Save');
  } else if (M === 'settle') {
    const b = Math.abs(bal());
    h += `<h2 class='sf'>Settle up</h2><div class='s'>${f.from === st.viewer ? 'You pay ' + U[f.to] : U[f.from] + ' pays you'}</div><div class='nt'><small>Balance now</small>${rm(b)}</div>` + inp('amt', 'Amount paid (RM)', 'text', '0.00', `inputmode='decimal'`) + `<div class='pg' style='margin-top:8px'><button type='button' data-a='sq' data-v='full'>Full amount</button><button type='button' data-a='sq' data-v='half'>Half</button></div>` + pills('how', [['Bank transfer', 'Bank transfer'], ['DuitNow', 'DuitNow'], ['Cash', 'Cash'], ['Other', 'Other']], 'How was it paid') + inp('note', 'Note (optional)', 'text', 'e.g. paid after dinner') + inp('date', 'Date', 'date') + `<div class='res' id='hh-res' aria-live='polite'></div><div class='hint'>Home Hub only records the payment. It cannot move money.</div>` + btns(false, 'Record payment');
  } else if (M === 'setview') {
    const s = find(st.editId); if (!s) { closeSheet(); return; }
    h += `<h2 class='sf'>${esc((s.from === st.viewer ? 'You' : U[s.from]) + ' paid ' + (s.to === st.viewer ? 'you' : U[s.to]))}</h2><div class='s'>${fmt(s.date, 'dm')} · ${esc(s.how)}</div><div class='bigam sf'>${rm(s.amt)}</div>${s.note ? `<div class='nt'><small>Note</small>${esc(s.note)}</div>` : ''}<div class='err' id='hh-er'></div><div class='btns'><button type='button' data-a='cn'>Close</button><button type='button' class='dl' data-a='dl'>Delete</button></div>`;
  } else if (M === 'pick') {
    h += `<h2 class='sf'>${st.pk ? 'Task or reminder' : 'Add something'}</h2><div class='pick'>`;
    [['money', 'Expense'], ['dates', 'Important date'], ['places', 'Place to visit'], ['tasks', 'Task'], ['grocery', 'Grocery item'], ['remind', 'Reminder']].filter(x => !st.pk || st.pk.indexOf(x[0]) >= 0).forEach(x => { h += `<button type='button' data-a='pnew' data-v='${x[0]}' style='background:${tint(x[0], st.theme === 'dk' ? .22 : .14)}'><span style='color:${col(x[0])}'>${svg(x[0], 22)}</span>${x[1]}</button>`; });
    h += `</div><div class='btns' style='margin-top:14px'><button type='button' data-a='cn'>Cancel</button></div>`;
  } else if (M === 'layout') {
    h += `<h2 class='sf'>Edit Home</h2><div class='hint' style='margin:0 0 6px'>Choose what shows on ${esc(U[st.viewer])}'s Home. Drag ☰ or use the arrows to reorder.</div><div id='hh-ll'>`;
    LAY.forEach((c, i, a) => { h += `<div class='er' data-cid='${c.id}'><button type='button' class='sw${c.on ? ' on' : ''}' data-a='lt' data-c='${c.id}' role='switch' aria-checked='${c.on ? 'true' : 'false'}' aria-label='Show ${cname(c.id)}'><i></i></button><span class='en'>${cname(c.id)}</span><button type='button' class='ar' data-a='lu' data-c='${c.id}' aria-label='Move ${cname(c.id)} up'${i === 0 ? ' disabled' : ''}>▲</button><button type='button' class='ar' data-a='ld' data-c='${c.id}' aria-label='Move ${cname(c.id)} down'${i === a.length - 1 ? ' disabled' : ''}>▼</button><span class='dh' aria-hidden='true'>☰</span></div>`; });
    h += `</div><div class='btns' style='margin-top:14px'><button type='button' class='sv' data-a='cn'>Done</button></div>`;
  } else if (M === 'view') {
    const i = find(st.editId); if (!i) { closeSheet(); return; } const inf = dinfo(i), n = inf.n;
    h += `<h2 class='sf'>${esc(i.title)}</h2><div class='s'>${dsub(i)}${i.scope === 'personal' ? ' · Private' : ''}</div>${i.lbl ? `<div class='tgs'>${ltag(i.lbl)}</div>` : ''}<div class='big sf'>${inf.on ? 'Now' : (n < 0 ? 'Past' : pad(n))}</div><div class='s'>${inf.on ? 'Ongoing, day ' + inf.day + ' of ' + (inf.span + 1) : (n < 0 ? 'This date has passed' : (n === 0 ? 'It is today' : (n === 1 ? 'day to go' : 'days to go')))}</div><div class='nt'><small>Notes</small>${i.note ? esc(i.note) : `<span class='mu2'>No notes added</span>`}</div><div class='nt'><small>Remind me</small>${remList(i).length ? remList(i).slice().sort((a, b) => b - a).map(d => lab(REM, d)).join(', ') : 'No reminder'}</div><div class='btns' style='margin-top:14px'><button type='button' class='sv' data-a='ical' data-id='${i.id}'>Add to iPhone Calendar</button></div><div class='hint'>A share sheet opens. Look for Calendar, or tap Save to Files, then open the file and tap Add.</div><div class='btns'><button type='button' data-a='cn'>Close</button><button type='button' data-a='ed' data-id='${i.id}'>Edit</button></div>`;
  } else if (M === 'labels') {
    h += `<h2 class='sf'>Colour labels</h2><div class='hint' style='margin-top:0'>Shared by you and ${esc(U[st.viewer === 'me' ? 'wife' : 'me'])}. Type a new name to rename.</div>`;
    LBL.forEach(L => { h += `<div class='lr'><span class='lsq' style='background:${lcol(L)}'></span><input class='in' data-l='${L.id}' maxlength='20' value='${esc(L.n)}' aria-label='Name for this colour'><button type='button' class='ar' data-a='ldel' data-ld='${L.id}' aria-label='Delete ${esc(L.n)}'>✕</button></div>`; });
    if (!LBL.length) h += `<div class='hint'>No colour labels. Tap + Add a colour to make one.</div>`;
    if (LBL.length < 10) h += `<button type='button' class='linkb' data-a='ladd'>+ Add a colour</button>`;
    h += `<div class='err' id='hh-er'></div><div class='btns'><button type='button' data-a='lback'>Back</button><button type='button' class='sv' data-a='lsave'>Save names</button></div>`;
  } else {
    h += `<h2 class='sf'>${st.editId ? 'Edit' : 'New'} ${SN[t]}</h2>` + inp('title', t === 'grocery' ? 'Item' : (t === 'dates' ? 'Occasion' : (t === 'places' ? 'Place' : 'Title')), 'text') + pills('scope', [['household', 'Household (both)'], ['personal', 'Personal (only me)']], 'Who sees this');
    if (t === 'dates') h += `<div class='two'><div>${inp('date', 'Start date', 'date')}</div><div>${inp('endDate', 'End date (optional)', 'date')}</div></div><div class='two'><div>${inp('time', 'Start time (optional)', 'time')}</div><div>${inp('endTime', 'End time (optional)', 'time')}</div></div><button type='button' class='linkb' data-a='clr' data-v='end'>Clear end date</button> <button type='button' class='linkb' data-a='clr' data-v='times'>Clear times</button><div class='hint'>Leave the end date empty for a single day.</div>` + pills('lbl', lblOpts(), 'Colour label (optional)', 'lp') + `<button type='button' class='linkb' data-a='lbls'>Edit colour names</button>` + pills('yearly', [[true, 'Every year'], [false, 'One time']], 'Repeat') + multi('reminders', REMD, 'Remind me') + area('note', 'Notes (optional)', 'Gift ideas, booking details');
    if (t === 'places') { h += inp('note', 'Note (optional)', 'text') + pills('tag', TAGS, 'Tag (optional)') + inp('link', 'Link (optional)', 'url', 'Google Maps, Instagram or website') + `<button type='button' class='linkb' data-a='paste'>Paste link from clipboard</button>`; if (f.done) h += stars() + inp('vnote', 'Notes after visiting', 'text'); }
    if (t === 'tasks') { h += inp('date', 'Due date (optional)', 'date') + pills('repeat', REP, 'Repeat') + pills('prio', [[false, 'Normal'], [true, '⚑ Priority']], 'Priority'); if (f.scope === 'household') h += pills('assign', whoOpts(), 'Assign to'); }
    if (t === 'grocery') h += inp('note', 'Note (optional)', 'text', 'e.g. 2 bottles, brand');
    if (t === 'remind') { h += `<div class='two'><div>${inp('date', 'Date', 'date')}</div><div>${inp('time', 'Time', 'time')}</div></div>` + pills('repeat', REP, 'Repeat') + pills('when', WHEN, 'Alert me'); h += f.scope === 'household' ? pills('alert', whoOpts(), 'Who gets alerted') : `<div class='hint'>Personal reminders only alert you.</div>`; }
    h += btns(!!st.editId, 'Save');
  }
  $('#hh-pn').innerHTML = h; updHint();
}
const pnPaint = k => paint($('#hh-pn'), k);
function openSh() { $('#hh-sh').classList.add('open'); $('#hh-pn').scrollTop = 0; }
function closeSheet() { $('#hh-sh').classList.remove('open'); st.mode = null; st.editId = null; st.back = null; }
function openPick(only) { st.mode = 'pick'; st.editId = null; st.pk = only || null; pnPaint(only ? 'todo' : 'today'); renderSheet(); openSh(); }
function openLayout() { const sc = $('#hh-pn').scrollTop; st.mode = 'layout'; pnPaint('today'); renderSheet(); $('#hh-sh').classList.add('open'); $('#hh-pn').scrollTop = sc; }
const defs = t => Object.assign({ title: '', note: '', scope: st.filter === 'personal' ? 'personal' : 'household', date: t === 'remind' ? iso(0) : '', time: '09:00', yearly: true, remind: 1, lbl: '', tag: '', link: '', rating: 0, vnote: '', assign: 'both', repeat: 'none', prio: false, alert: 'both', when: 0, done: false, doneAt: 0 }, t === 'dates' ? { time: '', endDate: '', endTime: '', reminders: [], remind: -1 } : {});
function openSheet(id, type) {
  const it = id ? find(id) : null; st.mode = 'edit'; st.editId = it ? it.id : null; st.type = it ? it.type : type;
  st.f = it ? { ...it } : defs(type);
  if (st.type === 'dates' && !Array.isArray(st.f.reminders)) { st.f.reminders = remList(st.f); st.f.time = ''; st.f.endTime = ''; }
  pnPaint(st.type); renderSheet(); openSh();
  const e = $('#hh-f-title'); if (e && !it) e.focus();
}
function openVisit(it) { st.mode = 'visit'; st.editId = it.id; st.type = 'places'; st.f = { title: it.title, rating: it.rating || 0, vnote: it.vnote || '' }; pnPaint('places'); renderSheet(); openSh(); }
function openDetail(id) { const i = find(id); if (!i) return; st.mode = 'view'; st.editId = i.id; st.type = 'dates'; pnPaint('dates'); renderSheet(); openSh(); }
function openExp(id) {
  const it = id ? find(id) : null; st.mode = 'exp'; st.editId = it ? it.id : null;
  st.f = it ? { title: it.title, amt: plain(it.amt), paid: it.paid, kind: it.kind, only: it.only || 'me', cmode: 'amt', cme: plain(it.sh.me), cwife: plain(it.sh.wife), cat: it.cat, date: it.date }
            : { title: '', amt: '', paid: st.viewer, kind: 'equal', only: 'wife', cmode: 'amt', cme: '', cwife: '', cat: '', date: iso(0) };
  pnPaint('money'); renderSheet(); openSh(); const e = $('#hh-f-title'); if (e && !it) e.focus();
}
function openSettle() {
  const b = bal(); if (!b) { toast('Nothing to settle'); return; }
  const from = b > 0 ? 'wife' : 'me';
  st.mode = 'settle'; st.editId = null; st.f = { amt: plain(Math.abs(b)), how: 'DuitNow', note: '', date: iso(0), from, to: from === 'me' ? 'wife' : 'me' };
  pnPaint('money'); renderSheet(); openSh();
}
function openSetView(id) { st.mode = 'setview'; st.editId = id; pnPaint('money'); renderSheet(); openSh(); }
function seedCustom() { const f = st.f; if (f.cmode === 'pct') { f.cme = '50'; f.cwife = '50'; } else { const a = toC(f.amt); if (a > 0) { const h = Math.floor(a / 2); f.cme = plain(h); f.cwife = plain(a - h); } else { f.cme = ''; f.cwife = ''; } } }
function reflow(k, v) {
  const pn = $('#hh-pn'), sc = pn.scrollTop; renderSheet(); pn.scrollTop = sc;
  const b = Array.from(pn.querySelectorAll('[data-k]')).find(x => x.dataset.k === k && x.dataset.v === v); if (b) b.focus();
}
function syncLabels() { $('#hh-pn').querySelectorAll('[data-l]').forEach(e => { const L = lbl(e.dataset.l), v = e.value.trim(); if (L && v) L.n = v.slice(0, 20); }); }

function rr() { const pn = $('#hh-pn'), sc = pn.scrollTop; renderSheet(); pn.scrollTop = sc; }
function nextCol() { const used = {}; LBL.forEach(L => { used[L.c % 10] = 1; }); for (let c = 0; c < 10; c++) if (!used[c]) return c; return LBL.length % 10; }

// ---------- Calendar file (.ics) ----------
const p2 = n => ('0' + n).slice(-2);
const icsD = d => d.getFullYear() + p2(d.getMonth() + 1) + p2(d.getDate());
const icsDT = d => icsD(d) + 'T' + p2(d.getHours()) + p2(d.getMinutes()) + '00';
const icsEsc = v => String(v || '').replace(/\\/g, '\\\\').replace(/\r?\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;');
const icsFold = line => { let o = ''; while (line.length > 60) { o += line.slice(0, 60) + '\r\n '; line = line.slice(60); } return o + line; };
const TM = /^[0-9][0-9]:[0-9][0-9]/;
function icsEvent(i) {
  const sd = parse(i.date); if (!sd) return '';
  const ex = parse(i.endDate), span = (ex && i.endDate > i.date) ? Math.round((ex - sd) / 86400000) : 0;
  const ed = new Date(sd.getFullYear(), sd.getMonth(), sd.getDate() + span);
  const stamp = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  const timed = TM.test(dtm(i)), L = ['BEGIN:VEVENT', 'UID:' + i.id + '@homehub', 'DTSTAMP:' + stamp, 'SUMMARY:' + icsEsc(i.title)];
  if (!timed) { L.push('DTSTART;VALUE=DATE:' + icsD(sd), 'DTEND;VALUE=DATE:' + icsD(new Date(ed.getFullYear(), ed.getMonth(), ed.getDate() + 1))); }
  else {
    const h = +dtm(i).slice(0, 2), m = +dtm(i).slice(3, 5), s = new Date(sd.getFullYear(), sd.getMonth(), sd.getDate(), h, m);
    let e = TM.test(dtm2(i)) ? new Date(ed.getFullYear(), ed.getMonth(), ed.getDate(), +dtm2(i).slice(0, 2), +dtm2(i).slice(3, 5)) : new Date(ed.getFullYear(), ed.getMonth(), ed.getDate(), h, m + 60);
    if (e <= s) e = new Date(s.getTime() + 3600000);
    L.push('DTSTART:' + icsDT(s), 'DTEND:' + icsDT(e));
  }
  if (i.note) L.push('DESCRIPTION:' + icsEsc(i.note));
  if (i.yearly) L.push('RRULE:FREQ=YEARLY');
  remList(i).slice().sort((a, b) => b - a).forEach(d => {
    let trg; if (timed) trg = d ? '-PT' + (d * 1440) + 'M' : 'PT0S'; else { const mi = d * 1440 - 540; trg = mi > 0 ? '-PT' + mi + 'M' : 'PT' + (-mi) + 'M'; }
    L.push('BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:' + icsEsc(i.title), 'TRIGGER:' + trg, 'END:VALARM');
  });
  L.push('END:VEVENT'); return L.map(icsFold).join('\r\n');
}
const icsFile = list => ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Home Hub//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', 'X-WR-CALNAME:Home Hub'].concat(list.map(icsEvent).filter(Boolean), ['END:VCALENDAR']).join('\r\n') + '\r\n';
const icsName = t => ((String(t || '').replace(/[^a-z0-9]+/gi, '-').replace(/^-+|-+$/g, '') || 'date').toLowerCase()) + '.ics';
function dlIcs(file) { const u = URL.createObjectURL(file), a = document.createElement('a'); a.href = u; a.download = file.name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000); }
function shareIcs(name, text) { // backup: the share sheet (Save to Files, then open the file)
  let file; try { file = new File([text], name, { type: 'text/calendar' }); } catch (x) { toast('This phone cannot make a calendar file.'); return; }
  if (navigator.canShare && navigator.canShare({ files: [file] })) navigator.share({ files: [file], title: 'Home Hub' }).catch(e => { if (!e || e.name !== 'AbortError') dlIcs(file); });
  else dlIcs(file);
}
const upcoming = () => items.filter(i => i.type === 'dates' && vis(i) && (i.yearly || dleft(i) >= 0));

// ---------- Refresh and update check ----------
async function doRefresh() {
  toast('Updating…');
  try {
    if (navigator.serviceWorker) { const regs = await navigator.serviceWorker.getRegistrations(); await Promise.all(regs.map(r => r.unregister())); }
    if (window.caches) { const ks = await caches.keys(); await Promise.all(ks.map(k => caches.delete(k))); }
    await Promise.all(['./', './index.html', './app.js', './data.js', './styles.css', './firebase-config.js', './sw.js', './manifest.webmanifest'].map(u => fetch(u, { cache: 'reload' }).catch(() => { })));
  } catch (x) { }
  location.reload();
}
function checkUpdate() { // asks the site which version is live; shows the green bar if it is not this one
  if (!st.viewer) return;
  fetch('./app.js', { cache: 'no-store' }).then(r => r.text()).then(t => { const m = t.match(/const VER = '([^']+)'/); $('#hh-up').hidden = !(m && m[1] !== VER); }).catch(() => { });
}

// ---------- Save actions ----------
function saveExp() {
  syncIn(); const f = st.f, t = String(f.title || '').trim();
  if (!t) { bad('Please enter what it was for.'); return; }
  const c = calc(f); if (c.err) { bad(c.err); return; }
  if (!parse(f.date)) { bad('Please pick a date.'); return; }
  const rec = { title: t.slice(0, 60), amt: c.a, paid: f.paid, kind: f.kind, only: f.kind === 'only' ? f.only : '', sh: c.s, cat: f.cat || '', date: f.date };
  const ed = !!st.editId;
  if (ed) commit(Object.assign(find(st.editId), rec));
  else commit(Object.assign(rec, { id: D.newId(), type: 'exp', scope: 'household', owner: st.viewer }));
  closeSheet(); render(); toast(ed ? 'Expense updated' : 'Expense added. Balance updated.');
}
function saveSet() {
  syncIn(); const f = st.f, a = toC(f.amt), b = Math.abs(bal());
  if (!(a > 0)) { bad('Enter the amount paid.'); return; }
  if (a > b) { bad('That is more than the balance of ' + rm(b) + '.'); return; }
  if (!parse(f.date)) { bad('Please pick a date.'); return; }
  commit({ id: D.newId(), type: 'set', scope: 'household', owner: st.viewer, from: f.from, to: f.to, amt: a, how: f.how, note: String(f.note || '').trim().slice(0, 60), date: f.date });
  closeSheet(); render(); toast(a === b ? 'All settled. Nice!' : 'Partly settled. ' + rm(b - a) + ' still to go');
}
function save() {
  syncIn(); const f = st.f, t = st.type;
  if (st.mode === 'visit') { const v = find(st.editId); if (v) { v.done = true; v.rating = +f.rating || 0; v.vnote = String(f.vnote || '').trim(); commit(v); } closeSheet(); render(); toast('Moved to Visited'); return; }
  f.title = String(f.title || '').trim(); f.note = String(f.note || '').trim(); f.vnote = String(f.vnote || '').trim();
  if (!f.title) { bad('Please enter ' + (t === 'grocery' ? 'an item.' : 'a title.')); return; }
  if ((t === 'dates' || t === 'remind') && !parse(f.date)) { bad('Please pick a date.'); return; }
  if (t === 'remind' && !/^[0-9][0-9]:[0-9][0-9]/.test(f.time || '')) { bad('Please pick a time.'); return; }
  if (t === 'tasks' && f.date && !parse(f.date)) { bad('That date does not look right.'); return; }
  if (t === 'tasks' && f.repeat !== 'none' && !parse(f.date)) { bad('Repeating tasks need a due date.'); return; }
  if (t === 'dates') {
    f.endDate = String(f.endDate || '').trim(); f.time = String(f.time || '').trim(); f.endTime = String(f.endTime || '').trim();
    if (f.endDate && !parse(f.endDate)) { bad('That end date does not look right.'); return; }
    if (f.endDate && f.endDate < f.date) { bad('The end date must be on or after the start date.'); return; }
    if (f.endDate === f.date) f.endDate = '';
    if ((f.time && !TM.test(f.time)) || (f.endTime && !TM.test(f.endTime))) { bad('That time does not look right.'); return; }
    if (f.endTime && !f.time) { bad('Add a start time too, or clear the end time.'); return; }
    if (f.endTime && !f.endDate && f.endTime <= f.time) { bad('The end time must be after the start time.'); return; }
    f.reminders = (Array.isArray(f.reminders) ? f.reminders : []).map(Number).filter((v, ix, a) => isFinite(v) && a.indexOf(v) === ix).sort((a, b) => b - a);
    f.remind = f.reminders.length ? f.reminders[0] : -1;
    if (f.lbl && !lbl(f.lbl)) f.lbl = '';
  }
  let l = String(f.link || '').trim();
  if (l) { const lo = l.toLowerCase(); if (lo.indexOf('http://') !== 0 && lo.indexOf('https://') !== 0) l = 'https://' + l; const host = (l.split('//')[1] || '').split('/')[0]; if (host.indexOf('.') < 1 || l.indexOf(' ') >= 0) { bad('That link does not look right.'); return; } }
  f.link = l; if (f.scope === 'personal') f.owner = st.viewer;
  if (st.editId) commit(Object.assign(find(st.editId), f));
  else commit(Object.assign({}, f, { id: D.newId(), type: t, owner: st.viewer, done: false }));
  closeSheet(); render(); toast('Saved');
}
function toggle(id) {
  const it = find(id); if (!it) return;
  if (it.type === 'places' && !it.done) { openVisit(it); return; }
  if (!it.done && it.repeat && it.repeat !== 'none' && parse(it.date)) {
    let n = addRep(it.date, it.repeat), g = 0; while (n < iso(0) && g < 400) { n = addRep(n, it.repeat); g++; }
    it.date = n; commit(it); render(); toast('Done. Next one: ' + fmt(n)); return;
  }
  it.done = !it.done; if (it.done) it.doneAt = Date.now();
  commit(it); if (it.type === 'grocery' && it.done) { pruneGroceries(); toast(it.title + ' ticked off'); }
  render();
}
function moveCard(id, d) { const i = LAY.findIndex(c => c.id === id), j = i + d; if (i < 0 || j < 0 || j >= LAY.length) return; const x = LAY[i]; LAY[i] = LAY[j]; LAY[j] = x; saveLay(); render(); openLayout(); }

// ---------- Taps ----------
document.addEventListener('click', e => {
  if (e.target === $('#hh-sh')) { closeSheet(); return; }
  const w = e.target.closest('[data-w]'); if (w) { lgWho = w.dataset.w; drawWho(); return; }
  const el = e.target.closest('[data-a]'); if (!el || !ph.contains(el)) return;
  const a = el.dataset.a, id = el.dataset.id;
  if (a === 'tab') { st.scr = 'tab'; st.tab = el.dataset.v; $('#hh-ct').scrollTop = 0; render(); }
  else if (a === 'back') { st.scr = 'tab'; st.tab = 'today'; render(); $('#hh-ct').scrollTop = 0; }
  else if (a === 'openm') { st.scr = 'tab'; st.tab = 'money'; render(); $('#hh-ct').scrollTop = 0; }
  else if (a === 'so') { D.signOutNow(); }
  else if (a === 'fl') { st.filter = el.dataset.v; render(); }
  else if (a === 'add') { if (st.tab === 'money') openExp(null); else if (st.tab === 'today') openPick(); else if (st.tab === 'todo') openPick(['tasks', 'remind']); else openSheet(null, st.tab); }
  else if (a === 'addexp') openExp(null);
  else if (a === 'pnew') { if (el.dataset.v === 'money') openExp(null); else openSheet(null, el.dataset.v); }
  else if (a === 'settle') openSettle();
  else if (a === 'exp') openExp(id);
  else if (a === 'set') openSetView(id);
  else if (a === 'eh') openLayout();
  else if (a === 'lt') { const c = LAY.find(x => x.id === el.dataset.c), onN = LAY.filter(x => x.on).length; if (c.on && onN <= 1) { toast('Keep at least one card on'); return; } c.on = c.on ? 0 : 1; saveLay(); render(); openLayout(); }
  else if (a === 'lu') moveCard(el.dataset.c, -1);
  else if (a === 'ld') moveCard(el.dataset.c, 1);
  else if (a === 'odgo') { st.scr = 'tab'; st.tab = 'todo'; $('#hh-ct').scrollTop = 0; render(); }
  else if (a === 'ed') openSheet(id);
  else if (a === 'dv') openDetail(id);
  else if (a === 'tg') toggle(id);
  else if (a === 'lk') { const it = find(id); if (it && it.link) window.open(it.link, '_blank', 'noopener'); }
  else if (a === 'ra') { const r = find(id), k = r.title.toLowerCase(); if (items.some(x => x.type === 'grocery' && !x.done && vis(x) && x.title.toLowerCase() === k)) { toast(r.title + ' is already on the list'); return; } r.done = false; commit(r); render(); toast(r.title + ' added back'); }
  else if (a === 'pk') { syncIn(); const v = el.dataset.v, val = v === 'true' ? true : (v === 'false' ? false : (/^-?[0-9]+$/.test(v) ? Number(v) : v)); st.f[el.dataset.k] = val; reflow(el.dataset.k, v); }
  else if (a === 'sp') { syncIn(); const sv = el.dataset.v; if (sv.indexOf('only:') === 0) { st.f.kind = 'only'; st.f.only = sv.slice(5); } else st.f.kind = sv; if (st.f.kind === 'custom') seedCustom(); reflow('sp', sv); }
  else if (a === 'cm') { syncIn(); st.f.cmode = el.dataset.v; seedCustom(); reflow('cm', el.dataset.v); }
  else if (a === 'sq') { syncIn(); const bb = Math.abs(bal()); st.f.amt = plain(el.dataset.v === 'full' ? bb : Math.floor(bb / 2)); const sc = $('#hh-pn').scrollTop; renderSheet(); $('#hh-pn').scrollTop = sc; }
  else if (a === 'lbls') { syncIn(); st.back = { type: st.type, editId: st.editId, f: st.f }; st.mode = 'labels'; pnPaint('dates'); renderSheet(); $('#hh-pn').scrollTop = 0; }
  else if (a === 'ladd') { syncLabels(); if (LBL.length < 10) LBL.push({ id: 'L' + (Date.now() % 100000), n: 'New label', c: nextCol() }); D.saveLabels(LBL).catch(fail); renderSheet(); }
  else if (a === 'lsave' || a === 'lback') {
    if (a === 'lsave') { syncLabels(); D.saveLabels(LBL).catch(fail); toast('Colour names saved'); }
    const bk = st.back;
    if (bk) { st.mode = 'edit'; st.type = bk.type; st.editId = bk.editId; st.f = bk.f; st.back = null; pnPaint(st.type); renderSheet(); } else closeSheet();
    render();
  }
  else if (a === 'refresh') doRefresh();
  else if (a === 'theme') { themePref = themePref === 'auto' ? 'light' : (themePref === 'light' ? 'dark' : 'auto'); try { localStorage.setItem('hh-theme', themePref); } catch (x) { } applyTheme(); render(); toast(themePref === 'auto' ? 'Colour mode: Auto (follows your iPhone)' : (themePref === 'light' ? 'Colour mode: Day' : 'Colour mode: Dark')); }
  else if (a === 'mp') { syncIn(); const k = el.dataset.k, v = Number(el.dataset.v), cur = Array.isArray(st.f[k]) ? st.f[k].slice() : [], ix = cur.indexOf(v); if (ix >= 0) cur.splice(ix, 1); else cur.push(v); st.f[k] = cur; reflow(k, el.dataset.v); }
  else if (a === 'clr') { syncIn(); if (el.dataset.v === 'end') st.f.endDate = ''; else { st.f.time = ''; st.f.endTime = ''; } rr(); }
  else if (a === 'paste') {
    syncIn();
    if (!navigator.clipboard || !navigator.clipboard.readText) { toast('Paste is not available here. Long-press the link box and paste.'); return; }
    navigator.clipboard.readText().then(tx => {
      const mm = String(tx || '').match(/https?:\/\/[^\s]+/);
      if (!mm) { toast('No link found. Copy the link in Instagram first.'); return; }
      if (st.mode !== 'edit') return;
      st.f.link = mm[0]; rr(); toast(st.f.title ? 'Link pasted' : 'Link pasted. Now type the place name.');
    }).catch(() => toast('Could not paste. Long-press the link box and paste.'));
  }
  else if (a === 'ical') { const it = find(id); if (it) shareIcs(icsName(it.title), icsFile([it])); }
  else if (a === 'icalall') { const l = upcoming(); if (!l.length) { toast('No upcoming dates'); return; } shareIcs('home-hub-dates.ics', icsFile(l)); }
  else if (a === 'ldel') { if (!el.dataset.sure) { el.dataset.sure = '1'; el.textContent = 'Sure?'; return; } syncLabels(); LBL = LBL.filter(L => L.id !== el.dataset.ld); D.saveLabels(LBL).catch(fail); renderSheet(); toast('Colour label deleted'); }
  else if (a === 'sv') { if (st.mode === 'exp') saveExp(); else if (st.mode === 'settle') saveSet(); else save(); }
  else if (a === 'cn') closeSheet();
  else if (a === 'dl') {
    if (!el.dataset.sure) { el.dataset.sure = '1'; el.textContent = 'Tap again'; return; }
    const eid = st.editId, ws = st.mode === 'setview', ex = st.mode === 'exp';
    drop(eid); closeSheet(); render(); toast(ws ? 'Payment removed. Balance updated.' : (ex ? 'Expense deleted. Balance updated.' : 'Deleted'));
  }
});
document.addEventListener('input', e => {
  const t = e.target; if (!t || !t.dataset || !t.dataset.f) return; syncIn(); const f = st.f;
  if (st.mode === 'exp' && f.kind === 'custom' && (t.dataset.f === 'cme' || t.dataset.f === 'cwife')) {
    const oe = $('#hh-f-' + (t.dataset.f === 'cme' ? 'cwife' : 'cme'));
    if (f.cmode === 'pct') { const p = parseFloat(t.value); oe.value = (isFinite(p) && p >= 0 && p <= 100) ? String(Math.round((100 - p) * 100) / 100) : ''; }
    else { const a = toC(f.amt), x = toC(t.value); oe.value = (a > 0 && x >= 0 && x <= a) ? plain(a - x) : ''; }
  }
  updHint();
});
// Drag to reorder the Home cards (arrows are the backup)
let drag = null;
document.addEventListener('pointerdown', e => { const h = e.target.closest('.dh'); if (!h) return; const row = h.closest('.er'); drag = { row, list: row.parentNode }; row.classList.add('drg'); try { h.setPointerCapture(e.pointerId); } catch (x) { } e.preventDefault(); });
document.addEventListener('pointermove', e => {
  if (!drag) return;
  const rows = Array.from(drag.list.children).filter(r => r !== drag.row); let before = null;
  for (const r of rows) { const b = r.getBoundingClientRect(); if (e.clientY < b.top + b.height / 2) { before = r; break; } }
  if (before !== drag.row.nextSibling) drag.list.insertBefore(drag.row, before);
});
function endDrag() {
  if (!drag) return; const ids = Array.from(drag.list.children).map(r => r.dataset.cid), m = {}; LAY.forEach(c => { m[c.id] = c; });
  LAY = ids.map(id => m[id]); drag = null; saveLay(); render(); openLayout();
}
document.addEventListener('pointerup', endDrag); document.addEventListener('pointercancel', endDrag);
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && $('#hh-sh').classList.contains('open')) { closeSheet(); return; }
  const t = e.target; if (!t || !t.dataset) return;
  if ((e.key === 'Enter' || e.key === ' ') && t.getAttribute('role') === 'button') { e.preventDefault(); t.click(); }
  else if (e.key === 'Enter' && t.dataset.f && t.tagName !== 'TEXTAREA' && t.type !== 'date' && t.type !== 'time') { e.preventDefault(); if (st.mode === 'exp') saveExp(); else if (st.mode === 'settle') saveSet(); else save(); }
});
// Refresh "today" when the app is opened again
document.addEventListener('visibilitychange', () => { if (!document.hidden && st.viewer) { render(); checkUpdate(); } });

// ---------- Sign-in screen ----------
let lgWho = localStorage.getItem('hh-who') || 'me';
if (!PEOPLE[lgWho]) lgWho = 'me';
function drawWho() {
  $('#lg-who').innerHTML = Object.keys(PEOPLE).map(k => `<button type='button' data-w='${k}' class='${k === lgWho ? 'on' : ''}' aria-pressed='${k === lgWho}'>${esc(PEOPLE[k].name)}</button>`).join('');
  $('#lg-email').value = PEOPLE[lgWho].email;
}
function authMsg(err) {
  const c = err && err.code || '';
  if (c === 'auth/invalid-credential' || c === 'auth/wrong-password' || c === 'auth/user-not-found' || c === 'auth/invalid-email') return 'Wrong password. Please try again.';
  if (c === 'auth/too-many-requests') return 'Too many tries. Please wait a few minutes.';
  if (c === 'auth/network-request-failed') return 'No connection. Check your internet.';
  return 'Could not sign in. ' + c;
}
function showLogin(msg) { $('#boot').hidden = true; ph.hidden = true; $('#login').hidden = false; closeSheet(); drawWho(); $('#lg-err').textContent = msg || ''; }
function showApp() { $('#boot').hidden = true; $('#login').hidden = true; ph.hidden = false; render(); checkUpdate(); }
$('#lg-form').addEventListener('submit', e => {
  e.preventDefault(); const pw = $('#lg-pw').value, b = $('#lg-go');
  if (!pw) { $('#lg-err').textContent = 'Enter your password.'; return; }
  b.disabled = true; b.textContent = 'Signing in…'; $('#lg-err').textContent = ''; localStorage.setItem('hh-who', lgWho);
  D.signIn(lgWho, pw).then(() => { $('#lg-pw').value = ''; }).catch(err => { $('#lg-err').textContent = authMsg(err); }).then(() => { b.disabled = false; b.textContent = 'Sign in'; });
});

// ---------- Live data ----------
function onErr(err) { loading = false; render(); toast('Sync problem: ' + (err && err.code ? err.code : 'check connection')); }
function stopSync() { unsubs.forEach(u => { try { u(); } catch (x) { } }); unsubs = []; }
function startSync() {
  stopSync(); loading = true;
  unsubs.push(D.watchItems(st.viewer, list => { items = list; loading = false; render(); }, onErr));
  unsubs.push(D.watchLabels(l => { if (Array.isArray(l)) LBL = l; render(); }, onErr));
  unsubs.push(D.watchLayout(st.viewer, l => {
    if (l && l.length) { const known = {}; CARDS.forEach(c => { known[c[0]] = 1; }); const kept = l.filter(c => known[c.id]); const have = {}; kept.forEach(c => { have[c.id] = 1; }); defLay().forEach(c => { if (!have[c.id]) kept.push(c); }); LAY = kept; }
    render();
  }, onErr));
}
D.watchUser(user => {
  if (!user) { stopSync(); st.viewer = null; items = []; loading = true; LAY = defLay(); st.tab = 'today'; st.scr = 'tab'; st.filter = 'all'; showLogin(notice); notice = ''; return; }
  const key = Object.keys(PEOPLE).find(k => PEOPLE[k].email === String(user.email || '').toLowerCase());
  if (!key) { notice = 'This account is not allowed in Home Hub.'; D.signOutNow(); return; }
  st.viewer = key; startSync(); showApp();
});

if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(() => { });
