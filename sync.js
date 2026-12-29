'use strict';
/* Abgleich über ein geheimes Gist im eigenen GitHub-Konto, wie bei Frosty.
   Ablauf: lesen, Dokument für Dokument zusammenführen, nur bei Neuem zurückschreiben.
   Haben zwei Geräte je einen eigenen Speicher angelegt, nehmen alle den ältesten und holen den Inhalt der anderen dazu.
   Gelöscht wird auf GitHub nie etwas. */
const Sync = (() => {
  const KEY = 'mindmap:sync', FROSTY = 'frostspur-sync', FILE = 'mindmap.json', API = 'https://api.github.com';
  const read = k => { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch { return null; } };
  let cfg = read(KEY), busy = false, again = false, timer, state = cfg ? 'wait' : 'off', msg = '', subs = [], account = '', last = 0, look = true; // look: beim nächsten Mal nach weiteren Speichern sehen
  const set = (s, m = '') => { state = s; msg = m; subs.forEach(f => f()); };
  const keep = () => { try { cfg ? localStorage.setItem(KEY, JSON.stringify(cfg)) : localStorage.removeItem(KEY); } catch {} };
  const err = (kind, m) => Object.assign(new Error(m), { kind });

  // Legt das iPhone die App schlafen, kommt manche Antwort nie. Ohne Frist hinge der Abgleich dann für immer
  const patience = () => AbortSignal.timeout(20000);
  async function gh(path, method = 'GET', body) {
    let r;
    try { r = await fetch(API + path, { method, cache: 'no-store', headers: { Accept: 'application/vnd.github+json', Authorization: 'Bearer ' + cfg.token }, body: body && JSON.stringify(body), signal: patience() }); }
    catch { throw err('offline', 'Offline. Änderungen werden später abgeglichen.'); }
    if (r.status === 401) throw err('auth', 'GitHub kennt diesen Token nicht. Vielleicht ist er abgelaufen.');
    if (r.status === 404) throw err('missing', 'Speicher nicht gefunden. Hat der Token das Recht „gist“?');
    if (r.status === 403 || r.status === 429) throw err('limit', 'GitHub lehnt die Anfrage ab. Hat der Token das Recht „gist“?');
    if (!r.ok) throw err('server', 'GitHub antwortet mit Fehler ' + r.status + '.');
    try { return await r.json(); } catch { throw err('offline', 'Offline. Änderungen werden später abgeglichen.'); }
  }
  const content = () => JSON.stringify({ app: 'mindmap', v: 1, docs: Store.raw() });
  async function textOf(g) {
    const f = g.files?.[FILE]; if (!f?.truncated) return f?.content;
    try { return await (await fetch(f.raw_url, { cache: 'no-store', signal: patience() })).text(); } catch { throw err('offline', 'Offline. Änderungen werden später abgeglichen.'); }
  }
  const parse = text => { const { docs } = JSON.parse(text); if (!Array.isArray(docs)) throw 0; return docs; };
  // Liefert den gemeinsamen Speicher und die ids weiterer, falls es mehrere gibt
  async function gist() {
    let ids = cfg.gist ? [cfg.gist] : [];
    if (look || !cfg.gist) {
      const hits = []; for (let p = 1; ; p++) { const l = await gh('/gists?per_page=100&page=' + p); hits.push(...l.filter(g => g.files?.[FILE])); if (l.length < 100) break; }
      hits.sort((a, b) => String(a.created_at).localeCompare(String(b.created_at)) || String(a.id).localeCompare(String(b.id)));
      ids = [...new Set([...hits.map(g => g.id), ...ids])]; // der eigene kann in der Liste noch fehlen
    }
    let g; while (!g && ids.length) try { g = await gh('/gists/' + ids[0]); ids.shift(); } catch (e) { if (e.kind !== 'missing') throw e; ids.shift(); }
    if (!g && !look) { look = true; return gist(); }
    g ||= await gh('/gists', 'POST', { description: 'Mindmap-Daten', public: false, files: { [FILE]: { content: content() } } });
    cfg.gist = g.id; keep(); return [g, ids];
  }
  const count = () => Store.all().filter(d => d.kind === 'book').length;
  async function run() {
    if (!cfg) return; if (busy) { again = true; return; }
    busy = true; again = false; clearTimeout(timer); const mine = cfg; if (state !== 'ok') set('wait');
    try {
      const [g, more] = await gist(), text = await textOf(g);
      if (cfg !== mine) return;
      let docs = [];
      if (text?.trim()) try { docs = parse(text); } catch { throw err('data', 'Der Speicher auf GitHub ist nicht lesbar. Es wurde nichts überschrieben.'); }
      docs.forEach(d => Store.merge(d));
      for (const id of more) { // weitere Speicher nur lesen; ein unlesbarer hält nichts auf
        let t; try { t = await textOf(await gh('/gists/' + id)); } catch (e) { if (e.kind !== 'missing') throw e; } if (cfg !== mine) return;
        try { parse(t).forEach(d => Store.merge(d)); } catch {}
      }
      look = false; account = g.owner?.login || '';
      const there = new Map(docs.map(d => [d?.id, +d?.updated || 0])), open = () => Store.raw().some(d => d.updated > (there.get(d.id) ?? -1));
      if (open()) { const all = Store.raw().map(d => [d.id, d.updated]); await gh('/gists/' + cfg.gist, 'PATCH', { files: { [FILE]: { content: content() } } }); all.forEach(([id, u]) => there.set(id, u)); }
      if (cfg !== mine) return; last = Date.now(); if (open()) { again = true; set('wait'); } else set('ok'); // währenddessen Geändertes ist noch offen
    } catch (e) { if (cfg === mine) set(e.kind === 'offline' ? 'offline' : 'bad', e.message); }
    finally { busy = false; if (again || cfg !== mine) later(); }
  }
  const later = () => { if (cfg) { clearTimeout(timer); timer = setTimeout(run, 1500); } };

  Store.onSave(() => { later(); if (state === 'ok') set('wait'); });
  addEventListener('online', run);
  document.addEventListener('visibilitychange', run); // beim Verlassen sichern, beim Zurückkommen laden
  addEventListener('pageshow', e => e.persisted && run());
  addEventListener('focus', () => { if (Date.now() - last > 5000) run(); }); // zwei Fenster nebeneinander auf dem Mac
  setInterval(() => { if (!document.hidden) run(); }, 45000);
  return {
    run, available: window.top === window,
    state: () => ({ state, msg, account, last, books: count() }), on: () => !!cfg, onState: f => subs.push(f),
    frosty: () => { const t = read(FROSTY)?.token; return typeof t === 'string' ? t : ''; }, // gleiche Adresse, gleicher Browser
    connect(token) { cfg = { token, gist: null }; look = true; account = ''; last = 0; keep(); set('wait'); return run(); },
    check() { look = true; return run(); }, // auf Knopfdruck gründlich
    disconnect() { cfg = null; keep(); clearTimeout(timer); set('off'); }
  };
})();
