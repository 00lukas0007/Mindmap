'use strict';
{
const $ = id => document.getElementById(id);
const NS = 'http://www.w3.org/2000/svg';
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const mk = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
const sv = (tag, at) => { const n = document.createElementNS(NS, tag); for (const k in at) n.setAttribute(k, at[k]); return n; };
const icon = n => { const s = sv('svg', { class: 'ic' }); s.append(sv('use', { href: '#i-' + n })); return s; };
const finder = $('finder'), board = $('board'), list = $('list'), stage = $('stage'), world = $('world'), wires = $('wires'), bar = $('bar'), dlg = $('dlg');
const isTouch = matchMedia('(pointer: coarse)').matches;

/* ---------- Hinweis und Dialoge ---------- */
let toastT;
function toast(msg, label, fn) {
  const t = $('toast'); t.replaceChildren(mk('span', '', msg));
  if (label) { const b = mk('button', '', label); b.onclick = () => { t.hidden = true; fn(); }; t.append(b); }
  t.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => t.hidden = true, label ? 7000 : 3000);
}
function openDlg(title, ...kids) { dlg.replaceChildren(mk('h2', '', title), ...kids); if (!dlg.open) dlg.showModal(); }
const closeDlg = () => dlg.open && dlg.close();
dlg.addEventListener('click', e => { if (e.target === dlg) { const r = dlg.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) closeDlg(); } });
function row(...bs) { const r = mk('div', 'row'); r.append(...bs); return r; }
function btn(text, fn, cls = 'btn') { const b = mk('button', cls, text); b.type = 'button'; b.onclick = fn; return b; }
function askName(title, value, ok, done, extra) {
  const f = mk('form'), i = mk('input'); i.id = 'name'; i.value = value; i.maxLength = 120; i.placeholder = 'Name'; i.autocomplete = 'off'; i.setAttribute('aria-label', 'Name');
  const s = mk('button', 'btn main', ok); s.type = 'submit';
  f.append(i, ...(extra ? [extra] : []), row(btn('Abbrechen', closeDlg), s));
  f.onsubmit = e => { e.preventDefault(); const v = i.value.trim(); if (!v) return i.focus(); closeDlg(); done(v); };
  openDlg(title, f); i.focus(); i.select();
}

/* ---------- Übersicht ---------- */
let here = '';
const kids = p => Store.all().filter(d => (Store.get(d.parent) ? d.parent : '') === p)
  .sort((a, b) => (a.kind === 'book') - (b.kind === 'book') || (a.kind === 'folder' ? a.name.localeCompare(b.name, 'de', { numeric: true }) : b.updated - a.updated));
function path(id) { const p = [], seen = new Set(); let d = Store.get(id); while (d && !seen.has(d.id)) { seen.add(d.id); p.unshift(d); d = Store.get(d.parent); } return p; }
const inside = (id, f) => path(id).some(d => d.id === f);
const when = t => { const d = new Date(t), n = new Date(); return d.toDateString() === n.toDateString() ? d.toLocaleTimeString('de', { hour: '2-digit', minute: '2-digit' }) : d.toLocaleDateString('de', { day: 'numeric', month: 'short', year: d.getFullYear() === n.getFullYear() ? undefined : 'numeric' }); };

function drawFinder() {
  const c = $('crumbs'); c.replaceChildren();
  [{ id: '', name: 'Mindmap' }, ...path(here)].forEach((d, i) => {
    if (i) c.append(mk('span', '', '›'));
    const b = mk('button', '', d.name); b.dataset.into = d.id; b.onclick = () => go(d.id ? 'f-' + d.id : ''); c.append(b);
  });
  const q = $('q').value.trim().toLocaleLowerCase('de');
  const items = q ? Store.all().filter(d => d.name.toLocaleLowerCase('de').includes(q) || d.els?.some(e => (e.text || e.char || '').toLocaleLowerCase('de').includes(q))).sort((a, b) => b.updated - a.updated) : kids(here);
  list.replaceChildren(...items.map(d => {
    const w = mk('div', 'item ' + d.kind), o = mk('button', 'open'), pic = mk('span', 'pic'), n = d.kind === 'folder' ? kids(d.id).length : 0;
    if (d.kind === 'folder') { w.dataset.into = d.id; pic.append(folderPic()); } else pic.append(thumb(d));
    o.append(pic, mk('span', 'nm', d.name), mk('span', 'sub', d.kind === 'folder' ? (n === 1 ? '1 Objekt' : n + ' Objekte') : (d.pages.length === 1 ? '1 Seite' : d.pages.length + ' Seiten') + (d.updated > 1 ? ' · ' + when(d.updated) : '')));
    o.onclick = () => { if (!justDragged) go((d.kind === 'folder' ? 'f-' : 'b-') + d.id); };
    o.addEventListener('pointerdown', e => dragItem(e, d, w));
    o.oncontextmenu = e => { e.preventDefault(); itemMenu(d); };
    const m = mk('button', 'icon more'); m.setAttribute('aria-label', 'Aktionen für ' + d.name); m.append(icon('more')); m.onclick = () => itemMenu(d);
    w.append(o, m); return w;
  }));
  if (!items.length) list.append(mk('p', 'none', q ? 'Nichts gefunden.' : here ? 'Dieser Ordner ist leer.' : 'Noch keine Notizbücher. Leg oben dein erstes an.'));
}
function folderPic() {
  const s = sv('svg', { viewBox: '14 0 132 128' });
  s.append(sv('path', { d: 'M22 32a8 8 0 0 1 8-8h32l12 13h56a8 8 0 0 1 8 8v51a8 8 0 0 1-8 8H30a8 8 0 0 1-8-8z', fill: 'var(--line)' }), sv('path', { d: 'M22 52h116v44a8 8 0 0 1-8 8H30a8 8 0 0 1-8-8z', fill: 'var(--hover)' }), sv('path', { d: 'M22 52h116', stroke: 'var(--soft)', 'stroke-width': 1.5, opacity: .5 }));
  return s;
}
const dims = e => ({ w: e.mw || (e.type === 'emoji' ? e.size * 1.3 : 120), h: e.mh || (e.type === 'emoji' ? e.size * 1.2 : 50) });
// Vorschau: in der Übersicht die erste Seite in Grundgröße, sonst eine ganze Seite
function thumb(d, pid) {
  const p = d.pages.find(x => x.id === pid) || d.pages[0], P = Paper(p), els = d.els.filter(e => e.p === p.id), m = new Map(els.map(e => [e.id, e]));
  const s = sv('svg', { viewBox: `-8 -8 ${P.w + 16} ${(pid ? P.h : P.base) + 16}`, preserveAspectRatio: pid ? 'xMidYMid' : 'xMidYMax' }); s.append(sv('rect', { width: P.w, height: P.h, rx: 6, fill: 'var(--card)', stroke: 'var(--soft)', 'stroke-width': 3 }));
  for (const l of d.links) { if (!m.has(l.a) || !m.has(l.b)) continue; const g = sv('g', { stroke: 'var(--ink)', 'stroke-width': 2.5, fill: 'var(--ink)' }); wire(g, l.kind, ends(m.get(l.a), m.get(l.b)), true); s.append(g); }
  for (const e of els) {
    const { w, h } = dims(e);
    if (e.type === 'emoji') { const t = sv('text', { x: e.x, y: e.y, 'font-size': e.size, 'text-anchor': 'middle', 'dominant-baseline': 'central' }); t.textContent = e.char; s.append(t); continue; }
    const at = { fill: 'var(--card)', stroke: 'var(--ink)', 'stroke-width': 2.5 };
    s.append(e.shape === 'oval' ? sv('ellipse', { cx: e.x, cy: e.y, rx: w / 2, ry: h / 2, ...at }) : sv('rect', { x: e.x - w / 2, y: e.y - h / 2, width: w, height: h, rx: 10, ...at }));
    const max = Math.max(3, Math.floor((w - 24) / ((e.fs || 17) * .53))), line = e.text.split('\n')[0], t = sv('text', { x: e.x, y: e.y, 'font-size': e.fs || 17, 'text-anchor': 'middle', 'dominant-baseline': 'central', fill: 'var(--ink)' });
    t.textContent = line.length > max ? line.slice(0, max - 1) + '…' : line; s.append(t);
  }
  return s;
}
function itemMenu(d) {
  const m = mk('div', 'menu');
  m.append(btn('Umbenennen', () => rename(d), ''), btn('Verschieben', () => moveMenu(d), ''));
  if (d.kind === 'book') m.append(btn('Duplizieren', () => { closeDlg(); Store.save({ ...structuredClone(d), id: Store.id(), name: (d.name + ' Kopie').slice(0, 120) }); drawFinder(); }, ''));
  m.append(btn('Löschen', () => { closeDlg(); removeItem(d); }, 'danger'));
  openDlg(d.name, m);
}
const rename = d => askName('Umbenennen', d.name, 'Sichern', v => { const c = Store.get(d.id); if (!c) return; c.name = v; Store.save(c); if (cur?.id === d.id) $('title').textContent = v; else drawFinder(); });
function moveTo(d, p) { const c = Store.get(d.id); if (!c || c.parent === p || (p && inside(p, d.id))) return; const from = c.parent; c.parent = p; Store.save(c); drawFinder(); toast('Verschoben nach ' + (Store.get(p)?.name || 'Mindmap'), 'Rückgängig', () => { c.parent = from; Store.save(c); drawFinder(); }); }
function moveMenu(d) {
  const m = mk('div', 'menu'), add = (p, name, n) => { const b = btn(name, () => { closeDlg(); moveTo(d, p); }, ''); b.style.paddingLeft = 12 + n * 18 + 'px'; b.disabled = p === d.parent; m.append(b); };
  add('', 'Mindmap', 0);
  (function walk(p, n) { for (const f of kids(p)) if (f.kind === 'folder' && f.id !== d.id) { add(f.id, f.name, n); walk(f.id, n + 1); } })('', 1);
  openDlg(`„${d.name}“ verschieben`, m);
}
function removeItem(d) {
  const gone = Store.all().filter(x => inside(x.id, d.id));
  gone.forEach(x => Store.save({ ...x, deleted: true })); drawFinder();
  toast(`„${d.name.length > 24 ? d.name.slice(0, 23) + '…' : d.name}“ gelöscht`, 'Rückgängig', () => { gone.forEach(x => Store.save({ ...x })); drawFinder(); });
}
// Mit der Maus auf einen Ordner oder den Pfad ziehen; auf dem iPhone geht das übers Menü
let justDragged = false;
function dragItem(e, d, node) {
  if (e.pointerType !== 'mouse' || e.button) return;
  const sx = e.clientX, sy = e.clientY; let g = null, over = null;
  const mv = ev => {
    if (!g) { if (Math.hypot(ev.clientX - sx, ev.clientY - sy) < 6) return; g = mk('div', 'item', d.name); g.id = 'ghost'; document.body.append(g); node.classList.add('dragging'); }
    g.style.left = ev.clientX + 'px'; g.style.top = ev.clientY + 'px';
    const t = document.elementFromPoint(ev.clientX, ev.clientY)?.closest('[data-into]');
    over?.classList.remove('drop'); over = t && t.dataset.into !== d.id && t.dataset.into !== d.parent && !(t.dataset.into && inside(t.dataset.into, d.id)) ? t : null; over?.classList.add('drop');
  };
  const up = () => {
    removeEventListener('pointermove', mv); removeEventListener('pointerup', up); removeEventListener('pointercancel', up);
    if (!g) return; g.remove(); node.classList.remove('dragging'); justDragged = true; setTimeout(() => justDragged = false);
    if (over) { over.classList.remove('drop'); moveTo(d, over.dataset.into); }
  };
  addEventListener('pointermove', mv); addEventListener('pointerup', up); addEventListener('pointercancel', up);
}
$('newFolder').onclick = () => askName('Neuer Ordner', '', 'Anlegen', name => { Store.save({ id: Store.id(), kind: 'folder', name, parent: here }); drawFinder(); });
function formatPick(land, fn) { // zwei Tasten: hoch oder quer
  const g = mk('div', 'seg'); g.setAttribute('role', 'group'); g.setAttribute('aria-label', 'Format');
  [['port', 'Hochformat', false], ['land', 'Querformat', true]].forEach(([ic, t, v]) => { const b = btn('', () => { [...g.children].forEach(x => x.setAttribute('aria-pressed', x === b)); fn(v); }, ''); b.append(icon(ic), t); b.setAttribute('aria-pressed', v === land); g.append(b); });
  return g;
}
$('newBoard').onclick = () => { let land = true; askName('Neues Notizbuch', '', 'Anlegen', name => { const id = Store.id(); Store.save({ id, kind: 'book', name, parent: here, pages: [{ id: Store.id(), land }], els: [], links: [] }); go('b-' + id); }, formatPick(land, v => land = v)); };
$('q').oninput = drawFinder;
const STATE = { off: 'Nicht verbunden. Alles liegt nur auf diesem Gerät.', wait: 'Wird abgeglichen …', ok: 'Verbunden und abgeglichen.' };
let syncUi = null;
function drawSync() {
  const { state, msg } = Sync.state(); $('backup').classList.toggle('alert', state === 'bad');
  if (!syncUi || !dlg.open || !dlg.contains(syncUi)) return;
  const kids = [mk('p', state === 'bad' ? 'danger' : '', msg || STATE[state])];
  if (Sync.on()) kids.push(row(btn('Trennen', Sync.disconnect), btn('Jetzt abgleichen', Sync.run, 'btn main')));
  else {
    const f = mk('form'), i = mk('input'), s = mk('button', 'btn main', 'Verbinden'), ft = Sync.frosty();
    i.id = 'token'; i.type = 'password'; i.placeholder = 'GitHub-Token (ghp_…)'; i.autocomplete = 'off'; i.setAttribute('aria-label', 'GitHub-Token'); s.type = 'submit';
    f.onsubmit = e => { e.preventDefault(); const t = i.value.trim(); if (/^(ghp_|github_pat_|gho_)\w+$/.test(t)) Sync.connect(t); else { i.value = ''; i.placeholder = 'Ein Token beginnt mit ghp_'; i.focus(); } };
    f.append(i, row(...(ft ? [btn('Token von Frosty nehmen', () => Sync.connect(ft))] : []), s));
    kids.push(mk('p', '', 'Derselbe Token wie bei Frosty passt, er braucht das Recht „gist“. Die Notizbücher landen in einem geheimen Gist in deinem GitHub-Konto.'), f);
  }
  syncUi.replaceChildren(...kids);
}
Sync.onState(drawSync);
$('backup').onclick = () => {
  const ta = mk('textarea'); ta.id = 'paste'; ta.rows = 2; ta.placeholder = 'Sicherung hier einfügen'; ta.setAttribute('aria-label', 'Sicherung einfügen');
  const load = text => { try { const n = Store.load(text); closeDlg(); drawFinder(); toast(n === 1 ? '1 Eintrag geladen' : n + ' Einträge geladen'); } catch { ta.value = ''; ta.placeholder = 'Das ist keine gültige Sicherung.'; } };
  const copy = btn('Sicherung kopieren', async () => { try { await navigator.clipboard.writeText(Store.dump()); copy.textContent = 'Kopiert'; } catch { ta.value = Store.dump(); ta.select(); } });
  const back = [ta, row(btn('Einfügen und laden', () => load(ta.value)), copy)];
  if (!Sync.available) return openDlg('Sicherung', mk('p', '', 'In dieser Testversion liegt alles nur in diesem Browser. Mit einer Sicherung nimmst du deine Notizbücher später mit.'), ...back);
  syncUi = mk('section'); const h = mk('h2', '', 'Sicherung'); h.style.marginTop = '24px';
  openDlg('Sync mit GitHub', syncUi, h, ...back); drawSync();
};

/* ---------- Notizbuch ---------- */
let cur = null, page = '', view = { x: 0, y: 0, k: 1 }, nodes = new Map(), sel = null, tool = null, editing = null, undoS = [], redoS = [], last = '';
const el = id => cur.els.find(e => e.id === id), snap = () => JSON.stringify({ pages: cur.pages, els: cur.els, links: cur.links });

function openBoard(d) {
  cur = structuredClone(d); undoS = []; redoS = []; sel = null; editing = null; setTool(null);
  $('title').textContent = cur.name; finder.hidden = true; board.hidden = false; document.title = cur.name;
  let at = ''; try { at = localStorage.getItem('mindmap:at:' + cur.id); } catch {}
  page = cur.pages.some(p => p.id === at) ? at : cur.pages[0].id; draw(); last = snap(); showPage(page);
}
function closeBoard() { if (!cur) return; finishEdit(); saveView(); showOver(false); cancelAnimationFrame(glide); cur = null; sel = null; setTool(null); board.hidden = true; finder.hidden = false; document.title = 'Mindmap'; }
function saveView() { try { localStorage.setItem('mindmap:at:' + cur.id, page); } catch {} }
function commit() {
  const now = snap(); if (now === last) return;
  undoS.push(last); if (undoS.length > 200) undoS.shift(); redoS = []; last = now; store();
}
function store() { for (const e of cur.els) { const n = nodes.get(e.id); if (n) { e.mw = n.offsetWidth; e.mh = n.offsetHeight; } } last = snap(); const d = Store.get(cur.id); if (!d) return; Store.save({ ...d, pages: structuredClone(cur.pages), els: structuredClone(cur.els), links: structuredClone(cur.links) }); state(); }
function step(from, to) { finishEdit(); if (!from.length) return; to.push(last); Object.assign(cur, JSON.parse(from.pop())); last = snap(); sel = null; const p = page; draw(); store(); if (p !== page) showPage(page); else { bound(); place(); } }
const undo = () => step(undoS, redoS), redo = () => step(redoS, undoS);
$('undo').onclick = undo; $('redo').onclick = redo;
function state() { $('undo').disabled = !undoS.length; $('redo').disabled = !redoS.length; }

/* Seiten liegen nebeneinander, page ist die gezeigte */
const GAP = 44; let spots = new Map();
function layout() {
  let x = 0; spots = new Map();
  for (const p of cur.pages) { const { w, h } = Paper(p); spots.set(p.id, { x, y: 0, w, h }); x += w + GAP; }
  if (!spots.has(page)) page = cur.pages[Math.min(cur.pages.length, Math.max(1, pageNo)) - 1].id;
  pageNo = cur.pages.findIndex(p => p.id === page) + 1;
}
let pageNo = 1; // merkt sich die Stelle, falls die gezeigte Seite verschwindet
function drawPages() {
  layout(); world.querySelectorAll('.page,.phead,.longer').forEach(n => n.remove()); const f = document.createDocumentFragment();
  cur.pages.forEach((p, i) => {
    const s = spots.get(p.id), n = mk('div', 'page'), h = mk('div', 'phead'); n.dataset.page = p.id;
    n.style.cssText = `left:${s.x}px;top:${s.y}px;width:${s.w}px;height:${s.h}px`; h.style.cssText = `left:${s.x}px;top:${s.y - 44}px`;
    const m = mk('button', 'icon pmore'); m.setAttribute('aria-label', `Seite ${i + 1}: Format und mehr`); m.append(icon('more')); m.onclick = () => pageMenu(p.id);
    const l = mk('button', 'longer'); l.setAttribute('aria-label', `Seite ${i + 1} verlängern`); l.title = 'Seite verlängern'; l.append(icon('plus')); l.style.cssText = `left:${s.x + s.w / 2}px;top:${s.h}px;margin-top:12px`; l.onclick = () => resize(p.id, 1);
    h.append(mk('span', '', `Seite ${i + 1}`), m); f.append(n, h, l);
  });
  world.prepend(f); if (!$('over').hidden) drawOver();
}
const at = e => { const s = spots.get(e.p); return [s.x + e.x, s.y + e.y]; };
function pageAt(x) { let best = null, bd = 1e9; spots.forEach((s, id) => { const d = Math.max(s.x - x, x - s.x - s.w, 0); if (d < bd) { bd = d; best = id; } }); return best; }
// Rahmen und Schrift gemeinsam vergrößern
function scale(e, was, f) { const fs = was.fs || 17; f = clamp(f, 8 / fs, 200 / fs); e.fs = fs * f; if (was.w) e.w = was.w * f; if (was.h) e.h = was.h * f; }
// Element der Seite geben, auf der es liegt, und ganz darauf halten
function rehome(e) {
  const [gx, gy] = at(e), id = pageAt(gx), s = spots.get(id), n = nodes.get(e.id); e.p = id;
  if (e.w) e.w = Math.min(e.w, s.w - 16); if (e.h) e.h = Math.min(e.h, s.h - 16);
  if (e.type === 'emoji') e.size = Math.min(e.size, s.w * .7); e.x = gx - s.x; e.y = gy - s.y; style(e);
  if (e.type === 'text') for (let i = 0; i < 4; i++) { const f = Math.min((s.w - 12) / n.offsetWidth, (s.h - 12) / n.offsetHeight); if (f >= 1 || (e.fs || 17) <= 8) break; scale(e, e, f); style(e); }
  const w = Math.min(n.offsetWidth / 2 + 6, s.w / 2), h = Math.min(n.offsetHeight / 2 + 6, s.h / 2);
  e.x = clamp(e.x, w, s.w - w); e.y = clamp(e.y, h, s.h - h); style(e);
}
function addPage(after = page) { // rechts daneben
  finishEdit(); setTool(null); select(null); const i = cur.pages.findIndex(p => p.id === after), p = { id: Store.id(), land: cur.pages[i].land, ext: 0 };
  cur.pages.splice(i + 1, 0, p); commit(); draw(); showOver(false); flip(p.id);
}
$('newPage').onclick = () => addPage();
const low = id => Math.max(0, ...cur.els.filter(e => e.p === id).map(e => e.y + nodes.get(e.id).offsetHeight / 2)); // unterste Kante
function resize(id, d) {
  finishEdit(); const p = cur.pages.find(x => x.id === id), h = Paper(p).h; p.ext = clamp((p.ext || 0) + d, 0, 80); commit(); draw();
  if (id === page) { view.y -= (Paper(p).h - h) * view.k; bound(); place(); } // das Plus bleibt unter dem Finger
}
/* Alle Seiten auf einen Blick */
function showOver(on) { $('over').hidden = !on; board.classList.toggle('overview', on); $('overview').setAttribute('aria-pressed', on); if (on) { finishEdit(); setTool(null); select(null); drawOver(); $('over').querySelector('.now')?.scrollIntoView({ block: 'nearest' }); } }
function drawOver() {
  const d = structuredClone(cur); for (const e of d.els) { const n = nodes.get(e.id); if (n) { e.mw = n.offsetWidth; e.mh = n.offsetHeight; } }
  const add = mk('div', 'item add'), ab = mk('button', 'open'), ap = mk('span', 'pic'); ap.append(icon('plus')); ab.append(ap, mk('span', 'nm', 'Neue Seite')); ab.onclick = () => addPage(cur.pages.at(-1).id); add.append(ab);
  $('over').replaceChildren(...cur.pages.map((p, i) => {
    const w = mk('div', 'item' + (p.id === page ? ' now' : '')), o = mk('button', 'open'), pic = mk('span', 'pic'), m = mk('button', 'icon more');
    pic.append(thumb(d, p.id)); o.append(pic, mk('span', 'nm', `Seite ${i + 1}`)); o.onclick = () => { showOver(false); showPage(p.id); };
    m.setAttribute('aria-label', `Seite ${i + 1}: Format und mehr`); m.append(icon('more')); m.onclick = () => pageMenu(p.id); w.append(o, m); return w;
  }), add);
}
$('overview').onclick = () => showOver($('over').hidden);
function pageMenu(id) {
  finishEdit(); const i = cur.pages.findIndex(p => p.id === id), p = cur.pages[i], m = mk('div', 'menu'); m.style.marginTop = '12px';
  const act = (t, fn, off, cls = '') => { const b = btn(t, () => { closeDlg(); fn(); }, cls); b.disabled = off; m.append(b); };
  const swap = d => { [cur.pages[i], cur.pages[i + d]] = [cur.pages[i + d], cur.pages[i]]; commit(); draw(); showPage(page); };
  act('Neue Seite danach', () => addPage(id));
  act('Seite kürzen', () => resize(id, -1), !p.ext || low(id) > Paper({ ...p, ext: p.ext - 1 }).h);
  act('Nach links schieben', () => swap(-1), !i); act('Nach rechts schieben', () => swap(1), i === cur.pages.length - 1);
  act('Seite löschen', () => {
    const gone = new Set(cur.els.filter(e => e.p === id).map(e => e.id)); cur.pages.splice(i, 1);
    cur.els = cur.els.filter(e => !gone.has(e.id)); cur.links = cur.links.filter(l => !gone.has(l.a) && !gone.has(l.b)); sel = null; commit(); draw(); showPage(page); toast('Seite gelöscht', 'Rückgängig', () => cur && undo());
  }, cur.pages.length === 1, 'danger');
  openDlg('Seite ' + (i + 1), formatPick(p.land, v => {
    closeDlg(); if (p.land === v) return; const a = Paper(p); p.land = v; const b = Paper(p);
    cur.els.filter(e => e.p === id).forEach(e => { e.x *= b.w / a.w; e.y *= b.h / a.h; });
    draw(); cur.els.filter(e => e.p === id).forEach(rehome); drawWires(); commit(); showPage(page); if (!$('over').hidden) drawOver();
  }), m);
}


function draw() {
  nodes.forEach(n => n.remove()); nodes.clear(); drawPages();
  cur.els.forEach(addNode); drawWires(); drawBar(); state();
}
function addNode(e) {
  const n = mk('div', 'el ' + e.type); n.dataset.id = e.id;
  n.append(e.type === 'text' ? mk('div', 't', e.text) : mk('span', 'c', e.char), mk('div', 'grip'), ...(e.type === 'text' ? [mk('div', 'side')] : []));
  nodes.set(e.id, n); world.append(n); style(e); return n;
}
function style(e) {
  const n = nodes.get(e.id), [x, y] = at(e); n.style.left = x + 'px'; n.style.top = y + 'px';
  if (e.type === 'emoji') n.style.fontSize = e.size + 'px';
  else { n.classList.toggle('oval', e.shape === 'oval'); n.style.fontSize = (e.fs || 17) + 'px'; n.classList.toggle('sized', !!e.w); n.style.width = e.w ? e.w + 'px' : ''; n.style.minHeight = e.h ? e.h + 'px' : ''; }
}
const box = e => { const n = nodes.get(e.id), [x, y] = at(e); return { x, y, type: e.type, shape: e.shape, mw: n.offsetWidth, mh: n.offsetHeight }; };
// Punkt auf dem Rand von a in Richtung (dx,dy)
function edge(a, dx, dy) {
  const { w, h } = dims(a), rx = w / 2 + 5, ry = h / 2 + 5; if (!dx && !dy) return [a.x, a.y];
  const t = a.shape === 'oval' || a.type === 'emoji' ? 1 / Math.hypot(dx / rx, dy / ry) : Math.min(dx ? rx / Math.abs(dx) : 1e9, dy ? ry / Math.abs(dy) : 1e9);
  return [a.x + dx * t, a.y + dy * t];
}
function ends(a, b) { const dx = b.x - a.x, dy = b.y - a.y, p = edge(a, dx, dy), q = edge(b, -dx, -dy); return (q[0] - p[0]) * dx + (q[1] - p[1]) * dy > 0 ? [...p, ...q] : [a.x, a.y, a.x, a.y]; }
function wire(g, kind, [x1, y1, x2, y2], plain) {
  const L = Math.hypot(x2 - x1, y2 - y1); if (L < 1) return;
  const ux = (x2 - x1) / L, uy = (y2 - y1) / L, s = Math.min(13, L / 2.2), head = (x, y, d) => sv('path', { class: 'hd', d: `M${x} ${y}L${x - d * ux * s - uy * s * .5} ${y - d * uy * s + ux * s * .5}L${x - d * ux * s + uy * s * .5} ${y - d * uy * s - ux * s * .5}Z` });
  const a = kind === 'both' ? s * .8 : 0, b = kind !== 'line' ? s * .8 : 0, at = { x1: x1 + ux * a, y1: y1 + uy * a, x2: x2 - ux * b, y2: y2 - uy * b };
  if (!plain) g.append(sv('line', { class: 'hit', ...at }));
  g.append(sv('line', { class: 'w', ...at })); if (b) g.append(head(x2, y2, 1)); if (a) g.append(head(x1, y1, -1));
}
function drawWires(draft) {
  const bx = new Map(cur.els.map(e => [e.id, box(e)]));
  wires.replaceChildren(...cur.links.map(l => { const g = sv('g', { 'data-wire': l.id, class: sel === l.id ? 'sel' : '' }); wire(g, l.kind, ends(bx.get(l.a), bx.get(l.b))); return g; }));
  if (draft) { const a = bx.get(draft.a), b = draft.b ? bx.get(draft.b) : null, g = sv('g', { class: 'draft' }); wire(g, tool, b ? ends(a, b) : [...edge(a, draft.x - a.x, draft.y - a.y), draft.x, draft.y], true); wires.append(g); }
}
function place() {
  world.style.transform = `translate(${view.x}px,${view.y}px) scale(${view.k})`;
  world.style.setProperty('--k', view.k);
}
const toWorld = (cx, cy) => { const r = stage.getBoundingClientRect(); return [(cx - r.left - view.x) / view.k, (cy - r.top - view.y) / view.k]; };
function zoomAt(cx, cy, k) { const r = stage.getBoundingClientRect(), [wx, wy] = toWorld(cx, cy); view.k = clamp(k, .3, 4); view.x = cx - r.left - wx * view.k; view.y = cy - r.top - wy * view.k; bound(); place(); }
function limits() { // erlaubter Bereich für die gezeigte Seite
  const s = spots.get(page), W = stage.clientWidth, H = stage.clientHeight, k = view.k, mid = W / 2 - (s.x + s.w / 2) * k;
  return { x: s.w * k + 24 <= W + 1 ? [mid, mid] : [W - 12 - (s.x + s.w) * k, 12 - s.x * k], y: [Math.min(46, H - s.h * k - 140), 46] };
}
function bound(only) { const l = limits(); if (only !== 'y') view.x = clamp(view.x, ...l.x); view.y = clamp(view.y, ...l.y); }
function showPage(id, whole) {
  cancelAnimationFrame(glide); page = id; pageNo = cur.pages.findIndex(p => p.id === id) + 1; const s = spots.get(id), W = stage.clientWidth, H = stage.clientHeight; let k = Math.min((W - 24) / s.w, 1.25); if (whole) k = Math.min(k, (H - 190) / s.h);
  view = { k: clamp(k, .1, 4), x: 0, y: 46 }; bound(); place(); saveView(); drawBar();
}
const calm = matchMedia('(prefers-reduced-motion: reduce)');
function animate(to) {
  cancelAnimationFrame(glide); const from = view, t0 = performance.now(), D = calm.matches ? 1 : 260;
  (function f(t) { if (!cur) return; const q = clamp((t - t0) / D, 0, 1), e = 1 - (1 - q) ** 3; view = { x: from.x + (to.x - from.x) * e, y: from.y + (to.y - from.y) * e, k: from.k + (to.k - from.k) * e }; place(); if (q < 1) glide = requestAnimationFrame(f); })(t0);
}
function flip(id) { hideCtx(); if (sel && el(sel)) select(null); const from = view; showPage(id); const to = view; view = from; animate(to); }
const beside = d => cur.pages[cur.pages.findIndex(p => p.id === page) + d]?.id;
$('fit').onclick = () => { finishEdit(); showPage(page, true); };

function select(id) { sel = id; nodes.forEach((n, k) => n.classList.toggle('sel', k === id)); drawWires(); drawBar(); }
function setTool(t) {
  tool = t; stage.classList.toggle('linking', !!t);
  document.querySelectorAll('[data-link]').forEach(b => b.setAttribute('aria-pressed', b.dataset.link === t));
  if (cur) { if (t) { finishEdit(); select(null); } else drawBar(); }
}
function drawBar() {
  bar.replaceChildren(); const b = (ic, label, fn, on) => { const x = mk('button', 'icon'); x.setAttribute('aria-label', label); x.title = label; if (on != null) x.setAttribute('aria-pressed', on); x.append(icon(ic)); x.onclick = fn; bar.append(x); };
  const e = sel && el(sel), l = sel && cur.links.find(x => x.id === sel);
  if (tool) bar.append(mk('p', '', cur.els.length < 2 ? 'Zum Verbinden brauchst du zwei Elemente.' : 'Von einem Element zum anderen ziehen'));
  else if (e) {
    if (e.type === 'text') for (const [s, t] of [['rect', 'Eckiger Rahmen'], ['oval', 'Ovaler Rahmen']]) b(s, t, () => { e.shape = s; style(e); if (!editing) commit(); drawWires(); drawBar(); }, e.shape === s);
    if (!editing) { b('pen', 'Bearbeiten', () => edit(e.id)); b('copy', 'Duplizieren', () => { const c = { ...e, id: Store.id(), x: e.x + 30, y: e.y + 30 }; cur.els.push(c); addNode(c); rehome(c); commit(); select(c.id); }); }
    b('del', 'Löschen', remove);
  } else if (l) {
    for (const [k, t] of [['line', 'Strich'], ['arrow', 'Pfeil'], ['both', 'Beidseitiger Pfeil']]) b(k, t, () => { l.kind = k; commit(); drawWires(); drawBar(); }, l.kind === k);
    if (l.kind === 'arrow') b('flip', 'Richtung umkehren', () => { [l.a, l.b] = [l.b, l.a]; commit(); drawWires(); });
    b('del', 'Löschen', remove);
  }
  else { // Blättern
    const i = cur.pages.findIndex(p => p.id === page), c = mk('button', 'count', `${i + 1} / ${cur.pages.length}`); c.setAttribute('aria-label', `Seite ${i + 1} von ${cur.pages.length}, alle Seiten zeigen`); c.onclick = () => showOver(true);
    b('back', 'Vorige Seite', () => flip(beside(-1))); bar.lastChild.disabled = !i; bar.append(c);
    if (i < cur.pages.length - 1) b('next', 'Nächste Seite', () => flip(beside(1))); else b('plus', 'Neue Seite', () => addPage());
  }
  bar.hidden = !bar.childNodes.length;
}
bar.addEventListener('pointerdown', e => { e.stopPropagation(); e.preventDefault(); }); // Tastatur offen lassen
function remove() {
  const id = sel; if (!id) return; if (editing) finishEdit(); sel = null;
  cur.links = cur.links.filter(l => l.id !== id && l.a !== id && l.b !== id); cur.els = cur.els.filter(e => e.id !== id);
  nodes.get(id)?.remove(); nodes.delete(id); commit(); select(null);
}
function create(kind, gx, gy) {
  finishEdit(); setTool(null); const p = pageAt(gx), s = spots.get(p), x = gx - s.x, y = gy - s.y;
  const e = kind === 'emoji' ? { id: Store.id(), p, type: 'emoji', char: '🙂', size: 56, x, y } : { id: Store.id(), p, type: 'text', text: '', shape: kind, x, y };
  cur.els.push(e); addNode(e); rehome(e); commit(); edit(e.id);
}

/* Bearbeiten */
const seg = window.Intl?.Segmenter ? new Intl.Segmenter('de', { granularity: 'grapheme' }) : null;
const isEmoji = s => /\p{Extended_Pictographic}|\p{Regional_Indicator}|\u20e3/u.test(s);
const lastEmoji = s => (seg ? Array.from(seg.segment(s), x => x.segment) : Array.from(s)).filter(isEmoji).pop();
const PICKS = '💡 ❗ ❓ ⭐ ❤️ 🔥 ✅ ❌ ⚠️ 📌 🔑 🎯 📖 📚 ✏️ 📝 🔍 💬 💭 🗣️ 🧠 👀 👍 👎 👏 🙏 💪 🤝 👤 👥 👑 🙂 😀 😂 🥹 😍 🥰 😎 🤔 🤯 😮 😢 😭 😡 😱 😴 🙄 😬 😇 🤩 🥳 😈 💀 👻 🤖 🚀 ⏳ ⏰ 📅 📈 📉 📊 💰 🏆 🎉 🎁 🎵 🎨 🎬 📷 💻 📱 🔒 🔓 🔗 🧩 ⚖️ 🔨 🛠️ 🧪 🧬 💊 ⚔️ 🛡️ 💣 🏠 🏰 🏫 🏥 ⛪ 🌍 🗺️ 🧭 ⛰️ 🏝️ 🌊 🌙 ☀️ 🌧️ ❄️ ⚡ 🌈 🌱 🌳 🌹 🌻 🍎 🍞 ☕ 🍷 🐶 🐱 🦊 🐺 🦁 🐍 🐦 🦋 🐝 🐟 🚗 ✈️ 🚂 ⛵ 🚪 🕯️ 🗡️ 👶 👨 👩 👴 👵 💍 💔 ⚰️ ➕ ➖ ♻️ 💯 🔴 🟢 🟡 ⚫ ⚪'.split(' ');
function pickEmoji(id) { // eigenes Fenster: bleibt offen, auch wenn die Emoji-Palette von macOS den Fokus nimmt
  const take = c => { const e = cur && el(id); closeDlg(); if (!e) return; e.char = c; nodes.get(id).querySelector('.c').textContent = c; commit(); drawWires(); };
  const i = mk('input'); i.id = 'emoji'; i.autocomplete = 'off'; i.placeholder = 'Emoji eingeben'; i.setAttribute('aria-label', 'Emoji eingeben');
  const hint = mk('p', '', isTouch ? 'Für alle Emojis: ins Feld tippen und zur Emoji-Tastatur wechseln.' : 'Für alle Emojis: Ctrl + Cmd + Leertaste drücken.'); hint.style.margin = '8px 0 0'; hint.style.fontSize = '14px';
  i.oninput = ev => { const c = lastEmoji(i.value); if (c) take(c); else if (i.value && !ev.isComposing) { i.value = ''; hint.textContent = 'Das war kein Emoji. ' + (isTouch ? 'Wechsle auf der Tastatur zu 🙂.' : 'Drück Ctrl + Cmd + Leertaste.'); } };
  const g = mk('div', 'picks'); g.append(...PICKS.map(c => btn(c, () => take(c), '')));
  openDlg('Emoji wählen', i, hint, g); if (isTouch) document.activeElement?.blur(); else i.focus();
}
function edit(id) {
  finishEdit(); const e = el(id), n = nodes.get(id); select(id); if (e.type === 'emoji') return pickEmoji(id); editing = id; n.classList.add('edit'); board.classList.add('typing');
  {
    const t = n.querySelector('.t'); t.contentEditable = 'true'; try { t.contentEditable = 'plaintext-only'; } catch {}
    t.focus({ preventScroll: true }); const r = document.createRange(); r.selectNodeContents(t); r.collapse(false); const s = getSelection(); s.removeAllRanges(); s.addRange(r);
    t.oninput = () => { e.text = t.innerText.replace(/\n$/, ''); if (!e.text) t.textContent = ''; drawWires(); lazySave(); };
    t.onblur = finishEdit;
  }
  drawBar(); reveal();
}
let stale = false, lazyT; // Tippen zwischendurch sichern, ohne Undo-Schritte zu erzeugen
function lazySave() { clearTimeout(lazyT); lazyT = setTimeout(() => { if (cur && editing) { const d = Store.get(cur.id); if (d) Store.save({ ...d, pages: structuredClone(cur.pages), els: structuredClone(cur.els), links: structuredClone(cur.links) }); } }, 600); }
function finishEdit() {
  if (!editing) return; const id = editing; editing = null; clearTimeout(lazyT); const n = nodes.get(id), e = el(id);
  board.classList.remove('typing');
  if (n && e) {
    n.classList.remove('edit');
    { const t = n.querySelector('.t'); t.oninput = t.onblur = null; t.contentEditable = 'false'; t.blur(); e.text = e.text.trim(); t.textContent = e.text; rehome(e); }
  }
  getSelection().removeAllRanges(); commit(); drawWires(); drawBar(); setTimeout(settle);
}
function reveal() { // Element über der Tastatur halten
  const n = editing && nodes.get(editing); if (!n) return; const r = n.getBoundingClientRect(), s = stage.getBoundingClientRect(), low = s.bottom - 76;
  if (r.bottom > low) view.y -= Math.min(r.bottom - low, Math.max(0, r.top - s.top - 12)); else if (r.top < s.top + 12) view.y += s.top + 12 - r.top;
  if (r.right > s.right - 12) view.x -= r.right - s.right + 12; else if (r.left < s.left + 12) view.x += s.left + 12 - r.left;
  place();
}
const vv = window.visualViewport; let wasW = innerWidth;
function size() { if (vv && vv.scale <= 1.01) document.documentElement.style.setProperty('--h', vv.height + 'px'); scrollTo(0, 0); reveal(); if (cur && !editing && innerWidth !== wasW) showPage(page); wasW = innerWidth; }
vv?.addEventListener('resize', size); vv?.addEventListener('scroll', () => scrollTo(0, 0)); size();

/* Zeiger auf der Fläche */
const ptr = new Map(); let act = null, glide = 0, tap = { t: 0 };
stage.addEventListener('pointerdown', e => {
  if (e.button > 1 || e.target.closest('button') || (editing && e.target.closest('.edit'))) return;
  e.preventDefault(); finishEdit(); document.activeElement?.blur?.();
  cancelAnimationFrame(glide); ptr.set(e.pointerId, [e.clientX, e.clientY]); try { stage.setPointerCapture(e.pointerId); } catch {}
  if (ptr.size === 2) { cancelAct(); const [a, b] = [...ptr.values()]; act = { k: 'pinch', d: Math.hypot(a[0] - b[0], a[1] - b[1]) || 1, z: view.k, m: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2] }; return; }
  if (ptr.size > 2) return;
  const n = e.target.closest('.el'), w = e.target.closest('[data-wire]'), x = n && el(n.dataset.id);
  act = { k: e.button === 1 ? 'pan' : tool && x ? 'link' : e.target.closest('.grip') ? 'size' : e.target.closest('.side') ? 'side' : x ? 'move' : 'pan', x: e.clientX, y: e.clientY, vx: view.x, vy: view.y, e: x, w: w?.dataset.wire, moved: false, slop: e.pointerType === 'mouse' ? 3 : 8, was: x && { ...x } };
  if (act.k === 'size' || act.k === 'side') { const b = box(x); act.bw = b.mw; act.bh = b.mh; }
});
stage.addEventListener('pointermove', e => {
  if (!ptr.has(e.pointerId) || !act) return; ptr.set(e.pointerId, [e.clientX, e.clientY]);
  if (act.k === 'pinch') {
    const [a, b] = [...ptr.values()]; if (!b) return; const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    view.x += m[0] - act.m[0]; view.y += m[1] - act.m[1]; act.m = m; zoomAt(m[0], m[1], act.z * Math.hypot(a[0] - b[0], a[1] - b[1]) / act.d); return;
  }
  const dx = e.clientX - act.x, dy = e.clientY - act.y;
  if (!act.moved) { if (Math.hypot(dx, dy) < act.slop) return; act.moved = true; if (act.k === 'pan') { const l = limits(); act.up = l.x[0] === l.x[1] && Math.abs(dy) > Math.abs(dx); } if (act.k === 'move' && sel !== act.e.id) select(act.e.id); }
  const k = view.k, x = act.e;
  if (act.k === 'pan') { const { x: ox, y: oy } = view, t = performance.now(), l = limits(), dt = Math.max(4, t - (act.t || t - 16));
    let x = act.up ? act.vx : act.vx + dx; const o = x > l.x[1] ? x - l.x[1] : x < l.x[0] ? x - l.x[0] : 0; if (o && !beside(o < 0 ? 1 : -1)) x -= o * .7; // am Rand zäh
    view.x = x; view.y = act.vy + dy; bound('y'); place(); act.v = .7 * (view.y - oy) / dt + .3 * (act.v || 0); act.h = .7 * (view.x - ox) / dt + .3 * (act.h || 0); act.t = t; }
  else if (act.k === 'move') { x.x = act.was.x + dx / k; x.y = act.was.y + dy / k; style(x); drawWires(); }
  else if (act.k === 'size') {
    if (x.type === 'emoji') x.size = clamp(act.was.size * Math.max(.1, 1 + (dx + dy) / k / act.bw), 24, 600);
    else scale(x, act.was, Math.max(.05, 1 + 2 * (dx * act.bw + dy * act.bh) / k / (act.bw ** 2 + act.bh ** 2)));
    style(x); drawWires();
  } else if (act.k === 'side') { x.w = Math.max(4.2 * (x.fs || 17), act.bw + 2 * dx / k); delete x.h; style(x); drawWires(); } else if (act.k === 'link') {
    const t = target(e, x.id), [wx, wy] = toWorld(e.clientX, e.clientY); act.to = t;
    nodes.forEach((n, id) => n.classList.toggle('aim', id === t || id === x.id)); drawWires({ a: x.id, b: t, x: wx, y: wy });
  }
});
function target(e, not) { // Treffer mit etwas Spielraum für Finger
  const p = 14; let best = null, bd = 1e9;
  nodes.forEach((n, id) => { if (id === not) return; const r = n.getBoundingClientRect(); if (e.clientX < r.left - p || e.clientX > r.right + p || e.clientY < r.top - p || e.clientY > r.bottom + p) return; const d = Math.hypot(e.clientX - (r.left + r.right) / 2, e.clientY - (r.top + r.bottom) / 2); if (d < bd) { bd = d; best = id; } });
  return best;
}
function cancelAct() { if (act?.was) { for (const k in act.e) if (!(k in act.was)) delete act.e[k]; Object.assign(act.e, act.was); style(act.e); } nodes.forEach(n => n.classList.remove('aim')); drawWires(); act = null; }
function up(e) {
  if (!ptr.delete(e.pointerId) || !act) return; const a = act; setTimeout(settle);
  if (a.k === 'pinch') { act = null; const r = [...ptr.values()][0]; if (r) act = { k: 'pan', x: r[0], y: r[1], vx: view.x, vy: view.y, moved: true, slop: 0 }; else saveView(); return; }
  if (e.type === 'pointercancel') return cancelAct();
  act = null;
  if (a.k === 'link') {
    nodes.forEach(n => n.classList.remove('aim'));
    if (a.moved && a.to) {
      const old = cur.links.find(l => (l.a === a.e.id && l.b === a.to) || (l.a === a.to && l.b === a.e.id));
      if (old) Object.assign(old, { a: a.e.id, b: a.to, kind: tool }); else cur.links.push({ id: Store.id(), a: a.e.id, b: a.to, kind: tool });
      commit();
    }
    drawWires(); return;
  }
  if (a.moved) {
    if (a.k !== 'pan') { rehome(a.e); drawWires(); commit(); return; }
    const l = limits(), o = view.x > l.x[1] ? view.x - l.x[1] : view.x < l.x[0] ? view.x - l.x[0] : 0, W = stage.clientWidth;
    if (o) { // über den Rand gewischt: blättern oder zurückfedern
      const fast = performance.now() - (a.t || 0) < 80 && Math.abs(a.h) > .3 && Math.sign(a.h) === Math.sign(o), to = (Math.abs(o) > Math.min(W * .25, 220) || (fast && Math.abs(o) > 14)) && beside(o < 0 ? 1 : -1);
      if (to) return flip(to); const from = { ...view }; bound(); const back = view; view = from; return animate(back);
    }
    let v = performance.now() - (a.t || 0) < 60 && e.pointerType === 'touch' ? a.v * 16 : 0; // Ausrollen wie beim Scrollen
    (function roll() { if (!cur || Math.abs(v) < .4) return cur && saveView(); const y = view.y; view.y += v; v *= .96; bound(); place(); if (view.y === y) v = 0; glide = requestAnimationFrame(roll); })(); return;
  }
  if (a.k === 'size' || a.k === 'side') return;
  const id = a.e?.id || a.w || '', now = performance.now(), two = !tool && tap.id === id && now - tap.t < 380 && Math.hypot(e.clientX - tap.x, e.clientY - tap.y) < 30;
  tap = two ? { t: 0 } : { t: now, id, x: e.clientX, y: e.clientY };
  if (two && !a.w) return menuAt(a.e?.id, e.clientX, e.clientY);
  if (a.e) select(a.e.id);
  else if (a.w && !tool) select(a.w);
  else { if (tool) setTool(null); select(null); }
}
stage.addEventListener('pointerup', up); stage.addEventListener('pointercancel', up);
stage.addEventListener('contextmenu', e => { // Rechtsklick auf dem Mac
  if (editing) return; e.preventDefault(); if (tool || e.target.closest('button,[data-wire]')) return; menuAt(e.target.closest('.el')?.dataset.id, e.clientX, e.clientY);
});

/* Ausschneiden, Kopieren, Einsetzen */
const CLIP = 'mindmap:clip', ctx = $('ctx'); let clip = null, mouse = null, pasteT;
const getClip = () => { if (!clip) try { clip = JSON.parse(localStorage.getItem(CLIP)); } catch {} return clip; };
function copy(cut) {
  const e = sel && el(sel); if (!e) return false;
  clip = { el: structuredClone(e), text: e.text ?? e.char, book: cur.id, links: cut ? cur.links.filter(l => l.a === e.id || l.b === e.id) : [] };
  try { localStorage.setItem(CLIP, JSON.stringify(clip)); } catch {}
  navigator.clipboard?.writeText(clip.text).catch(() => {}); // damit es auch in anderen Apps geht
  if (cut) remove(); else toast('Kopiert'); return true;
}
function paste(gx, gy, text) {
  const c = getClip(); if (text == null && !c) return; finishEdit(); setTool(null);
  const p = pageAt(gx), s = spots.get(p), e = text == null ? { ...structuredClone(c.el), id: Store.id() } : { id: Store.id(), type: 'text', text, shape: 'rect' };
  Object.assign(e, { p, x: gx - s.x, y: gy - s.y }); cur.els.push(e); addNode(e); rehome(e);
  // Ausgeschnittenes behält auf derselben Seite seine Verbindungen
  if (text == null && c.book === cur.id) { for (const l of c.links) { const o = l.a === c.el.id ? l.b : l.a; if (el(o)?.p === e.p) cur.links.push({ ...l, id: Store.id(), a: l.a === o ? o : e.id, b: l.b === o ? o : e.id }); } c.links = []; try { localStorage.setItem(CLIP, JSON.stringify(c)); } catch {} }
  commit(); select(e.id);
}
function pasteHere(text) { // Tastatur: beim Mauszeiger, sonst in die Mitte
  const r = stage.getBoundingClientRect(), m = mouse && mouse[0] > r.left && mouse[0] < r.right && mouse[1] > r.top && mouse[1] < r.bottom ? mouse : [r.left + r.width / 2, r.top + r.height * .4];
  paste(...toWorld(...m), text);
}
function menuAt(id, cx, cy) {
  finishEdit(); select(id || null); const [gx, gy] = toWorld(cx, cy), b = (t, fn, off) => { const x = btn(t, () => { hideCtx(); fn(); }, ''); x.setAttribute('role', 'menuitem'); x.disabled = !!off; ctx.append(x); };
  ctx.replaceChildren();
  if (id) { b('Ausschneiden', () => copy(true)); b('Kopieren', () => copy()); b('Einsetzen', () => paste(gx + 30, gy + 40), !getClip()); b('Bearbeiten', () => edit(id)); }
  else { b('Einsetzen', () => paste(gx, gy), !getClip()); b('Neuer Text', () => create('rect', gx, gy)); }
  ctx.hidden = false; const r = stage.getBoundingClientRect(), w = ctx.offsetWidth, h = ctx.offsetHeight, y = cy - r.top;
  ctx.style.left = clamp(cx - r.left - w / 2, 6, Math.max(6, r.width - w - 6)) + 'px'; ctx.style.top = (y - h - 18 > 6 ? y - h - 18 : y + 24) + 'px';
}
const hideCtx = () => { ctx.hidden = true; };
document.addEventListener('pointerdown', e => { if (!ctx.contains(e.target)) hideCtx(); }, true);
stage.addEventListener('wheel', hideCtx, { passive: true }); addEventListener('hashchange', hideCtx);
addEventListener('pointermove', e => { mouse = e.pointerType === 'mouse' ? [e.clientX, e.clientY] : null; });
const free = e => cur && !editing && !dlg.open && $('over').hidden && !e.target.closest?.('input,textarea');
addEventListener('paste', e => {
  if (!free(e)) return; clearTimeout(pasteT); e.preventDefault(); const t = (e.clipboardData?.getData('text/plain') || '').replace(/\r\n?/g, '\n').trim();
  if (!t || t === getClip()?.text.trim()) pasteHere(); else pasteHere(t.slice(0, 5000));
});
let wheelT, wh = null;
function swipe(dx, dy) { // Trackpad: blättert einmal pro Wischer, nur wenn er schon am Rand beginnt
  if (!wh) { const l = limits(); wh = { l: view.x >= l.x[1] - 1, r: view.x <= l.x[0] + 1, sum: 0, done: false }; }
  if (wh.done) return; cancelAnimationFrame(glide);
  if (Math.abs(dx) > Math.abs(dy)) { const x = view.x; view.x -= dx; bound(); wh.sum += dx - (x - view.x); const d = wh.sum > 0 ? 1 : -1; if (Math.abs(wh.sum) > 60 && (d > 0 ? wh.r : wh.l) && beside(d)) { wh.done = true; return flip(beside(d)); } }
  else { view.y -= dy; bound(); }
  place();
}
stage.addEventListener('wheel', e => {
  e.preventDefault(); const u = e.deltaMode === 1 ? 16 : 1;
  if (e.ctrlKey || e.metaKey) zoomAt(e.clientX, e.clientY, view.k * Math.exp(-clamp(e.deltaY * u, -60, 60) * .01)); else swipe(e.deltaX * u, e.deltaY * u);
  clearTimeout(wheelT); wheelT = setTimeout(() => { wh = null; }, 160);
}, { passive: false });
let gz = 1; // Trackpad-Zoom in Safari auf dem Mac
for (const t of ['gesturestart', 'gesturechange', 'gestureend']) document.addEventListener(t, e => { e.preventDefault(); if (!cur || isTouch) return; if (t === 'gesturestart') gz = view.k; else zoomAt(e.clientX, e.clientY, gz * e.scale); }, { passive: false });

/* Leiste: hineinziehen oder antippen */
document.querySelectorAll('[data-tool]').forEach(b => {
  const kind = b.dataset.tool; let s = null, g = null;
  const mid = () => { const r = stage.getBoundingClientRect(), s = spots.get(page); let [, y] = toWorld(0, r.top + r.height * .4), x = s.x + s.w / 2; y = clamp(y, 60, s.h - 60); while (cur.els.some(e => { const [a, b] = at(e); return Math.hypot(a - x, b - y) < 24; }) && y < s.h - 60) { x += 18; y += 28; } create(kind, x, y); };
  const end = () => { s = null; g?.remove(); g = null; };
  b.addEventListener('pointerdown', e => { if (e.button) return; e.preventDefault(); s = [e.clientX, e.clientY]; b.setPointerCapture(e.pointerId); });
  b.addEventListener('pointermove', e => {
    if (!s) return;
    if (!g) { if (Math.hypot(e.clientX - s[0], e.clientY - s[1]) < 8) return; finishEdit(); g = mk('div', kind === 'emoji' ? 'emoji' : 'text ' + kind); g.id = 'ghost'; if (kind === 'emoji') { g.textContent = '🙂'; g.style.fontSize = 56 * view.k + 'px'; } else { g.append(mk('div', 't')); g.style.scale = view.k; } document.body.append(g); }
    g.style.left = e.clientX + 'px'; g.style.top = e.clientY + 'px';
  });
  b.addEventListener('pointerup', e => { if (!s) return; const drag = !!g; end(); if (!drag) return mid(); const r = stage.getBoundingClientRect(); if (e.clientY > r.top && e.clientY < r.bottom && e.clientX > r.left && e.clientX < r.right) create(kind, ...toWorld(e.clientX, e.clientY)); });
  b.addEventListener('pointercancel', end);
  b.addEventListener('click', e => { if (e.detail === 0) mid(); }); // Tastatur
});
document.querySelectorAll('[data-link]').forEach(b => b.onclick = () => setTool(tool === b.dataset.link ? null : b.dataset.link));
$('back').onclick = () => go(Store.get(cur.parent) ? 'f-' + cur.parent : '');
$('title').onclick = () => { finishEdit(); rename(cur); };

addEventListener('keydown', e => {
  if (!cur || dlg.open) return; const cmd = e.metaKey || e.ctrlKey;
  if (!$('over').hidden) { if (e.key === 'Escape') showOver(false); if (!(cmd && e.key.toLowerCase() === 'z')) return; }
  if (e.key === 'Escape') { if (!ctx.hidden) hideCtx(); else if (editing) finishEdit(); else if (tool) setTool(null); else select(null); return; }
  if (editing) return;
  if (cmd && e.key.toLowerCase() === 'z') { e.preventDefault(); e.shiftKey ? redo() : undo(); }
  else if (cmd && 'cx'.includes(e.key.toLowerCase())) { if (copy(e.key.toLowerCase() === 'x')) e.preventDefault(); }
  else if (cmd && e.key.toLowerCase() === 'v') { clearTimeout(pasteT); pasteT = setTimeout(() => cur && pasteHere(), 120); } // falls der Browser kein paste-Ereignis schickt
  else if (cmd) return;
  else if (!sel && /^(ArrowLeft|ArrowRight|PageUp|PageDown)$/.test(e.key)) { const t = beside(/Right|Down/.test(e.key) ? 1 : -1); if (t) { e.preventDefault(); flip(t); } }
  else if (sel && (e.key === 'Backspace' || e.key === 'Delete')) { e.preventDefault(); remove(); }
  else if (sel && e.key === 'Enter' && el(sel) && !e.target.closest('button')) { e.preventDefault(); edit(sel); }
  else if (e.key.length === 1 && e.key !== ' ' && !e.altKey && sel && el(sel)?.type === 'text') edit(sel); // einfach lostippen
});

/* ---------- Navigation und Änderungen von außen ---------- */
function go(h) { if (location.hash.slice(1) === h) route(); else location.hash = h; }
function route() {
  const m = /^#([bf])-([a-z0-9]+)$/.exec(location.hash), d = m && Store.get(m[2]);
  closeDlg(); closeBoard();
  if (d?.kind === 'book') { here = Store.get(d.parent) ? d.parent : ''; return openBoard(d); }
  here = d?.kind === 'folder' ? d.id : ''; $('q').value = ''; drawFinder();
}
addEventListener('hashchange', route);
const flush = () => { if (cur) { finishEdit(); saveView(); } };
addEventListener('pagehide', flush); document.addEventListener('visibilitychange', () => document.hidden && flush());
let redrawT;
Store.onChange(d => {
  if (!d) return toast('Speichern nicht möglich. Bitte Sicherung kopieren.');
  if (!cur) { clearTimeout(redrawT); redrawT = setTimeout(() => !cur && drawFinder(), 50); return; }
  if (d.id !== cur.id) return;
  if (d.deleted) { editing = null; return go(''); }
  stale = true; settle();
});
// Fassung von außen erst zeigen, wenn keine eigene Eingabe läuft
function settle() {
  if (!stale || !cur || editing || act) return; stale = false; const d = Store.get(cur.id); if (!d) return;
  cur = structuredClone(d); undoS = []; redoS = []; last = snap(); const was = page; layout(); $('title').textContent = cur.name;
  if (!el(sel) && !cur.links.some(l => l.id === sel)) sel = null; const s = sel; draw(); if (s) select(s); if (was !== page) showPage(page);
}

if (Store.empty()) {
  const t = (id, p, text, shape, x, y) => ({ id, p, type: 'text', text, shape, x, y });
  Store.merge({ updated: 1, id: 'beispiel', kind: 'book', name: 'Beispiel: Der kleine Prinz', parent: '', pages: [{ id: 'p1', land: true }, { id: 'p2', land: true }],
    links: [{ id: 'l1', a: 'a', b: 'b', kind: 'arrow' }, { id: 'l2', a: 'a', b: 'c', kind: 'both' }, { id: 'l3', a: 'a', b: 'd', kind: 'line' }, { id: 'l4', a: 'c', b: 'e', kind: 'arrow' }, { id: 'l5', a: 'f', b: 'g', kind: 'arrow' }], // alt, damit es nie eine echte Fassung verdrängt
    els: [t('a', 'p1', 'Der kleine Prinz', 'oval', 390, 270), t('b', 'p1', 'Die Rose: Verantwortung für das, was man liebt', 'rect', 190, 440), t('c', 'p1', 'Der Fuchs: zähmen heißt, sich vertraut machen', 'rect', 600, 120), { id: 'd', p: 'p1', type: 'emoji', char: '🌹', size: 72, x: 170, y: 130 }, t('e', 'p1', 'Man sieht nur mit dem Herzen gut', 'oval', 610, 420),
      t('f', 'p2', 'Was nehme ich mit?', 'oval', 220, 280), t('g', 'p2', 'Mir mehr Zeit für Freunde nehmen', 'rect', 560, 280)] });
}
route(); drawSync(); Sync.run();
if ('serviceWorker' in navigator && location.protocol === 'https:' && window.top === window) navigator.serviceWorker.register('sw.js').catch(() => {});
}
