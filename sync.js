'use strict';
/* Abgleich über ein geheimes Gist im eigenen GitHub-Konto, wie bei Frosty.
   Ablauf: lesen, Dokument für Dokument zusammenführen, nur bei Neuem zurückschreiben. */
const Sync = (() => {
  const KEY = 'mindmap:sync', FROSTY = 'frostspur-sync', FILE = 'mindmap.json', API = 'https://api.github.com';
  const read = k => { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch { return null; } };
  let cfg = read(KEY), busy = false, again = false, timer, state = cfg ? 'wait' : 'off', msg = '', subs = [];
  const set = (s, m = '') => { state = s; msg = m; subs.forEach(f => f()); };
  const keep = () => { try { cfg ? localStorage.setItem(KEY, JSON.stringify(cfg)) : localStorage.removeItem(KEY); } catch {} };
  const err = (kind, m) => Object.assign(new Error(m), { kind });

  async function gh(path, method = 'GET', body) {
    let r;
    try { r = await fetch(API + path, { method, cache: 'no-store', headers: { Accept: 'application/vnd.github+json', Authorization: 'Bearer ' + cfg.token }, body: body && JSON.stringify(body) }); }
    catch { throw err('offline', 'Offline. Änderungen werden später abgeglichen.'); }
    if (r.status === 401) throw err('auth', 'GitHub kennt diesen Token nicht. Vielleicht ist er abgelaufen.');
    if (r.status === 404) throw err('missing', 'Speicher nicht gefunden. Hat der Token das Recht „gist“?');
    if (r.status === 403 || r.status === 429) throw err('limit', 'GitHub lehnt die Anfrage ab. Hat der Token das Recht „gist“?');
    if (!r.ok) throw err('server', 'GitHub antwortet mit Fehler ' + r.status + '.');
    return r.json();
  }
  const content = () => JSON.stringify({ app: 'mindmap', v: 1, docs: Store.raw() });
  async function gist() {
    if (cfg.gist) try { return await gh('/gists/' + cfg.gist); } catch (e) { if (e.kind !== 'missing') throw e; cfg.gist = null; }
    let hit;
    for (let p = 1; !hit; p++) { const l = await gh('/gists?per_page=100&page=' + p); hit = l.find(g => g.files?.[FILE]); if (l.length < 100) break; }
    const g = hit ? await gh('/gists/' + hit.id) : await gh('/gists', 'POST', { description: 'Mindmap-Daten', public: false, files: { [FILE]: { content: content() } } });
    cfg.gist = g.id; keep(); return g;
  }
  async function run() {
    if (!cfg) return; if (busy) { again = true; return; }
    busy = true; again = false; clearTimeout(timer); const mine = cfg; if (state !== 'ok') set('wait');
    try {
      const f = (await gist()).files?.[FILE]; let text = f?.content;
      if (f?.truncated) try { text = await (await fetch(f.raw_url, { cache: 'no-store' })).text(); } catch { throw err('offline', 'Offline. Änderungen werden später abgeglichen.'); }
      if (cfg !== mine) return;
      let docs = [];
      if (text?.trim()) try { docs = JSON.parse(text).docs; if (!Array.isArray(docs)) throw 0; } catch { throw err('data', 'Der Speicher auf GitHub ist nicht lesbar. Es wurde nichts überschrieben.'); }
      docs.forEach(d => Store.merge(d));
      const there = new Map(docs.map(d => [d?.id, +d?.updated || 0]));
      if (Store.raw().some(d => d.updated > (there.get(d.id) ?? -1))) await gh('/gists/' + cfg.gist, 'PATCH', { files: { [FILE]: { content: content() } } });
      if (cfg === mine) set('ok');
    } catch (e) { if (cfg === mine) set(e.kind === 'offline' ? 'offline' : 'bad', e.message); }
    finally { busy = false; if (again) later(); }
  }
  const later = () => { if (cfg) { clearTimeout(timer); timer = setTimeout(run, 1500); } };

  Store.onSave(later);
  addEventListener('online', run);
  document.addEventListener('visibilitychange', run); // beim Verlassen sichern, beim Zurückkommen laden
  setInterval(() => { if (!document.hidden && navigator.onLine) run(); }, 45000);
  return {
    run, available: window.top === window,
    state: () => ({ state, msg }), on: () => !!cfg, onState: f => subs.push(f),
    frosty: () => { const t = read(FROSTY)?.token; return typeof t === 'string' ? t : ''; }, // gleiche Adresse, gleicher Browser
    connect(token) { cfg = { token, gist: null }; keep(); set('wait'); return run(); },
    disconnect() { cfg = null; keep(); clearTimeout(timer); set('off'); }
  };
})();
