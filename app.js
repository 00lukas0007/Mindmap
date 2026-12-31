'use strict';
{
const $ = id => document.getElementById(id);
const NS = 'http://www.w3.org/2000/svg';
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const mk = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
const sv = (tag, at) => { const n = document.createElementNS(NS, tag); for (const k in at) n.setAttribute(k, at[k]); return n; };
const icon = n => { const s = sv('svg', { class: 'ic' }); s.append(sv('use', { href: '#i-' + n })); return s; };
const finder = $('finder'), board = $('board'), list = $('list'), stage = $('stage'), world = $('world'), wires = $('wires'), bar = $('bar'), tray = $('tray'), dlg = $('dlg');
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
let here = '', bin = false, picked = null; // picked: Set der ausgewählten ids, solange der Auswahlknopf an ist
const under = p => Store.all().filter(d => (Store.get(d.parent) ? d.parent : '') === p);
// Ein Ordner ist so neu wie das Neueste darin
const fresh = d => d.kind === 'folder' ? Math.max(d.updated, ...under(d.id).map(fresh)) : d.updated;
const kids = p => under(p).map(d => [d, fresh(d)]).sort(([a, x], [b, y]) => !!b.pin - !!a.pin || y - x).map(([d]) => d);
const folders = p => under(p).filter(d => d.kind === 'folder').sort((a, b) => a.name.localeCompare(b.name, 'de', { numeric: true }));
// Papierkorb: was in einem gelöschten Ordner liegt, gehört zu diesem Ordner
function binned() { const t = Store.trash(), ids = new Set(t.map(d => d.id)); return t.filter(d => !ids.has(d.parent)).sort((a, b) => b.updated - a.updated); }
function withContent(d) { const t = Store.trash(), out = [d]; for (const x of out) for (const y of t) if (y.parent === x.id && !out.includes(y)) out.push(y); return out; }
function path(id) { const p = [], seen = new Set(); let d = Store.get(id); while (d && !seen.has(d.id)) { seen.add(d.id); p.unshift(d); d = Store.get(d.parent); } return p; }
const inside = (id, f) => path(id).some(d => d.id === f);
const when = t => { const d = new Date(t), n = new Date(); return d.toDateString() === n.toDateString() ? d.toLocaleTimeString('de', { hour: '2-digit', minute: '2-digit' }) : d.toLocaleDateString('de', { day: 'numeric', month: 'short', year: d.getFullYear() === n.getFullYear() ? undefined : 'numeric' }); };

function drawFinder() {
  const c = $('crumbs'); c.replaceChildren(); finder.classList.toggle('bin', bin);
  [{ id: '', name: 'Mindmap' }, ...(bin ? [{ bin, name: 'Papierkorb' }] : path(here))].forEach((d, i) => {
    if (i) c.append(mk('span', '', '›'));
    const b = mk('button', '', d.name); if (!d.bin) b.dataset.into = d.id; b.onclick = () => go(d.bin ? 'trash' : d.id ? 'f-' + d.id : ''); c.append(b);
  });
  const q = bin ? '' : $('q').value.trim().toLocaleLowerCase('de');
  const items = bin ? binned() : q ? Store.all().filter(d => d.name.toLocaleLowerCase('de').includes(q) || d.pages?.some(p => p.name?.toLocaleLowerCase('de').includes(q)) || [...(d.els || []), ...(d.main?.els || [])].some(e => (e.text || e.char || '').toLocaleLowerCase('de').includes(q))).sort((a, b) => b.updated - a.updated) : kids(here);
  if (picked) picked = new Set(items.map(d => d.id).filter(id => picked.has(id)));
  list.replaceChildren(...items.map(d => {
    const w = mk('div', 'item ' + d.kind), o = mk('button', 'open'), pic = mk('span', 'pic'); w.dataset.item = d.id; const nm = mk('span', 'nm', d.name), n = d.kind === 'folder' ? (bin ? withContent(d).length - 1 : under(d.id).length) : 0;
    if (d.kind === 'folder') { if (!bin) w.dataset.into = d.id; pic.append(folderPic()); } else pic.append(thumb(d));
    if (d.pin && !bin) { const p = icon('pin'); p.setAttribute('aria-label', 'Angepinnt'); p.setAttribute('role', 'img'); nm.prepend(p); }
    o.append(pic, nm, mk('span', 'sub', d.kind === 'folder' ? (n === 1 ? '1 Objekt' : n + ' Objekte') : (d.pages.length === 1 ? '1 Seite' : d.pages.length + ' Seiten') + (d.updated > 1 && !bin ? ' · ' + when(d.updated) : '')));
    if (picked) { o.setAttribute('aria-pressed', picked.has(d.id)); o.append(icon('check')); o.onclick = () => { if (justDragged) return; picked.delete(d.id) || picked.add(d.id); o.setAttribute('aria-pressed', picked.has(d.id)); drawPicked(items); }; if (!bin) o.addEventListener('pointerdown', e => dragItem(e, d, w)); o.oncontextmenu = e => e.preventDefault(); w.append(o); return w; }
    o.onclick = () => { if (justDragged) return; if (bin) binMenu(d); else go((d.kind === 'folder' ? 'f-' : 'b-') + d.id); };
    if (!bin) o.addEventListener('pointerdown', e => dragItem(e, d, w));
    o.oncontextmenu = e => { e.preventDefault(); if (bin) binMenu(d); else if (!byTouch) itemMenu(d); };
    const m = mk('button', 'icon more'); m.setAttribute('aria-label', 'Aktionen für ' + d.name); m.append(icon('more')); m.onclick = () => bin ? binMenu(d) : itemMenu(d);
    w.append(o, m); return w;
  }));
  if (!items.length) list.append(mk('p', 'none', bin ? 'Der Papierkorb ist leer.' : q ? 'Nichts gefunden.' : here ? 'Dieser Ordner ist leer.' : 'Noch keine Notizbücher. Leg oben dein erstes an.'));
  if (!bin && !here && !q && !picked) { const n = binned().length, b = btn('', () => go('trash'), 'toBin'); b.append(icon('del'), 'Papierkorb' + (n ? ` (${n})` : '')); list.append(b); }
  drawPicked(items);
}
/* Auswählen: mehrere Notizbücher und Ordner auf einmal */
function setPicking(on) { picked = on ? new Set() : null; drawFinder(); }
function drawPicked(items) {
  $('pick').setAttribute('aria-pressed', !!picked); const t = $('picked'); t.hidden = !picked; if (!picked) return;
  const ds = items.filter(d => picked.has(d.id)), all = items.length && ds.length === items.length;
  const b = (ic, text, fn, off = !ds.length) => { const x = btn('', fn, ''); x.append(icon(ic), mk('b', '', text)); x.disabled = off; return x; };
  t.replaceChildren(mk('span', '', ds.length + ' ausgewählt'), b('check', all ? 'Keine' : 'Alle', () => { picked = new Set(all ? [] : items.map(d => d.id)); drawFinder(); }, !items.length),
    ...(bin ? [b('undo', 'Zurückholen', () => restore(ds)), b('del', 'Löschen', () => purge(ds))] : [b('folder', 'In Ordner', () => moveMenu(ds)), b('del', 'Papierkorb', () => removeItems(ds))]));
}
$('pick').onclick = () => setPicking(!picked);
addEventListener('keydown', e => { if (e.key === 'Escape' && picked && !dlg.open) setPicking(false); });
const label = ds => ds.length > 1 ? ds.length + ' Objekte' : `„${ds[0].name.length > 24 ? ds[0].name.slice(0, 23) + '…' : ds[0].name}“`;
function binMenu(d) {
  const m = mk('div', 'menu'); m.append(btn('Zurückholen', () => { closeDlg(); restore([d]); }, ''), btn('Endgültig löschen', () => purge([d]), 'danger')); openDlg(d.name, m);
}
function restore(ds) {
  for (const x of ds.flatMap(withContent)) { const c = { ...x }; delete c.deleted; Store.save(c); }
  picked = null; drawFinder(); toast(label(ds) + ' zurückgeholt');
}
function purge(ds) {
  openDlg('Endgültig löschen?', mk('p', '', `${label(ds)} ${ds.length > 1 ? 'werden' : 'wird'} für immer gelöscht, auf allen verbundenen Geräten.${ds.some(d => d.kind === 'folder') ? ' Das gilt auch für alles in den Ordnern.' : ''}`),
    row(btn('Abbrechen', closeDlg), btn('Endgültig löschen', () => { closeDlg(); ds.flatMap(withContent).forEach(x => Store.purge(x)); picked = null; drawFinder(); }, 'btn danger')));
}
function folderPic() {
  const s = sv('svg', { viewBox: '14 0 132 128' });
  s.append(sv('path', { d: 'M22 32a8 8 0 0 1 8-8h32l12 13h56a8 8 0 0 1 8 8v51a8 8 0 0 1-8 8H30a8 8 0 0 1-8-8z', fill: 'var(--line)' }), sv('path', { d: 'M22 52h116v44a8 8 0 0 1-8 8H30a8 8 0 0 1-8-8z', fill: 'var(--hover)' }), sv('path', { d: 'M22 52h116', stroke: 'var(--soft)', 'stroke-width': 1.5, opacity: .5 }));
  return s;
}
const dims = e => e.type === 'dot' ? { w: 0, h: 0 } : ({ w: e.mw || (e.type === 'emoji' ? e.size * 1.3 : 120), h: e.mh || (e.type === 'emoji' ? e.size * 1.2 : 50) });
// Startgröße neuer Elemente: auf bildschirmfüllenden Flächen größer, damit sie im Verhältnis so wirken wie auf einem Blatt mit Rand
// Text ohne Rahmen fängt etwas kleiner an.
const startSize = (p, kind) => cur.pages.some(x => x.id === p && !x.land) ? { fs: kind === 'bare' ? 14 : 17, size: 56 } : { fs: kind === 'bare' ? 20 : 24, size: 66 };
// Strichstärke wächst mit dem Element, normale Größe = 1
const weight = e => clamp(e.type === 'emoji' ? e.size / 56 : (e.fs || 17) / 17, 1, 2), linkWeight = (a, b) => isDot(a) !== isDot(b) ? weight(isDot(a) ? b : a) : (weight(a) + weight(b)) / 2;
const isDot = e => e?.type === 'dot'; // unsichtbares Element am freien Ende einer Linie, gehört genau zu dieser
// Rahmen um Elemente, w/h kommen aus den gemerkten Maßen
function around(els) {
  let a = 1e9, b = 1e9, c = -1e9, d = -1e9;
  for (const e of els) { const { w, h } = dims(e); a = Math.min(a, e.x - w / 2); b = Math.min(b, e.y - h / 2); c = Math.max(c, e.x + w / 2); d = Math.max(d, e.y + h / 2); }
  return els.length ? { x: a, y: b, w: c - a, h: d - b } : { x: 0, y: 0, w: 0, h: 0 };
}
// Was eine Seite mindestens zeigt. Querformat füllt den Bildschirm und wächst auf breiten Schirmen gleichmäßig zu beiden Seiten,
// darum können Elemente links von 0 oder rechts vom Blatt liegen; andere Geräte zoomen dann so weit heraus, dass alles draufpasst.
function extent(p, els) {
  const { w, h, base } = Paper(p), low = Math.max(0, ...els.map(e => e.y + dims(e).h / 2 + 6)); if (!p.land) return { x: 0, w, h, base, low };
  const half = Math.max(w / 2, ...els.map(e => Math.abs(e.x - w / 2) + dims(e).w / 2 + 6)); return { x: w / 2 - half, w: half * 2, h: Math.max(h, low), base, low };
}
// Vorschau: in der Übersicht die erste Seite in Grundgröße, sonst eine ganze Seite oder die Hauptseite
// Gespeichertes Notizbuch samt freien Linien, Farben, Bögen und Text ohne Rahmen (shape 'bare')
function flat(d) {
  if (!d.free) return d; const bare = new Set(d.bare), dye = els => els.map(e => ({ ...e, ...d.tint?.[e.id], ...(bare.has(e.id) && { shape: 'bare' }), ...(d.flips?.[e.id] && { flip: d.flips[e.id] }) })), bow = links => links.map(l => ({ ...l, ...d.wires?.[l.id] }));
  return { ...d, els: [...dye(d.els), ...d.free.dots.map(e => ({ ...e, type: 'dot' }))], links: bow([...d.links, ...d.free.links]), main: { els: dye(d.main.els), links: bow(d.main.links) } };
}
// Farben für Rand (rim, ohne Rahmen die Schrift) und Feld (fill), hell und dunkel stehen sie in index.html. Ohne Farbe bleibt es schwarz-weiß.
const COLORS = [['red', 'Rot'], ['orange', 'Orange'], ['yellow', 'Gelb'], ['green', 'Grün'], ['blue', 'Blau'], ['purple', 'Lila'], ['gray', 'Grau']];
const isBare = e => e.shape === 'bare', penOf = e => isBare(e) && e.rim ? `color-mix(in srgb,var(--rim-${e.rim},var(--ink)) 80%,var(--ink))` : 'var(--ink)'; // Schrift etwas kräftiger als ein Rand
const turned = e => e.flip ? `scale(${e.flip & 1 ? -1 : 1},${e.flip & 2 ? -1 : 1})` : ''; // gespiegeltes Emoji
const rimOf = e => e.rim ? `var(--rim-${e.rim},var(--ink))` : 'var(--ink)', fillOf = e => e.fill ? `var(--fill-${e.fill},var(--card))` : 'var(--card)';
function thumb(d, pid) {
  d = flat(d);
  if (pid === MAIN) {
    const els = d.els.filter(e => e.p === MAIN), r = around([...els, ...peaks(els, d.links)]), w = Math.max(r.w + 80, 640), h = Math.max(r.h + 80, 480);
    return paint(sv('svg', { viewBox: `${r.x + r.w / 2 - w / 2} ${r.y + r.h / 2 - h / 2} ${w} ${h}` }), els, d.links);
  }
  const p = d.pages.find(x => x.id === pid) || d.pages[0], els = d.els.filter(e => e.p === p.id), P = extent(p, els);
  const s = sv('svg', { viewBox: `${P.x - 8} -8 ${P.w + 16} ${(pid ? P.h : P.base) + 16}`, preserveAspectRatio: pid ? 'xMidYMid' : 'xMidYMax' }); s.append(sv('rect', { x: P.x, width: P.w, height: P.h, rx: 6, fill: 'var(--card)', stroke: 'var(--soft)', 'stroke-width': 3 }));
  return paint(s, els, d.links);
}
function paint(s, els, links) {
  const m = new Map(els.map(e => [e.id, e]));
  for (const l of links) { if (!m.has(l.a) || !m.has(l.b)) continue; const f = linkWeight(m.get(l.a), m.get(l.b)), g = sv('g', { stroke: rimOf(l), 'stroke-width': 2.5 * f, fill: rimOf(l) }); wire(g, l.kind, ends(m.get(l.a), m.get(l.b), l.bend), true, f); s.append(g); }
  for (const e of els) {
    if (isDot(e)) continue; const { w, h } = dims(e);
    if (e.type === 'emoji') { const t = sv('text', { x: e.x, y: e.y, 'font-size': e.size, 'text-anchor': 'middle', 'dominant-baseline': 'central' }); t.textContent = e.char; if (e.flip) t.setAttribute('transform', `translate(${e.x} ${e.y}) ${turned(e)} translate(${-e.x} ${-e.y})`); s.append(t); continue; }
    const at = { fill: fillOf(e), stroke: rimOf(e), 'stroke-width': 2.5 * weight(e) };
    if (!isBare(e)) s.append(e.shape === 'oval' ? sv('ellipse', { cx: e.x, cy: e.y, rx: w / 2, ry: h / 2, ...at }) : sv('rect', { x: e.x - w / 2, y: e.y - h / 2, width: w, height: h, rx: 10, ...at }));
    const max = Math.max(3, Math.floor((w - 24) / ((e.fs || 17) * .53))), line = e.text.split('\n')[0], t = sv('text', { x: e.x, y: e.y, 'font-size': e.fs || 17, 'text-anchor': 'middle', 'dominant-baseline': 'central', style: `fill:${penOf(e)}` });
    t.textContent = line.length > max ? line.slice(0, max - 1) + '…' : line; s.append(t);
  }
  return s;
}
function itemMenu(d) {
  const m = mk('div', 'menu');
  m.append(btn(d.pin ? 'Nicht mehr anpinnen' : 'Anpinnen', () => { closeDlg(); const c = Store.get(d.id); if (c) Store.save({ ...c, pin: !d.pin }); drawFinder(); }, ''), btn('Umbenennen', () => rename(d), ''), btn('In Ordner verschieben', () => moveMenu([d]), ''));
  if (d.kind === 'book') m.append(btn('Duplizieren', () => { closeDlg(); Store.save({ ...structuredClone(d), id: Store.id(), pin: false, name: (d.name + ' Kopie').slice(0, 120) }); drawFinder(); }, ''));
  m.append(btn('In den Papierkorb', () => { closeDlg(); removeItems([d]); }, 'danger'));
  openDlg(d.name, m);
}
const rename = d => askName('Umbenennen', d.name, 'Sichern', v => { const c = Store.get(d.id); if (!c) return; c.name = v; Store.save(c); if (cur?.id === d.id) $('title').textContent = v; else drawFinder(); });
function moveTo(ds, p) {
  const was = ds.map(d => Store.get(d.id)).filter(c => c && c.parent !== p && !(p && inside(p, c.id))).map(c => [c.id, c.parent]); if (!was.length) return;
  const put = (id, to) => { const c = Store.get(id); if (c) Store.save({ ...c, parent: to }); };
  was.forEach(([id]) => put(id, p)); picked = null; drawFinder(); toast('Verschoben nach ' + (Store.get(p)?.name || 'Mindmap'), 'Rückgängig', () => { was.forEach(([id, from]) => put(id, from)); drawFinder(); });
}
function moveMenu(ds) {
  const m = mk('div', 'menu'), own = new Set(ds.map(d => d.id)), add = (p, name, n) => { const b = btn(name, () => { closeDlg(); moveTo(ds, p); }, ''); b.style.paddingLeft = 12 + n * 18 + 'px'; b.disabled = ds.every(d => (Store.get(d.parent) ? d.parent : '') === p); m.append(b); };
  add('', 'Mindmap', 0);
  (function walk(p, n) { for (const f of folders(p)) if (!own.has(f.id)) { add(f.id, f.name, n); walk(f.id, n + 1); } })('', 1);
  m.append(btn('Neuer Ordner …', () => askName('Neuer Ordner', '', 'Anlegen', name => { const id = Store.id(); Store.save({ id, kind: 'folder', name, parent: here }); moveTo(ds, id); }), ''));
  openDlg(label(ds) + ' verschieben', m);
}
function removeItems(ds) {
  const gone = Store.all().filter(x => ds.some(d => inside(x.id, d.id)));
  gone.forEach(x => Store.save({ ...x, deleted: true })); picked = null; drawFinder();
  toast(label(ds) + ' im Papierkorb', 'Rückgängig', () => { gone.forEach(x => Store.save({ ...x })); drawFinder(); });
}
// Auf einen Ordner oder den Pfad ziehen: mit der Maus sofort, mit dem Finger nach kurzem Halten.
// Halten und loslassen ohne zu ziehen öffnet das Menü. Beim Auswählen gehen alle Ausgewählten mit, wie beim Lasso.
// Solange gezogen wird, liegt unten der Papierkorb. Er nimmt erst etwas an, wenn der Zeiger einmal außerhalb war,
// sonst landete Unterstes beim Loslassen aus Versehen darin.
let justDragged = false, lifted = false, byTouch = false;
function dragItem(e, d, node) {
  byTouch = e.pointerType !== 'mouse'; if (e.button || !e.isPrimary || lifted) return;
  const id = e.pointerId, sx = e.clientX, sy = e.clientY, touch = byTouch; let x = sx, y = sy, g = null, over = null, hold = 0, roll = 0, ds = [d], armed = false; const can = $('dropBin');
  const fits = t => { if (t === can) return armed; const p = t.dataset.into; return ds.some(d => (Store.get(d.parent) ? d.parent : '') !== p) && !ds.some(d => p && inside(p, d.id)); };
  const aim = () => { if (y < can.getBoundingClientRect().top) armed = true; const t = document.elementFromPoint(x, y)?.closest('[data-into],#dropBin'); over?.classList.remove('drop'); over = t && fits(t) ? t : null; over?.classList.add('drop'); g.lastChild.textContent = over === can ? '→ Papierkorb' : over ? '→ ' + (Store.get(over.dataset.into)?.name || 'Mindmap') : ''; };
  const drag = () => {
    if (picked) ds = [...new Set([...picked, d.id])].map(Store.get).filter(Boolean);
    g = mk('div', 'item'); g.id = 'ghost'; g.append(mk('span', '', ds.length > 1 ? ds.length + ' Objekte' : d.name), mk('b')); document.body.append(g);
    for (const n of list.children) n.classList.toggle('dragging', ds.some(d => d.id === n.dataset.item));
    can.hidden = false; document.querySelectorAll('#finder [data-into]').forEach(t => t.classList.toggle('can', fits(t)));
    roll = setInterval(() => { const r = list.getBoundingClientRect(), low = can.getBoundingClientRect().top, v = y > low - 60 && y < low ? 8 : y < r.top + 40 && y > r.top - 10 ? -8 : 0; if (v) { list.scrollTop += v; aim(); } }, 16);
  };
  const mv = ev => {
    if (ev.pointerId !== id) return; x = ev.clientX; y = ev.clientY; const far = Math.hypot(x - sx, y - sy);
    if (touch && !lifted) { if (far > 10) end(); return; }
    if (!g) { if (far < (touch ? 10 : 6)) return; lifted = true; drag(); }
    g.style.left = x + 'px'; g.style.top = y - (touch ? 44 : 0) + 'px'; aim();
  };
  const end = () => {
    clearTimeout(hold); clearInterval(roll); removeEventListener('pointermove', mv); removeEventListener('pointerup', up); removeEventListener('pointercancel', stop);
    can.hidden = true; g?.remove(); node.classList.remove('held'); document.querySelectorAll('.dragging').forEach(n => n.classList.remove('dragging')); over?.classList.remove('drop'); document.querySelectorAll('.can').forEach(t => t.classList.remove('can'));
    if (lifted) { justDragged = true; setTimeout(() => justDragged = lifted = false, touch ? 60 : 0); }
  };
  const stop = ev => { if (ev.pointerId === id) end(); };
  const up = ev => { if (ev.pointerId !== id) return; const was = lifted, to = over; end(); if (to === can) removeItems(ds); else if (to) moveTo(ds, to.dataset.into); else if (was && !g && !picked) itemMenu(d); };
  if (touch) hold = setTimeout(() => { lifted = true; node.classList.add('held'); }, 420);
  addEventListener('pointermove', mv); addEventListener('pointerup', up); addEventListener('pointercancel', stop);
}
// Solange ein Notizbuch am Finger hängt, weder scrollen noch danach antippen
for (const t of ['touchmove', 'touchend']) list.addEventListener(t, e => { if (lifted && e.cancelable) e.preventDefault(); }, { passive: false });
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
  const { state, msg, account, last, books } = Sync.state(); $('backup').classList.toggle('alert', state === 'bad');
  if (!syncUi || !dlg.open || !dlg.contains(syncUi)) return;
  const kids = [mk('p', state === 'bad' ? 'danger' : '', msg || STATE[state])];
  if (Sync.on()) {
    if (last) kids.push(mk('p', '', `Zuletzt um ${new Date(last).toLocaleTimeString('de', { hour: '2-digit', minute: '2-digit' })}. ${account ? `GitHub-Konto: ${account}. ` : ''}Hier ${books === 1 ? 'liegt 1 Notizbuch' : `liegen ${books} Notizbücher`}.`),
      mk('p', '', 'Konto und Anzahl müssen auf allen Geräten gleich sein. Safari und die App auf dem Home-Bildschirm oder im Dock zählen als eigene Geräte und müssen einzeln verbunden werden.'));
    kids.push(row(btn('Trennen', Sync.disconnect), btn('Jetzt abgleichen', Sync.check, 'btn main')));
  }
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

// Im Speicher liegt die Hauptseite getrennt, hier zusammen mit den Seiten in els und links
function join(d) { const c = flat(structuredClone(d)); c.els.push(...c.main.els); c.links.push(...c.main.links); delete c.main; delete c.free; delete c.tint; delete c.bare; delete c.wires; delete c.flips; return c; }
function split() {
  const c = structuredClone({ pages: cur.pages, els: cur.els, links: cur.links }), dots = c.els.filter(isDot), ends = new Set(dots.map(e => e.id)), open = c.links.filter(l => ends.has(l.a) || ends.has(l.b));
  c.els = c.els.filter(e => !isDot(e)); c.links = c.links.filter(l => !open.includes(l)); const wires = {}; for (const l of [...c.links, ...open]) { const { bend, rim } = l; delete l.bend; delete l.rim; if (bend || rim) wires[l.id] = { ...(bend && { bend }), ...(rim && { rim }) }; }
  const tint = {}, bare = [], flips = {}; for (const e of c.els) { if (e.flip) flips[e.id] = e.flip; delete e.flip; if (isBare(e)) { e.shape = 'rect'; bare.push(e.id); } const { rim, fill } = e; delete e.rim; delete e.fill; if (rim || fill) tint[e.id] = { ...(rim && { rim }), ...(fill && { fill }) }; }
  const on = new Set(c.els.filter(e => e.p === MAIN).map(e => e.id));
  return { pages: c.pages, els: c.els.filter(e => !on.has(e.id)), links: c.links.filter(l => !on.has(l.a)), main: { els: c.els.filter(e => on.has(e.id)), links: c.links.filter(l => on.has(l.a)) }, free: { dots: dots.map(({ id, p, x, y, fs }) => ({ id, p, x, y, fs })), links: open }, tint, bare, wires, flips };
}
const shown = e => (e.p === MAIN) === (page === MAIN); // liegt auf der gezeigten Fläche

function openBoard(d) {
  cur = join(d); mainAt = null; showTray(false); undoS = []; redoS = []; sel = null; editing = null; setTool(null);
  $('title').textContent = cur.name; finder.hidden = true; board.hidden = false; document.title = cur.name;
  let at = ''; try { at = localStorage.getItem('mindmap:at:' + cur.id); } catch {}
  page = at === MAIN || cur.pages.some(p => p.id === at) ? at : cur.pages[0].id; draw(); last = snap(); showPage(page);
}
function closeBoard() { if (!cur) return; $('pageName')?.blur(); finishEdit(); setLasso(false); saveView(); showOver(false); showTray(false); cancelAnimationFrame(glide); cur = null; sel = null; setTool(null); board.hidden = true; finder.hidden = false; document.title = 'Mindmap'; }
let mainAt = null; // Mitte und Zoom der Hauptseite
function saveView() {
  try {
    localStorage.setItem('mindmap:at:' + cur.id, page); if (page !== MAIN) return;
    mainAt = { x: (stage.clientWidth / 2 - view.x) / view.k, y: (stage.clientHeight / 2 - view.y) / view.k, k: view.k }; localStorage.setItem('mindmap:main:' + cur.id, JSON.stringify(mainAt));
  } catch {}
}
// Linien ohne beide Enden und freie Enden ohne Linie wegräumen
function tidy() {
  const ids = new Set(cur.els.map(e => e.id)); cur.links = cur.links.filter(l => ids.has(l.a) && ids.has(l.b)); const used = new Set(cur.links.flatMap(l => [l.a, l.b]));
  cur.els = cur.els.filter(e => { if (!isDot(e) || used.has(e.id)) return true; nodes.get(e.id)?.remove(); nodes.delete(e.id); group.delete(e.id); return false; });
}
function commit() {
  tidy();
  const now = snap(); if (now === last) return;
  undoS.push(last); if (undoS.length > 200) undoS.shift(); redoS = []; last = now; store();
}
function store() { for (const e of cur.els) { const n = nodes.get(e.id); if (n) { e.mw = n.offsetWidth; e.mh = n.offsetHeight; } } last = snap(); const d = Store.get(cur.id); if (!d) return; Store.save({ ...d, ...split() }); state(); }
function step(from, to) { finishEdit(); if (!from.length) return; to.push(last); const old = cur.els; Object.assign(cur, JSON.parse(from.pop())); last = snap(); sel = null; const p = page, far = elsewhere(old, cur.els); draw(); store(); if (far) showPage(far); else if (p !== page) showPage(page); else { bound(); place(); } }
// Hat der Schritt nur auf der nicht gezeigten Fläche etwas geändert, dorthin wechseln
function elsewhere(a, b) {
  const A = new Map(a.map(e => [e.id, JSON.stringify(e)])), B = new Map(b.map(e => [e.id, JSON.stringify(e)])), diff = [...b.filter(e => A.get(e.id) !== B.get(e.id)), ...a.filter(e => !B.has(e.id))];
  const to = diff.length && !diff.some(shown) && diff[0].p; return to && (to === MAIN || cur.pages.some(p => p.id === to)) ? to : '';
}
const undo = () => step(undoS, redoS), redo = () => step(redoS, undoS);
$('undo').onclick = undo; $('redo').onclick = redo;
function state() { $('undo').disabled = !undoS.length; $('redo').disabled = !redoS.length; }

/* Seiten liegen nebeneinander, page ist die gezeigte.
   spot: x/y Nullpunkt der Seite, l linke Kante, w/h sichtbare Größe, k Zoom, bei dem sie den Bildschirm füllt (nur Querformat) */
let frame = { W: 0, H: 0 }; // Größe der Fläche beim letzten Anordnen
const GAP = 44; let spots = new Map();
function layout() {
  let x = 0; spots = new Map([[MAIN, { x: 0, y: 0, w: 0, h: 0 }]]);
  frame = { W: stage.clientWidth, H: stage.clientHeight };
  for (const p of cur.pages) {
    const P = extent(p, cur.els.filter(e => e.p === p.id)), s = { x, y: 0, l: x, w: P.w, h: P.h };
    if (p.land) { s.k = Math.min(frame.W / P.w, frame.H / P.base) || 1; s.w = frame.W / s.k; s.h = Math.max(frame.H / s.k + (p.ext || 0) * P.base / 4, P.low); s.x = x + s.w / 2 - Paper(p).w / 2; }
    spots.set(p.id, s); x += s.w + GAP;
  }
  if (!spots.has(page)) page = cur.pages[Math.min(cur.pages.length, Math.max(1, pageNo)) - 1].id;
  pageNo = cur.pages.findIndex(p => p.id === page) + 1;
}
let pageNo = 1; // merkt sich die Stelle, falls die gezeigte Seite verschwindet
function drawPages() {
  layout(); world.querySelectorAll('.page,.phead,.longer').forEach(n => n.remove()); const f = document.createDocumentFragment();
  cur.pages.forEach((p, i) => {
    const s = spots.get(p.id), n = mk('div', 'page'), h = mk('div', 'phead' + (s.k ? ' in' : '')); n.dataset.page = p.id;
    n.style.cssText = `left:${s.l}px;top:${s.y}px;width:${s.w}px;height:${s.h}px`; h.style.cssText = s.k ? `left:${s.l + s.w}px;top:0` : `left:${s.l}px;top:-44px`;
    const m = mk('button', 'icon pmore'); m.setAttribute('aria-label', `${titleOf(p, i)}: Format und mehr`); m.append(icon('more')); m.onclick = () => pageMenu(p.id);
    const l = mk('button', 'longer' + (s.k ? ' in' : '')); l.setAttribute('aria-label', `${titleOf(p, i)} verlängern`); l.title = 'Seite verlängern'; l.append(icon('plus')); l.style.cssText = `left:${s.l + s.w / 2}px;top:${s.h}px`; l.onclick = () => resize(p.id, 1);
    h.append(mk('span', '', titleOf(p, i)), m); f.append(n, h, l);
  });
  world.prepend(f); drawTabs(); if (!$('over').hidden) drawOver();
}
const at = e => { const s = spots.get(e.p); return [s.x + e.x, s.y + e.y]; };
function pageAt(x) { let best = null, bd = 1e9; spots.forEach((s, id) => { if (id === MAIN) return; const d = Math.max(s.l - x, x - s.l - s.w, 0); if (d < bd) { bd = d; best = id; } }); return best; }
const surface = x => page === MAIN ? MAIN : pageAt(x);
// Rahmen und Schrift gemeinsam vergrößern
function scale(e, was, f) { const fs = was.fs || 17; f = clamp(f, 8 / fs, 200 / fs); e.fs = fs * f; if (was.w) e.w = was.w * f; if (was.h) e.h = was.h * f; }
// Element der Seite geben, auf der es liegt, und ganz darauf halten
function rehome(e) {
  if (e.p === MAIN) return style(e); // hat keinen Rand
  const [gx, gy] = at(e), id = pageAt(gx), s = spots.get(id), n = nodes.get(e.id), lo = s.l - s.x; e.p = id;
  if (e.w) e.w = Math.min(e.w, s.w - 16); if (e.h) e.h = Math.min(e.h, s.h - 16);
  if (e.type === 'emoji') e.size = Math.min(e.size, s.w * .7); e.x = gx - s.x; e.y = gy - s.y; style(e);
  if (e.type === 'text') for (let i = 0; i < 4; i++) { const f = Math.min((s.w - 12) / n.offsetWidth, (s.h - 12) / n.offsetHeight); if (f >= 1 || (e.fs || 17) <= 8) break; scale(e, e, f); style(e); }
  const w = Math.min(n.offsetWidth / 2 + 6, s.w / 2), h = Math.min(n.offsetHeight / 2 + 6, s.h / 2);
  e.x = clamp(e.x, lo + w, lo + s.w - w); e.y = clamp(e.y, h, s.h - h); style(e);
}
function addPage(after = page) { // rechts daneben
  finishEdit(); setTool(null); select(null); if (after === MAIN) after = cur.pages.at(-1).id; const i = cur.pages.findIndex(p => p.id === after), p = { id: Store.id(), land: cur.pages[i].land, ext: 0 };
  cur.pages.splice(i + 1, 0, p); commit(); draw(); showOver(false); flip(p.id);
}
$('newPage').onclick = () => addPage();
const low = id => Math.max(0, ...cur.els.filter(e => e.p === id).map(e => e.y + nodes.get(e.id).offsetHeight / 2)); // unterste Kante
function resize(id, d) {
  finishEdit(); const p = cur.pages.find(x => x.id === id), h = spots.get(id).h; p.ext = clamp((p.ext || 0) + d, 0, 80); commit(); draw();
  if (id === page) { view.y -= (spots.get(id).h - h) * view.k; bound(); place(); } // das Plus bleibt unter dem Finger
}
/* Reiter: Hauptseite und alle Seiten. Ein Klick auf den offenen Reiter benennt die Seite */
const titleOf = (p, i) => p.name || `Seite ${i + 1}`;
let naming = false;
function setName(id, v) { const p = cur.pages.find(x => x.id === id); if (!p) return; v = v.trim().slice(0, 60); if (v) p.name = v; else delete p.name; commit(); drawPages(); if (page === MAIN) showTray(true); }
function nameTab(b, id) {
  const i = cur.pages.findIndex(p => p.id === id), f = mk('input'); select(null); naming = true; f.id = 'pageName'; f.value = cur.pages[i].name || ''; f.placeholder = `Seite ${i + 1}`; f.maxLength = 60; f.autocomplete = 'off'; f.setAttribute('aria-label', 'Name der Seite');
  const fit = () => { f.style.width = clamp((f.value || f.placeholder).length + 3, 9, 22) + 'ch'; }, done = ok => { if (!naming) return; naming = false; if (cur) { if (ok) setName(id, f.value); drawTabs(); setTimeout(refit); } };
  f.oninput = fit; f.onblur = () => done(true); f.onkeydown = e => { e.stopPropagation(); if (e.key === 'Enter' && !e.isComposing) done(true); else if (e.key === 'Escape') done(false); };
  fit(); b.replaceWith(f); f.focus(); f.select();
}
/* Reihenfolge ändern: Reiter mit der Maus ziehen, mit dem Finger erst kurz halten, sonst rollt die Leiste */
let sliding = null; // gezogener Reiter
function slideTab(e, b, id) {
  if (e.button || !e.isPrimary || sliding || cur.pages.length < 2) return;
  const t = $('tablist'), touch = e.pointerType !== 'mouse', pid = e.pointerId, sx = e.clientX, sy = e.clientY, from = cur.pages.findIndex(p => p.id === id); let x = sx, to = from, moved = false, hold = 0, roll = 0, tabs, s0;
  const lift = () => { finishEdit(); sliding = b; s0 = t.scrollLeft; tabs = [...t.children].slice(1).map(n => { const r = n.getBoundingClientRect(); return { n, l: r.left + s0, w: r.width }; }); t.classList.add('sliding'); b.classList.add('slid'); };
  const show = () => { // Lage in der Leiste, auch wenn sie dabei weiterrollt
    const me = tabs[from], first = tabs[0].l, end = tabs.at(-1).l + tabs.at(-1).w, l = clamp(me.l + x - sx + t.scrollLeft - s0, first, end - me.w), gap = 2;
    to = tabs.filter((o, i) => i !== from && o.l + o.w / 2 < (i < from ? l : l + me.w)).length; // die vordere Kante zählt, so geht es auch an breiten Reitern vorbei
    tabs.forEach((o, i) => { o.n.style.transform = i === from ? `translateX(${l - me.l}px)` : i < from && i >= to ? `translateX(${me.w + gap}px)` : i > from && i <= to ? `translateX(${-me.w - gap}px)` : ''; });
  };
  const start = () => { if (!sliding) lift(); moved = true; roll = setInterval(() => { const r = t.getBoundingClientRect(), a = t.firstChild.getBoundingClientRect().right, v = x < a + 24 ? -7 : x > r.right - 24 ? 7 : 0, was = t.scrollLeft; if (v) { t.scrollLeft = clamp(was + v, 0, t.scrollWidth - t.clientWidth); if (t.scrollLeft !== was) show(); } }, 16); };
  const mv = ev => { if (ev.pointerId !== pid) return; x = ev.clientX; const far = Math.hypot(x - sx, ev.clientY - sy); if (touch && !sliding) { if (far > 10) end(); return; } if (!moved) { if (far < 6) return; start(); } show(); };
  const end = () => { clearTimeout(hold); clearInterval(roll); removeEventListener('pointermove', mv); removeEventListener('pointerup', up); removeEventListener('pointercancel', stop); if (!sliding) return; sliding = null; t.classList.remove('sliding'); b.classList.remove('slid'); tabs.forEach(o => o.n.style.transform = ''); if (moved) { justDragged = true; setTimeout(() => justDragged = false, touch ? 60 : 0); } setTimeout(() => { settle(); refit(); }); };
  const stop = ev => { if (ev.pointerId === pid) end(); }, up = ev => { if (ev.pointerId !== pid) return; const go = sliding && moved && to !== from; end(); if (go && cur) movePage(id, to); };
  if (touch) hold = setTimeout(lift, 300);
  addEventListener('pointermove', mv); addEventListener('pointerup', up); addEventListener('pointercancel', stop);
}
for (const n of ['touchmove', 'touchend']) $('tablist').addEventListener(n, e => { if (sliding && (n === 'touchmove' || sliding.style.transform) && e.cancelable) e.preventDefault(); }, { passive: false });
$('tablist').addEventListener('contextmenu', e => e.preventDefault());
function movePage(id, to) { // die offene Seite bleibt offen und steht still
  const from = cur.pages.findIndex(p => p.id === id), p = cur.pages[from], was = titleOf(p, from), l = spots.get(page).l; cur.pages.splice(from, 1); cur.pages.splice(to, 0, p); commit(); draw();
  if (page !== MAIN) { view.x -= (spots.get(page).l - l) * view.k; bound(); place(); saveView(); } if (sel) select(sel);
  if (!p.name) toast(`„${was}“ ist jetzt „${titleOf(p, to)}“`, 'Rückgängig', () => cur && undo()); // ohne eigenen Namen zählt die Stelle
}
function drawTabs() {
  if (naming || sliding) return;
  const t = $('tablist'), over = !$('over').hidden, tab = (id, name) => {
    const b = mk('button', '', id === MAIN ? null : name), on = id === page && !over; if (id === MAIN) { b.append(icon('main')); b.title = name; b.setAttribute('aria-label', name); } if (on) b.setAttribute('aria-current', 'page');
    if (id !== MAIN) b.onpointerdown = e => slideTab(e, b, id);
    b.onclick = () => { if (justDragged) return; finishEdit(); if (!$('over').hidden) { showOver(false); showPage(id); } else if (id !== page) flip(id); else if (id !== MAIN) nameTab(b, id); else showPage(MAIN, true); }; if (on) b.title = id === MAIN ? 'Alles zeigen' : 'Zum Umbenennen klicken'; t.append(b);
    if (on) requestAnimationFrame(() => { if (id === MAIN) return; const r = b.getBoundingClientRect(), a = t.firstChild.getBoundingClientRect().right, z = t.getBoundingClientRect().right; if (r.left < a) t.scrollLeft += r.left - a - 2; else if (r.right > z) t.scrollLeft += r.right - z; });
  };
  const was = t.scrollLeft; t.replaceChildren(); tab(MAIN, 'Hauptseite'); cur.pages.forEach((p, i) => tab(p.id, titleOf(p, i))); t.scrollLeft = was;
}
// Reiter ausblenden, die Wahl gilt für alle Notizbücher auf diesem Gerät
function showTabs(on) {
  board.classList.toggle('notabs', !on); const b = $('tabsOn'), t = on ? 'Seitenleiste ausblenden' : 'Seitenleiste einblenden'; b.setAttribute('aria-expanded', on); b.setAttribute('aria-label', t); b.title = t;
  b.replaceChildren(icon(on ? 'fold' : 'unfold')); if (cur) { drawTabs(); refit(); }
}
$('tabsOn').onclick = () => { const on = board.classList.contains('notabs'); finishEdit(); showTabs(on); try { localStorage.setItem('mindmap:tabs', on ? '1' : '0'); } catch {} };
/* Alle Seiten auf einen Blick */
function showOver(on) { $('over').hidden = !on; board.classList.toggle('overview', on); $('overview').setAttribute('aria-pressed', on); if (cur) drawTabs(); if (on) { finishEdit(); setTool(null); select(null); drawOver(); $('over').querySelector('.now')?.scrollIntoView({ block: 'nearest' }); } }
function drawOver() {
  const d = structuredClone(cur); for (const e of d.els) { const n = nodes.get(e.id); if (n) { e.mw = n.offsetWidth; e.mh = n.offsetHeight; } }
  const add = mk('div', 'item add'), ab = mk('button', 'open'), ap = mk('span', 'pic'); ap.append(icon('plus')); ab.append(ap, mk('span', 'nm', 'Neue Seite')); ab.onclick = () => addPage(cur.pages.at(-1).id); add.append(ab);
  const mw = mk('div', 'item' + (page === MAIN ? ' now' : '')), mo = mk('button', 'open'), mp = mk('span', 'pic free'); mp.append(thumb(d, MAIN)); mo.append(mp, mk('span', 'nm', 'Hauptseite')); mo.onclick = () => { showOver(false); showPage(MAIN); }; mw.append(mo);
  $('over').replaceChildren(mw, ...cur.pages.map((p, i) => {
    const w = mk('div', 'item' + (p.id === page ? ' now' : '')), o = mk('button', 'open'), pic = mk('span', 'pic'), m = mk('button', 'icon more');
    pic.append(thumb(d, p.id)); o.append(pic, mk('span', 'nm', titleOf(p, i))); o.onclick = () => { showOver(false); showPage(p.id); };
    m.setAttribute('aria-label', `${titleOf(p, i)}: Format und mehr`); m.append(icon('more')); m.onclick = () => pageMenu(p.id); w.append(o, m); return w;
  }), add);
}
$('overview').onclick = () => showOver($('over').hidden);
function pageMenu(id) {
  finishEdit(); const i = cur.pages.findIndex(p => p.id === id), p = cur.pages[i], m = mk('div', 'menu'); m.style.marginTop = '12px';
  const act = (t, fn, off, cls = '') => { const b = btn(t, () => { closeDlg(); fn(); }, cls); b.disabled = off; m.append(b); };
  const swap = d => { [cur.pages[i], cur.pages[i + d]] = [cur.pages[i + d], cur.pages[i]]; commit(); draw(); showPage(page); };
  act('Umbenennen', () => askName('Seite umbenennen', titleOf(p, i), 'Sichern', v => setName(id, v)));
  act('Neue Seite danach', () => addPage(id));
  act('Seite kürzen', () => resize(id, -1), !p.ext || low(id) > spots.get(id).h - Paper(p).base / 4);
  act('Nach links schieben', () => swap(-1), !i); act('Nach rechts schieben', () => swap(1), i === cur.pages.length - 1);
  act('Seite löschen', () => {
    const gone = new Set(cur.els.filter(e => e.p === id).map(e => e.id)); cur.pages.splice(i, 1);
    cur.els = cur.els.filter(e => !gone.has(e.id)); cur.links = cur.links.filter(l => !gone.has(l.a) && !gone.has(l.b)); sel = null; commit(); draw(); showPage(page); toast('Seite gelöscht', 'Rückgängig', () => cur && undo());
  }, cur.pages.length === 1, 'danger');
  openDlg(titleOf(p, i), formatPick(p.land, v => {
    closeDlg(); if (p.land === v) return; const a = Paper(p); p.land = v; const b = Paper(p);
    cur.els.filter(e => e.p === id).forEach(e => { e.x *= b.w / a.w; e.y *= b.h / a.h; });
    draw(); cur.els.filter(e => e.p === id).forEach(rehome); drawWires(); commit(); showPage(page); if (!$('over').hidden) drawOver();
  }), m);
}


function draw() {
  nodes.forEach(n => n.remove()); nodes.clear(); drawPages();
  cur.els.forEach(addNode); drawWires(); group.forEach(id => el(id) || group.delete(id)); drawGroup(); state(); if (!tray.hidden) drawTray();
}
function addNode(e) {
  const n = mk('div', 'el ' + e.type + (e.p === MAIN ? ' free' : '')); n.dataset.id = e.id;
  if (!isDot(e)) n.append(e.type === 'text' ? mk('div', 't', e.text) : mk('span', 'c', e.char), mk('div', 'grip'), ...(e.type === 'text' ? [mk('div', 'side')] : []));
  nodes.set(e.id, n); world.append(n); style(e); return n;
}
function style(e) {
  const n = nodes.get(e.id), [x, y] = at(e); n.style.left = x + 'px'; n.style.top = y + 'px';
  if (isDot(e)) return;
  if (e.type === 'emoji') { n.style.fontSize = e.size + 'px'; n.querySelector('.c').style.transform = turned(e); }
  else { n.classList.toggle('oval', e.shape === 'oval'); n.classList.toggle('bare', isBare(e)); n.style.color = isBare(e) && e.rim ? penOf(e) : ''; n.style.fontSize = (e.fs || 17) + 'px'; n.style.borderWidth = Math.round(2 * weight(e)) + 'px'; n.classList.toggle('sized', !!e.w); n.style.width = e.w ? e.w + 'px' : ''; n.style.minHeight = e.h ? e.h + 'px' : ''; n.style.borderColor = e.rim && !isBare(e) ? rimOf(e) : ''; n.style.background = e.fill && !isBare(e) ? fillOf(e) : ''; }
}
const box = e => { const n = nodes.get(e.id), [x, y] = at(e); return { x, y, type: e.type, shape: e.shape, mw: n.offsetWidth, mh: n.offsetHeight }; };
// Punkt auf dem Rand von a in Richtung (dx,dy)
function edge(a, dx, dy) {
  if (isDot(a)) return [a.x, a.y];
  const { w, h } = dims(a), rx = w / 2 + 5, ry = h / 2 + 5; if (!dx && !dy) return [a.x, a.y];
  const t = a.shape === 'oval' || a.type === 'emoji' ? 1 / Math.hypot(dx / rx, dy / ry) : Math.min(dx ? rx / Math.abs(dx) : 1e9, dy ? ry / Math.abs(dy) : 1e9);
  return [a.x + dx * t, a.y + dy * t];
}
// Anfang und Ende einer Linie, beim Bogen dazu der Kontrollpunkt der Kurve
function ends(a, b, bend) {
  const dx = b.x - a.x, dy = b.y - a.y; if (!bend) return straight(a, b, dx, dy);
  const cx = (a.x + b.x) / 2 - dy * 2 * bend, cy = (a.y + b.y) / 2 + dx * 2 * bend, p = edge(a, cx - a.x, cy - a.y), q = edge(b, cx - b.x, cy - b.y);
  return (q[0] - p[0]) * dx + (q[1] - p[1]) * dy > 0 ? [...p, ...q, cx, cy] : [a.x, a.y, a.x, a.y];
}
// Punkte auf der Linie, t von 0 bis 1
const along = ([x1, y1, x2, y2, cx = (x1 + x2) / 2, cy = (y1 + y2) / 2], t) => [(1 - t) ** 2 * x1 + 2 * t * (1 - t) * cx + t * t * x2, (1 - t) ** 2 * y1 + 2 * t * (1 - t) * cy + t * t * y2];
// Wie stark der Bogen sein muss, damit seine Mitte neben (x,y) liegt; er bleibt symmetrisch
function bendTo(a, b, x, y) {
  const dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy); if (L < 1) return 0;
  const off = ([u, v]) => ((v - (a.y + b.y) / 2) * dx - (u - (a.x + b.x) / 2) * dy) / L, h = off([x, y]); if (Math.abs(h) * view.k < 8) return 0; // rastet gerade ein
  let c = h / L; for (let i = 0; i < 8; i++) { const r = ends(a, b, c); if (r.length < 6) break; c = clamp(c + (h - off(along(r, .5))) / L, -1.5, 1.5) || 1e-4; } return c;
}
// Scheitel der Bögen als Punkte, damit Vorschauen sie nicht abschneiden
const peaks = (els, links) => { const m = new Map(els.map(e => [e.id, e])); return links.filter(l => l.bend && m.has(l.a) && m.has(l.b)).map(l => { const [x, y] = along(ends(m.get(l.a), m.get(l.b), l.bend), .5); return { type: 'dot', x, y }; }); };
function straight(a, b, dx, dy) { const p = edge(a, dx, dy), q = edge(b, -dx, -dy); return (q[0] - p[0]) * dx + (q[1] - p[1]) * dy > 0 ? [...p, ...q] : [a.x, a.y, a.x, a.y]; }
function wire(g, kind, [x1, y1, x2, y2, cx, cy], plain, f = 1) {
  g.style.setProperty('--f', f);
  const L = Math.hypot(x2 - x1, y2 - y1); if (L < 1) return;
  const bow = cx != null, unit = (x, y) => { const l = Math.hypot(x, y) || 1; return [x / l, y / l]; }, [ux, uy] = bow ? unit(x2 - cx, y2 - cy) : unit(x2 - x1, y2 - y1), [vx, vy] = bow ? unit(x1 - cx, y1 - cy) : [-ux, -uy]; // Richtungen, in die beide Enden zeigen
  const s = Math.min(13 * f, L / 2.2), head = (x, y, u, v) => sv('path', { class: 'hd', d: `M${x} ${y}L${x - u * s - v * s * .5} ${y - v * s + u * s * .5}L${x - u * s + v * s * .5} ${y - v * s - u * s * .5}Z` });
  const a = kind === 'both' ? s * .8 : 0, b = kind !== 'line' ? s * .8 : 0, at = { x1: x1 - vx * a, y1: y1 - vy * a, x2: x2 - ux * b, y2: y2 - uy * b };
  const body = cls => bow ? sv('path', { class: cls, fill: 'none', d: `M${at.x1} ${at.y1}Q${cx} ${cy} ${at.x2} ${at.y2}` }) : sv('line', { class: cls, ...at });
  if (!plain) g.append(body('hit'));
  g.append(body('w')); if (b) g.append(head(x2, y2, ux, uy)); if (a) g.append(head(x1, y1, vx, vy));
}
const linkOf = id => cur.links.find(l => l.id === id), dotsOf = l => [el(l.a), el(l.b)].filter(isDot);
// Linie mit freiem Ende: lässt sich verschieben, kopieren und mit dem Lasso fangen
const loose = id => { const l = id && linkOf(id); return l && dotsOf(l).length ? l : null; };
const run = l => ends(box(el(l.a)), box(el(l.b)), l.bend);
const spotAt = (x, y) => ({ type: 'dot', x, y, fs: startSize(surface(x)).fs });
function addDot(x, y) { const p = surface(x), s = spots.get(p), e = { ...spotAt(x, y), id: Store.id(), p, x: x - s.x, y: y - s.y }; cur.els.push(e); addNode(e); rehome(e); return e; }
function connect(a, b, kind) { // zwischen zwei Elementen gibt es nur eine Linie
  const old = cur.links.find(l => (l.a === a && l.b === b) || (l.a === b && l.b === a)); if (old) { if (old.a !== a && old.bend) old.bend = -old.bend; return Object.assign(old, { a, b, kind }); } const l = { id: Store.id(), a, b, kind }; cur.links.push(l); return l;
}
// draft: Linie, die gerade gezogen wird, a und b sind Elemente oder Stellen; id ersetzt eine vorhandene
function drawWires(draft) {
  const bx = new Map(cur.els.map(e => [e.id, box(e)])), at = e => e.id ? bx.get(e.id) : e;
  wires.replaceChildren(...cur.links.filter(l => l.id !== draft?.id && shown(el(l.a))).map(l => { const g = sv('g', { 'data-wire': l.id }); if (l.rim) g.style.setProperty('--pen', rimOf(l)); wire(g, l.kind, ends(bx.get(l.a), bx.get(l.b), l.bend), false, linkWeight(el(l.a), el(l.b))); return g; }));
  if (draft) { const g = sv('g', { class: 'draft' }); if (draft.rim) g.style.setProperty('--pen', rimOf(draft)); wire(g, draft.kind, ends(at(draft.a), at(draft.b), draft.bend), true, linkWeight(draft.a, draft.b)); wires.append(g); }
  mark(group); drawKnobs(draft); drawFrame();
}
function mark(ids) { for (const g of wires.children) { const id = g.dataset.wire, l = id && linkOf(id); if (l) g.classList.toggle('sel', sel === id || dotsOf(l).some(e => ids.has(e.id))); } }
function drawKnobs(draft) { // Griffe an den Enden der ausgewählten Linie, beim Bogen auch in der Mitte
  // Beim Ziehen bleiben die Griffe im Dokument, sonst verliert der Finger auf dem iPhone sein Ziel
  const old = [...world.querySelectorAll('.knob')], held = act?.k === 'bow' || act?.k === 'end'; if (draft && held) return old.forEach(n => n.style.visibility = 'hidden');
  const l = !draft && sel && linkOf(sel), want = [];
  if (l && shown(el(l.a))) {
    const r = run(l), [x1, y1, x2, y2] = r, mid = l.bend || act?.k === 'bow', size = clamp(Math.hypot(x2 - x1, y2 - y1) * view.k / (mid ? 3.2 : 2.5), 16, 40);
    for (const [end, x, y] of [...(mid ? [['mid', ...along(r, .5)]] : []), ['a', x1, y1], ['b', x2, y2]]) { const n = old.find(n => n.dataset.end === end) || mk('div', 'knob' + (end === 'mid' ? ' mid' : '')); n.dataset.end = end; n.style.cssText = `left:${x}px;top:${y}px;width:${size}px;height:${size}px`; if (!n.isConnected) world.append(n); want.push(n); }
  }
  old.forEach(n => want.includes(n) || n.remove());
}
function place() {
  world.style.transform = `translate(${view.x}px,${view.y}px) scale(${view.k})`;
  world.style.setProperty('--k', view.k);
}
const toWorld = (cx, cy) => { const r = stage.getBoundingClientRect(); return [(cx - r.left - view.x) / view.k, (cy - r.top - view.y) / view.k]; };
function zoomAt(cx, cy, k) { const r = stage.getBoundingClientRect(), [wx, wy] = toWorld(cx, cy); view.k = clamp(k, floor(), 4); view.x = cx - r.left - wx * view.k; view.y = cy - r.top - wy * view.k; bound(); place(); }
function floor() { if (page === MAIN) return .05; const s = spots.get(page); return s.k ? Math.min(s.k, stage.clientHeight / s.h) : .3; } // Querformat: nie kleiner als der Bildschirm
function limits() { // erlaubter Bereich für die gezeigte Seite
  if (page === MAIN) return { x: [-Infinity, Infinity], y: [-Infinity, Infinity] };
  const s = spots.get(page), W = stage.clientWidth, H = stage.clientHeight, k = view.k, mid = W / 2 - (s.l + s.w / 2) * k;
  if (s.k) return { x: s.w * k <= W + 1 ? [mid, mid] : [W - (s.l + s.w) * k, -s.l * k], y: [Math.min(0, H - s.h * k), 0] };
  return { x: s.w * k + 24 <= W + 1 ? [mid, mid] : [W - 12 - (s.l + s.w) * k, 12 - s.l * k], y: [Math.min(46, H - s.h * k - 140), 46] };
}
function bound(only) { const l = limits(); if (only !== 'y') view.x = clamp(view.x, ...l.x); view.y = clamp(view.y, ...l.y); }
function showMain(whole) {
  setLasso(false);
  page = MAIN; board.classList.add('onmain'); showTray(true); if (!mainAt) try { mainAt = JSON.parse(localStorage.getItem('mindmap:main:' + cur.id)); } catch {}
  const W = stage.clientWidth, H = stage.clientHeight; let c = mainAt;
  const all = cur.els.filter(e => e.p === MAIN).map(box);
  // Gemerkte Stelle nur, wenn dort etwas zu sehen ist; sonst alles zeigen
  const seen = c?.k > 0 && (!all.length || all.some(b => Math.abs(b.x - c.x) < (b.mw + W / c.k) / 2 && Math.abs(b.y - c.y) < (b.mh + H / c.k) / 2));
  if (whole || !seen) { const r = around(all); c = { x: r.x + r.w / 2, y: r.y + r.h / 2, k: Math.min(1, (W - 60) / (r.w || 1), (H - 170) / (r.h || 1)) }; }
  const k = clamp(c.k, .05, 4); view = { k, x: W / 2 - c.x * k, y: H / 2 - c.y * k }; place(); saveView(); drawWires(); drawTabs(); drawBar();
}
function showPage(id, whole) {
  cancelAnimationFrame(glide); if (id === MAIN) return showMain(whole); setLasso(false);
  const back = page === MAIN || board.classList.contains('onmain'); if (page === MAIN) saveView(); board.classList.remove('onmain'); showTray(false); page = id; if (stretched()) arrange(); else if (back) drawWires(); pageNo = cur.pages.findIndex(p => p.id === id) + 1; const s = spots.get(id), W = stage.clientWidth, H = stage.clientHeight; let k = s.k || Math.min((W - 24) / s.w, 1.25); if (whole) k = Math.min(k, (s.k ? H : H - 190) / s.h);
  view = { k: clamp(k, .05, 4), x: 0, y: s.k ? 0 : 46 }; bound(); place(); saveView(); drawTabs(); drawBar();
}
const calm = matchMedia('(prefers-reduced-motion: reduce)');
function animate(to) {
  cancelAnimationFrame(glide); const from = view, t0 = performance.now(), D = calm.matches ? 1 : 260;
  (function f(t) { if (!cur) return; const q = clamp((t - t0) / D, 0, 1), e = 1 - (1 - q) ** 3; view = { x: from.x + (to.x - from.x) * e, y: from.y + (to.y - from.y) * e, k: from.k + (to.k - from.k) * e }; place(); if (q < 1) glide = requestAnimationFrame(f); })(t0);
}
function flip(id) { hideCtx(); if (sel) select(null); if (id === MAIN || page === MAIN) { setTool(null); showPage(id); if (!calm.matches) world.animate({ opacity: [0, 1] }, 200); return; } const from = view; showPage(id); const to = view; view = from; animate(to); }
const beside = d => [MAIN, ...cur.pages.map(p => p.id)][cur.pages.findIndex(p => p.id === page) + 1 + d]; // Hauptseite steht ganz vorne

function select(id) { if (id) setLasso(false); sel = id; nodes.forEach((n, k) => n.classList.toggle('sel', k === id)); drawWires(); drawBar(); }
/* Lasso: solange es an ist, gilt group statt sel */
let lasso = false; const group = new Set();
function setLasso(on) {
  if (on) { finishEdit(); setTool(null); select(null); } else if (!lasso) return;
  lasso = on; group.clear(); stage.classList.toggle('lassoing', on); $('lasso').setAttribute('aria-pressed', on); drawGroup();
}
function setGroup(ids) { if (!lasso) setLasso(true); group.clear(); ids.forEach(id => group.add(id)); drawGroup(); }
function drawGroup() { nodes.forEach((n, id) => n.classList.toggle('grp', group.has(id))); mark(group); drawFrame(); drawBar(); }
const members = () => cur.els.filter(e => group.has(e.id)); // von hinten nach vorne
// Rahmen um alles im Lasso, an seiner Ecke zieht man die ganze Gruppe größer oder kleiner
const gbox = mk('div'); gbox.id = 'gbox'; gbox.hidden = true; gbox.append(mk('div', 'grip'));
const reach = () => around([...members().map(box), ...cur.links.filter(l => l.bend && group.has(l.a) && group.has(l.b)).map(l => { const [x, y] = along(run(l), .5); return { type: 'dot', x, y }; })]);
function drawFrame() {
  const es = lasso && cur && act?.k !== 'lasso' ? members().filter(Boolean) : []; gbox.hidden = !es.length || es.length < group.size || !shown(es[0]); if (gbox.hidden) return;
  const r = reach(), s = spots.get(es[0].p), p = 12, m = 14 / view.k; let x = r.x + r.w + p, y = r.y + r.h + p;
  if (es[0].p !== MAIN) { x = Math.min(x, s.l + s.w - m); y = Math.min(y, s.y + s.h - m); } // der Griff bleibt auf dem Blatt
  gbox.style.cssText = `left:${r.x - p}px;top:${r.y - p}px;width:${x - r.x + p}px;height:${y - r.y + p}px`; if (gbox.parentNode !== world) world.append(gbox);
}
// Was beim Ziehen am Griff gilt: Ausgangslage und die Grenzen, in denen alle Elemente ihr Verhältnis behalten
function holdGroup() {
  const es = members(), r = reach(), s = spots.get(es[0].p); let lo = .05, hi = 50;
  for (const e of es) if (!isDot(e)) { const [v, a, b] = e.type === 'emoji' ? [e.size, 24, 600] : [e.fs || 17, 8, 200]; lo = Math.max(lo, a / v); hi = Math.min(hi, b / v); }
  if (es[0].p !== MAIN) hi = Math.min(hi, (s.w - 16) / (r.w || 1), (s.h - 16) / (r.h || 1));
  return { r, lo: Math.min(lo, 1), hi: Math.max(hi, 1), was: es.map(e => ({ e, o: { ...e }, at: at(e) })) };
}
const letGo = ({ was }) => { for (const { e, o } of was) { for (const k in e) if (!(k in o)) delete e[k]; Object.assign(e, o); style(e); } };
function scaleGroup({ r, lo, hi, was }, dx, dy) { // die Ecke oben links bleibt stehen
  const f = clamp(1 + (dx * r.w + dy * r.h) / (r.w ** 2 + r.h ** 2 || 1), lo, hi);
  for (const { e, o, at: [x, y] } of was) {
    const s = spots.get(o.p); e.p = o.p; e.x = r.x + (x - r.x) * f - s.x; e.y = r.y + (y - r.y) * f - s.y;
    if (e.type === 'emoji') e.size = o.size * f; else scale(e, o, f); style(e);
  }
  if (f !== 1) settleGroup(was.map(m => m.e)); drawWires();
}
$('lasso').onclick = () => setLasso(!lasso);
function caught([x, y], [u, v]) { // alles, was das Rechteck berührt, wie auf dem Schreibtisch vom Mac
  const l = Math.min(x, u), r = Math.max(x, u), t = Math.min(y, v), b_ = Math.max(y, v);
  const cuts = ([x1, y1, x2, y2]) => { // schneidet die Strecke das Rechteck?
    let lo = 0, hi = 1; for (const [p, d, a, b] of [[x1, x2 - x1, l, r], [y1, y2 - y1, t, b_]]) { if (Math.abs(d) < 1e-6) { if (p < a || p > b) return false; continue; } const u = (a - p) / d, v = (b - p) / d; lo = Math.max(lo, Math.min(u, v)); hi = Math.min(hi, Math.max(u, v)); } return lo <= hi;
  };
  const lines = cur.links.filter(l => loose(l.id) && shown(el(l.a)) && (l.bend ? Array.from({ length: 16 }, (_, i) => [...along(run(l), i / 16), ...along(run(l), (i + 1) / 16)]) : [run(l)]).some(cuts)).flatMap(dotsOf).map(e => e.id);
  return lines.concat(cur.els.filter(e => shown(e) && !isDot(e)).filter(e => { const o = box(e); return o.x + o.mw / 2 >= l && o.x - o.mw / 2 <= r && o.y + o.mh / 2 >= t && o.y - o.mh / 2 <= b_; }).map(e => e.id));
}
const count = () => members().filter(e => !isDot(e)).length + cur.links.filter(l => dotsOf(l).some(e => group.has(e.id))).length;
// Gruppe als Ganzes auf ein Blatt setzen, Abstände bleiben; fit verkleinert, was nicht draufpasst
function settleGroup(els, fit) {
  if (els[0].p === MAIN) return els.forEach(style);
  let r = around(els.map(box)); const id = pageAt(r.x + r.w / 2), s = spots.get(id), f = fit ? Math.min(1, (s.w - 20) / r.w, (s.h - 20) / r.h) : 1, cx = r.x + r.w / 2, cy = r.y + r.h / 2;
  if (f < 1) {
    for (const e of els) { const [x, y] = at(e); e.p = id; e.x = cx + (x - cx) * f - s.x; e.y = cy + (y - cy) * f - s.y; if (e.type === 'emoji') e.size = Math.max(24, e.size * f); else scale(e, { ...e }, f); style(e); }
    r = around(els.map(box));
  }
  if (r.w > s.w - 12 || r.h > s.h - 12) return els.forEach(rehome);
  const dx = clamp(r.x, s.l + 6, s.l + s.w - 6 - r.w) - r.x, dy = clamp(r.y, s.y + 6, s.y + s.h - 6 - r.h) - r.y;
  for (const e of els) { const [x, y] = at(e); e.p = id; e.x = x - s.x + dx; e.y = y - s.y + dy; style(e); }
}
function setTool(t) {
  if (t) setLasso(false); tool = t; stage.classList.toggle('linking', !!t);
  document.querySelectorAll('[data-link]').forEach(b => b.setAttribute('aria-pressed', b.dataset.link === t));
  if (cur) { if (t) { finishEdit(); select(null); } else drawBar(); }
}
// Farben: gelten für das Ausgewählte oder alle Textblöcke und Linien im Lasso
let panel = ''; // welche Reihe über der Leiste offen ist: tint, flip oder layer
const dyed = () => (group.size ? members() : [sel && el(sel)]).filter(e => e?.type === 'text');
const dyedLines = () => group.size ? cur.links.filter(l => dotsOf(l).some(e => group.has(e.id)) || (group.has(l.a) && group.has(l.b))) : [sel && linkOf(sel)].filter(Boolean);
// Spiegeln: Gruppen als Ganzes, dazu einzelne Emojis und freie Linien. Text bleibt lesbar, von ihm wechselt nur der Platz.
const flippable = () => group.size ? members() : el(sel) ? [el(sel)] : sel && linkOf(sel) ? dotsOf(linkOf(sel)) : [];
const canFlip = () => { const es = flippable(); return es.length > 1 || es[0]?.type === 'emoji'; };
function flipOver(way) { // 1: links und rechts, 2: oben und unten; die Mitte bleibt stehen
  const es = flippable(), r = around(es.map(box)), ids = new Set(es.map(e => e.id));
  for (const e of es) {
    const s = spots.get(e.p);
    if (way === 1) e.x = 2 * (r.x + r.w / 2 - s.x) - e.x; else e.y = 2 * (r.y + r.h / 2 - s.y) - e.y;
    if (e.type === 'emoji') { e.flip = (e.flip || 0) ^ way; if (!e.flip) delete e.flip; } style(e);
  }
  for (const l of cur.links) if (l.bend && ids.has(l.a) && ids.has(l.b)) l.bend = -l.bend;
  settleGroup(es); commit(); drawWires(); drawBar();
}
function drawFlip() {
  const r = mk('div', 'turn'); for (const [way, ic, t] of [[1, 'mirror', 'Links ↔ rechts'], [2, 'mirrorv', 'Oben ↔ unten']]) { const x = mk('button'); x.append(icon(ic), t); x.onclick = () => flipOver(way); r.append(x); }
  bar.prepend(r);
}
// Ebenen: cur.els liegt von hinten nach vorne. Linien liegen immer unter den Elementen.
const layered = els => { const at = new Map(cur.els.map((e, i) => [e.id, i])); return [...els].sort((a, b) => at.get(a.id) - at.get(b.id)); };
const stacked = () => (group.size ? members() : [sel && el(sel)]).filter(e => e && !isDot(e));
const pile = es => { const on = new Set(es.map(e => e.p)); return cur.els.filter(e => !isDot(e) && on.has(e.p)); }; // alles auf denselben Seiten
const canLayer = () => { const es = stacked(); return es.length > 0 && pile(es).length > es.length; };
function toLayer(front) {
  const es = stacked(), ids = new Set(es.map(e => e.id)), rest = cur.els.filter(e => !ids.has(e.id)); cur.els = front ? [...rest, ...es] : [...es, ...rest];
  cur.els.forEach(e => world.append(nodes.get(e.id))); commit(); drawWires(); drawBar();
}
function drawLayer() {
  const es = stacked(), all = pile(es), r = mk('div', 'turn'), there = part => part.every(e => es.includes(e));
  for (const [front, ic, t] of [[true, 'front', 'Nach vorne'], [false, 'back', 'Nach hinten']]) { const x = mk('button'); x.append(icon(ic), t); x.disabled = there(front ? all.slice(-es.length) : all.slice(0, es.length)); x.onclick = () => toLayer(front); r.append(x); }
  bar.prepend(r);
}
const canDye = () => dyed().length + dyedLines().length > 0;
function drawTint() {
  const es = dyed(), lines = dyedLines(), box = mk('div', 'tint'), rows = [];
  if (es.length) rows.push(['rim', es.every(isBare) ? 'Text' : 'Rand', es]);
  if (!es.every(isBare)) rows.push(['fill', 'Feld', es.filter(e => !isBare(e))]); // ohne Rahmen gibt es kein Feld
  if (lines.length) rows.push(['rim', 'Linie', lines]);
  for (const [key, name, what] of rows) {
    const r = mk('div', key); r.setAttribute('role', 'group'); r.setAttribute('aria-label', name); r.append(mk('span', '', name));
    for (const [c, t] of [['', 'Ohne Farbe'], ...COLORS]) {
      const x = mk('button', c ? '' : 'plain'), i = mk('i'); x.setAttribute('aria-label', `${name}: ${t}`); x.title = t; x.setAttribute('aria-pressed', what.every(e => (e[key] || '') === c)); if (c) i.style.setProperty('--c', `var(--${key}-${c})`);
      x.append(i); x.onclick = () => { for (const e of what) { if (c) e[key] = c; else delete e[key]; if (e.type) style(e); } commit(); drawWires(); drawBar(); }; r.append(x);
    }
    box.append(r);
  }
  bar.prepend(box);
}
function drawBar() {
  bar.replaceChildren(); const row = (name, ic, t) => b(ic, t, () => { panel = panel === name ? '' : name; drawBar(); }, panel === name), dye = () => { if (canDye()) row('tint', 'color', 'Farbe'); if (canLayer()) row('layer', 'layers', 'Ebene'); if (canFlip()) row('flip', 'mirror', 'Spiegeln'); }; const b = (ic, label, fn, on) => { const x = mk('button', 'icon'); x.setAttribute('aria-label', label); x.title = label; if (on != null) x.setAttribute('aria-pressed', on); x.append(icon(ic)); x.onclick = fn; bar.append(x); };
  const e = sel && el(sel), l = sel && cur.links.find(x => x.id === sel);
  if (lasso && !group.size) bar.append(mk('p', '', 'Ein Rechteck über die Elemente ziehen'));
  else if (lasso) {
    bar.append(mk('p', 'many', count() + ' ausgewählt')); b('cut', 'Ausschneiden', () => copy(true)); b('copy', 'Kopieren', () => copy()); dye();
    if (page !== MAIN) b('main', 'Auf die Hauptseite kopieren', () => { putBeside(members().map(e => { const [x, y] = at(e); return { ...measured(e), x, y }; })); toast('Auf die Hauptseite kopiert'); });
    b('del', 'Löschen', remove);
  }
  else if (tool) bar.append(mk('p', '', 'Zwischen Elementen oder frei auf der Fläche ziehen'));
  else if (e) {
    if (e.type === 'text') for (const [s, t] of [['rect', 'Eckiger Rahmen'], ['oval', 'Ovaler Rahmen'], ['bare', 'Ohne Rahmen']]) b(s, t, () => { e.shape = s; style(e); if (!editing) commit(); drawWires(); drawBar(); }, e.shape === s);
    if (!editing) { dye(); b('pen', 'Bearbeiten', () => edit(e.id)); b('copy', 'Duplizieren', () => { const c = { ...e, id: Store.id(), x: e.x + 30, y: e.y + 30 }; cur.els.push(c); addNode(c); rehome(c); commit(); select(c.id); }); }
    b('del', 'Löschen', remove);
  } else if (l) {
    for (const [k, t] of [['line', 'Strich'], ['arrow', 'Pfeil'], ['both', 'Beidseitiger Pfeil']]) b(k, t, () => { l.kind = k; commit(); drawWires(); drawBar(); }, l.kind === k);
    bar.append(mk('i'));
    // Der neue Bogen geht nach oben, die Mitte lässt sich danach ziehen
    const bow = v => () => { if (v === !!l.bend) return; if (v) l.bend = el(l.a) && box(el(l.b)).x >= box(el(l.a)).x ? -.22 : .22; else delete l.bend; commit(); drawWires(); drawBar(); };
    b('straight', 'Gerade', bow(false), !l.bend); b('bow', 'Bogen', bow(true), !!l.bend); bar.append(mk('i')); dye();
    if (l.kind === 'arrow') b('flip', 'Richtung umkehren', () => { [l.a, l.b] = [l.b, l.a]; if (l.bend) l.bend = -l.bend; commit(); drawWires(); });
    if (loose(l.id)) b('copy', 'Duplizieren', () => { const c = unhook(l); for (const e of c.els) { e.x += 30; e.y += 30; cur.els.push(e); addNode(e); } settleGroup(c.els); cur.links.push(...c.links); commit(); select(c.links[0].id); });
    b('del', 'Löschen', remove);
  }
  const rows = { tint: [canDye, drawTint], flip: [canFlip, drawFlip], layer: [canLayer, drawLayer] }; if (editing || !rows[panel]?.[0]()) panel = ''; else rows[panel][1](); bar.classList.toggle('open', !!panel);
  bar.hidden = !bar.childNodes.length; barSpot();
}
function barSpot() { // Leiste nach oben, wenn sie die Auswahl unten verdecken würde
  const l = sel && linkOf(sel), ns = (group.size ? [...group] : l ? [l.a, l.b] : [sel]).map(id => nodes.get(id)).filter(Boolean), s = stage.getBoundingClientRect(), rs = ns.map(n => n.getBoundingClientRect()); if (l?.bend && ns.length) { const y = s.top + view.y + along(run(l), .5)[1] * view.k; rs.push({ top: y, bottom: y }); }
  const h = bar.offsetHeight + 30; bar.classList.toggle('top', rs.length > 0 && Math.max(...rs.map(r => r.bottom)) > s.bottom - h && Math.min(...rs.map(r => r.top)) > s.top + h);
}
bar.addEventListener('pointerdown', e => { e.stopPropagation(); e.preventDefault(); }); // Tastatur offen lassen
function remove() {
  const ids = new Set(group.size ? group : sel ? [sel] : []); if (!ids.size) return; if (editing) finishEdit(); sel = null; group.clear();
  cur.links = cur.links.filter(l => !ids.has(l.id) && !ids.has(l.a) && !ids.has(l.b)); cur.els = cur.els.filter(e => !ids.has(e.id));
  ids.forEach(id => { nodes.get(id)?.remove(); nodes.delete(id); }); commit(); select(null);
}
function create(kind, gx, gy) {
  finishEdit(); setTool(null); const p = surface(gx), s = spots.get(p), x = gx - s.x, y = gy - s.y, { fs, size } = startSize(p, kind);
  const e = kind === 'emoji' ? { id: Store.id(), p, type: 'emoji', char: '🙂', size, x, y } : { id: Store.id(), p, type: 'text', text: '', shape: kind, fs, x, y };
  cur.els.push(e); addNode(e); rehome(e); commit(); edit(e.id);
}

/* Bearbeiten */
const seg = window.Intl?.Segmenter ? new Intl.Segmenter('de', { granularity: 'grapheme' }) : null;
const isEmoji = s => /\p{Extended_Pictographic}|\p{Regional_Indicator}|\u20e3/u.test(s);
const lastEmoji = s => (seg ? Array.from(seg.segment(s), x => x.segment) : Array.from(s)).filter(isEmoji).pop();
const PICKS = '💡 ❗ ❓ ⭐ ❤️ 🔥 ✅ ❌ ⚠️ 📌 🔑 🎯 📖 📚 ✏️ 📝 🔍 💬 💭 🗣️ 🧠 👀 👍 👎 👏 🙏 💪 🤝 👤 👥 👑 🙂 😀 😂 🥹 😍 🥰 😎 🤔 🤯 😮 😢 😭 😡 😱 😴 🙄 😬 😇 🤩 🥳 😈 💀 👻 🤖 🚀 ⏳ ⏰ 📅 📈 📉 📊 💰 🏆 🎉 🎁 🎵 🎨 🎬 📷 💻 📱 🔒 🔓 🔗 🧩 ⚖️ 🔨 🛠️ 🧪 🧬 💊 ⚔️ 🛡️ 💣 🏠 🏰 🏫 🏥 ⛪ 🌍 🗺️ 🧭 ⛰️ 🏝️ 🌊 🌙 ☀️ 🌧️ ❄️ ⚡ 🌈 🌱 🌳 🌹 🌻 🍎 🍞 ☕ 🍷 🐶 🐱 🦊 🐺 🦁 🐍 🐦 🦋 🐝 🐟 🚗 ✈️ 🚂 ⛵ 🚪 🕯️ 🗡️ 👶 👨 👩 👴 👵 💍 💔 ⚰️ ➕ ➖ ♻️ 💯 🔴 🟢 🟡 ⚫ ⚪'.split(' ');
// Suche in emoji.js. Umlaute gelten in beiden Schreibweisen, ü findet man also mit ü, u und ue.
const bare = s => s.toLowerCase().replace(/ß/g, 'ss').normalize('NFD').replace(/[\u0300-\u036f]/g, ''), long = s => bare(s.toLowerCase().replace(/[äöü]/g, c => ({ ä: 'ae', ö: 'oe', ü: 'ue' })[c]));
const often = c => PICKS.indexOf(c) + 1 || 999; // die Vorauswahl steht bei gleichem Rang vorn
let emojiList = null;
function findEmoji(text) {
  emojiList ||= (typeof EMOJIS === 'string' ? EMOJIS.split('\n') : []).map(l => { const [c, name, ...tags] = l.split('|'), f = s => ' ' + (bare(s) + ' ' + long(s)).replace(/[^\p{L}\p{N}]+/gu, ' ') + ' '; return { c, name, parts: [f(name), ...tags.map(f)] }; });
  // Rang je Wort: ganzes Wort vor Wortanfang vor Wortmitte, Name vor deutschen vor englischen Suchwörtern
  const rank = (parts, w) => { let best = 99; parts.forEach((p, i) => { const how = p.includes(' ' + w + ' ') ? 0 : p.includes(' ' + w) ? 1 : w.length > 2 && p.includes(w) ? 2 : 9; if (how < 9) best = Math.min(best, how * 3 + i); }); return best; };
  const find = ws => ws.length ? emojiList.map(e => { let r = 0; for (const w of ws) { const n = rank(e.parts, w); if (n === 99) return null; r += n; } return { ...e, r }; }).filter(Boolean).sort((a, b) => a.r - b.r || often(a.c) - often(b.c)).slice(0, 160).map(e => [e.c, e.name]) : [];
  const ws = bare(text).split(/[^\p{L}\p{N}]+/u).filter(Boolean), hits = find(ws);
  if (hits.length > 12) return hits; const seen = new Set(hits.map(h => h[0]));
  return hits.concat(find(ws.map(w => w.length > 4 ? w.replace(/(en|er|es|e|n|s)$/, '') : w)).filter(h => !seen.has(h[0]))); // dahinter Mehrzahl und Beugung
}
function pickEmoji(id) { // eigenes Fenster: bleibt offen, auch wenn die Emoji-Palette von macOS den Fokus nimmt
  const take = c => { const e = cur && el(id); closeDlg(); if (!e) return; e.char = c; nodes.get(id).querySelector('.c').textContent = c; commit(); drawWires(); };
  const i = mk('input'); i.id = 'emoji'; i.autocomplete = 'off'; i.placeholder = 'Suchen, z. B. Herz'; i.setAttribute('aria-label', 'Emoji suchen oder eingeben'); i.enterKeyHint = 'done';
  const hint = mk('p', '', isTouch ? 'Oder Emoji über die Tastatur eingeben.' : 'Oder alle Emojis zeigen: Ctrl + Cmd + Leertaste.'); hint.style.margin = '8px 0 0'; hint.style.fontSize = '14px';
  const g = mk('div', 'picks'), show = list => { g.replaceChildren(...(list.length ? list.map(([c, name]) => { const b = btn(c, () => take(c), ''); if (name) b.title = name, b.setAttribute('aria-label', name); return b; }) : [mk('p', 'nix', 'Nichts gefunden. Versuch ein anderes Wort.')])); g.scrollTop = 0; };
  const start = () => show(PICKS.map(c => [c])); start();
  i.oninput = () => { const c = lastEmoji(i.value); if (c) take(c); else if (i.value.trim()) show(findEmoji(i.value)); else start(); };
  i.onkeydown = e => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); e.stopPropagation(); if (i.value.trim()) g.querySelector('button')?.click(); } };
  dlg.classList.add('emojis');
  openDlg('Emoji wählen', i, hint, g); if (isTouch) document.activeElement?.blur(); else i.focus();
}
// Schreibmarke an die Stelle unter dem Zeiger setzen; neben dem Text zählt die nächstgelegene Stelle
function caretAt(t, x, y) {
  const b = t.getBoundingClientRect(), px = clamp(x, b.left + 1, b.right - 1), py = clamp(y, b.top + 1, b.bottom - 1), s = getSelection(); let r = null;
  if (document.caretPositionFromPoint) { const c = document.caretPositionFromPoint(px, py); if (c) { r = document.createRange(); r.setStart(c.offsetNode, c.offset); } } else r = document.caretRangeFromPoint?.(px, py);
  if (!r || !t.contains(r.startContainer)) return; r.collapse(true); s.removeAllRanges(); s.addRange(r);
}
function edit(id, spot) {
  finishEdit(); const e = el(id), n = nodes.get(id); select(id); if (e.type === 'emoji') return pickEmoji(id); editing = id; n.classList.add('edit'); board.classList.add('typing');
  {
    const t = n.querySelector('.t'); t.contentEditable = 'true'; try { t.contentEditable = 'plaintext-only'; } catch {}
    t.focus({ preventScroll: true }); const r = document.createRange(); r.selectNodeContents(t); r.collapse(false); const s = getSelection(); s.removeAllRanges(); s.addRange(r); if (spot) caretAt(t, ...spot);
    t.oninput = () => { e.text = t.innerText.replace(/\n$/, ''); if (!e.text) t.textContent = ''; drawWires(); lazySave(); };
    t.onblur = finishEdit;
  }
  drawBar(); reveal();
}
let stale = false, lazyT; // Tippen zwischendurch sichern, ohne Undo-Schritte zu erzeugen
function lazySave() { clearTimeout(lazyT); lazyT = setTimeout(() => { if (cur && editing) { const d = Store.get(cur.id); if (d) Store.save({ ...d, ...split() }); } }, 600); }
function finishEdit() {
  if (!editing) return; const id = editing; editing = null; clearTimeout(lazyT); const n = nodes.get(id), e = el(id);
  board.classList.remove('typing');
  if (n && e) {
    n.classList.remove('edit');
    { const t = n.querySelector('.t'); t.oninput = t.onblur = null; t.contentEditable = 'false'; t.blur(); e.text = e.text.trim(); t.textContent = e.text; rehome(e); }
  }
  getSelection().removeAllRanges();
  if (e && isBare(e) && !e.text) { // leer und ohne Rahmen wäre er unsichtbar; gerade erst angelegt bleibt auch kein Schritt zum Rückgängigmachen
    cur.els = cur.els.filter(x => x !== e); n.remove(); nodes.delete(id); if (sel === id) sel = null; tidy(); if (undoS.at(-1) === snap()) { undoS.pop(); store(); }
  }
  commit(); drawWires(); drawBar(); bound(); place(); setTimeout(() => { settle(); refit(); });
}
function reveal() { // Element über der Tastatur halten
  const n = editing && nodes.get(editing); if (!n) return; const r = n.getBoundingClientRect(), s = stage.getBoundingClientRect(), low = s.bottom - (bar.classList.contains('top') ? 12 : 76);
  if (r.bottom > low) view.y -= Math.min(r.bottom - low, Math.max(0, r.top - s.top - 12)); else if (r.top < s.top + 12) view.y += s.top + 12 - r.top;
  if (r.right > s.right - 12) view.x -= r.right - s.right + 12; else if (r.left < s.left + 12) view.x += s.left + 12 - r.left;
  place();
}
const vv = window.visualViewport;
function size() { if (vv && vv.scale <= 1.01) document.documentElement.style.setProperty('--h', vv.height + 'px'); scrollTo(0, 0); reveal();  }
// Fläche hat eine neue Größe: Seiten neu anordnen, Stelle auf der Seite behalten
const stretched = () => stage.clientWidth && (stage.clientWidth !== frame.W || stage.clientHeight !== frame.H);
function arrange() { drawPages(); cur.els.forEach(style); drawWires(); }
function refit() {
  if (!cur || editing || naming || sliding || act || dlg.open || !stretched()) return;
  const y = view.y / view.k; arrange(); if (page === MAIN) return; const g = new Set(group); showPage(page); view.y = y * view.k; bound(); place(); if (g.size) setGroup(g);
}
new ResizeObserver(refit).observe(stage); dlg.addEventListener('close', () => { dlg.classList.remove('emojis'); refit(); });
vv?.addEventListener('resize', size); vv?.addEventListener('scroll', () => scrollTo(0, 0)); size();

/* Zeiger auf der Fläche */
const ptr = new Map(); let act = null, glide = 0, tap = { t: 0 }, write = null; const inBox = (e, x, y) => { const b = box(e); return Math.abs(x - b.x) <= b.mw / 2 && Math.abs(y - b.y) <= b.mh / 2; };
const near = e => Math.hypot(e.clientX - tap.x, e.clientY - tap.y) < 30;
stage.addEventListener('pointerdown', e => {
  if (e.button > 1 || e.target.closest('button')) return;
  if (editing && e.target.closest('.edit')) { // im Text setzt der Browser die Marke und markiert, daneben hier von Hand
    if (tap.wrote === editing && performance.now() - tap.t < 380 && near(e)) { e.preventDefault(); const id = editing; tap = { t: 0 }; return menuAt(id, e.clientX, e.clientY); }
    if (!e.target.closest('.t')) { e.preventDefault(); caretAt(nodes.get(editing).querySelector('.t'), e.clientX, e.clientY); } return;
  }
  e.preventDefault(); finishEdit(); document.activeElement?.blur?.();
  cancelAnimationFrame(glide); ptr.set(e.pointerId, [e.clientX, e.clientY]); try { stage.setPointerCapture(e.pointerId); } catch {}
  if (ptr.size === 2) { cancelAct(); const [a, b] = [...ptr.values()]; act = { k: 'pinch', d: Math.hypot(a[0] - b[0], a[1] - b[1]) || 1, z: view.k, m: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2] }; return; }
  if (ptr.size > 2) return;
  const n = e.target.closest('.el'), w = e.target.closest('[data-wire]'), knob = e.target.closest('.knob'), x = n && el(n.dataset.id);
  act = { k: e.button === 1 ? 'pan' : lasso ? e.target.closest('.grip') ? 'scale' : (x ? group.has(x.id) : w && dotsOf(linkOf(w.dataset.wire)).some(e => group.has(e.id))) ? 'group' : 'lasso' : tool ? 'link' : knob ? (knob.dataset.end === 'mid' ? 'bow' : 'end') : e.target.closest('.grip') ? 'size' : e.target.closest('.side') ? 'side' : x ? 'move' : loose(w?.dataset.wire) ? 'wire' : 'pan', x: e.clientX, y: e.clientY, vx: view.x, vy: view.y, e: x, w: knob ? sel : w?.dataset.wire, end: knob?.dataset.end, on: !!x && sel === x.id, moved: false, slop: e.pointerType === 'mouse' ? 3 : 8, was: x && { ...x } };
  if (act.k === 'scale') act.hold = holdGroup();
  if (act.k === 'group') act.all = members().map(e => ({ e, x: e.x, y: e.y }));
  if (act.k === 'bow') { const l = linkOf(act.w), [x, y] = along(run(l), .5), [u, v] = toWorld(e.clientX, e.clientY); act.bend = l.bend; act.off = [x - u, y - v]; }
  if (act.k === 'wire') act.all = dotsOf(linkOf(act.w)).map(e => ({ e, x: e.x, y: e.y }));
  if (act.k === 'lasso' || act.k === 'link') act.from = toWorld(e.clientX, e.clientY);
  if (act.k === 'size' || act.k === 'side') { const b = box(x); act.bw = b.mw; act.bh = b.mh; }
});
stage.addEventListener('pointermove', e => {
  if (!ptr.has(e.pointerId) || !act) return; ptr.set(e.pointerId, [e.clientX, e.clientY]);
  if (act.k === 'pinch') {
    const [a, b] = [...ptr.values()]; if (!b) return; const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    view.x += m[0] - act.m[0]; view.y += m[1] - act.m[1]; act.m = m; zoomAt(m[0], m[1], act.z * Math.hypot(a[0] - b[0], a[1] - b[1]) / act.d); return;
  }
  const dx = e.clientX - act.x, dy = e.clientY - act.y;
  if (!act.moved) { if (Math.hypot(dx, dy) < act.slop) return; act.moved = true; if (act.k === 'pan') { const l = limits(); act.up = l.x[0] === l.x[1] && Math.abs(dy) > Math.abs(dx); } if (act.k === 'move' && sel !== act.e.id) select(act.e.id); if (act.k === 'wire' && sel !== act.w) select(act.w); }
  const k = view.k, x = act.e;
  if (act.k === 'group' || act.k === 'wire') { for (const m of act.all) { m.e.x = m.x + dx / k; m.e.y = m.y + dy / k; style(m.e); } drawWires(); return; }
  if (act.k === 'scale') return scaleGroup(act.hold, dx / k, dy / k);
  if (act.k === 'lasso') {
    if (!act.line) { drawFrame(); act.line = sv('rect', { class: 'lasso', 'stroke-width': 1.5 / k }); wires.append(act.line); }
    const [x0, y0] = act.from, [x1, y1] = act.to = toWorld(e.clientX, e.clientY), at = { x: Math.min(x0, x1), y: Math.min(y0, y1), width: Math.abs(x1 - x0), height: Math.abs(y1 - y0) };
    for (const n in at) act.line.setAttribute(n, at[n]); const ids = new Set(caught(act.from, act.to)); nodes.forEach((n, id) => n.classList.toggle('grp', ids.has(id))); mark(ids); return;
  }
  if (act.k === 'pan') { const { x: ox, y: oy } = view, t = performance.now(), l = limits(), dt = Math.max(4, t - (act.t || t - 16));
    let x = act.up ? act.vx : act.vx + dx; const o = x > l.x[1] ? x - l.x[1] : x < l.x[0] ? x - l.x[0] : 0; if (o && !beside(o < 0 ? 1 : -1)) x -= o * .7; // am Rand zäh
    view.x = x; view.y = act.vy + dy; bound('y'); place(); act.v = .7 * (view.y - oy) / dt + .3 * (act.v || 0); act.h = .7 * (view.x - ox) / dt + .3 * (act.h || 0); act.t = t; }
  else if (act.k === 'move') { x.x = act.was.x + dx / k; x.y = act.was.y + dy / k; style(x); drawWires(); }
  else if (act.k === 'size') {
    if (x.type === 'emoji') x.size = clamp(act.was.size * Math.max(.1, 1 + (dx + dy) / k / act.bw), 24, 600);
    else scale(x, act.was, Math.max(.05, 1 + 2 * (dx * act.bw + dy * act.bh) / k / (act.bw ** 2 + act.bh ** 2)));
    style(x); drawWires();
  } else if (act.k === 'side') { x.w = Math.max(4.2 * (x.fs || 17), act.bw + 2 * dx / k); delete x.h; style(x); drawWires(); } else if (act.k === 'link') {
    const t = target(e, x?.id); act.to = t; nodes.forEach((n, id) => n.classList.toggle('aim', id === t || id === x?.id));
    drawWires({ kind: tool, a: x || spotAt(...act.from), b: t ? el(t) : spotAt(...toWorld(e.clientX, e.clientY)) });
  } else if (act.k === 'bow') {
    const l = linkOf(act.w), [u, v] = toWorld(e.clientX, e.clientY), c = bendTo(box(el(l.a)), box(el(l.b)), u + act.off[0], v + act.off[1]); if (c) l.bend = c; else delete l.bend; drawWires();
  } else if (act.k === 'end') {
    const l = linkOf(act.w), o = act.end === 'a' ? 'b' : 'a', t = target(e, l[o]); act.to = t; nodes.forEach((n, id) => n.classList.toggle('aim', id === t));
    drawWires({ id: l.id, kind: l.kind, bend: l.bend, rim: l.rim, [o]: el(l[o]), [act.end]: t ? el(t) : spotAt(...toWorld(e.clientX, e.clientY)) });
  }
});
function target(e, not) { // Treffer mit etwas Spielraum für Finger
  const p = 14; let best = null, bd = 1e9;
  nodes.forEach((n, id) => { if (id === not || !shown(el(id)) || isDot(el(id))) return; const r = n.getBoundingClientRect(); if (e.clientX < r.left - p || e.clientX > r.right + p || e.clientY < r.top - p || e.clientY > r.bottom + p) return; const d = Math.hypot(e.clientX - (r.left + r.right) / 2, e.clientY - (r.top + r.bottom) / 2); if (d < bd) { bd = d; best = id; } });
  return best;
}
function cancelAct() { if (act?.k === 'lasso') drawGroup(); if (act?.k === 'scale') letGo(act.hold); if (act?.k === 'bow') linkOf(act.w).bend = act.bend; if (act?.all) for (const m of act.all) { m.e.x = m.x; m.e.y = m.y; style(m.e); } else if (act?.was) { for (const k in act.e) if (!(k in act.was)) delete act.e[k]; Object.assign(act.e, act.was); style(act.e); } nodes.forEach(n => n.classList.remove('aim')); drawWires(); act = null; drawFrame(); }
function up(e) {
  if (!ptr.delete(e.pointerId) || !act) return; const a = act; setTimeout(settle);
  if (a.k === 'pinch') { act = null; const r = [...ptr.values()][0]; if (r) act = { k: 'pan', x: r[0], y: r[1], vx: view.x, vy: view.y, moved: true, slop: 0 }; else saveView(); return; }
  if (e.type === 'pointercancel') return cancelAct();
  act = null;
  if (a.moved && a.k === 'lasso') { drawWires(); return setGroup(caught(a.from, a.to)); }
  if (a.moved && a.k === 'group') { settleGroup(members()); drawWires(); commit(); barSpot(); return; }
  if (a.k === 'scale') { if (a.moved) { commit(); barSpot(); } return; }
  if (a.moved && a.k === 'bow') { commit(); drawWires(); drawBar(); return; }
  if (a.moved && a.k === 'wire') { settleGroup(a.all.map(m => m.e)); commit(); drawWires(); barSpot(); return; }
  if (a.moved && (a.k === 'link' || a.k === 'end')) {
    nodes.forEach(n => n.classList.remove('aim')); const [x, y] = toWorld(e.clientX, e.clientY), l = a.k === 'end' && linkOf(a.w), o = l ? el(l[a.end === 'a' ? 'b' : 'a']) : a.e;
    // Zurück ins Ausgangselement gezogen oder nur gezuckt: nichts ändern
    if (a.to || !(o && !isDot(o) && inBox(o, x, y)) && (l || Math.hypot(e.clientX - a.x, e.clientY - a.y) > 16)) {
      const to = a.to || addDot(x, y).id;
      if (l) { l[a.end] = to; cur.links = cur.links.filter(m => m === l || !((m.a === l.a && m.b === l.b) || (m.a === l.b && m.b === l.a))); }
      else connect(a.e?.id || addDot(...a.from).id, to, tool);
      commit();
    }
    drawWires(); if (l) drawBar(); return;
  }
  if (a.k === 'link' && a.e) return;
  if (a.moved) {
    if (a.k !== 'pan') { rehome(a.e); drawWires(); commit(); barSpot(); return; }
    const l = limits(), o = view.x > l.x[1] ? view.x - l.x[1] : view.x < l.x[0] ? view.x - l.x[0] : 0, W = stage.clientWidth;
    if (o) { // über den Rand gewischt: blättern oder zurückfedern
      const fast = performance.now() - (a.t || 0) < 80 && Math.abs(a.h) > .3 && Math.sign(a.h) === Math.sign(o), to = (Math.abs(o) > Math.min(W * .25, 220) || (fast && Math.abs(o) > 14)) && beside(o < 0 ? 1 : -1);
      if (to) return flip(to); const from = { ...view }; bound(); const back = view; view = from; return animate(back);
    }
    let v = performance.now() - (a.t || 0) < 60 && e.pointerType === 'touch' ? a.v * 16 : 0, h = v && page === MAIN ? a.h * 16 : 0; // Ausrollen wie beim Scrollen
    (function roll() { if (!cur || Math.hypot(v, h) < .4) return cur && saveView(); const y = view.y; view.x += h; view.y += v; v *= .96; h *= .96; bound(); place(); if (view.y === y) v = 0; glide = requestAnimationFrame(roll); })(); return;
  }
  if (a.k === 'size' || a.k === 'side') return;
  const id = a.e?.id || a.w || '', now = performance.now(), two = !tool && tap.id === id && now - tap.t < 380 && near(e);
  tap = two ? { t: 0 } : { t: now, id, x: e.clientX, y: e.clientY };
  if (lasso && !a.e && loose(a.w)) { const ds = dotsOf(linkOf(a.w)), had = ds.some(e => group.has(e.id)); ds.forEach(e => had ? group.delete(e.id) : group.add(e.id)); return drawGroup(); }
  if (lasso && !(two && !a.e)) { if (!a.e) return setLasso(false); if (!group.delete(a.e.id)) group.add(a.e.id); return drawGroup(); }
  if (two && (!a.w || loose(a.w))) return menuAt(id, e.clientX, e.clientY);
  // Noch ein Klick auf den ausgewählten Block: genau dort weiterschreiben
  if (a.on && a.k === 'move' && a.e.type === 'text') {
    tap.wrote = id; const go = write = () => { if (write !== go) return; write = null; if (cur && sel === id) edit(id, [e.clientX, e.clientY]); };
    if (e.pointerType === 'mouse') go(); else setTimeout(go, 60); return; // Finger: gleich bei touchend, sonst öffnet das iPhone keine Tastatur
  }
  if (a.e) select(a.e.id);
  else if (a.w && !tool) select(a.w);
  else { if (tool) setTool(null); select(null); }
}
stage.addEventListener('pointerup', up); stage.addEventListener('pointercancel', up);
stage.addEventListener('touchend', e => { if (write) { e.preventDefault(); write(); } }, { passive: false });
stage.addEventListener('mousedown', e => { if (editing && e.target.closest('.edit') && !e.target.closest('.t')) e.preventDefault(); }); // sonst endet das Schreiben
stage.addEventListener('contextmenu', e => { // Rechtsklick auf dem Mac
  if (editing) return; e.preventDefault(); const w = e.target.closest('[data-wire]')?.dataset.wire; if (tool || e.target.closest('button') || (w && !loose(w))) return; menuAt(w || e.target.closest('.el')?.dataset.id, e.clientX, e.clientY);
});

/* Ausschneiden, Kopieren, Einsetzen */
const CLIP = 'mindmap:clip', ctx = $('ctx'); let clip = null, mouse = null, pasteT;
// els mit Lage auf der Fläche, links untereinander, outer: beim Ausschneiden gelöste Verbindungen nach außen
const getClip = () => { if (!clip) try { const c = JSON.parse(localStorage.getItem(CLIP)); clip = c?.el ? { els: [c.el], links: [], outer: c.links, text: c.text, book: c.book } : c; } catch {} return clip; };
// Abbild einer Linie mit zwei freien Enden, wo sie gerade verläuft
function unhook(l) {
  const [x1, y1, x2, y2, cx, cy] = run(l), { p } = dotsOf(l)[0], s = spots.get(p), fs = 17 * linkWeight(el(l.a), el(l.b)), dot = (x, y) => ({ id: Store.id(), p, type: 'dot', fs, x: x - s.x, y: y - s.y }), els = [dot(x1, y1), dot(x2, y2)];
  const c = { ...l, id: Store.id(), a: els[0].id, b: els[1].id }, dx = x2 - x1, dy = y2 - y1; if (cx != null) c.bend = ((cy - (y1 + y2) / 2) * dx - (cx - (x1 + x2) / 2) * dy) / (dx * dx + dy * dy || 1) / 2;
  return { els, links: [c] };
}
const SIGN = { line: '—', arrow: '→', both: '↔' };
function copy(cut) {
  const line = !group.size && loose(sel) && unhook(linkOf(sel)), es = line ? line.els : group.size ? members() : sel && el(sel) ? [el(sel)] : []; if (!es.length) return false;
  if (cut) for (const l of cur.links) if (es.includes(el(l.a)) !== es.includes(el(l.b))) es.push(...dotsOf(l).filter(e => !es.includes(e))); // freie Enden gehen mit
  const links = line ? line.links : cur.links, ids = new Set(es.map(e => e.id));
  clip = structuredClone({ els: es.map(e => { const [x, y] = at(e); return { ...measured(e), x, y }; }), text: es.filter(e => !isDot(e)).map(e => e.text ?? e.char).join('\n') || SIGN[links.find(l => ids.has(l.a))?.kind] || '', book: cur.id,
    links: links.filter(l => ids.has(l.a) && ids.has(l.b)), outer: cut ? cur.links.filter(l => ids.has(l.a) !== ids.has(l.b)) : [] });
  try { localStorage.setItem(CLIP, JSON.stringify(clip)); } catch {}
  navigator.clipboard?.writeText(clip.text).catch(() => {}); // damit es auch in anderen Apps geht
  if (cut) { remove(); setLasso(false); } else toast('Kopiert'); return true;
}
function paste(gx, gy, text) {
  const c = getClip(); if (text == null && !c) return; finishEdit(); setTool(null);
  const p = surface(gx), s = spots.get(p), src = text == null ? c.els : [{ id: '', type: 'text', text, shape: 'rect', fs: startSize(p).fs, x: 0, y: 0 }], r = around(src), ids = new Map(src.map(e => [e.id, Store.id()]));
  const add = src.map(e => ({ ...structuredClone(e), id: ids.get(e.id), p, x: gx - s.x + e.x - r.x - r.w / 2, y: gy - s.y + e.y - r.y - r.h / 2 }));
  cur.els.push(...add); add.forEach(addNode); if (add.length > 1) settleGroup(add, true); else rehome(add[0]);
  if (text == null) cur.links.push(...c.links.map(l => ({ ...l, id: Store.id(), a: ids.get(l.a), b: ids.get(l.b) })));
  // Ausgeschnittenes behält auf derselben Seite seine Verbindungen
  if (text == null && c.book === cur.id) { for (const l of c.outer) { const o = ids.has(l.a) ? l.b : l.a; if (el(o)?.p === add[0].p) cur.links.push({ ...l, id: Store.id(), a: ids.get(l.a) || o, b: ids.get(l.b) || o }); } c.outer = []; try { localStorage.setItem(CLIP, JSON.stringify(c)); } catch {} }
  commit(); drawWires(); const l = lone(add); if (l) select(l.id); else if (add.length > 1) setGroup(add.map(e => e.id)); else select(add[0].id);
}
const lone = els => els.length === 2 && els.every(isDot) && cur.links.find(l => l.a === els[0].id || l.b === els[0].id); // nur eine freie Linie
function pasteHere(text) { // Tastatur: beim Mauszeiger, sonst in die Mitte
  const r = stage.getBoundingClientRect(), m = mouse && mouse[0] > r.left && mouse[0] < r.right && mouse[1] > r.top && mouse[1] < r.bottom ? mouse : [r.left + r.width / 2, r.top + r.height * .4];
  paste(...toWorld(...m), text);
}
function menuAt(id, cx, cy) {
  finishEdit(); if (id && !el(id) && !linkOf(id)) id = null; const many = id && group.has(id); if (!many) { setLasso(false); select(id || null); } const [gx, gy] = toWorld(cx, cy), b = (t, fn, off) => { const x = btn(t, () => { hideCtx(); fn(); }, ''); x.setAttribute('role', 'menuitem'); x.disabled = !!off; ctx.append(x); };
  ctx.replaceChildren();
  if (many) { b('Ausschneiden', () => copy(true)); b('Kopieren', () => copy()); for (const [name, can, t] of [['tint', canDye, 'Farbe'], ['layer', canLayer, 'Ebene'], ['flip', canFlip, 'Spiegeln']]) if (can()) b(t, () => { panel = name; drawBar(); }); b('Löschen', remove); }
  else if (id) { b('Ausschneiden', () => copy(true)); b('Kopieren', () => copy()); b('Einsetzen', () => paste(gx + 30, gy + 40), !getClip()); if (el(id)) b('Bearbeiten', () => edit(id)); for (const [name, can, t] of [['tint', canDye, 'Farbe'], ['layer', canLayer, 'Ebene'], ['flip', canFlip, 'Spiegeln']]) if (can()) b(t, () => { panel = name; drawBar(); }); }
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
  if (page === MAIN) { cancelAnimationFrame(glide); view.x -= dx; view.y -= dy; return place(); }
  if (!wh) { const l = limits(); wh = { l: view.x >= l.x[1] - 1, r: view.x <= l.x[0] + 1, sum: 0, done: false }; }
  if (wh.done) return; cancelAnimationFrame(glide);
  if (Math.abs(dx) > Math.abs(dy)) { const x = view.x; view.x -= dx; bound(); wh.sum += dx - (x - view.x); const d = wh.sum > 0 ? 1 : -1; if (Math.abs(wh.sum) > 60 && (d > 0 ? wh.r : wh.l) && beside(d)) { wh.done = true; return flip(beside(d)); } }
  else { view.y -= dy; bound(); }
  place();
}
stage.addEventListener('wheel', e => {
  e.preventDefault(); const u = e.deltaMode === 1 ? 16 : 1;
  if (e.ctrlKey || e.metaKey) zoomAt(e.clientX, e.clientY, view.k * Math.exp(-clamp(e.deltaY * u, -60, 60) * .01)); else swipe(e.deltaX * u, e.deltaY * u);
  clearTimeout(wheelT); wheelT = setTimeout(() => { wh = null; if (cur) saveView(); }, 160);
}, { passive: false });
let gz = 1; // Trackpad-Zoom in Safari auf dem Mac
for (const t of ['gesturestart', 'gesturechange', 'gestureend']) document.addEventListener(t, e => { e.preventDefault(); if (!cur || isTouch) return; if (t === 'gesturestart') gz = view.k; else zoomAt(e.clientX, e.clientY, gz * e.scale); }, { passive: false });

// Freie Stelle in der Mitte der Ansicht
function vacant() {
  const r = stage.getBoundingClientRect(), s = spots.get(page), all = page === MAIN; let [x, y] = toWorld(r.left + r.width / 2, r.top + r.height * .4); if (!all) { x = s.l + s.w / 2; y = clamp(y, 60, s.h - 60); }
  while (cur.els.some(e => { const [a, b] = at(e); return shown(e) && Math.hypot(a - x, b - y) < 24; }) && (all || y < s.h - 60)) { x += 18; y += 28; } return [x, y];
}
const overStage = e => { const r = stage.getBoundingClientRect(); return e.clientY > r.top && e.clientY < r.bottom && e.clientX > r.left && e.clientX < r.right; };

/* Hauptseite: Elemente der Seiten einfügen, immer als Kopie */
function putIn(els, x, y) { // Gruppe mittig auf x/y, Verbindungen untereinander kommen mit
  els = layered(els); finishEdit(); setTool(null); const r = around(els), ids = new Map(els.map(e => [e.id, Store.id()]));
  const add = els.map(e => ({ ...structuredClone(e), id: ids.get(e.id), p: MAIN, x: e.x - r.x - r.w / 2 + x, y: e.y - r.y - r.h / 2 + y }));
  cur.links.push(...cur.links.filter(l => ids.has(l.a) && ids.has(l.b)).map(l => ({ ...l, id: Store.id(), a: ids.get(l.a), b: ids.get(l.b) })));
  cur.els.push(...add); add.forEach(addNode); commit(); select(add.length === 1 ? add[0].id : lone(add)?.id || null);
}
function putBeside(els) { // ganze Seite angetippt: rechts neben das Vorhandene
  const old = cur.els.filter(e => e.p === MAIN); if (!old.length) putIn(els, 0, 0);
  else { const r = around(old.map(box)), n = around(els); putIn(els, r.x + r.w + 80 + n.w / 2, r.y + r.h / 2); }
  showPage(MAIN, true);
}
// Einzeln angetippt: nebeneinander in Reihen, wo im sichtbaren Bereich Platz ist
function putNext(els) {
  const r = stage.getBoundingClientRect(), pad = 24, [L, T] = toWorld(r.left + 24, r.top + 24), [R, B] = toWorld(r.right - 24, r.bottom - 84), { w, h } = around(els), row = Math.max(h, 100);
  const old = cur.els.filter(x => x.p === MAIN).map(box); let x = L + w / 2, y = T + row / 2, low = 0;
  for (let n = 0; n < 5000; n++) {
    const hit = old.find(o => Math.abs(o.x - x) < (o.mw + w) / 2 + pad && Math.abs(o.y - y) < (o.mh + h) / 2 + pad); if (!hit) break;
    low = low ? Math.min(low, hit.y + hit.mh / 2) : hit.y + hit.mh / 2; x = hit.x + hit.mw / 2 + pad + w / 2 + .5;
    if (x + w / 2 > R) { x = L + w / 2; y = Math.max(y + 10, low + pad + row / 2); low = 0; }
  }
  putIn(els, x, y); if (y + h / 2 > B) showPage(MAIN, true);
}
const measured = e => { const n = nodes.get(e.id); return n ? { ...e, mw: n.offsetWidth, mh: n.offsetHeight } : e; };
function showTray(on) { tray.hidden = !on; if (on) drawTray(); }
function foldTray(shut) { // eingeklappt schwebt nur noch der Knopf
  tray.classList.toggle('shut', shut); const b = $('trayOn'), t = shut ? 'Elemente einfügen' : 'Leiste einklappen'; b.setAttribute('aria-expanded', !shut); b.setAttribute('aria-label', t); b.title = t; refit();
}
$('trayOn').onclick = () => { const shut = !tray.classList.contains('shut'); finishEdit(); foldTray(shut); try { localStorage.setItem('mindmap:tray', shut ? '0' : '1'); } catch {} };
function drawTray() {
  const groups = cur.pages.map((p, i) => [i, p, cur.els.filter(e => e.p === p.id).map(measured).sort((a, b) => a.y - b.y || a.x - b.x)]).filter(g => g[2].length);
  $('chips').replaceChildren(...groups.map(([i, p, els]) => {
    const P = extent(p, els), g = mk('section'), row = mk('div', 'chiprow'), all = mk('button', 'chip whole');
    all.append(paint(sv('svg', { viewBox: `${P.x} 0 ${P.w} ${P.h}` }), layered(els), cur.links), mk('span', '', titleOf(p, i))); all.title = 'Ganze Seite einfügen'; pull(all, els, () => putBeside(els)); g.append(all, row);
    for (const e of els.filter(e => !isDot(e))) { const c = mk('button', 'chip ' + (e.type === 'emoji' ? 'emoji' : e.shape)); c.append(mk('span', '', e.type === 'emoji' ? e.char : e.text || 'Text')); c.firstChild.style.transform = turned(e); if (isBare(e)) c.style.color = penOf(e); else { if (e.rim) c.style.borderColor = rimOf(e); if (e.fill) c.style.background = fillOf(e); } pull(c, [e], () => putNext([e])); row.append(c); }
    for (const l of cur.links) { const ds = els.filter(e => isDot(e) && (e.id === l.a || e.id === l.b)); if (ds.length < 2) continue;
      const c = mk('button', 'chip line'), r = around([...ds, ...peaks(ds, [l])]), m = Math.max(r.w, r.h, 60) * .12 + 12; c.setAttribute('aria-label', 'Freie Linie einfügen'); c.append(paint(sv('svg', { viewBox: `${r.x - m} ${r.y - m} ${r.w + 2 * m} ${r.h + 2 * m}` }), ds, [l])); pull(c, ds, () => putNext(ds)); row.append(c); }
    return g;
  }));
  if (!groups.length) $('chips').append(mk('p', '', 'Auf den Seiten liegt noch nichts.'));
}
function pull(b, els, tapped) { // herausziehen oder antippen; quer dazu scrollt die Leiste (touch-action)
  let s = null, g = null; const end = () => { s = null; g?.remove(); g = null; };
  b.addEventListener('pointerdown', e => { if (e.button) return; s = [e.clientX, e.clientY]; });
  b.addEventListener('pointermove', e => {
    if (!s) return;
    if (!g) {
      if (Math.hypot(e.clientX - s[0], e.clientY - s[1]) < 8) return; b.setPointerCapture(e.pointerId);
      const r = around(els), k = view.k; g = sv('svg', { viewBox: `${r.x - 4} ${r.y - 4} ${r.w + 8} ${r.h + 8}`, width: (r.w + 8) * k, height: (r.h + 8) * k }); g.id = 'ghost'; paint(g, layered(els), cur.links); document.body.append(g);
    }
    g.style.left = e.clientX + 'px'; g.style.top = e.clientY + 'px';
  });
  b.addEventListener('pointerup', e => { const drag = !!g; end(); if (!drag) return; justDragged = true; setTimeout(() => justDragged = false); if (overStage(e)) putIn(els, ...toWorld(e.clientX, e.clientY)); });
  b.addEventListener('pointercancel', end);
  b.onclick = () => { if (!justDragged) tapped(); };
}

/* Leiste: hineinziehen oder antippen */
document.querySelectorAll('[data-tool]').forEach(b => {
  const kind = b.dataset.tool; let s = null, g = null;
  const mid = () => create(kind, ...vacant());
  const end = () => { s = null; g?.remove(); g = null; };
  b.addEventListener('pointerdown', e => { if (e.button) return; e.preventDefault(); s = [e.clientX, e.clientY]; b.setPointerCapture(e.pointerId); });
  b.addEventListener('pointermove', e => {
    if (!s) return;
    if (!g) { if (Math.hypot(e.clientX - s[0], e.clientY - s[1]) < 8) return; finishEdit(); g = mk('div', kind === 'emoji' ? 'emoji' : 'text ' + kind); g.id = 'ghost'; if (kind === 'emoji') { g.textContent = '🙂'; g.style.fontSize = startSize(page).size * view.k + 'px'; } else { const { fs } = startSize(page, kind); g.append(mk('div', 't')); g.style.fontSize = fs + 'px'; g.style.borderWidth = Math.round(2 * weight({ fs })) + 'px'; g.style.scale = view.k; } document.body.append(g); }
    g.style.left = e.clientX + 'px'; g.style.top = e.clientY + 'px';
  });
  b.addEventListener('pointerup', e => { if (!s) return; const drag = !!g; end(); if (!drag) return mid(); if (overStage(e)) create(kind, ...toWorld(e.clientX, e.clientY)); });
  b.addEventListener('pointercancel', end);
  b.addEventListener('click', e => { if (e.detail === 0) mid(); }); // Tastatur
});
document.querySelectorAll('[data-link]').forEach(b => b.onclick = () => setTool(tool === b.dataset.link ? null : b.dataset.link));
$('back').onclick = () => go(Store.get(cur.parent) ? 'f-' + cur.parent : '');
$('title').onclick = () => { finishEdit(); rename(cur); };

addEventListener('keydown', e => {
  if (!cur || dlg.open || naming) return; const cmd = e.metaKey || e.ctrlKey;
  if (!$('over').hidden) { if (e.key === 'Escape') showOver(false); if (!(cmd && e.key.toLowerCase() === 'z')) return; }
  if (e.key === 'Escape') { if (!ctx.hidden) hideCtx(); else if (editing) finishEdit(); else if (lasso) setLasso(false); else if (tool) setTool(null); else select(null); return; }
  if (editing) return;
  if (cmd && e.key.toLowerCase() === 'z') { e.preventDefault(); e.shiftKey ? redo() : undo(); }
  else if (cmd && 'cx'.includes(e.key.toLowerCase())) { if (copy(e.key.toLowerCase() === 'x')) e.preventDefault(); }
  else if (cmd && e.key.toLowerCase() === 'v') { clearTimeout(pasteT); pasteT = setTimeout(() => cur && pasteHere(), 120); } // falls der Browser kein paste-Ereignis schickt
  else if (cmd) return;
  else if (!sel && /^(ArrowLeft|ArrowRight|PageUp|PageDown)$/.test(e.key)) { const t = beside(/Right|Down/.test(e.key) ? 1 : -1); if (t) { e.preventDefault(); flip(t); } }
  else if ((sel || group.size) && (e.key === 'Backspace' || e.key === 'Delete')) { e.preventDefault(); remove(); }
  else if (sel && e.key === 'Enter' && el(sel) && !e.target.closest('button')) { e.preventDefault(); edit(sel); }
  else if (e.key.length === 1 && e.key !== ' ' && !e.altKey && sel && el(sel)?.type === 'text') edit(sel); // einfach lostippen
});

/* ---------- Navigation und Änderungen von außen ---------- */
function go(h) { if (location.hash.slice(1) === h) route(); else location.hash = h; }
function route() {
  const m = /^#([bf])-([a-z0-9]+)$/.exec(location.hash), d = m && Store.get(m[2]);
  closeDlg(); closeBoard(); bin = location.hash === '#trash'; picked = null;
  if (d?.kind === 'book') { here = Store.get(d.parent) ? d.parent : ''; return openBoard(d); }
  here = d?.kind === 'folder' ? d.id : ''; $('q').value = ''; drawFinder();
}
addEventListener('hashchange', route);
const flush = () => { if (cur) { $('pageName')?.blur(); finishEdit(); saveView(); } };
addEventListener('pagehide', flush); document.addEventListener('visibilitychange', () => document.hidden && flush());
let redrawT;
Store.onChange(d => {
  if (!d) return toast('Speichern nicht möglich. Bitte Sicherung kopieren.');
  if (!cur) { clearTimeout(redrawT); redrawT = setTimeout(function again() { if (cur) return; if (lifted) redrawT = setTimeout(again, 300); else drawFinder(); }, 50); return; }
  if (d.id !== cur.id) return;
  if (d.deleted) { editing = null; return go(''); }
  stale = true; settle();
});
// Fassung von außen erst zeigen, wenn keine eigene Eingabe läuft
function settle() {
  if (!stale || !cur || editing || act || sliding) return; stale = false; const d = Store.get(cur.id); if (!d) return;
  cur = join(d); undoS = []; redoS = []; last = snap(); const was = page, s0 = spots.get(page); layout(); const s1 = spots.get(page); $('title').textContent = cur.name;
  if (!el(sel) && !cur.links.some(l => l.id === sel)) sel = null; const s = sel; draw(); if (s) select(s); if (was !== page || s0?.k !== s1.k || s0?.x !== s1.x) showPage(page);
}

if (Store.empty()) {
  const t = (id, p, text, shape, x, y) => ({ id, p, type: 'text', text, shape, x, y });
  Store.merge({ updated: 1, id: 'beispiel', kind: 'book', name: 'Beispiel: Der kleine Prinz', parent: '', pages: [{ id: 'p1', land: true }, { id: 'p2', land: true }],
    links: [{ id: 'l1', a: 'a', b: 'b', kind: 'arrow' }, { id: 'l2', a: 'a', b: 'c', kind: 'both' }, { id: 'l3', a: 'a', b: 'd', kind: 'line' }, { id: 'l4', a: 'c', b: 'e', kind: 'arrow' }, { id: 'l5', a: 'f', b: 'g', kind: 'arrow' }], // alt, damit es nie eine echte Fassung verdrängt
    els: [t('a', 'p1', 'Der kleine Prinz', 'oval', 390, 270), t('b', 'p1', 'Die Rose: Verantwortung für das, was man liebt', 'rect', 190, 440), t('c', 'p1', 'Der Fuchs: zähmen heißt, sich vertraut machen', 'rect', 600, 120), { id: 'd', p: 'p1', type: 'emoji', char: '🌹', size: 72, x: 170, y: 130 }, t('e', 'p1', 'Man sieht nur mit dem Herzen gut', 'oval', 610, 420),
      t('f', 'p2', 'Was nehme ich mit?', 'oval', 220, 280), t('g', 'p2', 'Mir mehr Zeit für Freunde nehmen', 'rect', 560, 280)] });
}
{ const on = k => { try { return localStorage.getItem(k) !== '0'; } catch { return true; } }; showTabs(on('mindmap:tabs')); foldTray(!on('mindmap:tray')); }
route(); drawSync(); Sync.run();
if ('serviceWorker' in navigator && location.protocol === 'https:' && window.top === window) navigator.serviceWorker.register('sw.js').catch(() => {});
}
