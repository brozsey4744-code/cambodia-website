/* ==========================================================================
   Explore Cambodia – site data layer (used by every page, including admin)

   Load order: script.js → provinces.js → overrides.js
   - Reads the PUBLISHED file  data/site-data.json  (what every visitor sees)
   - Reads the admin's local DRAFT from IndexedDB   (only on the admin's browser)
   - Applies it on top of the built-in defaults: provinces, lists, texts, site
     settings and replacement images.
   - Exposes window.EC_STORE for the admin panel and window.EC_READY (a promise
     script.js waits for before rendering).
   ========================================================================== */
(function (global) {
  'use strict';
  var E = global.EC, D = global.EC_DATA;
  if (!E || !D) return;

  var FORMAT = 'explore-cambodia-site-data';
  var LISTS = ['DESTINATIONS', 'FOOD', 'CULTURE', 'NEWS', 'GALLERY', 'TIMELINE', 'FAQ', 'QUICK_FACTS'];
  var PLACEHOLDER = 'assets/images/pattern.svg';
  var IMG = {};                       // image key (original path) -> data URL / https URL
  var IS_ADMIN = document.body && document.body.getAttribute('data-page') === 'admin';

  var clone = function (v) { return JSON.parse(JSON.stringify(v)); };
  var same = function (a, b) { return JSON.stringify(a) === JSON.stringify(b); };

  /* ── Defaults snapshot (before anything is applied) ─────────────────── */
  var DEF = { provinces: {}, lists: {}, texts: {}, site: clone(E.SITE) };
  D.PROVINCES.forEach(function (p) { DEF.provinces[p.id] = clone(p); });
  LISTS.forEach(function (n) { DEF.lists[n] = clone(D[n]); });
  Object.keys(E.I18N.km).forEach(function (k) { DEF.texts[k] = [E.I18N.km[k], E.I18N.en[k]]; });

  /* ── Validators: return an error string, or null when the value is fine ─ */
  var isStr = function (s, max) { return typeof s === 'string' && s.trim().length > 0 && s.length <= (max || 2000); };
  var isPair = function (p, max) { return Array.isArray(p) && p.length === 2 && isStr(p[0], max) && isStr(p[1], max); };
  var isNum = function (n) { return typeof n === 'number' && isFinite(n); };
  var SLUG = /^[a-z0-9][a-z0-9-]{0,59}$/;
  var ICON = /^bi-[a-z0-9-]{1,40}$/;
  var CUSTOM = /^assets\/images\/custom\/custom-[a-z0-9-]{1,60}$/;
  var CATS = ['temple', 'nature', 'beach', 'city'];

  function pairList(list, min, max) {
    if (!Array.isArray(list) || list.length < min || list.length > max) return 'list';
    for (var i = 0; i < list.length; i++) if (!isPair(list[i], 200)) return 'list item ' + (i + 1);
    return null;
  }
  var V = {
    provinces: function (p) {
      if (!p || typeof p !== 'object') return 'object';
      if (!DEF.provinces[p.id]) return 'id';
      if (!isStr(p.km, 200) || !isStr(p.en, 200)) return 'name';
      if (p.kind !== 'capital' && p.kind !== 'province') return 'type';
      if (!D.REGIONS[p.region]) return 'region';
      if (!Array.isArray(p.types) || !p.types.length || p.types.some(function (t) { return !D.TYPES[t]; })) return 'categories';
      if (!isNum(p.lat) || p.lat < -90 || p.lat > 90 || !isNum(p.lng) || p.lng < -180 || p.lng > 180) return 'coordinates';
      if (!isNum(p.pop) || p.pop <= 0 || !isNum(p.area) || p.area <= 0) return 'population/area';
      if (!isPair(p.cap, 200)) return 'seat';
      if (!isPair(p.desc, 3000)) return 'description';
      if (!isPair(p.history, 3000)) return 'history';
      if (!isPair(p.geo, 3000)) return 'geography';
      if (!isPair(p.culture, 3000)) return 'culture';
      return pairList(p.attractions, 1, 12) ? 'attractions' : (pairList(p.food, 0, 12) ? 'food' : null);
    },
    DESTINATIONS: function (d) {
      if (!d || !SLUG.test(d.id || '')) return 'id';
      if (!DEF.provinces[d.prov]) return 'province';
      if (typeof d.img !== 'string' || !SLUG.test(d.img)) return 'image';
      if (CATS.indexOf(d.cat) < 0) return 'category';
      if (d.imgKey !== undefined && !CUSTOM.test(d.imgKey)) return 'image key';
      return isPair(d.name, 120) && isPair(d.desc, 800) ? null : 'text';
    },
    FOOD: function (d) {
      if (!d || !SLUG.test(d.id || '') || !SLUG.test(d.img || '')) return 'id';
      return isPair(d.name, 120) && isPair(d.desc, 800) ? null : 'text';
    },
    CULTURE: function (d) {
      if (!d || !SLUG.test(d.id || '') || !SLUG.test(d.img || '')) return 'id';
      if (!ICON.test(d.icon || '')) return 'icon';
      return isPair(d.name, 120) && isPair(d.desc, 800) ? null : 'text';
    },
    NEWS: function (d) {
      if (!d || !SLUG.test(d.id || '') || !SLUG.test(d.img || '')) return 'id';
      if (!isNum(d.min) || d.min < 1 || d.min > 60) return 'minutes';
      return isPair(d.tag, 80) && isPair(d.title, 200) && isPair(d.desc, 500) && isPair(d.body, 8000) ? null : 'text';
    },
    GALLERY: function (d) {
      if (!d || !SLUG.test(d.src || '')) return 'image';
      if (d.imgKey !== undefined && !CUSTOM.test(d.imgKey)) return 'image key';
      return isPair(d.cap, 160) ? null : 'caption';
    },
    TIMELINE: function (d) { return d && isPair(d.year, 60) && isPair(d.t, 160) && isPair(d.d, 800) ? null : 'text'; },
    FAQ: function (d) { return d && isPair(d.q, 300) && isPair(d.a, 2000) ? null : 'text'; },
    QUICK_FACTS: function (d) { return d && ICON.test(d.icon || '') && isPair(d.k, 80) && isPair(d.v, 160) ? null : 'text'; },
    text: function (p) { return isPair(p, 1500) ? null : 'text'; },
    site: function (k, v) {
      if (typeof v !== 'string' || v.length > 300) return 'value';
      if (k === 'email') return /^[^\s@<>"']+@[^\s@<>"']+\.[^\s@<>"']{2,}$/.test(v) ? null : 'email';
      if (k === 'phone') return /^\+?[0-9\s\-().]{6,24}$/.test(v) ? null : 'phone';
      if (k in DEF.site) return /^https?:\/\/[^\s"'<>]{3,280}$/.test(v) ? null : 'url';
      return 'key';
    },
    imageKey: function (k) { return typeof k === 'string' && k.length < 200 && /^assets\/images\/[A-Za-z0-9_\-\/.]+$/.test(k) && k.indexOf('..') < 0; },
    imageValue: function (v) {
      return typeof v === 'string' && (/^data:image\/(png|jpeg|webp|gif|avif|svg\+xml);base64,/.test(v.slice(0, 40)) || /^https?:\/\/[^\s"'<>]{4,500}$/.test(v));
    }
  };

  /* ── Apply a package onto the live data (in place) ───────────────────── */
  function restoreDefaults() {
    D.PROVINCES.forEach(function (p) {
      var d = DEF.provinces[p.id];
      Object.keys(p).forEach(function (k) { if (!(k in d)) delete p[k]; });
      Object.keys(d).forEach(function (k) { p[k] = clone(d[k]); });
    });
    LISTS.forEach(function (n) { D[n].splice(0, D[n].length); clone(DEF.lists[n]).forEach(function (x) { D[n].push(x); }); });
    Object.keys(DEF.texts).forEach(function (k) { E.I18N.km[k] = DEF.texts[k][0]; E.I18N.en[k] = DEF.texts[k][1]; });
    Object.keys(DEF.site).forEach(function (k) { E.SITE[k] = DEF.site[k]; });
    Object.keys(IMG).forEach(function (k) { delete IMG[k]; });
  }

  function apply(pkg) {
    var rep = { skipped: 0, applied: 0 };
    var data = pkg.data || {}, pv = data.provinces || {}, ls = data.lists || {};
    Object.keys(pv).forEach(function (id) {
      var t = D.byId(id);
      if (!t || V.provinces(pv[id])) { rep.skipped++; return; }
      Object.keys(DEF.provinces[id]).forEach(function (k) { if (k !== 'id') t[k] = clone(pv[id][k]); });
      rep.applied++;
    });
    LISTS.forEach(function (n) {
      if (!Array.isArray(ls[n])) return;
      var seen = {}, items = [];
      ls[n].slice(0, 60).forEach(function (it) {
        if (V[n](it)) { rep.skipped++; return; }
        if (it.id) { if (seen[it.id]) { rep.skipped++; return; } seen[it.id] = 1; }
        items.push(clone(it));
      });
      D[n].splice(0, D[n].length);
      items.forEach(function (x) { D[n].push(x); });
      rep.applied++;
    });
    var tx = pkg.texts || {};
    Object.keys(tx).forEach(function (k) {
      if (!(k in DEF.texts) || V.text(tx[k])) { rep.skipped++; return; }
      E.I18N.km[k] = tx[k][0]; E.I18N.en[k] = tx[k][1]; rep.applied++;
    });
    var st = pkg.site || {};
    Object.keys(st).forEach(function (k) {
      if (!(k in DEF.site) || V.site(k, st[k])) { rep.skipped++; return; }
      E.SITE[k] = st[k]; rep.applied++;
    });
    var im = pkg.images || {};
    Object.keys(im).forEach(function (k) {
      if (!V.imageKey(k) || !V.imageValue(im[k])) { rep.skipped++; return; }
      IMG[k] = im[k]; rep.applied++;
    });
    return rep;
  }

  function snapshot(withImages) {
    var out = { format: FORMAT, version: 1, savedAt: new Date().toISOString(), data: { provinces: {}, lists: {} }, texts: {}, site: {}, images: {} };
    D.PROVINCES.forEach(function (p) { if (!same(p, DEF.provinces[p.id])) out.data.provinces[p.id] = clone(p); });
    LISTS.forEach(function (n) { if (!same(D[n], DEF.lists[n])) out.data.lists[n] = clone(D[n]); });
    Object.keys(DEF.texts).forEach(function (k) {
      var a = [E.I18N.km[k], E.I18N.en[k]];
      if (a[0] !== DEF.texts[k][0] || a[1] !== DEF.texts[k][1]) out.texts[k] = a;
    });
    Object.keys(DEF.site).forEach(function (k) { if (E.SITE[k] !== DEF.site[k]) out.site[k] = E.SITE[k]; });
    if (withImages) Object.keys(IMG).forEach(function (k) { out.images[k] = IMG[k]; });
    return out;
  }

  /* ── Storage (IndexedDB with an in-memory fallback) ──────────────────── */
  var mem = {}, idbOK = !!global.indexedDB, dbp = null;
  function db() {
    if (!dbp) dbp = new Promise(function (res, rej) {
      var r = indexedDB.open('ec-admin', 1);
      r.onupgradeneeded = function () { r.result.createObjectStore('kv'); };
      r.onsuccess = function () { res(r.result); };
      r.onerror = function () { rej(r.error); };
    });
    return dbp;
  }
  function kv(mode, fn) {
    if (!idbOK) return Promise.resolve(fn(null));
    return db().then(function (d) {
      return new Promise(function (res, rej) {
        var t = d.transaction('kv', mode), out = fn(t.objectStore('kv'));
        t.oncomplete = function () { res(out && 'result' in out ? out.result : out); };
        t.onerror = t.onabort = function () { rej(t.error); };
      });
    }).catch(function (e) { idbOK = false; if (global.console) console.warn('IndexedDB unavailable – changes kept in memory only', e); return fn(null); });
  }
  function kvPut(k, v) { return kv('readwrite', function (s) { if (s) s.put(v, k); else mem[k] = v; }); }
  function kvClear() { return kv('readwrite', function (s) { if (s) s.clear(); else mem = {}; }); }
  function kvAll() {
    return kv('readonly', function (s) {
      if (!s) return Object.assign({}, mem);
      var out = {}, req = s.openCursor();
      req.onsuccess = function () { var c = req.result; if (c) { out[c.key] = c.value; c.continue(); } };
      return { get result() { return out; } };
    });
  }

  /* ── State + public API ──────────────────────────────────────────────── */
  var info = { source: 'factory', savedAt: null }, draftExists = false, published = null, timer = null;
  var listeners = [];
  function notify(state, err) { listeners.forEach(function (fn) { try { fn(state, err); } catch (e) { /* ignore */ } }); }

  function doCommit() {
    var ops = [kvPut('draft', snapshot(false))];
    if (!draftExists) { Object.keys(IMG).forEach(function (k) { ops.push(kvPut('img:' + k, IMG[k])); }); draftExists = true; }
    info.source = 'draft'; info.savedAt = new Date().toISOString();
    return Promise.all(ops).then(function () { notify('saved'); }).catch(function (e) { notify('error', e); });
  }
  function commit() { clearTimeout(timer); notify('saving'); timer = setTimeout(doCommit, 300); }
  function flush() { clearTimeout(timer); return doCommit(); }

  function setImage(key, value) {
    if (!V.imageKey(key) || !V.imageValue(value)) return false;
    IMG[key] = value;
    kvPut('img:' + key, value).catch(function () {});
    commit();
    return true;
  }
  function resetImage(key) {
    delete IMG[key];
    kv('readwrite', function (s) { if (s) s.delete('img:' + key); else delete mem['img:' + key]; }).catch(function () {});
    commit();
  }
  function discardDraft() {
    clearTimeout(timer);
    return kvClear().then(function () {
      restoreDefaults(); draftExists = false;
      if (published) { apply(published); info.source = 'published'; info.savedAt = published.savedAt || null; }
      else { info.source = 'factory'; info.savedAt = null; }
      notify('discarded');
    });
  }
  function importPackage(pkg) {
    if (!pkg || pkg.format !== FORMAT) return Promise.reject(new Error('format'));
    clearTimeout(timer);
    return kvClear().then(function () {
      restoreDefaults(); draftExists = false;
      var rep = apply(pkg);
      return doCommit().then(function () { return rep; });
    });
  }
  function exportJSON() { return JSON.stringify(snapshot(true)); }

  E.img = function (p) {
    if (typeof p !== 'string') return p;
    if (IMG[p]) return IMG[p];
    return /custom-/.test(p) ? PLACEHOLDER : p;
  };
  // province images go through the same registry
  var origProvImg = D.provinceImage;
  D.provinceImage = function (id, n) { return E.img(origProvImg(id, n)); };
  D.rawProvinceImage = origProvImg;

  global.EC_STORE = {
    FORMAT: FORMAT, LISTS: LISTS, V: V, info: info, IMG: IMG,
    hasImage: function (k) { return !!IMG[k]; },
    setImage: setImage, resetImage: resetImage, commit: commit, flush: flush,
    discardDraft: discardDraft, importPackage: importPackage, exportJSON: exportJSON,
    defaults: {
      province: function (id) { return clone(DEF.provinces[id]); },
      list: function (n) { return clone(DEF.lists[n]); },
      text: function (k) { return DEF.texts[k] ? DEF.texts[k].slice() : null; },
      site: function () { return clone(DEF.site); }
    },
    isDefaultProvince: function (id) { return same(D.byId(id), DEF.provinces[id]); },
    onChange: function (fn) { listeners.push(fn); }
  };

  /* ── Swap replaced images that are written directly in the HTML ──────── */
  function swap(img) {
    var s = img.getAttribute('src');
    if (s && IMG[s]) { img.setAttribute('data-orig-src', s); img.src = IMG[s]; }
  }
  function startObserver() {
    if (!Object.keys(IMG).length) return;
    Array.prototype.forEach.call(document.querySelectorAll('img[src]'), swap);
    new MutationObserver(function (list) {
      list.forEach(function (m) {
        if (m.type === 'attributes') swap(m.target);
        Array.prototype.forEach.call(m.addedNodes, function (n) {
          if (n.nodeType !== 1) return;
          if (n.tagName === 'IMG') swap(n);
          else Array.prototype.forEach.call(n.querySelectorAll ? n.querySelectorAll('img[src]') : [], swap);
        });
      });
    }).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['src'] });
  }

  /* ── Draft badge for the admin while browsing the public site ─────────── */
  function badge() {
    if (IS_ADMIN || info.source !== 'draft') return;
    var el = document.createElement('div');
    el.className = 'draft-badge';
    el.innerHTML = '<i class="bi bi-pencil-square"></i><span></span><a href="admin.html"></a><button type="button"></button>';
    function text() {
      el.querySelector('span').textContent = E.pick(['ការមើលសេចក្ដីព្រាង (Admin)', 'Draft preview (admin)']);
      el.querySelector('a').textContent = 'Admin';
      el.querySelector('button').textContent = E.pick(['មើលជំនាន់ផ្សាយ', 'View published']);
    }
    el.querySelector('button').addEventListener('click', function () {
      try { sessionStorage.setItem('ec-nodraft', '1'); } catch (e) { /* ignore */ }
      location.reload();
    });
    text(); E.onLang(text);
    document.body.appendChild(el);
  }

  /* ── Boot: published file + draft, then apply ─────────────────────────── */
  var noDraft = false;
  try { noDraft = sessionStorage.getItem('ec-nodraft') === '1' && !IS_ADMIN; } catch (e) { /* ignore */ }
  global.EC_READY = Promise.all([
    fetch('data/site-data.json', { cache: 'no-cache' }).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; }),
    noDraft ? Promise.resolve(null) : kvAll().catch(function () { return null; })
  ]).then(function (res) {
    var pub = res[0], all = res[1], pkg = null;
    if (pub && pub.format === FORMAT) published = pub;
    if (all && all.draft && all.draft.format === FORMAT) {
      pkg = all.draft; pkg.images = {};
      Object.keys(all).forEach(function (k) { if (k.indexOf('img:') === 0) pkg.images[k.slice(4)] = all[k]; });
      draftExists = true; info.source = 'draft'; info.savedAt = pkg.savedAt || null;
    } else if (published) {
      pkg = published; info.source = 'published'; info.savedAt = published.savedAt || null;
    }
    if (pkg) {
      var rep = apply(pkg);
      if (info.source === 'published' && !rep.applied) info.source = 'factory';   // empty published file
    }
    startObserver();
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', badge); else badge();
  }).catch(function (e) { if (global.console) console.warn('Site data not applied', e); });
})(window);
