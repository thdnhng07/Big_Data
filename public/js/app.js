/* Debatiom front end: hash router + template strings, no dependencies. Data comes from server.py. */
'use strict';

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fill = (s, vars) => s.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? '');
const store = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch { /* storage blocked */ } },
};

let lang = store.get('debatiom_lang') === 'en' ? 'en' : 'vi';
let t = COPY[lang];
let cleanups = [];
let previousPath = null;
let me = null; // the signed-in account: { id, name, role } and, for debaters, balance
let returnTo = ''; // where to go after signing in
const invites = new Set(); // spars opened from an invite link
const db = () => DB_COPY[lang];
const val = v => VALUES[v]?.[lang === 'vi' ? 0 : 1] ?? v;
/* Calls server.py. Throws an Error whose message is a key of DB_COPY.errors. */
async function api(path, body) {
  let res;
  try { res = await fetch(`/api/${path}`, body && { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }); } catch { throw new Error('offline'); }
  if (!res.headers.get('Content-Type')?.includes('json')) throw new Error('offline');
  const data = await res.json();
  if (!res.ok) throw new Error(data.error);
  return data;
}
const errorText = e => db().errors[e.message] ?? db().errors.other;
const later = (fn, ms) => { const id = setTimeout(fn, ms); cleanups.push(() => clearTimeout(id)); };

/* ---------- icons ---------- */
const PATHS = {
  search: '<circle cx="10" cy="10" r="7"/><path d="m21 21-6-6"/>',
  sliders: '<circle cx="14" cy="6" r="2"/><path d="M4 6h8M16 6h4"/><circle cx="8" cy="12" r="2"/><path d="M4 12h2M10 12h10"/><circle cx="17" cy="18" r="2"/><path d="M4 18h11M19 18h1"/>',
  plus: '<path d="M12 5v14M5 12h14"/>', x: '<path d="M18 6 6 18M6 6l12 12"/>', check: '<path d="m5 12 5 5L20 7"/>',
  star: '<path fill="currentColor" d="m12 3 2.700 5.800 6.300.800-4.600 4.400 1.200 6.300L12 17.200 6.400 20.300 7.600 14 3 9.600l6.300-.800z"/>',
  bolt: '<path d="M13 3v7h6l-8 11v-7H5l8-11"/>', down: '<path d="m6 9 6 6 6-6"/>', left: '<path d="m15 6-6 6 6 6"/>', right: '<path d="m9 6 6 6-6 6"/>',
  arrowLeft: '<path d="M5 12h14M5 12l6 6M5 12l6-6"/>', arrowRight: '<path d="M5 12h14M13 18l6-6M13 6l6 6"/>',
  users: '<circle cx="9" cy="7" r="4"/><path d="M3 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2M16 3.1a4 4 0 0 1 0 7.8M21 21v-2a4 4 0 0 0-3-3.9"/>',
  eye: '<circle cx="12" cy="12" r="2"/><path d="M21 12c-2.4 4-5.4 6-9 6s-6.600-2-9-6c2.400-4 5.400-6 9-6s6.600 2 9 6"/>',
  eyeOff: '<path d="M10.600 10.600a2 2 0 0 0 2.800 2.800M16.700 16.700A8.700 8.700 0 0 1 12 18c-3.600 0-6.600-2-9-6 1.300-2.100 2.700-3.700 4.300-4.700M10.100 6.200A9 9 0 0 1 12 6c3.600 0 6.600 2 9 6-.7 1.100-1.400 2.100-2.100 2.900M3 3l18 18"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>', clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/>',
  home: '<path d="M5 12H3l9-9 9 9h-2M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7M9 21v-6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v6"/>',
  calendar: '<rect x="4" y="5" width="16" height="16" rx="2"/><path d="M16 3v4M8 3v4M4 11h16M12 15v3"/>', funnel: '<path d="M10 20a1 1 0 0 0 .6.9l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .5-1.300L21.700 4.700A1 1 0 0 0 21 3H3a1 1 0 0 0-.7 1.700l7.200 8A2 2 0 0 1 10 14z"/>',
  grid: '<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/>',
  list: '<path d="M9 6h11M9 12h11M9 18h11M5 6v.01M5 12v.01M5 18v.01"/>', book: '<path d="M12 7v14M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',
  external: '<path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>', menu: '<path d="M4 5h16M4 12h16M4 19h16"/>',
  share: '<circle cx="6" cy="12" r="3"/><circle cx="18" cy="6" r="3"/><circle cx="18" cy="18" r="3"/><path d="m8.700 10.700 6.600-3.400M8.700 13.300l6.600 3.400"/>',
  language: '<path d="M4 5h7M9 3v2c0 4.400-2.200 8-5 8M5 9c0 2.100 3 4 6.700 4M12 20l4-9 4 9M19.100 18h-6.200"/>', ruler: '<path d="M17 3l4 4L7 21l-4-4zM16 7l-1.500-1.500M13 10l-1.500-1.500M10 13l-1.500-1.500M7 16l-1.500-1.500"/>',
  alert: '<path d="M12 9v4M12 16v.01M10.400 3.600 2.300 17.100A1.900 1.900 0 0 0 3.900 20h16.200a1.900 1.900 0 0 0 1.600-2.900L13.600 3.600a1.900 1.900 0 0 0-3.200 0"/>', info: '<circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16v.01"/>',
};
const icon = (name, size = 16, width = 2) => `<svg class="icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${PATHS[name]}</svg>`;

/* ---------- shared pieces ---------- */
const brand = (cls = '') => `<a class="brand ${cls}" href="#/" aria-label="Debatiom"><img src="assets/logo.svg" alt=""><img src="assets/logo-text.svg" alt=""></a>`;
const flag = (cls = '') => {
  const label = lang === 'vi' ? 'Switch to English' : 'Chuyển sang tiếng Việt';
  return `<button class="flag ${cls}" data-act="lang" aria-label="${label}" title="${label}"><img src="assets/flag-${lang}.svg" alt=""></button>`;
};
const coinIcon = '<img src="assets/coin.svg" alt="" width="18" height="18">';
const walletLink = () => (me.role === 'Debater' ? `<a class="wallet-link" href="#/top-up" title="${db().wallet.title}" aria-label="${db().wallet.title}">${coinIcon}<b class="coins-now">${me.balance}</b>${icon('plus', 14, 3)}</a>` : '');
const account = () => `${walletLink()}${me.role === 'Admin' ? `<a class="nav-link" href="#/admin">${db().admin.nav}</a>` : ''}<span class="me"><b>${esc(me.name)}</b><small>${db().roles[me.role]}</small></span><button class="btn-plain" data-act="logout">${db().logout}</button>`;
const header = (cls = '') => `<header class="topbar ${cls}"><div class="topbar-in">${brand()}<div class="row gap-12"><a class="nav-link" href="#/data">${db().data.nav}</a>${flag()}${me ? account() : `<a class="btn-login" href="#/login">${t.nav.login}</a>`}</div></div></header>`;
const footer = () => {
  const c = t.footer.contact;
  return `<footer class="footer"><div class="footer-in">
    <address aria-label="${c.aria}"><p class="footer-title">${c.title}</p><ul>
      <li>${c.phoneLabel}: 0000 000 000 (${c.phoneNote})</li>
      <li>${c.emailLabel}: <a href="mailto:contact@example.com">contact@example.com</a></li>
      <li>${c.facebookLabel}: Debatiom</li>
    </ul></address>
    <nav aria-label="${t.footer.legalNavigation}"><a href="#/data">${db().data.nav}</a><a href="#/privacy">${t.footer.privacy}</a><a href="#/terms">${t.footer.terms}</a></nav>
  </div></footer>`;
};
const avatar = (cls = '') => `<img class="avatar ${cls}" src="assets/avatar.svg" alt="">`;

let toastTimer;
function toast(message) {
  $('#toast').innerHTML = `<div class="toast">${esc(message)}</div>`;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { $('#toast').innerHTML = ''; }, 3500);
}

let modalReturnFocus = null;
function openModal(html, cls = '') {
  if (!$('#modal').innerHTML) modalReturnFocus = document.activeElement;
  $('#modal').innerHTML = `<div class="modal-wrap"><div class="backdrop" data-act="close-modal"></div><div class="modal ${cls}" role="dialog" aria-modal="true" aria-labelledby="modal-title" tabindex="-1">${html}</div></div>`;
  document.body.classList.add('locked');
  $('.modal').focus({ preventScroll: true });
}
function closeModal() {
  if (!$('#modal').innerHTML) return;
  $('#modal').innerHTML = '';
  document.body.classList.remove('locked');
  if (modalReturnFocus?.isConnected) modalReturnFocus.focus({ preventScroll: true });
}
const closeButton = label => `<button class="icon-btn modal-close" data-act="close-modal" aria-label="${label}">${icon('x', 18)}</button>`;

/* ---------- spar cards ---------- */
const MAX_DEBATERS = 6, FEE = 59; // must match server.py
const spars = { all: null, whole: false, error: null, request: 0 }; // whole: past spars are loaded too
const startOf = s => new Date(`${s.date}T${s.start}`);
const isAhead = s => s.status !== 'Cancelled' && startOf(s) > new Date();
/* Loads the upcoming spars and your own. The history tab, and a room that is neither, need every spar. */
async function loadSpars(whole = home.tab === 'history' && !!$('#home-search')) {
  const request = ++spars.request;
  try {
    const [list, user] = await Promise.all([api(whole ? 'spars?all=1' : 'spars'), api('me')]);
    if (request !== spars.request) return; // a newer load is on its way
    spars.all = list.map(x => ({ id: x.Spar_ID, topic: x.Motion_Topic, type: x.Motion_Type, status: x.Spar_Status, cancel: x.Cancel_Reason, fee: x.Fee_Coins, free: x.Fee_Mode === 'Free',
      language: x.Language === 'Vietnamese' ? 'vie' : 'eng', date: x.Start_Time.slice(0, 10), start: x.Start_Time.slice(11, 16), end: x.End_Time.slice(11, 16), mine: x.mine, blocker: x.blocker,
      judge: x.people.find(p => p.type === 'Judge'), debaters: x.people.filter(p => p.type === 'Debater') }));
    spars.whole = whole;
    spars.error = null;
    updateMe(user);
    if (request !== spars.request) return; // updateMe drew the page again
    if (!whole && $('#room') && !spars.all.some(x => x.id === roomId)) { await loadSpars(true); return; }
  } catch (e) {
    if (request !== spars.request) return;
    spars.error = e;
  }
  redrawSpars();
}
/* Sign-ins end after 7 days, and coins change when a spar is confirmed. */
function updateMe(user) {
  const changed = me?.id !== user?.id || me?.role !== user?.role;
  me = user;
  if (changed) render(); else $$('.coins-now').forEach(x => { x.textContent = me.balance; });
}
function redrawSpars() {
  if ($('#home-search')) refreshHome();
  if ($('#spars-search')) refreshSpars();
  if ($('#room')) refreshRoom();
  if ($('#now') && now.step === 'result') refreshNow();
}
const waiting = () => `<div class="empty"><p>${spars.error ? errorText(spars.error) : db().loading}</p></div>`;
function timeLabel(s) {
  const time = `${s.start} - ${s.end}`;
  return s.date === isoDay(new Date()) ? `${db().rooms.today} - ${time}` : `${s.date} - ${time}`;
}
const personTip = (p, role) => `<span class="tip"><b>${esc(p.name)}</b><small>${t.spar.common.independent}</small><em>${esc(val(p.level))} ${role}</em></span>`;
const feeText = s => (s.free ? val('Free') : fill(db().coins, { n: s.fee }));
const statusTag = s => `<span class="tag ${s.status ? s.status.toLowerCase() : 'open'}">${s.status ? val(s.status) : db().rooms.open}</span>`;
const mineTag = s => (s.mine ? `<span class="tag sample">${s.mine.host ? db().rooms.youHost : s.mine.status === 'Accepted' ? db().rooms.youIn : val(s.mine.status)}</span>` : '');
/* The one thing this person can do in this spar, or why they cannot. */
function roomAction(s) {
  const r = db().rooms, note = text => `<p class="room-note">${text}</p>`;
  const button = (kind, cls) => `<button class="${cls}" data-act="ask-room" data-kind="${kind}" data-id="${s.id}">${r.actions[kind]}</button>`;
  if (!isAhead(s) || me?.role === 'Admin') return '';
  if (!me) return `<button class="btn-join" data-act="need-login">${r.actions.join}</button>`;
  if (s.mine) {
    if (s.mine.status !== 'Accepted') return note(s.mine.status === 'Exited' ? r.leftNote : r.rejectedNote);
    return s.status ? note(r.confirmedNote) : s.mine.host ? button('cancel', 'btn-plain') : button('leave', 'btn-plain');
  }
  if (s.blocker) return note(`${db().errors[s.blocker]}${s.blocker === 'coins' ? ` <a href="#/top-up">${db().wallet.title}</a>` : ''}`);
  return button('join', 'btn-join');
}
function sparCard(s) {
  const d = db(), c = t.spar.card, face = (p, role) => `<span class="has-tip">${avatar(p.host ? 'host' : '')}${personTip(p, role)}</span>`;
  const facts = [val(s.type), t.home.filters.languageLabels[s.language], feeText(s)], action = roomAction(s);
  return `<article class="spar" data-act="open-spar" data-id="${s.id}"><div class="spar-top"><div class="row gap-8">${statusTag(s)}${mineTag(s)}</div><span class="spar-time">${timeLabel(s)}</span></div>
    <h3><a href="#/spar/${s.id}">${esc(val(s.topic))}</a></h3><p class="motion">${esc(facts.join(' · '))}${s.cancel ? `<br>${esc(val(s.cancel))}` : ''}</p>
    <div class="spar-bottom"><div>
      <div class="row gap-12"><div class="stack">${s.debaters.map(p => face(p, c.hoverDebater)).join('')}</div><span class="meta">${icon('users', 12)} ${fill(c.debatersCount, { n: s.debaters.length, m: MAX_DEBATERS })}</span></div>
      <div class="row gap-8 judge-row">${s.judge ? `${face(s.judge, c.hoverJudge)}<span class="meta">${esc(fill(c.judgeInfo, { name: s.judge.name, level: val(s.judge.level) }))}</span>` : `<span class="unknown">?</span><span class="meta">${isAhead(s) ? c.judgeSlot : d.noJudge}</span>`}</div></div>
      ${action ? `<div class="join">${action}</div>` : ''}</div></article>`;
}
const pager = (act, page, pages) => (pages > 1 ? `<div class="pager"><button data-act="${act}" data-value="-1" ${page === 1 ? 'disabled' : ''} aria-label="${db().previous}">${icon('left', 18)}</button>${page} / ${pages}<button data-act="${act}" data-value="1" ${page === pages ? 'disabled' : ''} aria-label="${db().next}">${icon('right', 18)}</button></div>` : '');
const byTime = (a, b) => `${a.date} ${a.start}`.localeCompare(`${b.date} ${b.start}`);

/* ---------- landing: what "#/" shows until you sign in ---------- */
const jargonButton = () => `<div class="floating">${flag('md')}<button data-act="jargon">${icon('book', 20)}<span>${t.jargon.title}</span></button></div>`;
const landingPage = {
  html() {
    const l = t.landing, [first, second, glow] = l.title;
    return `<main class="landing"><nav>${brand()}<div class="row"><a href="#/tournaments">${t.nav.tournaments}</a><a href="#/spar-booking">${t.nav.judges}</a></div></nav>
      <div class="landing-mid"><h1>${first}<br><span>${second} <em>${glow}</em></span></h1><p>${l.lead}</p>
        <div class="landing-cta"><a class="solid" href="#/sparnow">${icon('star', 18)}${l.start}</a><a href="#/login">${l.haveAccount}</a></div></div>${jargonButton()}</main>${footer()}`;
  },
};

/* ---------- home ---------- */
const isMember = () => !!me && me.role !== 'Admin';
const home = { tab: 'find', page: 1, query: '', open: false, collapsed: new Set(), filters: { language: [], judgeType: [], status: [] },
  quick: { time: 'weekend', date: '', fee: 'Free' } };
const filterCount = () => Object.values(home.filters).flat().length;
function filterGroups() {
  const f = t.home.filters;
  /* Only upcoming spars are looking for people. */
  return [
    ['language', f.language, { eng: f.languageLabels.eng, vie: f.languageLabels.vie }],
    ['judgeType', f.judgeType, f.judgeTypeLabels],
    ['status', f.status, Object.fromEntries(['Seeking Debaters', 'Seeking Judges', 'Full Participants'].map(k => [k, f.statusLabels[k]]))],
  ].filter(([key]) => home.tab === 'find' || key !== 'status');
}
function matchesHome(s) {
  const f = home.filters, open = s.debaters.length < MAX_DEBATERS;
  if (f.language.length && !f.language.includes(s.language)) return false;
  if (f.judgeType.length && !f.judgeType.includes(s.free ? 'free' : 'paid')) return false;
  if (f.status.length && !f.status.some(x => (x === 'Full Participants' ? !open : x === 'Seeking Debaters' ? open : !s.judge))) return false;
  const q = home.query.trim().toLowerCase();
  const words = [s.topic, val(s.topic), ...s.debaters.map(p => p.name), s.judge?.name];
  return !q || words.join(' ').toLowerCase().includes(q);
}
function homeList() {
  if (!spars.all || (home.tab === 'history' && !spars.whole)) return waiting();
  const per = 10, inTab = { find: isAhead, mine: s => s.mine, history: s => !isAhead(s) }[home.tab];
  const items = spars.all.filter(s => inTab(s) && matchesHome(s)); // newest first
  if (home.tab === 'find') items.sort(byTime);
  if (items.length) {
    const pages = Math.ceil(items.length / per);
    home.page = Math.min(Math.max(1, home.page), pages);
    return items.slice((home.page - 1) * per, home.page * per).map(sparCard).join('') + pager('home-page', home.page, pages);
  }
  return `<div class="empty"><p>${home.query || filterCount() ? t.home.empty.noMatches : home.tab === 'mine' ? db().rooms.noneMine : db().rooms.noneOpen}</p>${filterCount() ? `<button class="btn-dark" data-act="clear-filters">${t.home.empty.clearFilters}</button>` : ''}</div>`;
}
function filtersHtml() {
  const f = t.home.filters, n = filterCount(), groups = filterGroups();
  const off = n ? '' : 'disabled';
  const on = (key, v) => home.filters[key].includes(v);
  return `<div class="filters" id="dashboard-filters"><button class="clear" data-act="clear-filters" ${off}>${f.clearAll} ${icon('x', 12)}</button>
    ${groups.map(([key, label, opts]) => `<section><button class="group-head" data-act="collapse" data-key="${key}" aria-expanded="${!home.collapsed.has(key)}">${label}${icon('down', 15)}</button>
      ${home.collapsed.has(key) ? '' : Object.entries(opts).map(([v, l]) => `<button class="opt" data-act="filter" data-key="${key}" data-value="${v}" aria-pressed="${on(key, v)}"><i></i>${l}</button>`).join('')}</section>`).join('')}
  </div>
  <div class="sheet-wrap"><div class="backdrop" data-act="toggle-filters"></div><div class="sheet" role="dialog" aria-modal="true" aria-label="${f.title}"><span class="grip"></span>
    <div class="sheet-head"><h2>${f.title}${n ? ` <span>(${n})</span>` : ''}</h2><button class="icon-btn" data-act="toggle-filters" aria-label="Close">${icon('x', 20)}</button></div>
    <div class="sheet-body">${groups.map(([key, label, opts]) => `<section><h3>${label}</h3><div class="chips">${Object.entries(opts).map(([v, l]) => `<button data-act="filter" data-key="${key}" data-value="${v}" aria-pressed="${on(key, v)}">${on(key, v) ? icon('check', 14, 3) : ''}${l}</button>`).join('')}</div></section>`).join('')}</div>
    <div class="sheet-foot"><button data-act="clear-filters" ${off}>${f.clearAll}</button><button class="primary" data-act="toggle-filters">${f.showResults}</button></div></div></div>`;
}
function quickHtml() {
  const q = t.home.quickSpar;
  const seg = (key, label, opts) => `<div class="seg" role="group" aria-label="${label}">${opts.map(([v, l]) => `<button type="button" data-act="quick" data-key="${key}" data-value="${v}" aria-pressed="${home.quick[key] === v}">${v === 'tonight' ? icon('bolt', 13) : ''}${l}</button>`).join('')}</div>`;
  return seg('time', q.time, [['tonight', q.tonight], ['weekend', q.weekend], ['custom', q.chooseTime]])
    + (home.quick.time === 'custom' ? `<label class="quick-date">${q.date}<input type="date" name="date" required min="${isoDay(new Date())}" value="${home.quick.date}"></label>` : '')
    + seg('fee', db().rooms.fee, ['Free', 'Paid'].map(v => [v, val(v)]))
    + `<button class="quick-go" type="submit">${q.title}</button>`;
}
function refreshHome() {
  const n = filterCount(), open = $('.filter-btn');
  $('#list').innerHTML = homeList();
  $('#filters').innerHTML = home.open ? filtersHtml() : '';
  open.setAttribute('aria-expanded', home.open);
  open.innerHTML = icon('sliders', 20) + (n ? `<b>${n}</b>` : '');
  document.body.classList.toggle('sheet-open', home.open);
  $$('.tabs button').forEach(b => b.setAttribute('aria-pressed', b.dataset.value === home.tab));
}
const homePage = {
  html: () => { if (home.tab === 'mine' && !isMember()) home.tab = 'find'; return `${header()}<main class="home"><div class="wrap"><div class="toolbar">
      <div class="tabs" role="group"><button data-act="tab" data-value="find">${t.home.tabs.findSpars}</button>${isMember() ? `<button data-act="tab" data-value="mine">${db().rooms.mine}</button>` : ''}<button data-act="tab" data-value="history">${t.home.tabs.history}</button></div>
      <div class="searchbox">${icon('search', 16)}<input type="search" id="home-search" aria-label="${t.home.toolbar.searchPlaceholder}" placeholder="${t.home.toolbar.searchPlaceholder}" value="${esc(home.query)}"><button class="filter-btn" data-act="toggle-filters" aria-label="${t.home.filters.title}" title="${t.home.filters.title}"></button></div>
      <button class="host-cta" data-act="create-room">${icon('plus', 18, 2.75)}${t.home.toolbar.hostSpar}</button></div><div id="filters"></div></div>
    <div class="wrap home-grid"><aside aria-label="${t.home.quickSpar.title}"><form class="quick" id="quick-form">${quickHtml()}</form>
      <section class="promo"><div><img src="assets/mascot.svg" alt="" width="192" height="190"><div class="promo-text"><h2>${t.home.promos.teamAssembled}</h2><p>${t.home.promos.teamDescription}</p></div></div><a href="#/spar-booking">${t.home.promos.calendar}</a></section></aside>
      <div id="list" class="list"></div></div></main>${footer()}`; },
  init() { refreshHome(); loadSpars(); },
};

/* ---------- /spars ---------- */
const sparsView = { query: '', page: 1 };
function refreshSpars() {
  const per = 5, q = sparsView.query.trim().toLowerCase(), s = t.spars;
  if (!spars.all) { $('#list').innerHTML = waiting(); return; }
  const all = spars.all.filter(x => isAhead(x) && (!q || `${x.topic} ${val(x.topic)}`.toLowerCase().includes(q))).sort(byTime);
  const pages = Math.max(1, Math.ceil(all.length / per));
  sparsView.page = Math.min(Math.max(1, sparsView.page), pages);
  const page = sparsView.page;
  $('#list').innerHTML = (all.length ? all.slice((page - 1) * per, page * per).map(sparCard).join('') : `<div class="empty"><p>${s.states.empty}</p></div>`)
    + pager('page', page, pages);
}
const sparsPage = {
  html: () => { const s = t.spars; return `<div class="spars-page"><header class="spars-head">${brand('big')}<div class="row gap-12">${me ? account() : `<a class="btn-line" href="#/login">${s.nav.signIn}</a><a class="btn-mid" href="#/register">${s.nav.signUp}</a>`}</div></header>
    <div class="spars-bar"><strong>${s.tabs.upcoming}</strong><div class="row gap-12 wrap-row"><button class="btn-mid" data-act="create-room">${s.actions.hostSpar}</button>
      <div class="searchbox small">${icon('search', 16)}<input id="spars-search" type="text" aria-label="${s.actions.searchPlaceholder}" placeholder="${s.actions.searchPlaceholder}" value="${esc(sparsView.query)}"></div></div></div>
    <main id="list" class="list spars-list"></main></div>`; },
  init() { refreshSpars(); loadSpars(); },
};

/* ---------- /spar/:id ---------- */
let roomId = '';
function refreshRoom() {
  const s = spars.all?.find(x => x.id === roomId);
  if (!s && !spars.whole) { $('#room').innerHTML = waiting(); return; }
  if (!s) { $('#room').innerHTML = `<div class="empty"><p>${db().rooms.notFound}</p></div>`; return; }
  const d = t.detail, c = t.spar, r = db().rooms, ahead = isAhead(s), hosting = s.mine?.host && !s.status && ahead;
  const when = `${new Intl.DateTimeFormat(locale(), { day: 'numeric', month: 'short', year: 'numeric' }).format(startOf(s))} · ${s.start} - ${s.end}`;
  const fact = (i, label, value) => `<div class="fact"><span>${icon(i, 18)}</span><div><small>${label}</small><b>${value}</b></div></div>`;
  const who = p => `<li>${avatar()}<b>${esc(p.name)}</b>${p.host ? `<em>${c.card.roleHost}</em>` : ''}${p.side ? `<span class="tag">${val(p.side)} ${p.position}</span>` : ''}<small>@${esc(p.username)}</small>${hosting && !p.host ? `<button class="btn-plain" data-act="ask-room" data-kind="remove" data-id="${s.id}" data-booking="${p.booking}" data-name="${esc(p.name)}">${r.actions.remove}</button>` : ''}</li>`;
  const head = text => `<h2 class="rule">${text}</h2>`;
  const seek = text => `<div class="seek small">${text}</div>`;
  $('#room').innerHTML = `<a class="back" href="#/dashboard">${icon('arrowLeft', 16)} ${d.back}</a>
    <h1>${esc(val(s.topic))}${ahead ? ` ${d.sparLaunchingIn}...` : ''}</h1><div class="room-tags">${statusTag(s)}${mineTag(s)}</div>
    ${ahead ? '<section class="countdown"><img src="assets/mascot.svg" alt=""><div id="clock"></div></section>' : ''}
    <div class="facts">${fact('calendar', d.dateFieldLabel, when)}${fact('language', d.language, t.home.filters.languageLabels[s.language])}${fact('ruler', d.format, 'WSDC')}${fact('book', d.motion, `${val(s.topic)} · ${val(s.type)}`)}${fact('users', r.fee, feeText(s))}<div class="room-action">${roomAction(s)}</div></div>
    <p class="room-status">${s.cancel ? val(s.cancel) : s.status ? r.confirmedHint : r.openHint}</p>
    <div class="detail-grid"><div>${head(`${c.common.judge} (${s.judge ? 1 : 0}/1)`)}${s.judge ? `<ul class="people">${who(s.judge)}</ul>` : seek(ahead ? r.seekJudge : db().noJudge)}
      ${ahead ? `<button class="share" data-act="share">${icon('share', 16)} ${r.invite}</button>` : ''}</div>
      <div>${head(`${c.common.debater} (${s.debaters.length}/${MAX_DEBATERS})`)}${s.debaters.length ? `<ul class="people">${s.debaters.map(who).join('')}</ul>` : seek(r.seekDebaters)}</div></div>`;
  if (ahead) tickClock(s);
}
function tickClock(s) {
  const d = t.detail, min = Math.floor((startOf(s) - Date.now()) / 60000);
  if (min < 0) { loadSpars(); return; }
  const days = Math.floor(min / 1440), hours = Math.floor(min / 60) % 24;
  const parts = days ? [[days, d.dayLabel], [hours, d.hourLabel]] : [[hours, d.hourLabel], [min % 60, d.minLabel]];
  $('#clock').innerHTML = parts.map(([n, l]) => `<div class="unit"><div>${[...pad(n)].map(x => `<b>${x}</b>`).join('')}</div><small>${l}</small></div>`).join('<span class="colon"><i></i><i></i></span>');
}
const detailPage = {
  html: () => `${header('large')}<main class="detail" id="room"></main>${footer()}`,
  init(id) {
    roomId = id;
    refreshRoom();
    loadSpars();
    const timer = setInterval(() => { const s = spars.all?.find(x => x.id === id); if (s && $('#clock')) tickClock(s); }, 15000);
    cleanups.push(() => clearInterval(timer));
  },
};
function askRoom({ kind, id, booking = '', name = '' }) {
  const r = db().rooms, s = spars.all.find(x => x.id === id), pays = kind === 'join' && me.role === 'Debater' && !s.free;
  const body = [fill(r.ask[kind], { name }), pays ? fill(s.status ? r.payNow : r.payLater, { n: s.fee }) : ''].filter(Boolean).map(x => `<p class="sub">${esc(x)}</p>`).join('');
  openModal(`<h2 id="modal-title">${r.actions[kind]}</h2><p class="sub"><b>${esc(val(s.topic))} · ${timeLabel(s)}</b></p>${body}
    <div class="modal-foot"><button class="btn-plain" data-act="close-modal">${r.back}</button><button class="${kind === 'join' ? 'btn-dark' : 'btn-danger'}" data-act="do-room" data-kind="${kind}" data-id="${id}" data-booking="${booking}">${r.actions[kind]}</button></div>`, 'confirm');
}
/* Sends a change. Returns the answer, or null after showing what went wrong. */
async function change(path, body, show = toast) {
  try {
    const answer = await api(path, body);
    updateMe(answer.me);
    return answer;
  } catch (e) {
    if (e.message === 'signin') { me = null; returnTo = location.hash; location.hash = '#/login'; toast(errorText(e)); } else show(errorText(e));
    return null;
  }
}

/* ---------- create a spar ---------- */
const clockText = d => `${pad(d.getHours())}:${pad(d.getMinutes())}`;
/* The next half hour that is at least 2 hours away, with a few minutes to fill in the form. */
function earliestStart() {
  const d = new Date(Date.now() + 125 * 60000);
  d.setMinutes(Math.ceil(d.getMinutes() / 30) * 30, 0, 0);
  return d;
}
const plusTwoHours = time => { const [h, m] = time.split(':').map(Number); return `${pad((h + 2) % 24)}:${pad(m)}`; };
function openRoomForm({ fee = 'Free', at } = {}) {
  if (!me) { ACTIONS['need-login'](); return; }
  if (!isMember()) { toast(db().errors.forbidden); return; }
  const r = db().rooms, first = earliestStart(), start = at > first ? at : first;
  const input = (name, type, value, more = '') => `<div class="field"><label for="f-${name}">${r[name]} *</label><div class="input-wrap"><input id="f-${name}" name="${name}" type="${type}" value="${value}" ${more}></div></div>`;
  openModal(`${closeButton(r.back)}<div class="modal-head"><h2 id="modal-title">${r.createTitle}</h2><p>${r.createHint}</p></div><form id="room-form" class="stack-form" novalidate>
    <fieldset class="role"><legend>${r.fee} *</legend>${['Free', 'Paid'].map(v => `<label><input type="radio" name="feeMode" value="${v}" ${v === fee ? 'checked' : ''}><span><b>${val(v)}</b><small>${fill(r.feeHints[v], { n: FEE })}</small></span></label>`).join('')}</fieldset>
    ${input('date', 'date', isoDay(start), `min="${isoDay(first)}"`)}<div class="pair">${input('start', 'time', clockText(start))}${input('end', 'time', plusTwoHours(clockText(start)))}</div><p id="end-hint" class="hint"></p>
    ${selectField('language')}<div class="pair">${selectField('motionTopic')}${selectField('motionType')}</div><div class="error" role="alert" hidden></div>
    <div class="modal-foot"><button type="button" class="btn-plain" data-act="close-modal">${r.back}</button><button type="submit" class="btn-dark">${r.createButton}</button></div></form>`);
  endHint();
}
const endsNextDay = v => v.end < v.start;
function endHint() {
  const v = Object.fromEntries(new FormData($('#room-form')));
  $('#end-hint').textContent = v.start && v.end && endsNextDay(v) ? db().rooms.nextDay : '';
}
async function submitRoom(form) {
  const v = Object.fromEntries(new FormData(form)), box = $('.error', form), button = $('[type=submit]', form);
  const show = message => { box.hidden = !message; box.textContent = message; };
  show(Object.values(v).every(Boolean) ? '' : db().choiceRequired);
  if (!box.hidden) return;
  const lastDay = new Date(`${v.date}T00:00`);
  if (endsNextDay(v)) lastDay.setDate(lastDay.getDate() + 1);
  button.disabled = true;
  const { feeMode, language, motionTopic, motionType } = v;
  const done = await change('spars', { feeMode, language, motionTopic, motionType, start: `${v.date}T${v.start}`, end: `${isoDay(lastDay)}T${v.end}` }, show);
  button.disabled = false;
  if (done) { spars.whole = false; closeModal(); toast(db().rooms.done.create); location.hash = `#/spar/${done.spar}`; }
}

/* ---------- top-up ---------- */
const PACKS = [50, 100, 200, 500], COIN_VND = 1000; // must match server.py
const vnd = n => `${num(n)} VND`;
let order = null;
async function refreshWallet() {
  const w = db().wallet;
  let html;
  try {
    const x = await api('wallet');
    const card = (name, v, title, sub, checked) => `<label><input type="radio" name="${name}" value="${v}" ${checked ? 'checked' : ''}><span><b>${title}</b>${sub ? `<small>${sub}</small>` : ''}</span></label>`;
    const detail = r => (r.Amount_VND ? `${vnd(r.Amount_VND)} · ${esc(val(r.Payment_Method))}` : r.Spar_ID ? `<a href="#/spar/${esc(r.Spar_ID)}">${esc(val(r.Motion_Topic))}</a>` : '');
    html = `<section class="data-card balance"><div>${coinIcon}<strong>${num(x.balance)}</strong> ${w.unit}</div>${x.held ? `<p>${fill(w.held, { n: num(x.held) })}</p>` : ''}</section>
      <form id="topup-form" class="data-card"><h2>${w.choose}</h2><p>${fill(w.rate, { vnd: vnd(COIN_VND) })}</p>
        <fieldset class="role packs"><legend>${w.pack}</legend>${PACKS.map(n => card('coins', n, fill(db().coins, { n }), vnd(n * COIN_VND), n === 100)).join('')}</fieldset>
        <fieldset class="role"><legend>${w.method}</legend>${CHOICES.method.map((v, i) => card('method', v, val(v), '', !i)).join('')}</fieldset>
        <p>${fill(w.paidHint, { n: FEE })}</p><button class="btn-main" type="submit">${w.next}</button></form>
      <section class="data-card"><h2>${w.history}</h2>${x.transactions.length ? `<div class="table-wrap" tabindex="0" role="region" aria-label="${w.history}"><table><thead><tr>${w.columns.map(c => `<th scope="col">${c}</th>`).join('')}</tr></thead>
        <tbody>${x.transactions.map(r => `<tr><td>${esc(r.Timestamp.slice(0, 16))}</td><td>${esc(val(r.Transaction_Type))}</td><td class="${r.Transaction_Type === 'Deduct' ? 'minus' : 'plus'}">${r.Transaction_Type === 'Deduct' ? '−' : '+'}${num(r.Amount)}</td><td>${num(r.Current_Balance)}</td><td>${detail(r)}</td></tr>`).join('')}</tbody></table></div>` : `<p>${w.none}</p>`}</section>`;
  } catch (e) {
    if (e.message === 'forbidden') { updateMe(await api('me').catch(() => null)); return; }
    html = `<p class="empty">${errorText(e)}</p>`;
  }
  if ($('#wallet')) $('#wallet').innerHTML = html;
}
const walletPage = {
  html() {
    const w = db().wallet;
    const body = me?.role === 'Debater' ? `<div id="wallet"><p class="empty">${db().loading}</p></div>` : `<div class="empty"><p>${me ? w.notDebater : w.signIn}</p>${me ? '' : `<button class="btn-dark" data-act="need-login">${t.nav.login}</button>`}</div>`;
    return `${header()}<main class="data wallet"><h1>${w.title}</h1><p class="data-intro">${w.intro}</p>${body}</main>${footer()}`;
  },
  init() { if (me?.role === 'Debater') refreshWallet(); },
};
function openPayment(form) {
  const w = db().wallet, v = Object.fromEntries(new FormData(form));
  order = { coins: Number(v.coins), method: v.method };
  openModal(`<h2 id="modal-title">${w.confirm}</h2><dl class="order"><div><dt>${w.pack}</dt><dd>${fill(db().coins, { n: order.coins })}</dd></div><div><dt>${w.method}</dt><dd>${val(order.method)}</dd></div><div><dt>${w.total}</dt><dd><b>${vnd(order.coins * COIN_VND)}</b></dd></div></dl>
    <div class="caution">${icon('info')}<p>${w.demo}</p></div><div class="modal-foot"><button class="btn-plain" data-act="close-modal">${db().rooms.back}</button><button class="btn-dark" data-act="pay">${w.paid}</button></div>`, 'confirm');
}

/* ---------- auth ---------- */
let termsRead = false;
const field = (name, label, placeholder, type = 'text') => `<div class="field"><label for="f-${name}">${label} *</label><div class="input-wrap"><input id="f-${name}" name="${name}" type="${type}" placeholder="${placeholder}" autocomplete="off" class="${type === 'password' ? 'pw' : ''}">${type === 'password' ? `<button type="button" data-act="toggle-pw" aria-label="Show password" aria-pressed="false">${icon('eye', 18)}</button>` : ''}</div></div>`;
const selectField = name => `<div class="field"><label for="f-${name}">${db().fields[name]} *</label><div class="input-wrap"><select id="f-${name}" name="${name}"><option value="">${db().choose}</option>${CHOICES[name].map(v => `<option value="${v}">${val(v)}</option>`).join('')}</select></div></div>`;
const rolePick = () => `<fieldset class="role"><legend>${db().role} *</legend>${['Debater', 'Judge'].map(v => `<label><input type="radio" name="role" value="${v}"><span><b>${db().roles[v]}</b><small>${db().roleHints[v]}</small></span></label>`).join('')}</fieldset>`;
/* Hidden until the role is chosen. A disabled fieldset is left out of the form data. */
const roleFields = () => `<fieldset class="role-fields" data-role="Debater" hidden disabled>${['institution', 'experience', 'channel'].map(selectField).join('')}</fieldset>
  <fieldset class="role-fields" data-role="Judge" hidden disabled>${selectField('judgeLevel')}<div class="field"><label for="f-years">${db().fields.years} *</label><div class="input-wrap"><input id="f-years" name="years" type="number" min="0" max="99" step="1" inputmode="numeric"></div></div></fieldset>`;
const authPage = kind => ({
  html() {
    const a = t.auth, c = a.common, login = kind === 'login', r = a.register, l = a.login;
    const fields = login
      ? field('email', db().loginName, c.emailPlaceholder) + field('password', c.passwordLabel, c.passwordPlaceholder, 'password') + `<a class="forgot" href="#/forgot-password">${l.forgotPassword}</a>`
      : rolePick() + field('fullName', r.fullNameLabel, r.fullNamePlaceholder) + field('username', r.usernameLabel, r.usernamePlaceholder) + field('email', c.emailLabel, c.emailPlaceholder, 'email') + field('password', c.passwordLabel, c.passwordPlaceholder, 'password') + field('confirm', r.confirmPasswordLabel, c.passwordPlaceholder, 'password') + selectField('city') + roleFields();
    const agree = login ? '' : `<div class="agree"><input type="checkbox" id="agree"><div><label for="agree">${r.ethicsCheckbox}</label><button type="button" class="link" data-act="terms">${r.ethicsCodeLink}</button><p id="agree-hint">${r.ethicsHint}</p></div></div>`;
    return `<main class="auth">${flag('corner')}<div class="auth-box">${brand('big')}<div class="auth-card"><div class="auth-tabs ${kind}"><a href="#/login" ${login ? 'aria-current="page"' : ''}>${l.tabLabel}</a><a href="#/register" ${login ? '' : 'aria-current="page"'}>${r.tabLabel}</a></div>
      <form id="auth-form" data-kind="${kind}" class="${kind}" novalidate>${fields}<div class="error" role="alert" hidden></div>${agree}
        <button class="btn-main" type="submit">${login ? l.signIn : r.createAccount} ${icon('arrowRight', 18)}</button>
        <button class="btn-outline" type="button" data-act="google">${login ? l.signInGoogle : r.signUpGoogle} ${icon('arrowRight', 18)}</button>
        <a class="guest" href="${login ? '#/dashboard' : '#/spars'}">${login ? l.loginAsGuest : r.continueGuest}</a>
        <p class="switch">${login ? l.noAccount : r.alreadyHaveAccount} <a href="${login ? '#/register' : '#/login'}">${login ? l.signUp : r.logIn}</a></p></form></div></div></main>`;
  },
  init() { termsRead = false; },
});
async function submitAuth(form) {
  const a = t.auth, v = Object.fromEntries(new FormData(form)), r = a.register;
  const blank = k => !v[k]?.trim();
  let error = '';
  if (form.dataset.kind === 'login') error = blank('email') ? a.login.emailRequired : blank('password') ? a.login.passwordRequired : '';
  else error = !v.role ? db().roleRequired : blank('fullName') ? r.fullNameRequired : blank('username') ? r.usernameRequired : blank('email') ? r.emailRequired : v.password.length < 8 ? r.passwordTooShort : v.password !== v.confirm ? r.passwordsMismatch : $$('select:enabled, #f-years:enabled', form).some(x => !x.value) ? db().choiceRequired : !$('#agree').checked ? r.ethicsRequired : '';
  const box = $('.error', form), button = $('[type=submit]', form);
  const show = message => { box.hidden = !message; box.textContent = message; };
  show(error);
  if (error) return;
  button.disabled = true;
  try {
    me = await api(form.dataset.kind, v);
    if (form.dataset.kind === 'register') toast(db().created);
    location.hash = me.role === 'Admin' ? '#/admin' : returnTo || '#/';
    returnTo = '';
  } catch (e) { show(errorText(e)); }
  button.disabled = false;
}
function openTerms() {
  const m = t.auth.ethicsModal;
  openModal(`<div class="terms-head"><h2 id="modal-title">${m.title}</h2><button class="icon-btn" data-act="close-modal" aria-label="${m.closeAria}">${icon('x', 22)}</button></div>
    <div class="terms-body legal" tabindex="0">${t.legal}</div><div class="terms-foot"><p>${m.scrollHint}</p><button class="btn-main" data-act="agree" disabled>${m.agree}</button></div>`, 'terms');
  const body = $('.terms-body');
  const check = () => { if (body.scrollHeight - body.scrollTop - body.clientHeight < 24) { $('.terms-foot button').disabled = false; $('.terms-foot p').hidden = true; } };
  body.addEventListener('scroll', check);
  check();
}
const forgotPage = {
  html: () => { const f = t.auth.forgotPassword, c = t.auth.common; return `<main class="notice"><div class="notice-card"><span class="badge-icon">${icon('mail', 24)}</span><h1>${f.heading}</h1><p>${f.subtitle}</p><form id="forgot-form" novalidate>${field('email', c.emailLabel, c.emailPlaceholder, 'email').replace(' *', '')}<div class="error" role="alert" hidden></div><button class="btn-main" type="submit">${f.sendLink}</button></form><a class="back-link" href="#/login">${icon('arrowLeft', 14)} <span>${f.backToLogin}</span></a></div></main>`; },
};
const notFoundPage = {
  html: () => { const n = t.auth.notFound; return `<main class="lost"><div><h1>4<span>0</span>4</h1><div class="lost-card"><span class="compass">🧭</span><h2>${n.heading}</h2><p>${n.subtitle}</p></div><div class="lost-actions"><button data-act="go-back">${icon('arrowLeft', 16)} ${n.goBack}</button><a href="#/dashboard">${icon('home', 16)} ${n.dashboard}</a></div></div></main>`; },
};
const legalPage = {
  html: () => `<div class="legal-page"><header><nav><a class="legal-brand" href="#/">Debatiom</a><a class="legal-home" href="#/">${icon('arrowLeft', 17)} ${lang === 'en' ? 'Back to home' : 'Về trang chủ'}</a></nav></header><main><article class="legal">${t.legal}</article></main></div>`,
};

/* ---------- judge booking ---------- */
const booking = { fee: 'all', format: 'all', view: innerWidth < 768 ? 'list' : 'grid', week: 0, mine: [], message: '' };
const picker = { selected: new Set(), week: 0, fee: 'free', format: 'all', notes: '', painting: null };
const locale = () => (lang === 'vi' ? 'vi-VN' : 'en-US');
function weekDays(offset) {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() - ((d.getDay() + 6) % 7) + offset * 7);
  return Array.from({ length: 7 }, (_, i) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + i));
}
const weekText = days => { const f = d => `${d.getDate()}/${d.getMonth() + 1}`; return fill(t.booking.weekLabel, { start: f(days[0]), end: `${f(days[6])}/${days[6].getFullYear()}` }); };
function visibleSlots() {
  const days = weekDays(booking.week).map(isoDay);
  return [...SLOTS.map(s => ({ ...s, date: days[s.day] })), ...booking.mine.filter(s => days.includes(s.date)).map(s => ({ ...s, day: days.indexOf(s.date), judge: person(lang === 'vi' ? 'Bạn' : 'You', 'you', 'Novice') }))]
    .filter(s => (booking.fee === 'all' || s.fee === booking.fee) && (booking.format === 'all' || s.format === 'all' || s.format === booking.format))
    .sort((a, b) => a.day - b.day || a.from - b.from || a.to - b.to);
}
/* Overlapping slots share a column: each overlap cluster is split into lanes. */
function withLanes(slots) {
  const out = [];
  let cluster = [], end = 0;
  const flush = () => {
    const lanes = [];
    cluster.forEach(s => { let i = lanes.findIndex(e => e <= s.from); if (i < 0) i = lanes.length; lanes[i] = s.to; s.lane = i; });
    cluster.forEach(s => out.push({ ...s, lanes: lanes.length }));
    cluster = [];
  };
  slots.forEach(s => { if (cluster.length && s.from >= end) { flush(); end = 0; } cluster.push(s); end = Math.max(end, s.to); });
  flush();
  return out;
}
const feeLabel = s => (s.fee === 'paid' ? t.booking.filterPaid : t.booking.filterFree);
const slotAct = s => (s.own ? 'delete-slot' : 'need-login');
function gridHtml(slots) {
  const b = t.booking, days = weekDays(booking.week), hours = Array.from({ length: 15 }, (_, i) => i + 8), H = 56;
  const head = new Intl.DateTimeFormat(locale(), { weekday: 'short', day: 'numeric', month: 'numeric' });
  return `<div class="cal"><div class="cal-in"><div class="cal-row cal-head"><div>${b.hourLabel}</div>${days.map(d => `<div>${head.format(d)}</div>`).join('')}</div>
    <div class="cal-row"><div class="cal-hours">${hours.map(h => `<div>${pad(h)}:00</div>`).join('')}</div>${days.map((_, i) => `<div class="cal-day">${withLanes(slots.filter(s => s.day === i)).map(s => {
    const short = s.to - s.from < 2, off = s.booked || (short && !s.own);
    return `<button class="slot ${s.booked ? 'booked' : s.fee}" data-act="${slotAct(s)}" data-id="${s.id}" ${off ? 'disabled' : ''} style="top:${(s.from - 8) * H}px;height:${(s.to - s.from) * H}px;left:${s.lane / s.lanes * 100}%;width:${100 / s.lanes}%"><span class="slot-name">${avatar()}${esc(s.judge.name)}</span><span>${pad(s.from)}:00 – ${pad(s.to)}:00</span><b>${s.booked ? b.bookedTag : feeLabel(s)}</b>${short && !s.booked ? `<span>${b.tooShort}</span>` : ''}</button>`;
  }).join('')}</div>`).join('')}</div></div></div>`;
}
function slotCards(slots) {
  const b = t.booking, fmt = new Intl.DateTimeFormat(locale(), { weekday: 'short', day: '2-digit', month: '2-digit' });
  if (!slots.length) return `<div class="no-slots">${icon('calendar', 32)}<b>${b.emptySlots}</b><p>${b.emptyHint}</p></div>`;
  return `<div class="slot-cards">${slots.map(s => {
    const short = s.to - s.from < 2;
    return `<article class="slot-card ${s.booked ? 'booked' : s.fee}"><div class="slot-card-top">${avatar('md')}<div><p><b>${esc(s.judge.name)}</b> <span class="tag">${esc(s.judge.level)}</span></p><small>@${esc(s.judge.username)}</small></div><span class="fee ${s.fee}">${s.fee === 'paid' ? '<img src="assets/coin.svg" alt="">' : ''}${feeLabel(s)}</span>${s.booked ? `<span class="fee">${b.bookedBadge}</span>` : ''}</div>
      <p class="slot-when">${icon('clock', 14)} <b>${fmt.format(new Date(`${s.date}T00:00`))} · ${pad(s.from)}:00 – ${pad(s.to)}:00</b> <span class="tag">Format: ${s.format}</span></p>${s.notes ? `<p class="slot-note">“${esc(s.notes)}”</p>` : ''}${short && !s.booked ? `<p class="slot-short">${b.tooShort}</p>` : ''}
      <div class="slot-foot">${s.own ? `<button class="danger" data-act="delete-slot" data-id="${s.id}">${b.delete}</button>` : !s.booked && !short ? `<button class="btn-dark" data-act="need-login">${icon('check', 14)} ${b.bookSlot}</button>` : ''}</div></article>`;
  }).join('')}</div>`;
}
function weekNav(act, offset) {
  return `<div class="row gap-6">${offset ? `<button class="this-week" data-act="${act}" data-value="0">${t.booking.thisWeek}</button>` : ''}<button class="nav-btn" data-act="${act}" data-value="-1" aria-label="${lang === 'vi' ? 'Tuần trước' : 'Previous week'}">${icon('left')}</button><button class="nav-btn" data-act="${act}" data-value="1" aria-label="${lang === 'vi' ? 'Tuần sau' : 'Next week'}">${icon('right')}</button></div>`;
}
function refreshBooking() {
  const b = t.booking, slots = visibleSlots();
  const fee = (v, l) => `<button class="${v}" data-act="book-fee" data-value="${v}" aria-pressed="${booking.fee === v}">${l}</button>`;
  $('#booking').innerHTML = `${booking.message ? `<div class="ok" role="status">${booking.message}</div>` : ''}
    <div class="panel book-filters"><div class="fees">${fee('all', `${b.filterAll} (${slots.length})`)}${fee('free', b.filterFree)}${fee('paid', b.filterPaid)}</div>
      <div class="row gap-8">${icon('funnel', 14)}<select id="book-format" aria-label="Format">${[['all', b.formatAll], ['wsdc', b.formatWsdc], ['bp', b.formatBp]].map(([v, l]) => `<option value="${v}" ${booking.format === v ? 'selected' : ''}>${l}</option>`).join('')}</select>
        <div class="views"><button data-act="book-view" data-value="grid" aria-label="Grid view" aria-pressed="${booking.view === 'grid'}">${icon('grid')}</button><button data-act="book-view" data-value="list" aria-label="List view" aria-pressed="${booking.view === 'list'}">${icon('list')}</button></div></div></div>
    <div class="panel week"><div class="row gap-8"><span class="cal-badge">${icon('calendar')}</span><b>${weekText(weekDays(booking.week))}</b></div>${weekNav('book-week', booking.week)}</div>
    ${booking.view === 'grid' ? gridHtml(slots) : slotCards(slots)}`;
}
const bookingPage = {
  html: () => `${header()}<main class="booking"><div class="booking-head"><div><h1>${t.booking.pageTitle}</h1><span class="tag sample">${db().sample}</span><p>${t.booking.pageSubtitle}</p></div><button class="btn-dark big" data-act="add-slot">${icon('plus', 18)} ${t.booking.addAvailability}</button></div><div id="booking"></div></main>${footer()}`,
  init: refreshBooking,
};
/* Merge neighbouring selected hours ("2026-12-24_9") into ranges. */
function pickedRanges() {
  const cells = [...picker.selected].map(k => { const [date, h] = k.split('_'); return { date, from: +h, to: +h + 1 }; }).sort((a, b) => a.date.localeCompare(b.date) || a.from - b.from);
  return cells.reduce((out, c) => { const last = out.at(-1); if (last && last.date === c.date && last.to === c.from) last.to = c.to; else out.push(c); return out; }, []);
}
function pickerSummary() {
  const n = pickedRanges().length;
  $('#picked').textContent = fill(t.booking.selectedHoursCount, { slots: n, hours: picker.selected.size });
  $('#slot-form [type=submit]').disabled = !n;
}
function pickerTable() {
  const days = weekDays(picker.week), wd = new Intl.DateTimeFormat(locale(), { weekday: 'short' });
  const hour = h => `${h > 12 ? h - 12 : h}:00 ${h >= 12 ? 'PM' : 'AM'}`;
  return `<div class="picker-head"><b>${weekText(days)}</b>${weekNav('pick-week', picker.week)}</div><div class="picker-scroll"><table><thead><tr><th>${t.booking.hourLabel}</th>${days.map(d => `<th>${wd.format(d)}<small>${d.getDate()}/${d.getMonth() + 1}</small></th>`).join('')}</tr></thead>
    <tbody>${Array.from({ length: 15 }, (_, i) => i + 8).map(h => `<tr><td>${hour(h)}</td>${days.map(d => { const k = `${isoDay(d)}_${h}`, on = picker.selected.has(k); return `<td><button type="button" data-cell="${k}" aria-pressed="${on}" aria-label="${isoDay(d)} ${hour(h)}">${on ? '✓' : ''}</button></td>`; }).join('')}</tr>`).join('')}</tbody></table></div><p class="hint">${t.booking.dragHint}</p>`;
}
function paintCell(key, on) {
  picker.selected[on ? 'add' : 'delete'](key);
  const el = $(`[data-cell="${key}"]`);
  el.setAttribute('aria-pressed', on);
  el.textContent = on ? '✓' : '';
  pickerSummary();
}
function openPicker() {
  const b = t.booking;
  Object.assign(picker, { selected: new Set(), week: 0, painting: null });
  const kind = (v, title, desc) => `<label class="kind ${v}"><input type="radio" name="fee" value="${v}" ${v === 'free' ? 'checked' : ''}><span><b>${title}</b><small>${desc}</small></span></label>`;
  openModal(`${closeButton(b.closeDialog)}<div class="modal-head"><h2 id="modal-title">${b.addModalTitle}</h2><p>${b.addModalSubtitle}</p></div><form id="slot-form">
    <div class="between"><b>${b.step1SelectHours}</b><b id="picked"></b></div><div class="picker" id="picker">${pickerTable()}</div>
    <b>${b.step2JudgeType}</b><div class="two">${kind('free', b.freeJudgeTitle, b.freeJudgeDesc)}${kind('paid', b.paidJudgeTitle, b.paidJudgeDesc)}</div>
    <div class="two"><label>${b.formatLabel}<select name="format"><option value="all">${b.formatAllWithBp}</option><option value="wsdc">${b.formatWsdc}</option><option value="bp">${b.formatBp}</option></select></label><label>${b.notesLabel}<input name="notes" maxlength="500" placeholder="${b.notesPlaceholder}"></label></div>
    <div class="caution">${icon('alert')}<div><b>${b.cautionTitle}</b><p>${b.cautionBody}</p></div></div>
    <div class="modal-foot"><button type="button" class="btn-plain" data-act="close-modal">${b.cancel}</button><button type="submit" class="btn-dark">${b.confirmRegistration}</button></div></form>`, 'wide');
  pickerSummary();
}
function flash(message) {
  booking.message = message;
  refreshBooking();
  later(() => { booking.message = ''; if ($('#booking')) refreshBooking(); }, 3500);
}

/* ---------- tournaments ---------- */
const tour = { query: '', status: 'all', panel: false, menu: false, rule: [], format: [], language: [], drafts: [] };
const localDate = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
function tourState(x) {
  const s = t.tournaments.status;
  if (!x.start) return { key: x.status, text: { upcoming: s.comingSoon, ongoing: s.liveNow, ended: s.ended }[x.status] };
  const now = new Date(); now.setHours(0, 0, 0, 0);
  const from = localDate(x.start), to = localDate(x.end || x.start), days = (a, b) => Math.round((a - b) / 864e5);
  if (now < from) { const n = days(from, now); return { key: 'upcoming', text: n === 1 ? s.startsTomorrow : fill(s.daysLeft, { n }) }; }
  if (now <= to) { const total = days(to, from) + 1; return { key: 'ongoing', text: total > 1 ? fill(s.dayOf, { d: days(now, from) + 1, total }) : s.ongoingToday }; }
  const n = days(now, to);
  return { key: 'ended', text: n === 1 ? s.endedYesterday : fill(s.endedDaysAgo, { n }) };
}
function tourCard(x) {
  const c = t.tournaments, st = tourState(x), url = /^https?:\/\//i.test(x.url) ? esc(x.url) : '';
  const link = (inner, cls = '') => (url ? `<a class="${cls}" href="${url}" target="_blank" rel="noopener noreferrer">${inner}</a>` : `<span class="${cls}">${inner}</span>`);
  const img = `<img src="assets/poster.svg" alt="${esc(x.name)}" loading="lazy">`;
  return `<article class="tour"><div class="tour-img">${link(img)}</div><div class="tour-main"><div class="pills"><span>${x.rule}</span><span>${x.formats[0]}</span><span>${c.filters.languageLabels[x.languages[0]] ?? x.languages[0]}</span></div>
    <h2>${link(esc(x.name))}${url ? link(icon('external'), 'ext') : ''}</h2><div class="tour-status"><div><span class="state ${st.key}">${c.card.statusLabels[st.key]}</span><span class="state-text ${st.key}">${st.text}</span></div>${x.note ? `<span class="note">${c.card.noteLabel}: ${esc(x.note)}</span>` : ''}</div></div>
    <div class="tour-side"><time>${x.dateText}</time><a class="btn-tour" href="#/spar-booking">${c.card.bookCta}</a></div></article>`;
}
function refreshTour() {
  const c = t.tournaments, f = c.filters, rank = { upcoming: 0, ongoing: 1, ended: 2 }, q = tour.query.trim().toLowerCase();
  const all = [...tour.drafts, ...TOURNAMENTS], uniq = fn => [...new Set(all.flatMap(fn))];
  const start = x => (x.start ? +localDate(x.start) : Number.MAX_SAFE_INTEGER);
  const items = all.filter(x => (tour.status === 'all' || tourState(x).key === tour.status) && (!tour.rule.length || tour.rule.includes(x.rule)) && (!tour.format.length || x.formats.some(v => tour.format.includes(v))) && (!tour.language.length || x.languages.some(v => tour.language.includes(v)))
    && (!q || [x.name, x.rule, ...x.formats, x.location, ...x.languages, x.overview, x.note, x.dateText].join(' ').toLowerCase().includes(q)))
    .sort((a, b) => rank[tourState(a).key] - rank[tourState(b).key] || start(a) - start(b));
  $('#tour-list').innerHTML = items.length ? items.map(tourCard).join('') : `<div class="tour-empty"><h2>${c.card.empty.title}</h2><p>${c.card.empty.body}</p><button class="btn-pill" data-act="tour-reset">${c.card.empty.reset}</button> <a class="btn-tour plain" href="#/spar-booking">${c.card.empty.practice}</a></div>`;
  $('#tour-status').innerHTML = `<button class="status-btn" data-act="tour-menu" aria-expanded="${tour.menu}">${f.statusOptions[tour.status]}${icon('down')}</button>${tour.menu ? `<div class="status-menu">${Object.entries(f.statusOptions).map(([v, l]) => `<button data-act="tour-status" data-value="${v}" aria-pressed="${v === tour.status}">${l}${v === tour.status ? icon('check') : ''}</button>`).join('')}</div>` : ''}`;
  $('.funnel').setAttribute('aria-expanded', tour.panel);
  const group = (key, title, values) => `<div><h3>${title}</h3>${values.map(v => `<button data-act="tour-filter" data-key="${key}" data-value="${v}" aria-pressed="${tour[key].includes(v)}">${f.languageLabels[v] ?? v}</button>`).join('')}</div>`;
  $('#tour-panel').innerHTML = tour.panel ? `<div class="tour-panel">${group('rule', f.filterGroups.rule, uniq(x => x.rule))}${group('format', f.filterGroups.format, uniq(x => x.formats))}${group('language', f.filterGroups.language, uniq(x => x.languages))}</div>` : '';
}
const tourPage = {
  html() {
    const c = t.tournaments, links = [['howItWorks', '#/'], ['judges', '#/'], ['coreTeam', '#/'], ['tournaments', '#/tournaments']].map(([k, h]) => `<a href="${h}">${t.nav[k]}</a>`).join('');
    return `<div class="tour-page"><nav class="tour-nav"><div class="between">${brand()}<div class="tour-links">${links}</div><button class="burger" data-act="burger" aria-label="Menu" aria-expanded="false">${icon('menu', 24)}</button></div><div class="tour-mobile" hidden>${links}</div></nav>
      <main><h1>${c.hero.title}</h1><p class="lead">${c.hero.description}</p><div class="hero-cta"><a class="btn-tour plain" href="#/spar-booking">${c.hero.practiceCta}</a><button class="btn-pill" data-act="tour-add">${icon('plus')} ${c.hero.addTournamentCta}</button></div>
        <div class="tour-filters"><input id="tour-search" aria-label="${c.filters.searchPlaceholder}" placeholder="${c.filters.searchPlaceholder}" value="${esc(tour.query)}"><div class="row gap-8"><div id="tour-status"></div><button class="funnel" data-act="tour-panel" aria-label="${c.filters.filterButtonLabel}">${icon('funnel')}</button></div></div><div id="tour-panel"></div>
        <div id="tour-list"></div></main>
      ${jargonButton()}</div>`;
  },
  init() {
    refreshTour();
    const onScroll = () => $('.tour-nav').classList.toggle('scrolled', scrollY > 20);
    addEventListener('scroll', onScroll, { passive: true });
    cleanups.push(() => removeEventListener('scroll', onScroll));
    onScroll();
  },
};
const openJargon = () => openModal(`${closeButton(t.booking.closeDialog)}<h2 id="modal-title" class="big-title">${t.jargon.title}</h2><p class="sub">${t.jargon.subtitle}</p><dl class="jargon">${t.jargon.dictionary.map(x => `<div><dt>${esc(x.term)}</dt><dd>${esc(x.def)}</dd></div>`).join('')}</dl>`, 'jargon-modal');
const openAddTour = () => {
  const a = t.tournaments.addTournament;
  openModal(`${closeButton(t.booking.closeDialog)}<form id="tour-form"><span class="pill">${a.pill}</span><h2 id="modal-title" class="big-title">${a.title}</h2><p class="sub">${a.description}</p><label>${a.overviewLink}<input name="url" type="url" required placeholder="${a.overviewPlaceholder}"></label><label>${a.note}<textarea name="note" rows="4" placeholder="${a.notePlaceholder}"></textarea></label><div class="modal-foot"><button type="button" class="btn-pill" data-act="close-modal">${a.cancel}</button><button class="btn-tour plain" type="submit">${a.submit}</button></div></form>`, 'add-tour');
};

/* ---------- SparNow: the questions behind "Spar ngay" ---------- */
const NOW_STEPS = ['welcome', 'format', 'goal', 'party', 'date', 'loading', 'result'];
const NOW_PROGRESS = [0, 14, 28, 50, 68, 81, 100]; // % of the bar at each step
const TEAM_SIZE = 3; // WSDC
const now = {};
const resetNow = () => Object.assign(now, { step: 'welcome', stage: 0, skip: false, answers: {} });
const isQuestion = step => step in t.sparnow.questions;
/* Upcoming rooms on the chosen day with enough free seats. Every room is WSDC, and people who only need a judge must host their own. */
function nowMatches() {
  const { format, party, date } = now.answers, seats = { solo: 1, team: TEAM_SIZE }[party];
  return format === 'WSDC' && seats ? spars.all.filter(s => isAhead(s) && s.date === date && MAX_DEBATERS - s.debaters.length >= seats).length : 0;
}
function nowOptions(step) {
  const pick = (value, html, cls) => `<button class="${cls}" data-act="now-pick" data-key="${step}" data-value="${value}" aria-pressed="${now.answers[step] === value}">${html}</button>`;
  if (step !== 'date') return `<div class="now-options" role="group" aria-labelledby="now-ask">${Object.entries(t.sparnow.questions[step].options).map(([v, label]) => pick(v, label, 'now-option')).join('')}</div>`;
  const weekday = new Intl.DateTimeFormat(locale(), { weekday: 'long' }), today = new Date();
  const days = Array.from({ length: 7 }, (_, i) => new Date(today.getFullYear(), today.getMonth(), today.getDate() + i + 1));
  return `<div class="now-days" role="group" aria-labelledby="now-ask">${days.map(d => pick(isoDay(d), `<small>${weekday.format(d)}</small><b>${d.getDate()}/${d.getMonth() + 1}</b>`, 'now-day')).join('')}</div>`;
}
function refreshNow() {
  const n = t.sparnow, { step } = now, fox = '<img src="assets/fox.svg" alt="">';
  const bubble = text => `<p class="bubble" id="now-ask" tabindex="-1">${text}</p>`;
  const next = (label = n.actions.continue, off = false) => `<button class="now-next" data-act="now-next" ${off ? 'disabled' : ''}>${label}${icon('right', 18)}</button>`;
  let html;
  if (step === 'welcome') html = `<div class="now-mid">${bubble(n.welcome.greeting)}${fox}</div><div class="now-foot">${next()}</div>`;
  else if (isQuestion(step)) html = `<div class="now-ask">${fox}${bubble(n.questions[step].ask)}</div>${nowOptions(step)}<div class="now-foot"><a class="now-skip" href="#/spars" ${now.skip ? '' : 'hidden'}>${n.actions.skip}</a>${next(undefined, !now.answers[step])}</div>`;
  else if (step === 'loading') html = `<div class="now-mid loading">${fox}<p>${n.loading.stages[now.stage]}</p><div class="dots">${n.loading.stages.map((_, k) => `<i class="${k === now.stage ? 'on' : ''}"></i>`).join('')}</div></div>`;
  else {
    const count = spars.all ? nowMatches() : 0;
    html = `<div class="now-mid">${bubble(!spars.all ? (spars.error ? errorText(spars.error) : db().loading) : count ? fill(n.result.message, { count }) : n.result.none)}${fox}${next(me ? undefined : n.result.cta)}</div>`;
  }
  $('#now').innerHTML = `<div class="progress"><div><i style="width:${NOW_PROGRESS[NOW_STEPS.indexOf(step)]}%"></i></div></div>${html}`;
}
/* Starts the timers of the current step: skip appears 5 seconds after the first question, each loading screen lasts 2. */
function runNow() {
  if (isQuestion(now.step) && !now.skip) later(() => { now.skip = true; if ($('.now-skip')) $('.now-skip').hidden = false; }, 5000);
  if (now.step === 'loading') later(() => { if (now.stage < 2) now.stage += 1; else now.step = 'result'; refreshNow(); runNow(); }, 2000);
}
function nowNext() {
  if (now.step === 'result') { location.hash = me ? '#/' : '#/login'; return; }
  const first = now.step === 'welcome';
  now.step = NOW_STEPS[NOW_STEPS.indexOf(now.step) + 1];
  refreshNow();
  $('.bubble')?.focus({ preventScroll: true });
  if (first || now.step === 'loading') runNow();
}
const nowPage = {
  html: () => '<main id="now" class="now"></main>',
  init(_, fresh) {
    if (fresh) resetNow();
    refreshNow();
    loadSpars();
    runNow();
  },
};

/* ---------- data ---------- */
const num = (n, digits = 0) => new Intl.NumberFormat(locale(), { maximumFractionDigits: digits }).format(n);
function bars({ column, values }) {
  const total = values.reduce((sum, [, n]) => sum + n, 0), top = Math.max(...values.map(([, n]) => n));
  return `<section class="bars-group"><h3>${column}</h3><ul>${values.map(([v, n]) => `<li><span>${esc(val(v))}</span><i><u style="width:${(n / top) * 100}%"></u></i><b>${num(n)}</b><small>${num((n / total) * 100)}%</small></li>`).join('')}</ul></section>`;
}
function dataHtml(x) {
  const d = db().data, i = lang === 'vi' ? 0 : 1, day = s => new Intl.DateTimeFormat(locale(), { dateStyle: 'long' }).format(new Date(s.replace(' ', 'T')));
  return `<p class="data-intro">${x.period.every(Boolean) ? fill(d.intro, { from: day(x.period[0]), to: day(x.period[1]) }) : d.introNew}</p>
    ${Object.keys(x.numbers).length ? `<section class="data-card"><h2>${d.numbers}</h2><div class="table-wrap" tabindex="0" role="region" aria-label="${d.numbers}"><table class="numbers"><thead><tr>${['measure', 'count', 'min', 'median', 'mean', 'max'].map(k => `<th scope="col">${d[k]}</th>`).join('')}</tr></thead>
      <tbody>${Object.entries(x.numbers).map(([k, n]) => `<tr><th scope="row">${d.measures[k]}</th>${['count', 'min', 'median', 'mean', 'max'].map(c => `<td>${num(n[c], n.max < 200 ? 1 : 0)}</td>`).join('')}</tr>`).join('')}</tbody></table></div></section>` : ''}
    ${DICTIONARY.map(({ table, about, columns }) => `<section class="data-card"><div class="between"><h2>${table}</h2><span class="tag">${fill(d.rows, { n: num(x.counts[table]) })}</span></div><p>${about[i]}</p>
      <div class="bars-grid">${x.groups.filter(g => g.table === table && g.values.length).map(bars).join('')}</div>
      <details><summary>${fill(d.columns, { n: columns.length })}</summary><div class="table-wrap"><table><thead><tr><th scope="col">${d.column}</th><th scope="col">${d.key}</th><th scope="col">${d.meaning}</th></tr></thead>
        <tbody>${columns.map(([name, key, vi, en]) => `<tr><th scope="row">${name}</th><td>${key}</td><td>${[vi, en][i]}</td></tr>`).join('')}</tbody></table></div></details></section>`).join('')}`;
}
const dataPage = {
  html: () => `${header()}<main class="data"><h1>${db().data.title}</h1><div id="data"><p class="empty">${db().loading}</p></div></main>${footer()}`,
  async init() {
    let html;
    try { html = dataHtml(await api('stats')); } catch (e) { html = `<p class="empty">${errorText(e)}</p>`; }
    if ($('#data')) $('#data').innerHTML = html;
  },
};

/* ---------- admin ---------- */
const admin = { table: 'User', query: '', page: 1, request: 0 };
async function refreshAdmin() {
  const a = db().admin, request = ++admin.request;
  $$('.admin-tabs button').forEach(b => b.setAttribute('aria-pressed', b.dataset.value === admin.table));
  let html;
  try {
    const x = await api(`admin/${admin.table}?${new URLSearchParams({ q: admin.query, page: admin.page })}`);
    admin.page = x.page;
    html = `<p class="meta">${fill(a.total, { n: num(x.total) })}</p>${x.rows.length ? `<div class="table-wrap" tabindex="0" role="region" aria-label="${admin.table}"><table><thead><tr>${x.columns.map(c => `<th scope="col">${c}</th>`).join('')}</tr></thead>
      <tbody>${x.rows.map(row => `<tr>${row.map(v => `<td>${esc(v)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : `<p class="empty">${a.none}</p>`}${pager('admin-page', x.page, x.pages)}`;
  } catch (e) {
    /* Sign-ins end after 7 days. */
    if (e.message === 'forbidden') { me = null; render(); return; }
    html = `<p class="empty">${errorText(e)}</p>`;
  }
  /* Typing quickly sends several requests: only the newest may draw. */
  if (request === admin.request && $('#admin')) $('#admin').innerHTML = html;
}
const adminPage = {
  html() {
    const a = db().admin;
    if (me?.role !== 'Admin') return `${header()}<main class="data"><div class="empty"><p>${a.denied}</p>${me ? '' : `<a class="btn-dark" href="#/login">${t.nav.login}</a>`}</div></main>${footer()}`;
    return `${header()}<main class="data"><h1>${a.title}</h1><p class="data-intro">${a.intro}</p><div class="format-switch admin-tabs" role="group" aria-label="${a.title}">${DICTIONARY.map(({ table }) => `<button data-act="admin-table" data-value="${table}">${table}</button>`).join('')}</div>
      <div class="searchbox">${icon('search', 16)}<input type="search" id="admin-search" aria-label="${a.search}" placeholder="${a.search}" value="${esc(admin.query)}"></div><div id="admin"></div></main>${footer()}`;
  },
  init() { if (me?.role === 'Admin') refreshAdmin(); },
};

/* ---------- router ---------- */
const ROUTES = {
  '': homePage, dashboard: homePage, login: authPage('login'), register: authPage('register'), 'forgot-password': forgotPage,
  spars: sparsPage, spar: detailPage, 'spar-booking': bookingPage, tournaments: tourPage, sparnow: nowPage, data: dataPage, admin: adminPage, 'top-up': walletPage, privacy: legalPage, terms: legalPage,
};
function render() {
  cleanups.forEach(fn => fn());
  cleanups = [];
  closeModal();
  const path = location.hash.replace(/^#\/?/, ''), [name, id, via] = path.split('/');
  if (name === 'spar' && via === 'invite') invites.add(id);
  const fresh = path !== previousPath;
  const page = name === '' && !me ? landingPage : Object.hasOwn(ROUTES, name) ? ROUTES[name] : notFoundPage;
  document.documentElement.lang = lang;
  document.body.classList.remove('sheet-open');
  if (fresh) { home.open = false; tour.menu = false; booking.message = ''; }
  $('#app').innerHTML = page.html(id);
  page.init?.(id, fresh);
  if (fresh) scrollTo(0, 0);
  previousPath = path;
}

/* ---------- events (delegated once) ---------- */
const toggleIn = (arr, v) => { const i = arr.indexOf(v); if (i < 0) arr.push(v); else arr.splice(i, 1); };
/* Re-rendering replaces the clicked button; put keyboard focus back on its successor. */
function keepFocus(el, refresh) {
  const { act, key, value } = el.dataset;
  const scope = ['.sheet', '.filters', '#modal'].find(s => el.closest(s)) ?? 'body';
  refresh();
  $(`${scope} [data-act="${act}"]${key ? `[data-key="${key}"]` : ''}${value ? `[data-value="${CSS.escape(value)}"]` : ''}`)?.focus({ preventScroll: true });
}
const ACTIONS = {
  lang() { lang = lang === 'vi' ? 'en' : 'vi'; t = COPY[lang]; store.set('debatiom_lang', lang); render(); $('.flag')?.focus({ preventScroll: true }); },
  'close-modal': closeModal,
  'need-login'() { if (me) { toast(db().notBuilt); return; } returnTo = location.hash; location.hash = '#/login'; },
  'create-room'() { openRoomForm(); },
  'ask-room'(el) { askRoom(el.dataset); },
  async 'do-room'(el) {
    const { kind, id, booking } = el.dataset, r = db().rooms;
    el.disabled = true;
    const done = await change(kind, { spar: id, booking, invited: invites.has(id) });
    closeModal();
    if (!me) return;
    await loadSpars();
    if (done) toast(kind === 'join' && spars.all.find(s => s.id === id)?.status ? r.done.confirmed : r.done[kind]);
  },
  async pay(el) {
    el.disabled = true;
    const done = await change('top-up', order);
    closeModal();
    if (done) { toast(fill(db().wallet.done, { n: order.coins })); refreshWallet(); }
  },
  async logout() {
    try { await api('logout', {}); } catch (e) { toast(errorText(e)); return; }
    me = null;
    Object.assign(admin, { table: 'User', query: '', page: 1 });
    render();
  },
  'home-page'(el) { home.page += Number(el.dataset.value); refreshHome(); scrollTo(0, 0); },
  'admin-table'(el) { Object.assign(admin, { table: el.dataset.value, page: 1 }); refreshAdmin(); },
  async 'admin-page'(el) { const { value } = el.dataset; admin.page += Number(value); await refreshAdmin(); $(`[data-act="admin-page"][data-value="${value}"]`)?.focus({ preventScroll: true }); },
  'go-back'() { if (history.length > 1) history.back(); else location.hash = '#/'; },
  'open-spar'(el, e) { if (!e.target.closest('.has-tip, .join')) location.hash = `#/spar/${el.dataset.id}`; },
  tab(el) {
    /* The tabs offer different filters, so none may stay active unseen. */
    if (home.tab !== el.dataset.value) { home.tab = el.dataset.value; home.page = 1; ACTIONS['clear-filters'](); if (home.tab === 'history' && !spars.whole) loadSpars(); }
  },
  'toggle-filters'() { home.open = !home.open; refreshHome(); },
  'clear-filters'() { Object.keys(home.filters).forEach(k => { home.filters[k] = []; }); home.page = 1; refreshHome(); },
  collapse(el) { const k = el.dataset.key; if (!home.collapsed.delete(k)) home.collapsed.add(k); keepFocus(el, refreshHome); },
  filter(el) { home.page = 1; toggleIn(home.filters[el.dataset.key], el.dataset.value); keepFocus(el, refreshHome); },
  quick(el) { home.quick[el.dataset.key] = el.dataset.value; keepFocus(el, () => { $('#quick-form').innerHTML = quickHtml(); }); },
  page(el) { sparsView.page += Number(el.dataset.value); refreshSpars(); },
  async share() { const link = `${location.origin}/#/spar/${roomId}/invite`; try { await navigator.clipboard.writeText(link); toast(t.detail.sparLinkCopied); } catch { toast(link); } },
  'toggle-pw'(el) { const i = el.previousElementSibling, show = i.type === 'password'; i.type = show ? 'text' : 'password'; el.innerHTML = icon(show ? 'eyeOff' : 'eye', 18); el.setAttribute('aria-pressed', show); },
  google() { toast(db().noGoogle); },
  terms: openTerms,
  agree() { termsRead = true; closeModal(); $('#agree').checked = true; $('#agree-hint').hidden = true; },
  'book-fee'(el) { booking.fee = el.dataset.value; keepFocus(el, refreshBooking); },
  'book-view'(el) { booking.view = el.dataset.value; keepFocus(el, refreshBooking); },
  'book-week'(el) { const v = Number(el.dataset.value); booking.week = v ? booking.week + v : 0; keepFocus(el, refreshBooking); },
  'pick-week'(el) { const v = Number(el.dataset.value); picker.week = v ? picker.week + v : 0; keepFocus(el, () => { $('#picker').innerHTML = pickerTable(); }); },
  'add-slot': openPicker,
  'delete-slot'(el) {
    const b = t.booking;
    openModal(`<h2 id="modal-title">${b.deleteTitle}</h2><p class="sub">${b.deleteBody}</p><div class="modal-foot"><button class="btn-plain" data-act="close-modal">${b.cancel}</button><button class="btn-danger" data-act="confirm-delete" data-id="${el.dataset.id}">${b.delete}</button></div>`, 'confirm');
  },
  'confirm-delete'(el) { booking.mine = booking.mine.filter(s => s.id !== el.dataset.id); closeModal(); refreshBooking(); },
  'tour-menu'(el) { tour.menu = !tour.menu; keepFocus(el, refreshTour); },
  'tour-status'(el) { tour.status = el.dataset.value; tour.menu = false; refreshTour(); $('.status-btn').focus(); },
  'tour-panel'() { tour.panel = !tour.panel; refreshTour(); },
  'tour-filter'(el) { toggleIn(tour[el.dataset.key], el.dataset.value); keepFocus(el, refreshTour); },
  'tour-reset'() { Object.assign(tour, { query: '', status: 'all', panel: false, rule: [], format: [], language: [] }); $('#tour-search').value = ''; refreshTour(); },
  'tour-add': openAddTour,
  jargon: openJargon,
  burger(el) { const m = $('.tour-mobile'); m.hidden = !m.hidden; el.setAttribute('aria-expanded', !m.hidden); },
  'now-next': nowNext,
  'now-pick'(el) { now.answers[el.dataset.key] = el.dataset.value; keepFocus(el, refreshNow); },
};

document.addEventListener('click', e => {
  if (tour.menu && !e.target.closest('#tour-status') && $('#tour-status')) { tour.menu = false; refreshTour(); }
  const el = e.target.closest('[data-act]');
  if (el && !e.target.closest('a[href]')) ACTIONS[el.dataset.act](el, e);
  /* Keyboard activation of picker cells (pointer input is handled below). */
  const cell = e.target.closest('[data-cell]');
  if (cell && e.detail === 0) paintCell(cell.dataset.cell, !picker.selected.has(cell.dataset.cell));
});
document.addEventListener('pointerdown', e => {
  const cell = e.target.closest('[data-cell]');
  if (!cell || e.button !== 0) return;
  e.preventDefault();
  picker.painting = !picker.selected.has(cell.dataset.cell);
  paintCell(cell.dataset.cell, picker.painting);
});
document.addEventListener('pointermove', e => {
  if (picker.painting === null) return;
  const key = document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-cell]')?.dataset.cell;
  if (key && picker.selected.has(key) !== picker.painting) paintCell(key, picker.painting);
});
['pointerup', 'pointercancel'].forEach(n => document.addEventListener(n, () => { picker.painting = null; }));
document.addEventListener('input', e => {
  const { id, value } = e.target;
  if (id === 'home-search') { home.query = value; home.page = 1; refreshHome(); }
  if (id === 'admin-search') { admin.query = value; admin.page = 1; refreshAdmin(); }
  if (id === 'spars-search') { sparsView.query = value; sparsView.page = 1; refreshSpars(); }
  if (id === 'tour-search') { tour.query = value; refreshTour(); }
  if (e.target.closest('.quick-date')) home.quick.date = value;
  /* The end follows the start until someone sets it. */
  if (e.target.closest('#room-form')) {
    if (id === 'f-end') e.target.dataset.set = 'yes';
    if (id === 'f-start' && value && !$('#f-end').dataset.set) $('#f-end').value = plusTwoHours(value);
    endHint();
  }
});
document.addEventListener('change', e => {
  if (e.target.id === 'book-format') { booking.format = e.target.value; refreshBooking(); $('#book-format').focus(); }
  if (e.target.name === 'role') $$('.role-fields').forEach(f => { f.hidden = f.disabled = f.dataset.role !== e.target.value; });
  if (e.target.id === 'agree' && !termsRead) { e.target.checked = false; openTerms(); }
});
document.addEventListener('submit', e => {
  e.preventDefault();
  const form = e.target;
  if (form.id === 'quick-form') {
    const q = home.quick, at = q.time === 'custom' ? new Date(`${q.date}T00:00`) : new Date();
    if (q.time === 'weekend' && at.getDay()) at.setDate(at.getDate() + 6 - at.getDay());
    at.setHours(20, 0, 0, 0);
    openRoomForm({ fee: q.fee, at });
  }
  if (form.id === 'room-form') submitRoom(form);
  if (form.id === 'topup-form') openPayment(form);
  if (form.id === 'auth-form') submitAuth(form);
  if (form.id === 'forgot-form') {
    const ok = form.email.value.trim(), box = $('.error', form);
    box.hidden = !!ok;
    box.textContent = t.auth.forgotPassword.emailRequired;
    if (ok) { form.reset(); toast(db().noEmail); }
  }
  if (form.id === 'slot-form') {
    const v = Object.fromEntries(new FormData(form));
    booking.mine.push(...pickedRanges().map((r, i) => ({ ...r, id: `own${Date.now()}-${i}`, own: true, fee: v.fee, format: v.format, notes: v.notes.trim() })));
    booking.week = picker.week;
    closeModal();
    flash(t.booking.createSuccess);
  }
  if (form.id === 'tour-form') {
    const v = Object.fromEntries(new FormData(form));
    tour.drafts.unshift({ id: `draft${Date.now()}`, name: 'New tournament', start: null, dateText: 'Draft', rule: 'Unknown', formats: ['Unknown'], languages: ['Unknown'], location: '', overview: v.url, note: v.note.trim(), status: 'upcoming', url: v.url });
    closeModal();
    refreshTour();
    toast(t.tournaments.addTournament.success);
  }
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    if ($('#modal').innerHTML) closeModal();
    else if (home.open && $('#filters')) { home.open = false; refreshHome(); $('.filter-btn').focus(); }
  }
  /* Keep Tab inside an open dialog. */
  if (e.key === 'Tab' && $('.modal')) {
    const f = $$('.modal button:not([disabled]), .modal input, .modal select, .modal textarea, .modal a[href], .modal [tabindex="0"]');
    const first = f[0], last = f.at(-1), at = document.activeElement;
    if (e.shiftKey && (at === first || at === $('.modal'))) { e.preventDefault(); last.focus(); } else if (!e.shiftKey && at === last) { e.preventDefault(); first.focus(); }
  }
});
addEventListener('hashchange', render);
api('me').then(user => { me = user; }, () => { /* offline: browse as a guest */ }).then(render);
