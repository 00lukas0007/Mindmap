'use strict';
/* Speicher. Jeder Ordner und jedes Notizbuch ist ein eigenes Dokument:
   {id, kind:'folder'|'book', name, parent, updated, deleted?, pin?, pages?, els?, links?, main?, free?, tint?, bare?, wires?, flips?}
   pages: [{id, land, ext?, name?}], els liegen mit p auf einer Seite, x/y zählen ab deren linker oberer Ecke.
   main: {els, links} ist die Hauptseite ohne Rand, ihre Elemente tragen p = MAIN.
   free: {dots, links} sind Linien mit mindestens einem freien Ende. Ein dot ist so ein Ende: {id, p, x, y, fs}.
   Sie liegen getrennt, weil ältere Versionen links ohne zwei Elemente wegwerfen.
   tint: {Element-id: {rim?, fill?}} sind die Farben von Rand und Feld, aus demselben Grund getrennt.
   bare: ids der Textblöcke ohne Rahmen. In els stehen sie als rect, ältere Versionen zeigen sie dann mit Rahmen.
   wires: {Linien-id: {bend?, rim?}} für Bögen und Farben. bend: So weit liegt die Mitte neben der geraden Linie, gemessen an deren Länge; das Vorzeichen ist die Seite.
   flips: {Emoji-id: 1 | 2 | 3} für gespiegelte Emojis. 1 = links und rechts vertauscht, 2 = oben und unten, 3 = beides.
   Die App kennt nur Store. sync.js hängt sich mit onSave, raw und merge ein
   und lässt sich so gegen einen anderen Dienst tauschen.
   Bei zwei Fassungen gewinnt die neuere (updated); Gelöschtes bleibt als Marke erhalten.
   Papierkorb: deleted mit Inhalt. Endgültig gelöscht: deleted ohne Inhalt und parent = GONE; das Feld parent
   behalten auch ältere Versionen beim Abgleich, ein neues Feld würden sie wegwerfen. */
// ext: wie oft die Seite um ein Viertel ihrer ursprünglichen Höhe verlängert wurde
const Paper = p => { const [w, h] = p.land ? [792, 560] : [560, 792]; return { w, h: h * (1 + (p.ext || 0) / 4), base: h }; };
const GONE = 'gone'; // kürzer als jede echte id
const MAIN = '*'; // keine gültige id, kann also nie mit einer Seite zusammenfallen
const Store = (() => {
  const PRE = 'mindmap:doc:', docs = new Map(), subs = [];
  let saved = () => {}, failed = false;

  const str = (v, n) => String(v ?? '').slice(0, n);
  const num = v => Number.isFinite(+v) ? +v : 0;
  const okId = v => typeof v === 'string' && /^[a-z0-9]{1,40}$/.test(v);

  const cleanEls = (list, spot) => (Array.isArray(list) ? list : []).filter(e => e && okId(e.id)).map(e => {
    const x = { id: e.id, p: spot(e), type: e.type === 'emoji' ? 'emoji' : 'text', x: num(e.x), y: num(e.y), mw: num(e.mw), mh: num(e.mh) };
    if (x.type === 'emoji') { x.char = str(e.char, 40) || '🙂'; x.size = Math.min(600, Math.max(24, num(e.size) || 56)); }
    else { x.text = str(e.text, 20000); x.shape = e.shape === 'oval' ? 'oval' : 'rect'; if (e.fs) x.fs = Math.min(200, Math.max(8, num(e.fs))); if (e.w) x.w = Math.max(24, num(e.w)); if (e.w && e.h) x.h = Math.max(16, num(e.h)); }
    return x;
  });
  function cleanLinks(list, els) {
    const ids = new Set(els.map(e => e.id));
    return (Array.isArray(list) ? list : []).filter(l => l && okId(l.id) && ids.has(l.a) && ids.has(l.b) && l.a !== l.b)
      .map(l => ({ id: l.id, a: l.a, b: l.b, kind: ['line', 'arrow', 'both'].includes(l.kind) ? l.kind : 'line' }));
  }

  function cleanFree(f, o) {
    const on = new Map([...o.els.map(e => [e.id, false]), ...o.main.els.map(e => [e.id, true])]), pages = new Set(o.pages.map(p => p.id));
    const dots = (Array.isArray(f?.dots) ? f.dots : []).filter(d => d && okId(d.id) && !on.has(d.id) && (d.p === MAIN || pages.has(d.p))).map(d => ({ id: d.id, p: d.p, x: num(d.x), y: num(d.y), fs: Math.min(200, Math.max(8, num(d.fs) || 17)) }));
    const free = new Set(dots.map(d => d.id)); dots.forEach(d => on.set(d.id, d.p === MAIN));
    const links = cleanLinks(f?.links, [...on.keys()].map(id => ({ id }))).filter(l => (free.has(l.a) || free.has(l.b)) && on.get(l.a) === on.get(l.b));
    const used = new Set(links.flatMap(l => [l.a, l.b])); return { dots: dots.filter(d => used.has(d.id)), links };
  }

  const okColor = v => typeof v === 'string' && /^[a-z]{1,12}$/.test(v);
  function cleanTint(t, o) {
    const out = {}, ok = okColor;
    for (const { id, type } of [...o.els, ...o.main.els]) { const c = type === 'text' && t && Object.hasOwn(t, id) && t[id]; if (c && (ok(c.rim) || ok(c.fill))) out[id] = { ...(ok(c.rim) && { rim: c.rim }), ...(ok(c.fill) && { fill: c.fill }) }; }
    return out;
  }

  const cleanBare = (b, o) => { const had = new Set(Array.isArray(b) ? b : []); return [...o.els, ...o.main.els].filter(e => e.type === 'text' && e.shape === 'rect' && had.has(e.id)).map(e => e.id); };

  function cleanWires(w, o) {
    const out = {};
    for (const { id } of [...o.links, ...o.main.links, ...o.free.links]) {
      const v = w && Object.hasOwn(w, id) && w[id] || {}, bend = typeof v.bend === 'number' && Number.isFinite(v.bend) ? Math.min(1.5, Math.max(-1.5, v.bend)) : 0, rim = okColor(v.rim);
      if (bend || rim) out[id] = { ...(bend && { bend }), ...(rim && { rim: v.rim }) };
    }
    return out;
  }

  function cleanFlips(f, o) {
    const out = {}; for (const { id, type } of [...o.els, ...o.main.els]) if (type === 'emoji' && f && Object.hasOwn(f, id) && [1, 2, 3].includes(f[id])) out[id] = f[id];
    return out;
  }

  // Fremde Daten (Sicherung, Sync) nie ungeprüft übernehmen
  function clean(d) {
    if (!d || !okId(d.id) || !['folder', 'book', 'board'].includes(d.kind)) return null;
    const o = { id: d.id, kind: d.kind === 'folder' ? 'folder' : 'book', name: str(d.name, 120) || 'Ohne Namen', parent: okId(d.parent) ? d.parent : '', updated: num(d.updated) };
    if (d.deleted) o.deleted = true;
    if (typeof d.pin === 'boolean') o.pin = d.pin;
    if (o.kind === 'book') {
      const list = Array.isArray(d.pages) ? d.pages : [], had = new Set();
      o.pages = list.filter(p => p && okId(p.id) && !had.has(p.id) && had.add(p.id)).map(p => ({ id: p.id, land: !!p.land, ext: Math.min(80, Math.max(0, Math.round(num(p.ext)))), ...(str(p.name, 60).trim() && { name: str(p.name, 60).trim() }) }));
      if (!o.pages.length) o.pages = [{ id: 'p1', land: true }];
      o.els = cleanEls(d.els, e => had.has(e.p) ? e.p : o.pages[0].id);
      if (!list.length && o.els.length) fromBoard(o);
      o.links = cleanLinks(d.links, o.els);
      const ids = new Set(o.els.map(e => e.id)), els = cleanEls(d.main?.els, () => MAIN).filter(e => !ids.has(e.id));
      o.main = { els, links: cleanLinks(d.main?.links, els) };
      o.free = cleanFree(d.free, o); o.tint = cleanTint(d.tint, o); o.bare = cleanBare(d.bare, o); o.wires = cleanWires(d.wires, o); o.flips = cleanFlips(d.flips, o);
    }
    return o;
  }
  // Whiteboards der ersten Version hatten keine Seiten: alles auf ein Blatt schieben
  function fromBoard(o) {
    const xs = o.els.map(e => e.x), ys = o.els.map(e => e.y), a = Math.min(...xs), b = Math.max(...xs), c = Math.min(...ys), d = Math.max(...ys);
    o.pages[0].land = b - a > d - c; const { w, h } = Paper(o.pages[0]), k = Math.min(1, (w - 220) / (b - a || 1), (h - 120) / (d - c || 1));
    for (const e of o.els) { e.x = w / 2 + (e.x - (a + b) / 2) * k; e.y = h / 2 + (e.y - (c + d) / 2) * k; }
  }
  function persist(d) {
    try { localStorage.setItem(PRE + d.id, JSON.stringify(d)); failed = false; }
    catch { if (!failed) { failed = true; subs.forEach(f => f(null)); } }
  }
  function merge(raw, keep = true) {
    const d = clean(raw), old = d && docs.get(d.id);
    // Ältere Versionen kennen pin, free, tint, bare, wires und flips nicht und lassen sie weg: eigene behalten und neu verteilen
    const known = d && old && d.parent !== GONE, unpinned = known && old.pin && raw.pin === undefined, unfree = known && d.kind === 'book' && old.free?.links.length > 0 && raw.free === undefined,
      untint = known && d.kind === 'book' && Object.keys(old.tint || {}).length > 0 && raw.tint === undefined,
      unbare = known && d.kind === 'book' && old.bare?.length > 0 && raw.bare === undefined,
      unwired = known && d.kind === 'book' && Object.keys(old.wires || {}).length > 0 && raw.wires === undefined,
      unflipped = known && d.kind === 'book' && Object.keys(old.flips || {}).length > 0 && raw.flips === undefined, own = unpinned || unfree || untint || unbare || unwired || unflipped;
    if (own && old.updated === d.updated) { old.updated++; persist(old); }
    if (!d || (old && old.updated >= d.updated)) return false;
    if (unpinned) d.pin = true;
    if (own) d.updated++;
    // Eine App-Fassung ohne Hauptseite hat sie beim Speichern weggelassen: eigene behalten und neu verteilen
    const lost = d.kind === 'book' && !raw.main && old?.main?.els.length;
    if (lost) { d.main = old.main; d.updated++; }
    if (unfree) d.free = cleanFree(old.free, d);
    if (untint) d.tint = cleanTint(old.tint, d);
    if (unbare) d.bare = cleanBare(old.bare, d);
    if (unwired) d.wires = cleanWires(old.wires, d);
    if (unflipped) d.flips = cleanFlips(old.flips, d);
    docs.set(d.id, d);
    if (keep || lost || own) persist(d);
    subs.forEach(f => f(d));
    return true;
  }

  try {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (!k.startsWith(PRE)) continue;
      try { const d = clean(JSON.parse(localStorage.getItem(k))); if (d) docs.set(d.id, d); } catch {}
    }
  } catch {}
  addEventListener('storage', e => { // zweites Fenster im selben Browser
    if (e.key?.startsWith(PRE) && e.newValue) try { merge(JSON.parse(e.newValue), false); } catch {}
  });

  return {
    id: () => Array.from(crypto.getRandomValues(new Uint8Array(10)), b => (b % 36).toString(36)).join(''),
    empty: () => !docs.size,
    get: id => { const d = docs.get(id); return d && !d.deleted ? d : null; },
    all: () => [...docs.values()].filter(d => !d.deleted),
    trash: () => [...docs.values()].filter(d => d.deleted && d.parent !== GONE),
    save(d) {
      if (d.kind === 'book') { d.main ||= { els: [], links: [] }; d.free ||= { dots: [], links: [] }; d.tint ||= {}; d.bare ||= []; d.wires ||= {}; } // fehlt neuen Notizbüchern noch
      d.updated = Math.max(Date.now(), (docs.get(d.id)?.updated || 0) + 1);
      docs.set(d.id, d); persist(d); saved();
    },
    purge(d) { this.save({ id: d.id, kind: d.kind, name: '', parent: GONE, deleted: true, ...(d.kind === 'book' && { pages: [{ id: 'p1', land: true }], els: [], links: [] }) }); },
    merge, raw: () => [...docs.values()], onSave: f => { saved = f; },
    onChange: f => subs.push(f),
    dump: () => JSON.stringify({ app: 'mindmap', v: 1, docs: [...docs.values()].filter(d => !d.deleted) }),
    load(text) {
      const j = JSON.parse(text);
      if (j?.app !== 'mindmap' || !Array.isArray(j.docs)) throw new Error('format');
      let n = 0;
      for (const d of j.docs) {
        // Hier Gelöschtes darf eine Sicherung zurückholen
        if (d && docs.get(d.id)?.deleted) d.updated = docs.get(d.id).updated + 1;
        if (merge(d)) n++;
      }
      if (n) saved();
      return n;
    }
  };
})();
