/* ==========================================================================
   Explore Cambodia – Admin panel
   Everything is stored in THIS browser (IndexedDB). To publish for all visitors,
   use "Download site-data.json" and upload it to the  data/  folder of the site.
   NOTE: the password only locks this editor; it is not server-side security.
   ========================================================================== */
(function () {
  'use strict';
  var E = window.EC, D = window.EC_DATA, S = window.EC_STORE;
  if (!E || !D || !S) return;
  var $ = E.$, $$ = E.$$, esc = E.esc;
  var L = function (km, en) { return E.lang === 'km' ? km : en; };
  var LP = function (p) { return E.lang === 'km' ? p[0] : p[1]; };
  var root = $('#adminRoot');
  var ui = { view: 'dash', sel: {}, dirty: false, imgGroup: 'all', imgQ: '', txtQ: '', txtLimit: 120 };
  var uid = function () { return 'x' + Date.now().toString(36) + Math.floor(Math.random() * 1296).toString(36); };
  var clone = function (v) { return JSON.parse(JSON.stringify(v)); };

  /* ── Auth (client-side lock) ─────────────────────────────────────────── */
  var PW = 'ec-admin-pw', SESSION = 'ec-admin-session', fails = 0;
  var ls = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } },
    del: function (k) { try { localStorage.removeItem(k); } catch (e) { /* ignore */ } }
  };
  var hex = function (buf) { return Array.prototype.map.call(new Uint8Array(buf), function (b) { return ('0' + b.toString(16)).slice(-2); }).join(''); };
  function hash(pw, salt) {
    var enc = new TextEncoder();
    if (window.crypto && crypto.subtle) {
      return crypto.subtle.importKey('raw', enc.encode(pw), 'PBKDF2', false, ['deriveBits']).then(function (k) {
        return crypto.subtle.deriveBits({ name: 'PBKDF2', salt: enc.encode(salt), iterations: 120000, hash: 'SHA-256' }, k, 256);
      }).then(hex);
    }
    var h = 5381, s = salt + pw;                      // weak fallback for non-secure contexts
    for (var r = 0; r < 2000; r++) for (var i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0;
    return Promise.resolve('f' + h.toString(16));
  }
  function randomSalt() {
    var a = new Uint8Array(16);
    if (window.crypto && crypto.getRandomValues) crypto.getRandomValues(a); else for (var i = 0; i < 16; i++) a[i] = Math.floor(Math.random() * 256);
    return hex(a.buffer);
  }
  function stored() { try { return JSON.parse(ls.get(PW) || 'null'); } catch (e) { return null; } }
  function isLogged() { try { return sessionStorage.getItem(SESSION) === '1'; } catch (e) { return false; } }
  function setLogged(v) { try { if (v) sessionStorage.setItem(SESSION, '1'); else sessionStorage.removeItem(SESSION); } catch (e) { /* ignore */ } }

  function authView() {
    var setup = !stored();
    root.innerHTML =
      '<div class="adm-auth"><div class="card p-4 p-md-5"><div class="text-center mb-4"><img src="' + E.img('assets/images/logo.svg') + '" alt="">' +
      '<h1 class="h4 mt-3 mb-1">' + esc(setup ? L('បង្កើតពាក្យសម្ងាត់ Admin', 'Create admin password') : L('ចូលជា Admin', 'Admin sign in')) + '</h1>' +
      '<p class="text-muted-ec small mb-0">' + esc(setup ? L('ពាក្យសម្ងាត់នេះការពារតែផ្ទាំងកែប្រែនៅលើកម្មវិធីរុករកនេះ។', 'This password only locks the editor in this browser.') : 'Explore Cambodia') + '</p></div>' +
      '<form id="authForm" novalidate>' +
      '<div class="mb-3"><label class="form-label" for="pw1">' + esc(L('ពាក្យសម្ងាត់', 'Password')) + '</label><input class="form-control" type="password" id="pw1" autocomplete="' + (setup ? 'new-password' : 'current-password') + '" required></div>' +
      (setup ? '<div class="mb-3"><label class="form-label" for="pw2">' + esc(L('បញ្ជាក់ពាក្យសម្ងាត់', 'Confirm password')) + '</label><input class="form-control" type="password" id="pw2" autocomplete="new-password" required><div class="form-text">' + esc(L('យ៉ាងតិច ៦ តួអក្សរ', 'At least 6 characters')) + '</div></div>' : '') +
      '<div class="text-danger small mb-3" id="authErr" role="alert"></div>' +
      '<button class="btn btn-gold w-100" type="submit"><i class="bi bi-' + (setup ? 'shield-lock' : 'box-arrow-in-right') + ' me-2"></i>' + esc(setup ? L('បង្កើត និងចូល', 'Create & sign in') : L('ចូល', 'Sign in')) + '</button></form>' +
      '<div class="d-flex justify-content-between mt-4 small"><a href="index.html"><i class="bi bi-arrow-left"></i> ' + esc(L('ទៅគេហទំព័រ', 'Back to site')) + '</a>' +
      '<span><button class="btn btn-link btn-sm p-0 me-2" data-lang-set="km">ខ្មែរ</button><button class="btn btn-link btn-sm p-0" data-lang-set="en">EN</button></span></div>' +
      (setup ? '' : '<div class="text-center mt-3"><button class="btn btn-link btn-sm text-muted-ec" id="forgot">' + esc(L('ភ្លេចពាក្យសម្ងាត់?', 'Forgot password?')) + '</button></div>') +
      '</div></div>';
    $('#pw1').focus();
    $('#authForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var err = $('#authErr'), pw = $('#pw1').value;
      err.textContent = '';
      if (setup) {
        if (pw.length < 6) { err.textContent = L('ពាក្យសម្ងាត់ត្រូវមានយ៉ាងតិច ៦ តួអក្សរ', 'Password must be at least 6 characters'); return; }
        if (pw !== $('#pw2').value) { err.textContent = L('ពាក្យសម្ងាត់មិនត្រូវគ្នា', 'Passwords do not match'); return; }
        var salt = randomSalt();
        hash(pw, salt).then(function (h) {
          if (!ls.set(PW, JSON.stringify({ salt: salt, hash: h }))) { err.textContent = L('មិនអាចរក្សាទុកបានទេ (storage ត្រូវបានបិទ)', 'Cannot save (browser storage is blocked)'); return; }
          setLogged(true); panel();
        });
      } else {
        var rec = stored();
        var wait = Math.min(fails * 1000, 5000);
        setTimeout(function () {
          hash(pw, rec.salt).then(function (h) {
            if (h === rec.hash) { fails = 0; setLogged(true); panel(); }
            else { fails++; err.textContent = L('ពាក្យសម្ងាត់មិនត្រឹមត្រូវ', 'Incorrect password'); $('#pw1').select(); }
          });
        }, wait);
      }
    });
    var f = $('#forgot');
    if (f) f.addEventListener('click', function () {
      confirmDlg(L('ការកំណត់ពាក្យសម្ងាត់ឡើងវិញ នឹងលុបតែពាក្យសម្ងាត់ (ទិន្នន័យដែលបានកែនៅតែមាន)។ ដោយសារគ្មាន server ពាក្យសម្ងាត់នេះគ្រាន់តែជាសោបិទផ្ទាំងកែប្រែ។ បន្តដែរឬទេ?',
        'This removes only the password (your saved edits stay). Without a server, the password is just a lock for this editor. Continue?')).then(function (ok) {
        if (ok) { ls.del(PW); authView(); }
      });
    });
    $$('[data-lang-set]', root).forEach(function (b) { b.addEventListener('click', function () { E.setLang(b.getAttribute('data-lang-set')); }); });
  }

  /* ── Small helpers: dialogs, toast, status ───────────────────────────── */
  function confirmDlg(msg) {
    return new Promise(function (res) {
      var m = $('#confirmModal'), inst = bootstrap.Modal.getOrCreateInstance(m), done = false;
      $('#confirmMsg').textContent = msg;
      $('#confirmNo').textContent = L('បោះបង់', 'Cancel');
      $('#confirmYes').textContent = L('បញ្ជាក់', 'Confirm');
      function finish(v) { if (done) return; done = true; res(v); }
      $('#confirmYes').onclick = function () { finish(true); inst.hide(); };
      m.addEventListener('hidden.bs.modal', function () { finish(false); }, { once: true });
      inst.show();
    });
  }
  var toast = function (m, t) { E.toast(m, t); };
  function setState(st, err) {
    var el = $('#saveState');
    if (!el) return;
    el.className = '';
    if (st === 'saving') el.textContent = L('កំពុងរក្សាទុក...', 'Saving...');
    else if (st === 'saved') { el.className = 'ok'; el.innerHTML = '<i class="bi bi-check-circle-fill"></i> ' + esc(L('បានរក្សាទុក', 'Saved')) + ' ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }); }
    else if (st === 'error') { el.className = 'err'; el.textContent = L('រក្សាទុកមិនបាន (storage)', 'Could not save (storage)'); if (err && window.console) console.warn(err); }
    else if (st === 'discarded') el.textContent = '';
  }
  S.onChange(setState);
  var touch = function () { S.commit(); };

  /* ── Chrome ──────────────────────────────────────────────────────────── */
  var NAV = [
    ['dash', 'bi-speedometer2', 'ទិដ្ឋភាពទូទៅ', 'Dashboard'], ['images', 'bi-images', 'រូបភាពទាំងអស់', 'Images'],
    ['provinces', 'bi-geo-alt-fill', 'រាជធានី-ខេត្ត', 'Provinces'], ['destinations', 'bi-compass-fill', 'គោលដៅទេសចរណ៍', 'Destinations'],
    ['food', 'bi-cup-hot-fill', 'អាហារ', 'Food'], ['culture', 'bi-stars', 'វប្បធម៌', 'Culture'], ['news', 'bi-newspaper', 'ព័ត៌មាន', 'News'],
    ['gallery', 'bi-card-image', 'វិចិត្រសាលរូបភាព', 'Gallery'], ['timeline', 'bi-hourglass-split', 'ប្រវត្តិសាស្ត្រ', 'History timeline'],
    ['faq', 'bi-question-circle', 'សំណួរញឹកញាប់', 'FAQ'], ['facts', 'bi-info-circle', 'ការពិតរហ័ស', 'Quick facts'],
    ['texts', 'bi-fonts', 'អត្ថបទគេហទំព័រ', 'Site texts'], ['settings', 'bi-gear-fill', 'ការកំណត់', 'Settings']
  ];
  function panel() {
    document.title = L('Admin | Explore Cambodia', 'Admin | Explore Cambodia');
    root.innerHTML =
      '<header class="adm-top"><a class="brand" href="index.html"><img src="' + E.img('assets/images/logo.svg') + '" alt=""><span>' + esc(L('គ្រប់គ្រងគេហទំព័រ', 'Site admin')) + '<small>EXPLORE CAMBODIA</small></span></a>' +
      '<span class="spacer"></span><span id="saveState"></span>' +
      '<a class="btn btn-outline-green btn-sm" href="index.html" target="_blank" rel="noopener"><i class="bi bi-box-arrow-up-right me-1"></i>' + esc(L('មើលគេហទំព័រ', 'View site')) + '</a>' +
      '<div class="btn-group btn-group-sm" role="group" aria-label="Language"><button class="btn btn-outline-green' + (E.lang === 'km' ? ' active' : '') + '" data-lang-set="km">ខ្មែរ</button><button class="btn btn-outline-green' + (E.lang === 'en' ? ' active' : '') + '" data-lang-set="en">EN</button></div>' +
      '<button class="icon-btn" id="themeToggle" type="button" aria-label="Theme"></button>' +
      '<button class="btn btn-sm btn-green" id="logout"><i class="bi bi-box-arrow-right me-1"></i>' + esc(L('ចាកចេញ', 'Sign out')) + '</button></header>' +
      '<div class="adm-layout"><nav class="adm-side" aria-label="Admin">' +
      NAV.map(function (n) { return '<button type="button" data-view="' + n[0] + '" class="' + (ui.view === n[0] ? 'active' : '') + '"><i class="bi ' + n[1] + '"></i><span>' + esc(L(n[2], n[3])) + '</span></button>'; }).join('') +
      '</nav><main class="adm-main" id="admMain"></main></div>';
    // the shared theme toggle lives in script.js; re-bind for this dynamic button
    var tb = $('#themeToggle'), dark = document.documentElement.getAttribute('data-bs-theme') === 'dark';
    tb.innerHTML = dark ? '<i class="bi bi-sun-fill"></i>' : '<i class="bi bi-moon-stars-fill"></i>';
    tb.addEventListener('click', function () {
      var next = document.documentElement.getAttribute('data-bs-theme') === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-bs-theme', next); E.store.set('ec-theme', next);
      tb.innerHTML = next === 'dark' ? '<i class="bi bi-sun-fill"></i>' : '<i class="bi bi-moon-stars-fill"></i>';
    });
    $$('[data-lang-set]', root).forEach(function (b) { b.addEventListener('click', function () { E.setLang(b.getAttribute('data-lang-set')); }); });
    $('#logout').addEventListener('click', function () { S.flush().then(function () { setLogged(false); authView(); }); });
    $$('.adm-side [data-view]', root).forEach(function (b) {
      b.addEventListener('click', function () { go(b.getAttribute('data-view')); });
    });
    renderView();
  }
  function go(v) {
    var proceed = function () {
      ui.dirty = false; ui.view = v;
      $$('.adm-side [data-view]').forEach(function (b) { b.classList.toggle('active', b.getAttribute('data-view') === v); });
      try { history.replaceState(null, '', '#' + v); } catch (e) { /* ignore */ }
      renderView(); window.scrollTo(0, 0);
    };
    if (ui.dirty) confirmDlg(L('មានការកែប្រែមិនទាន់រក្សាទុក។ បោះបង់វាឬទេ?', 'You have unsaved changes. Discard them?')).then(function (ok) { if (ok) proceed(); }); else proceed();
  }
  function renderView() {
    var m = $('#admMain');
    if (!m) return;
    var v = ui.view;
    if (v === 'dash') dashView(m);
    else if (v === 'images') imagesView(m);
    else if (v === 'texts') textsView(m);
    else if (v === 'settings') settingsView(m);
    else if (ENT[v]) entView(m, v);
    var st = $('#saveState');
    if (st && S.info.source === 'draft') st.textContent = L('សេចក្ដីព្រាងនៅលើកម្មវិធីរុករកនេះ', 'Draft stored in this browser');
  }
  var head = function (km, en, subKm, subEn) {
    return '<h1>' + esc(L(km, en)) + '</h1><p class="lead-sm">' + esc(L(subKm, subEn)) + '</p>';
  };

  /* ── Dashboard ───────────────────────────────────────────────────────── */
  function textEdits() {
    return Object.keys(E.I18N.km).filter(function (k) { var d = S.defaults.text(k); return d && (d[0] !== E.I18N.km[k] || d[1] !== E.I18N.en[k]); });
  }
  function download(name, text, type) {
    var a = document.createElement('a'), url = URL.createObjectURL(new Blob([text], { type: type || 'application/json' }));
    a.href = url; a.download = name; document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(url); a.remove(); }, 500);
  }
  function dashView(m) {
    var editedProv = D.PROVINCES.filter(function (p) { return !S.isDefaultProvince(p.id); }).length;
    var src = { draft: L('សេចក្ដីព្រាង (លើកម្មវិធីរុករកនេះ)', 'Draft (this browser)'), published: L('ឯកសារផ្សាយ data/site-data.json', 'Published file data/site-data.json'), factory: L('ទិន្នន័យដើម', 'Built-in defaults') }[S.info.source];
    var stat = function (icon, n, label) { return '<div class="col-6 col-lg-3"><div class="adm-card adm-stat"><div class="ico"><i class="bi ' + icon + '"></i></div><div><div class="n">' + n + '</div><div class="small text-muted-ec">' + esc(label) + '</div></div></div></div>'; };
    m.innerHTML = head('ទិដ្ឋភាពទូទៅ', 'Dashboard', 'គ្រប់គ្រងរូបភាព និងមាតិកាគេហទំព័រទាំងអស់នៅទីនេះ។', 'Manage every image and piece of content of the website here.') +
      '<div class="row g-3 mb-4">' +
      stat('bi-images', Object.keys(S.IMG).length, L('រូបភាពដែលបានដូរ', 'Images replaced')) +
      stat('bi-geo-alt-fill', editedProv + ' / ' + D.PROVINCES.length, L('ខេត្តដែលបានកែ', 'Provinces edited')) +
      stat('bi-fonts', textEdits().length, L('អត្ថបទដែលបានកែ', 'Texts edited')) +
      stat('bi-database', '<span class="fs-6">' + esc(src) + '</span>', L('ប្រភពទិន្នន័យបច្ចុប្បន្ន', 'Current data source')) + '</div>' +
      '<div class="row g-3"><div class="col-lg-7"><div class="adm-card h-100"><h2 class="h5 mb-3"><i class="bi bi-cloud-arrow-up-fill text-warning me-2"></i>' + esc(L('ផ្សាយឱ្យអ្នកទស្សនាទាំងអស់ឃើញ', 'Publish for all visitors')) + '</h2>' +
      '<ol class="mb-3 ps-3"><li class="mb-1">' + esc(L('កែរូបភាព និងមាតិកា (រក្សាទុកស្វ័យប្រវត្តិលើកម្មវិធីរុករកនេះ)។', 'Edit images and content (saved automatically in this browser).')) + '</li>' +
      '<li class="mb-1">' + esc(L('ចុច «ទាញយក site-data.json»។', 'Click “Download site-data.json”.')) + '</li>' +
      '<li class="mb-1">' + esc(L('ដាក់ឯកសារនោះក្នុងថត data/ ជំនួសឯកសារចាស់ នៅលើ hosting របស់អ្នក។', 'Upload it into the data/ folder on your hosting, replacing the old file.')) + '</li>' +
      '<li>' + esc(L('អ្នកទស្សនាគ្រប់គ្នានឹងឃើញការផ្លាស់ប្ដូរភ្លាមៗ។', 'Every visitor will see the changes right away.')) + '</li></ol>' +
      '<div class="d-flex flex-wrap gap-2"><button class="btn btn-gold" id="dl"><i class="bi bi-download me-2"></i>' + esc(L('ទាញយក site-data.json', 'Download site-data.json')) + '</button>' +
      '<button class="btn btn-outline-green" id="imp"><i class="bi bi-upload me-2"></i>' + esc(L('នាំចូល JSON', 'Import JSON')) + '</button>' +
      '<input type="file" id="impFile" accept="application/json,.json" hidden></div></div></div>' +
      '<div class="col-lg-5"><div class="adm-card h-100"><h2 class="h5 mb-3"><i class="bi bi-arrow-counterclockwise text-warning me-2"></i>' + esc(L('សេចក្ដីព្រាង', 'Draft')) + '</h2>' +
      '<p class="small text-muted-ec">' + esc(L('ការកែប្រែរបស់អ្នកស្ថិតនៅលើកម្មវិធីរុករកនេះប៉ុណ្ណោះ រហូតដល់អ្នកផ្សាយវា។ ប្រើប៊ូតុងខាងក្រោមដើម្បីបោះបង់ទាំងអស់។', 'Your edits live only in this browser until you publish them. Use the button below to throw them all away.')) + '</p>' +
      '<button class="btn btn-outline-danger" id="discard"><i class="bi bi-trash3 me-2"></i>' + esc(L('បោះបង់សេចក្ដីព្រាងទាំងអស់', 'Discard all draft changes')) + '</button>' +
      '<hr><p class="small text-muted-ec mb-0"><i class="bi bi-shield-exclamation me-1"></i>' + esc(L('ពាក្យសម្ងាត់ការពារតែផ្ទាំងនេះនៅលើកម្មវិធីរុករកនេះ។ ដោយសារគេហទំព័រជា static ការផ្លាស់ប្ដូរពិតប្រាកដតែងតែតម្រូវឱ្យអ្នកផ្ទុកឯកសារឡើង hosting។', 'The password only locks this panel in this browser. As the site is static, real changes always require you to upload the file to your hosting.')) + '</p>' +
      '</div></div></div>';
    $('#dl').addEventListener('click', function () { download('site-data.json', S.exportJSON()); toast(L('បានទាញយក site-data.json', 'site-data.json downloaded')); });
    $('#imp').addEventListener('click', function () { $('#impFile').click(); });
    $('#impFile').addEventListener('change', function (e) {
      var f = e.target.files[0]; e.target.value = '';
      if (!f) return;
      var fr = new FileReader();
      fr.onload = function () {
        var obj; try { obj = JSON.parse(fr.result); } catch (x) { toast(L('ឯកសារ JSON មិនត្រឹមត្រូវ', 'Not a valid JSON file'), 'danger'); return; }
        confirmDlg(L('ការនាំចូលនឹងជំនួសសេចក្ដីព្រាងបច្ចុប្បន្នទាំងអស់។ បន្តដែរឬទេ?', 'Importing replaces your whole current draft. Continue?')).then(function (ok) {
          if (!ok) return;
          S.importPackage(obj).then(function (rep) { toast(L('នាំចូលរួចរាល់', 'Imported') + (rep.skipped ? ' (' + rep.skipped + ' ' + L('ធាតុត្រូវបានរំលង', 'items skipped') + ')' : '')); renderView(); })
            .catch(function () { toast(L('ទ្រង់ទ្រាយឯកសារមិនត្រឹមត្រូវ', 'Wrong file format'), 'danger'); });
        });
      };
      fr.readAsText(f);
    });
    $('#discard').addEventListener('click', function () {
      confirmDlg(L('បោះបង់ការកែប្រែទាំងអស់នៅលើកម្មវិធីរុករកនេះ?', 'Discard every edit made in this browser?')).then(function (ok) {
        if (ok) S.discardDraft().then(function () { toast(L('បានបោះបង់សេចក្ដីព្រាង', 'Draft discarded')); renderView(); });
      });
    });
  }

  /* ── Images ──────────────────────────────────────────────────────────── */
  var GROUPS = [['all', 'ទាំងអស់', 'All'], ['hero', 'ទំព័រដើម (Hero)', 'Hero slider'], ['brand', 'ឡូហ្គោ', 'Logo'], ['province', 'ខេត្ត', 'Provinces'], ['food', 'អាហារ', 'Food'], ['culture', 'វប្បធម៌', 'Culture'], ['news', 'ព័ត៌មាន', 'News'], ['custom', 'ផ្សេងៗ', 'Custom']];
  function catalog() {
    var out = [], seen = {};
    function add(g, key, label) { if (!seen[key]) { seen[key] = 1; out.push({ g: g, key: key, label: label }); } }
    ['hero-angkor', 'hero-phnompenh', 'hero-tonlesap', 'hero-coast', 'hero-highland'].forEach(function (n, i) { add('hero', 'assets/images/hero/' + n + '.svg', E.t('hero.s' + (i + 1))); });
    add('brand', 'assets/images/logo.svg', L('ឡូហ្គោគេហទំព័រ', 'Site logo'));
    D.PROVINCES.forEach(function (p) { [1, 2, 3, 4].forEach(function (n) { add('province', D.rawProvinceImage(p.id, n), (E.lang === 'km' ? p.km : p.en) + ' · #' + n); }); });
    D.FOOD.forEach(function (x) { add('food', 'assets/images/food/' + x.img + '.svg', LP(x.name)); });
    D.CULTURE.forEach(function (x) { add('culture', 'assets/images/culture/' + x.img + '.svg', LP(x.name)); });
    D.NEWS.forEach(function (x) { add('news', 'assets/images/news/' + x.img + '.svg', LP(x.title)); });
    D.DESTINATIONS.forEach(function (x) { if (x.imgKey) add('custom', x.imgKey, LP(x.name)); });
    D.GALLERY.forEach(function (x) { if (x.imgKey) add('custom', x.imgKey, LP(x.cap)); });
    Object.keys(S.IMG).forEach(function (k) { add('custom', k, k.split('/').pop()); });
    return out;
  }
  function thumbSrc(key, fb) { return S.hasImage(key) ? S.IMG[key] : (fb || E.img(key)); }
  function imgCard(c) {
    return '<div class="col-6 col-md-4 col-xl-3"><div class="img-card imgw-host' + (S.hasImage(c.key) ? ' is-replaced' : '') + '" data-key="' + esc(c.key) + '">' +
      '<div class="thumb"><img loading="lazy" alt="" src="' + esc(thumbSrc(c.key)) + '"><span class="badge-rep">' + esc(L('បានដូរ', 'Replaced')) + '</span></div>' +
      '<div class="meta"><div class="t">' + esc(c.label) + '</div><div class="k">' + esc(c.key) + '</div>' + btns() + '</div></div></div>';
  }
  function btns() {
    return '<div class="btns"><label class="btn btn-green btn-xs mb-0"><i class="bi bi-upload me-1"></i>' + esc(L('ដូរ', 'Replace')) + '<input type="file" accept="image/*" hidden class="js-file"></label>' +
      '<button type="button" class="btn btn-outline-green btn-xs js-url"><i class="bi bi-link-45deg"></i> URL</button>' +
      '<button type="button" class="btn btn-outline-danger btn-xs js-reset"><i class="bi bi-arrow-counterclockwise"></i> ' + esc(L('ដើម', 'Reset')) + '</button></div>';
  }
  function imagesView(m) {
    m.innerHTML = head('រូបភាពទាំងអស់', 'All images', 'ចុច «ដូរ» ឬអូសរូបភាពមកដាក់លើកាត។ រូបភាពត្រូវបានបង្រួមស្វ័យប្រវត្តិ។', 'Click “Replace” or drag an image onto a card. Photos are resized automatically.') +
      '<div class="adm-card mb-3"><div class="row g-2 align-items-center"><div class="col-md-5"><input class="form-control" id="imgQ" type="search" placeholder="' + esc(L('ស្វែងរក...', 'Search...')) + '" value="' + esc(ui.imgQ) + '"></div>' +
      '<div class="col-md-7 d-flex flex-wrap gap-1" id="imgGroups"></div></div></div><div class="row g-3" id="imgGrid"></div>';
    function draw() {
      $('#imgGroups').innerHTML = GROUPS.map(function (g) { return '<button type="button" class="filter-pill' + (ui.imgGroup === g[0] ? ' active' : '') + '" data-g="' + g[0] + '">' + esc(L(g[1], g[2])) + '</button>'; }).join('');
      var q = ui.imgQ.trim().toLowerCase();
      var list = catalog().filter(function (c) { return (ui.imgGroup === 'all' || c.g === ui.imgGroup) && (!q || (c.label + ' ' + c.key).toLowerCase().indexOf(q) > -1); });
      $('#imgGrid').innerHTML = list.length ? list.map(imgCard).join('') : '<p class="text-muted-ec">' + esc(L('រកមិនឃើញ', 'Nothing found')) + '</p>';
    }
    draw();
    $('#imgQ').addEventListener('input', function (e) { ui.imgQ = e.target.value; draw(); });
    $('#imgGroups').addEventListener('click', function (e) { var b = e.target.closest('[data-g]'); if (b) { ui.imgGroup = b.getAttribute('data-g'); draw(); } });
  }

  // refresh every preview that shows this key
  function refreshKey(key) {
    $$('.imgw-host').forEach(function (h) {
      if (h.getAttribute('data-key') !== key) return;
      var on = S.hasImage(key), img = $('.thumb img', h);
      h.classList.toggle('is-replaced', on);
      img.src = on ? S.IMG[key] : (img.getAttribute('data-fb') || E.img(key));
    });
  }
  function maxWidthFor(key) { return key.indexOf('/hero/') > -1 ? 1800 : (key.indexOf('logo') > -1 ? 600 : 1280); }
  function resize(file, key) {
    return new Promise(function (res, rej) {
      var url = URL.createObjectURL(file), img = new Image();
      img.onload = function () {
        var png = key.indexOf('logo') > -1, w = img.naturalWidth, h = img.naturalHeight, f = Math.min(1, maxWidthFor(key) / w);
        function render(scale, q) {
          var c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w * scale)); c.height = Math.max(1, Math.round(h * scale));
          var x = c.getContext('2d');
          if (!png) { x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); }
          x.drawImage(img, 0, 0, c.width, c.height);
          return c.toDataURL(png ? 'image/png' : 'image/jpeg', q);
        }
        var out = render(f, .86);
        if (out.length > 2.2e6) out = render(f * .75, .72);
        URL.revokeObjectURL(url); res(out);
      };
      img.onerror = function () { URL.revokeObjectURL(url); rej(new Error('decode')); };
      img.src = url;
    });
  }
  function bound(host) { return host && host.getAttribute('data-bound'); }
  function setImageFor(host, key, value) {
    if (!S.setImage(key, value)) { toast(L('រូបភាពមិនត្រឹមត្រូវ', 'Invalid image'), 'danger'); return; }
    var b = bound(host);
    if (b) { var it = currentItem(b); if (it) { it.imgKey = key; touch(); } }
    refreshKey(key);
    toast(L('បានដូររូបភាព', 'Image replaced'));
  }
  function handleFile(file, key, host) {
    if (!file) return;
    if (!/^image\//.test(file.type)) { toast(L('សូមជ្រើសរើសឯកសាររូបភាព', 'Please choose an image file'), 'danger'); return; }
    if (file.size > 20 * 1024 * 1024) { toast(L('ឯកសារធំពេក (អតិបរមា ២០MB)', 'File too large (max 20 MB)'), 'danger'); return; }
    if (file.type === 'image/svg+xml') {
      if (file.size > 1.5 * 1024 * 1024) { toast(L('SVG ធំពេក (អតិបរមា ១.៥MB)', 'SVG too large (max 1.5 MB)'), 'danger'); return; }
      var fr = new FileReader(); fr.onload = function () { setImageFor(host, key, fr.result); }; fr.readAsDataURL(file); return;
    }
    resize(file, key).then(function (d) { setImageFor(host, key, d); }).catch(function () { toast(L('មិនអាចអានរូបភាពនេះបានទេ', 'Could not read this image'), 'danger'); });
  }
  var urlKey = null, urlHost = null;
  document.addEventListener('change', function (e) {
    var inp = e.target.closest && e.target.closest('.js-file');
    if (!inp) return;
    var host = inp.closest('.imgw-host');
    handleFile(inp.files[0], host.getAttribute('data-key'), host);
    inp.value = '';
  });
  document.addEventListener('click', function (e) {
    var host = e.target.closest && e.target.closest('.imgw-host');
    if (!host) return;
    var key = host.getAttribute('data-key');
    if (e.target.closest('.js-url')) {
      urlKey = key; urlHost = host;
      $('#urlTitle').textContent = L('ប្រើរូបភាពពី URL', 'Use image from URL');
      $('#urlHint').textContent = L('តម្រូវ https:// ។ ប្រសិនបើគេហទំព័រនោះលុបរូប រូបភាពនឹងបាត់។ ការផ្ទុកឡើងរូបភាពគឺមានស្ថេរភាពជាង។', 'Must start with https://. If that site removes the picture it will disappear here; uploading is more reliable.');
      $('#urlSave').textContent = L('រក្សាទុក', 'Save');
      $('#urlInput').value = ''; $('#urlInput').classList.remove('is-invalid');
      bootstrap.Modal.getOrCreateInstance($('#urlModal')).show();
    } else if (e.target.closest('.js-reset')) {
      confirmDlg(L('ត្រឡប់ទៅរូបភាពដើមវិញ?', 'Restore the original image?')).then(function (ok) {
        if (!ok) return;
        S.resetImage(key);
        var b = bound(host);
        if (b) { var it = currentItem(b); if (it) { delete it.imgKey; touch(); } }
        refreshKey(key);
      });
    }
  });
  $('#urlSave').addEventListener('click', function () {
    var v = $('#urlInput').value.trim();
    if (!/^https:\/\//.test(v) || !S.V.imageValue(v)) { $('#urlInput').classList.add('is-invalid'); $('#urlErr').textContent = L('សូមបញ្ចូល URL https:// ឱ្យត្រឹមត្រូវ', 'Enter a valid https:// URL'); return; }
    bootstrap.Modal.getOrCreateInstance($('#urlModal')).hide();
    setImageFor(urlHost, urlKey, v);
  });
  ['dragover', 'dragleave', 'drop'].forEach(function (ev) {
    document.addEventListener(ev, function (e) {
      var host = e.target.closest && e.target.closest('.imgw-host');
      if (!host) return;
      e.preventDefault();
      host.classList.toggle('drag', ev === 'dragover');
      if (ev === 'drop' && e.dataTransfer && e.dataTransfer.files[0]) handleFile(e.dataTransfer.files[0], host.getAttribute('data-key'), host);
    });
  });
  function imgWidget(key, label, boundTo, fallback) {
    return '<div class="imgw imgw-host mb-2' + (S.hasImage(key) ? ' is-replaced' : '') + '" data-key="' + esc(key) + '"' + (boundTo ? ' data-bound="' + boundTo + '"' : '') + '>' +
      '<div class="thumb"><img alt="" src="' + esc(thumbSrc(key, fallback)) + '"' + (fallback ? ' data-fb="' + esc(fallback) + '"' : '') + '><span class="badge-rep">' + esc(L('បានដូរ', 'Replaced')) + '</span></div>' +
      '<div><div class="fw-semibold small mb-1">' + esc(label) + '</div>' + btns() + '</div></div>';
  }

  /* ── Generic entity editors ──────────────────────────────────────────── */
  var T = function (k, l, w, max, ro) { return { t: 'text', k: k, l: l, w: w || 6, max: max || 200, ro: ro }; };
  var P = function (k, l, w) { return { t: 'pair', k: k, l: l, w: w || 12 }; };
  var PA = function (k, l, rows) { return { t: 'pairArea', k: k, l: l, rows: rows || 3, w: 12 }; };
  var N = function (k, l, w, o) { return Object.assign({ t: 'num', k: k, l: l, w: w || 3 }, o || {}); };
  var SEL = function (k, l, opts, w) { return { t: 'select', k: k, l: l, opts: opts, w: w || 3 }; };
  var PL = function (k, l) { return { t: 'pairList', k: k, l: l, w: 12 }; };
  var ICON = function (k) { return { t: 'icon', k: k, l: ['ស្លាកសញ្ញា (Bootstrap Icons)', 'Icon (Bootstrap Icons class)'], w: 6 }; };
  var catOpts = [['temple', ['ប្រាសាទ', 'Temples']], ['nature', ['ធម្មជាតិ', 'Nature']], ['beach', ['ឆ្នេរ និងកោះ', 'Beaches & islands']], ['city', ['ទីក្រុង និងសកម្មភាព', 'City & activities']]];
  var provOpts = function () { return D.PROVINCES.map(function (p) { return [p.id, [p.km, p.en]]; }); };
  var photoOpts = [['1', ['រូបទី ១', 'Photo 1']], ['2', ['រូបទី ២', 'Photo 2']], ['3', ['រូបទី ៣', 'Photo 3']], ['4', ['រូបទី ៤', 'Photo 4']]];
  var suffix = function (s) { var m = /-(\d)$/.exec(s || ''); return m ? m[1] : '1'; };
  var baseOf = function (s) { return String(s || '').replace(/-\d$/, ''); };

  var ENT = {
    provinces: {
      v: 'provinces', fixed: true, arr: function () { return D.PROVINCES; },
      title: ['រាជធានី-ខេត្ត', 'Provinces'], sub: ['កែព័ត៌មាន រូបភាព និងទីតាំងនៃរាជធានី-ខេត្តនីមួយៗ។', 'Edit the text, images and location of each capital/province.'],
      label: function (p) { return LP([p.km, p.en]); }, small: function (p) { return LP([p.en, p.km]); },
      fields: function () {
        return [T('km', ['ឈ្មោះខ្មែរ', 'Name (Khmer)']), T('en', ['ឈ្មោះអង់គ្លេស', 'Name (English)']),
          SEL('kind', ['ប្រភេទ', 'Type'], [['capital', ['រាជធានី', 'Capital']], ['province', ['ខេត្ត', 'Province']]], 3),
          SEL('region', ['តំបន់', 'Region'], Object.keys(D.REGIONS).map(function (k) { return [k, [D.REGIONS[k].km, D.REGIONS[k].en]]; }), 5),
          { t: 'multi', k: 'types', l: ['ប្រភេទទេសចរណ៍', 'Tourism categories'], w: 4, opts: Object.keys(D.TYPES).map(function (k) { return [k, [D.TYPES[k].km, D.TYPES[k].en]]; }) },
          P('cap', ['ទីរួមខេត្ត', 'Seat / capital town']), N('lat', ['រយៈទទឹង (lat)', 'Latitude'], 3, { step: 'any' }), N('lng', ['រយៈបណ្ដោយ (lng)', 'Longitude'], 3, { step: 'any' }),
          N('pop', ['ប្រជាជន', 'Population'], 3, { int: true }), N('area', ['ផ្ទៃក្រឡា (គ.ម²)', 'Area (km²)'], 3, { step: 'any' }),
          PA('desc', ['ការពិពណ៌នា', 'Description']), PA('history', ['ប្រវត្តិសាស្ត្រ', 'History']), PA('geo', ['ភូមិសាស្ត្រ', 'Geography']), PA('culture', ['វប្បធម៌ក្នុងតំបន់', 'Local culture']),
          PL('attractions', ['តំបន់ទេសចរណ៍ដ៏ល្បី', 'Famous attractions']), PL('food', ['អាហារប្រពៃណី', 'Traditional food'])];
      },
      images: function (p) { return [1, 2, 3, 4].map(function (n) { return { key: D.rawProvinceImage(p.id, n), label: L('រូបភាពទី ', 'Photo ') + n + (n === 1 ? L(' (រូបក្រប)', ' (cover)') : '') }; }); },
      reset: function (p) { var d = S.defaults.province(p.id); Object.keys(d).forEach(function (k) { p[k] = d[k]; }); }
    },
    destinations: {
      v: 'DESTINATIONS', arr: function () { return D.DESTINATIONS; }, title: ['គោលដៅទេសចរណ៍', 'Destinations'], sub: ['បន្ថែម កែ លុប និងរៀបលំដាប់គោលដៅពេញនិយម។', 'Add, edit, delete and reorder popular destinations.'],
      label: function (x) { return LP(x.name); }, small: function (x) { var p = D.byId(x.prov); return LP([p.km, p.en]); },
      fields: function () { return [P('name', ['ឈ្មោះ', 'Name']), SEL('cat', ['ប្រភេទ', 'Category'], catOpts, 4), SEL('prov', ['ខេត្ត', 'Province'], provOpts(), 4), { t: 'photoNo', k: 'img', from: 'prov', l: ['រូបភាពពីខេត្ត', 'Province photo'], w: 4, opts: photoOpts }, PA('desc', ['ការពិពណ៌នា', 'Description'], 3)]; },
      images: function (x) { return [{ key: x.imgKey || ('assets/images/custom/custom-d-' + (x.id || 'n')), label: L('រូបភាពផ្ទាល់ខ្លួន (បើមិនដូរ នឹងប្រើរូបខេត្ត)', 'Custom image (otherwise the province photo is used)'), bound: 'destinations', fb: D.provinceImage(x.prov, parseInt(suffix(x.img), 10)) }]; },
      blank: function () { var id = uid(); return { id: id, prov: 'siem-reap', img: 'siem-reap-2', cat: 'temple', name: ['គោលដៅថ្មី', 'New destination'], desc: ['ការពិពណ៌នា', 'Description'] }; }
    },
    food: {
      v: 'FOOD', arr: function () { return D.FOOD; }, title: ['អាហារប្រពៃណីខ្មែរ', 'Khmer food'], sub: ['គ្រប់គ្រងមុខម្ហូប និងរូបភាព។', 'Manage dishes and their pictures.'],
      label: function (x) { return LP(x.name); }, fields: function () { return [P('name', ['ឈ្មោះមុខម្ហូប', 'Dish name']), PA('desc', ['ការពិពណ៌នា', 'Description'], 3)]; },
      images: function (x) { return [{ key: 'assets/images/food/' + x.img + '.svg', label: L('រូបភាព', 'Picture') }]; },
      blank: function () { var id = uid(); return { id: id, img: 'custom-' + id, name: ['មុខម្ហូបថ្មី', 'New dish'], desc: ['ការពិពណ៌នា', 'Description'] }; }
    },
    culture: {
      v: 'CULTURE', arr: function () { return D.CULTURE; }, title: ['វប្បធម៌ និងប្រពៃណី', 'Culture & traditions'], sub: ['គ្រប់គ្រងរបាំ បុណ្យទាន និងប្រពៃណី។', 'Manage dances, festivals and traditions.'],
      label: function (x) { return LP(x.name); }, fields: function () { return [P('name', ['ឈ្មោះ', 'Name']), ICON('icon'), PA('desc', ['ការពិពណ៌នា', 'Description'], 3)]; },
      images: function (x) { return [{ key: 'assets/images/culture/' + x.img + '.svg', label: L('រូបភាព', 'Picture') }]; },
      blank: function () { var id = uid(); return { id: id, img: 'custom-' + id, icon: 'bi-stars', name: ['ប្រពៃណីថ្មី', 'New tradition'], desc: ['ការពិពណ៌នា', 'Description'] }; }
    },
    news: {
      v: 'NEWS', arr: function () { return D.NEWS; }, title: ['ព័ត៌មាន និងមគ្គុទេសក៍', 'News & guides'], sub: ['សរសេរ និងកែអត្ថបទព័ត៌មាន។', 'Write and edit news articles.'],
      label: function (x) { return LP(x.title); }, small: function (x) { return LP(x.tag); },
      fields: function () { return [P('title', ['ចំណងជើង', 'Title']), P('tag', ['ស្លាក', 'Tag'], 8), N('min', ['រយៈពេលអាន (នាទី)', 'Reading time (min)'], 4, { int: true }), PA('desc', ['សេចក្ដីសង្ខេប', 'Summary'], 2), PA('body', ['អត្ថបទពេញ', 'Full article'], 8)]; },
      images: function (x) { return [{ key: 'assets/images/news/' + x.img + '.svg', label: L('រូបភាព', 'Picture') }]; },
      blank: function () { var id = uid(); return { id: id, img: 'custom-' + id, tag: ['មគ្គុទេសក៍', 'Guide'], min: 3, title: ['អត្ថបទថ្មី', 'New article'], desc: ['សេចក្ដីសង្ខេប', 'Summary'], body: ['អត្ថបទ...', 'Article text...'] }; }
    },
    gallery: {
      v: 'GALLERY', arr: function () { return D.GALLERY; }, title: ['វិចិត្រសាលរូបភាព', 'Photo gallery'], sub: ['គ្រប់គ្រងរូបភាពក្នុងវិចិត្រសាល។ អ្នកអាចប្រើរូបខេត្ត ឬផ្ទុករូបថ្មី។', 'Manage gallery photos. Use a province photo or upload a new one.'],
      label: function (x) { return LP(x.cap); }, small: function (x) { return x.imgKey ? L('រូបផ្ទាល់ខ្លួន', 'Custom image') : baseOf(x.src); },
      fields: function () { return [P('cap', ['ចំណងជើងរូប', 'Caption']), { t: 'provPhoto', k: 'src', l: ['ខេត្ត', 'Province'], w: 6 }, { t: 'photoNo', k: 'src', from: '__src', l: ['រូបភាពពីខេត្ត', 'Province photo'], w: 6, opts: photoOpts }]; },
      images: function (x) { return [{ key: x.imgKey || ('assets/images/custom/custom-g-' + uid()), label: L('រូបភាពផ្ទាល់ខ្លួន (បើមិនដូរ នឹងប្រើរូបខេត្ត)', 'Custom image (otherwise the province photo is used)'), bound: 'gallery', fb: D.provinceImage(baseOf(x.src), parseInt(suffix(x.src), 10)) }]; },
      blank: function () { return { src: 'siem-reap-2', cap: ['រូបភាពថ្មី', 'New photo'] }; }
    },
    timeline: {
      v: 'TIMELINE', arr: function () { return D.TIMELINE; }, title: ['ប្រវត្តិសាស្ត្រកម្ពុជា', 'History timeline'], sub: ['ព្រឹត្តិការណ៍ប្រវត្តិសាស្ត្រលើទំព័រ «អំពីយើង»។', 'Historic events on the About page.'],
      label: function (x) { return LP(x.year) + ' · ' + LP(x.t); }, fields: function () { return [P('year', ['សម័យ/ឆ្នាំ', 'Period / year']), P('t', ['ចំណងជើង', 'Title']), PA('d', ['ការពិពណ៌នា', 'Description'], 3)]; },
      blank: function () { return { year: ['ឆ្នាំថ្មី', 'New year'], t: ['ព្រឹត្តិការណ៍ថ្មី', 'New event'], d: ['ការពិពណ៌នា', 'Description'] }; }
    },
    faq: {
      v: 'FAQ', arr: function () { return D.FAQ; }, title: ['សំណួរដែលសួរញឹកញាប់', 'FAQ'], sub: ['សំណួរ និងចម្លើយលើទំព័រ «អំពីយើង»។', 'Questions and answers on the About page.'],
      label: function (x) { return LP(x.q); }, fields: function () { return [P('q', ['សំណួរ', 'Question']), PA('a', ['ចម្លើយ', 'Answer'], 4)]; },
      blank: function () { return { q: ['សំណួរថ្មី?', 'New question?'], a: ['ចម្លើយ', 'Answer'] }; }
    },
    facts: {
      v: 'QUICK_FACTS', arr: function () { return D.QUICK_FACTS; }, title: ['ការពិតរហ័សអំពីកម្ពុជា', 'Quick facts'], sub: ['កាតព័ត៌មានសង្ខេបលើទំព័រ «អំពីយើង»។', 'Fact cards on the About page.'],
      label: function (x) { return LP(x.k) + ': ' + LP(x.v); }, fields: function () { return [ICON('icon'), P('k', ['ចំណងជើង', 'Label']), P('v', ['តម្លៃ', 'Value'])]; },
      blank: function () { return { icon: 'bi-info-circle', k: ['ចំណងជើង', 'Label'], v: ['តម្លៃ', 'Value'] }; }
    }
  };
  function currentItem(name) { var e = ENT[name], a = e && e.arr(); return a ? a[ui.sel[name] || 0] : null; }

  function opts(list, cur) {
    return list.map(function (o) { return '<option value="' + esc(o[0]) + '"' + (String(o[0]) === String(cur) ? ' selected' : '') + '>' + esc(LP(o[1])) + '</option>'; }).join('');
  }
  function fieldHTML(f, item) {
    var v = item[f.k], lab = '<label class="form-label">' + esc(LP(f.l)) + '</label>', body = '', i;
    switch (f.t) {
      case 'text': body = lab + '<input class="form-control" data-f="' + f.k + '" maxlength="' + f.max + '" value="' + esc(v == null ? '' : v) + '"' + (f.ro ? ' readonly' : '') + '>'; break;
      case 'icon': body = lab + '<div class="input-group"><span class="input-group-text"><i class="bi ' + esc(v || 'bi-stars') + '"></i></span><input class="form-control" data-f="' + f.k + '" maxlength="44" value="' + esc(v || '') + '" placeholder="bi-stars"></div><div class="form-text"><a href="https://icons.getbootstrap.com/" target="_blank" rel="noopener">icons.getbootstrap.com</a></div>'; break;
      case 'num': body = lab + '<input class="form-control" type="number" data-f="' + f.k + '" step="' + (f.step || '1') + '" value="' + esc(v == null ? '' : v) + '">'; break;
      case 'select': body = lab + '<select class="form-select" data-f="' + f.k + '">' + opts(f.opts, v) + '</select>'; break;
      case 'provPhoto': body = lab + '<select class="form-select" data-f="__prov">' + opts(provOpts(), baseOf(v)) + '</select>'; break;
      case 'photoNo': body = lab + '<select class="form-select" data-f="__photo">' + opts(f.opts, suffix(v)) + '</select>'; break;
      case 'multi': body = lab + '<div class="d-flex flex-wrap gap-3">' + f.opts.map(function (o) { return '<div class="form-check"><input class="form-check-input" type="checkbox" data-f="' + f.k + '" value="' + o[0] + '" id="mc-' + f.k + o[0] + '"' + ((v || []).indexOf(o[0]) > -1 ? ' checked' : '') + '><label class="form-check-label" for="mc-' + f.k + o[0] + '">' + esc(LP(o[1])) + '</label></div>'; }).join('') + '</div>'; break;
      case 'pair': body = lab + '<div class="row g-2"><div class="col-md-6"><div class="input-group"><span class="input-group-text">ខ្មែរ</span><input class="form-control" data-f="' + f.k + '" data-i="0" value="' + esc((v || [])[0] || '') + '"></div></div>' +
        '<div class="col-md-6"><div class="input-group"><span class="input-group-text">EN</span><input class="form-control" data-f="' + f.k + '" data-i="1" value="' + esc((v || [])[1] || '') + '"></div></div></div>'; break;
      case 'pairArea': body = lab + '<div class="row g-2"><div class="col-lg-6"><textarea class="form-control" rows="' + f.rows + '" data-f="' + f.k + '" data-i="0" placeholder="ខ្មែរ">' + esc((v || [])[0] || '') + '</textarea></div>' +
        '<div class="col-lg-6"><textarea class="form-control" rows="' + f.rows + '" data-f="' + f.k + '" data-i="1" placeholder="English">' + esc((v || [])[1] || '') + '</textarea></div></div>'; break;
      case 'pairList':
        body = lab + '<div data-f="' + f.k + '" class="pl">' + (v || []).map(plRow).join('') + '</div><button type="button" class="btn btn-outline-green btn-xs pl-add"><i class="bi bi-plus-lg"></i> ' + esc(L('បន្ថែម', 'Add')) + '</button>'; break;
    }
    return '<div class="col-12 col-md-' + (f.w >= 12 ? 12 : Math.min(12, f.w)) + '">' + body + '</div>';
  }
  function plRow(p) {
    return '<div class="pl-row input-group mb-2"><input class="form-control pl-km" placeholder="ខ្មែរ" maxlength="200" value="' + esc((p || [])[0] || '') + '"><input class="form-control pl-en" placeholder="English" maxlength="200" value="' + esc((p || [])[1] || '') + '">' +
      '<button type="button" class="btn btn-outline-danger pl-del" aria-label="Remove"><i class="bi bi-trash"></i></button></div>';
  }
  function collect(form, fields, base) {
    var out = clone(base);
    fields.forEach(function (f) {
      var els = $$('[data-f="' + f.k + '"]', form);
      switch (f.t) {
        case 'text': case 'icon': case 'select': out[f.k] = els[0].value.trim(); break;
        case 'num': var n = parseFloat(els[0].value); out[f.k] = f.int ? Math.round(n) : n; break;
        case 'pair': case 'pairArea': out[f.k] = [els[0].value.trim(), els[1].value.trim()]; break;
        case 'multi': out[f.k] = els.filter(function (c) { return c.checked; }).map(function (c) { return c.value; }); break;
        case 'pairList': out[f.k] = $$('.pl-row', els[0]).map(function (r) { return [$('.pl-km', r).value.trim(), $('.pl-en', r).value.trim()]; }).filter(function (p) { return p[0] || p[1]; }); break;
        case 'photoNo': case 'provPhoto': break;
      }
    });
    // composite image fields (province + photo number)
    var provSel = $('[data-f="__prov"]', form), photoSel = $('[data-f="__photo"]', form), destProv = $('[data-f="prov"]', form);
    var baseSlug = provSel ? provSel.value : (destProv ? destProv.value : null);
    if (photoSel && baseSlug) {
      var key = fields.filter(function (f) { return f.t === 'photoNo'; })[0].k;
      out[key] = baseSlug + (photoSel.value > 1 ? '-' + photoSel.value : '');
    }
    return out;
  }

  function entView(m, name) {
    var e = ENT[name], arr = e.arr();
    if (ui.sel[name] == null) ui.sel[name] = 0;
    if (ui.sel[name] >= arr.length) ui.sel[name] = Math.max(0, arr.length - 1);
    var sel = ui.sel[name], item = arr[sel];
    var small = e.small || function () { return ''; };
    m.innerHTML = head(e.title[0], e.title[1], e.sub[0], e.sub[1]) +
      '<div class="row g-3"><div class="col-lg-4 col-xl-3"><div class="adm-card p-2">' +
      (e.fixed ? '' : '<button class="btn btn-gold w-100 mb-2" id="entAdd"><i class="bi bi-plus-lg me-1"></i>' + esc(L('បន្ថែមថ្មី', 'Add new')) + '</button>') +
      '<div class="list-group adm-list" id="entList">' + arr.map(function (x, i) {
        return '<button type="button" class="list-group-item list-group-item-action' + (i === sel ? ' active' : '') + '" data-i="' + i + '">' + esc(e.label(x)) + (small(x) ? '<small>' + esc(small(x)) + '</small>' : '') + '</button>';
      }).join('') + '</div></div></div><div class="col-lg-8 col-xl-9" id="entPane"></div></div>';
    $('#entList').addEventListener('click', function (ev) {
      var b = ev.target.closest('[data-i]');
      if (!b) return;
      var i = parseInt(b.getAttribute('data-i'), 10);
      if (i === ui.sel[name]) return;
      var go2 = function () { ui.dirty = false; ui.sel[name] = i; entView($('#admMain'), name); };
      if (ui.dirty) confirmDlg(L('មានការកែប្រែមិនទាន់រក្សាទុក។ បោះបង់វាឬទេ?', 'You have unsaved changes. Discard them?')).then(function (ok) { if (ok) go2(); }); else go2();
    });
    var add = $('#entAdd');
    if (add) add.addEventListener('click', function () {
      var go2 = function () { ui.dirty = false; arr.push(e.blank()); ui.sel[name] = arr.length - 1; touch(); entView($('#admMain'), name); };
      if (ui.dirty) confirmDlg(L('មានការកែប្រែមិនទាន់រក្សាទុក។ បោះបង់វាឬទេ?', 'You have unsaved changes. Discard them?')).then(function (ok) { if (ok) go2(); }); else go2();
    });
    var pane = $('#entPane');
    if (!item) { pane.innerHTML = '<div class="adm-card text-center text-muted-ec py-5">' + esc(L('មិនទាន់មានធាតុទេ។ ចុច «បន្ថែមថ្មី»។', 'Nothing here yet. Click “Add new”.')) + '</div>'; return; }
    var fields = e.fields();
    var imgs = e.images ? e.images(item) : [];
    pane.innerHTML = '<div class="adm-card"><div class="d-flex flex-wrap gap-2 align-items-center mb-3"><h2 class="h5 mb-0 me-auto">' + esc(e.label(item)) + '</h2>' +
      (e.fixed ? '' : '<button class="btn btn-outline-green btn-xs" id="up" ' + (sel === 0 ? 'disabled' : '') + ' aria-label="Move up"><i class="bi bi-arrow-up"></i></button><button class="btn btn-outline-green btn-xs" id="down" ' + (sel === arr.length - 1 ? 'disabled' : '') + ' aria-label="Move down"><i class="bi bi-arrow-down"></i></button>' +
        '<button class="btn btn-outline-danger btn-xs" id="del"><i class="bi bi-trash3"></i> ' + esc(L('លុប', 'Delete')) + '</button>') + '</div>' +
      (imgs.length ? '<div class="mb-3">' + imgs.map(function (im) { return imgWidget(im.key, im.label, im.bound, im.fb); }).join('') + '</div>' : '') +
      '<form id="entForm" class="row g-3 adm-form" novalidate>' + fields.map(function (f) { return fieldHTML(f, item); }).join('') +
      '<div class="col-12"><div class="alert alert-danger py-2 d-none" id="entErr" role="alert"></div><div class="d-flex flex-wrap gap-2">' +
      '<button class="btn btn-gold" type="submit"><i class="bi bi-check2-circle me-1"></i>' + esc(L('រក្សាទុក', 'Save')) + '</button>' +
      (e.fixed ? '<button class="btn btn-outline-danger" type="button" id="resetItem"><i class="bi bi-arrow-counterclockwise me-1"></i>' + esc(L('ត្រឡប់ទៅដើម', 'Restore default')) + '</button>'
        : '<button class="btn btn-outline-danger" type="button" id="resetList"><i class="bi bi-arrow-counterclockwise me-1"></i>' + esc(L('ត្រឡប់បញ្ជីទៅដើម', 'Restore default list')) + '</button>') +
      '</div></div></form></div>';
    var form = $('#entForm');
    form.addEventListener('input', function () { ui.dirty = true; });
    form.addEventListener('change', function () { ui.dirty = true; });
    form.addEventListener('click', function (ev) {
      if (ev.target.closest('.pl-add')) { var pl = ev.target.closest('.col-12').querySelector('.pl'); pl.insertAdjacentHTML('beforeend', plRow(['', ''])); pl.lastChild.querySelector('input').focus(); ui.dirty = true; }
      var d = ev.target.closest('.pl-del'); if (d) { d.closest('.pl-row').remove(); ui.dirty = true; }
    });
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var cand = collect(form, fields, item), err = S.V[e.v](cand), box = $('#entErr');
      if (err) { box.textContent = L('ទិន្នន័យមិនត្រឹមត្រូវ ឬខ្វះ៖ ', 'Invalid or missing: ') + err + L(' (តម្រូវទាំងភាសាខ្មែរ និងអង់គ្លេស)', ' (both Khmer and English are required)'); box.classList.remove('d-none'); return; }
      box.classList.add('d-none');
      Object.keys(cand).forEach(function (k) { item[k] = cand[k]; });
      ui.dirty = false; touch();
      toast(L('បានរក្សាទុក', 'Saved'));
      entView($('#admMain'), name);
    });
    var del = $('#del');
    if (del) del.addEventListener('click', function () {
      confirmDlg(L('លុបធាតុនេះ?', 'Delete this item?')).then(function (ok) { if (!ok) return; arr.splice(sel, 1); ui.dirty = false; touch(); entView($('#admMain'), name); });
    });
    var mv = function (d) { var j = sel + d; var t = arr[j]; arr[j] = arr[sel]; arr[sel] = t; ui.sel[name] = j; touch(); entView($('#admMain'), name); };
    if ($('#up')) $('#up').addEventListener('click', function () { mv(-1); });
    if ($('#down')) $('#down').addEventListener('click', function () { mv(1); });
    if ($('#resetItem')) $('#resetItem').addEventListener('click', function () {
      confirmDlg(L('ត្រឡប់ព័ត៌មានទាំងអស់របស់ខេត្តនេះទៅដើម?', 'Restore this province’s text to the defaults?')).then(function (ok) { if (ok) { e.reset(item); ui.dirty = false; touch(); entView($('#admMain'), name); } });
    });
    if ($('#resetList')) $('#resetList').addEventListener('click', function () {
      confirmDlg(L('ត្រឡប់បញ្ជីនេះទៅដើម? ធាតុដែលបានបន្ថែម/កែ នឹងបាត់។', 'Restore this whole list to the defaults? Added/edited items will be lost.')).then(function (ok) {
        if (!ok) return;
        arr.splice(0, arr.length); S.defaults.list(e.v).forEach(function (x) { arr.push(x); });
        ui.sel[name] = 0; ui.dirty = false; touch(); entView($('#admMain'), name);
      });
    });
  }

  /* ── Texts ───────────────────────────────────────────────────────────── */
  function textsView(m) {
    m.innerHTML = head('អត្ថបទគេហទំព័រ', 'Site texts', 'កែអត្ថបទទាំងអស់ដែលបង្ហាញលើគេហទំព័រ (ម៉ឺនុយ ចំណងជើង ប៊ូតុង សារ...) ជាភាសាខ្មែរ និងអង់គ្លេស។', 'Edit every visible label of the website (menus, titles, buttons, messages) in Khmer and English.') +
      '<div class="adm-card mb-3"><input class="form-control" id="txtQ" type="search" placeholder="' + esc(L('ស្វែងរក key ឬអត្ថបទ...', 'Search key or text...')) + '" value="' + esc(ui.txtQ) + '"></div><div id="txtRows"></div>';
    function draw() {
      var q = ui.txtQ.trim().toLowerCase(), keys = Object.keys(E.I18N.km).filter(function (k) {
        return !q || (k + ' ' + E.I18N.km[k] + ' ' + E.I18N.en[k]).toLowerCase().indexOf(q) > -1;
      });
      var shown = keys.slice(0, ui.txtLimit);
      $('#txtRows').innerHTML = shown.map(function (k) {
        var d = S.defaults.text(k), mod = d[0] !== E.I18N.km[k] || d[1] !== E.I18N.en[k];
        return '<div class="adm-card txt-row mb-2' + (mod ? ' mod' : '') + '" data-k="' + esc(k) + '"><div class="d-flex justify-content-between mb-2"><code>' + esc(k) + '</code>' +
          '<button class="btn btn-outline-danger btn-xs t-reset"' + (mod ? '' : ' style="display:none"') + '><i class="bi bi-arrow-counterclockwise"></i> ' + esc(L('ដើម', 'Reset')) + '</button></div>' +
          '<div class="row g-2"><div class="col-lg-6"><textarea class="form-control" rows="' + (E.I18N.km[k].length > 90 ? 3 : 1) + '" data-i="0" placeholder="ខ្មែរ">' + esc(E.I18N.km[k]) + '</textarea></div>' +
          '<div class="col-lg-6"><textarea class="form-control" rows="' + (E.I18N.en[k].length > 90 ? 3 : 1) + '" data-i="1" placeholder="English">' + esc(E.I18N.en[k]) + '</textarea></div></div></div>';
      }).join('') + (keys.length > shown.length ? '<div class="text-center my-3"><button class="btn btn-outline-green" id="txtMore">' + esc(L('បង្ហាញបន្ថែម', 'Show more')) + ' (' + (keys.length - shown.length) + ')</button></div>' : '') +
        (keys.length ? '' : '<p class="text-muted-ec">' + esc(L('រកមិនឃើញ', 'Nothing found')) + '</p>');
      var more = $('#txtMore'); if (more) more.addEventListener('click', function () { ui.txtLimit += 120; draw(); });
    }
    draw();
    $('#txtQ').addEventListener('input', function (ev) { ui.txtQ = ev.target.value; ui.txtLimit = 120; draw(); });
    $('#txtRows').addEventListener('input', function (ev) {
      var ta = ev.target.closest('textarea'), row = ev.target.closest('.txt-row');
      if (!ta || !row) return;
      var k = row.getAttribute('data-k'), v = ta.value.trim(), lang = ta.getAttribute('data-i') === '0' ? 'km' : 'en';
      ta.classList.toggle('is-invalid', !v);
      if (!v) return;
      E.I18N[lang][k] = v; touch();
      var d = S.defaults.text(k), mod = d[0] !== E.I18N.km[k] || d[1] !== E.I18N.en[k];
      row.classList.toggle('mod', mod); $('.t-reset', row).style.display = mod ? '' : 'none';
    });
    $('#txtRows').addEventListener('click', function (ev) {
      var b = ev.target.closest('.t-reset'); if (!b) return;
      var row = b.closest('.txt-row'), k = row.getAttribute('data-k'), d = S.defaults.text(k);
      E.I18N.km[k] = d[0]; E.I18N.en[k] = d[1]; touch(); draw();
    });
  }

  /* ── Settings ────────────────────────────────────────────────────────── */
  function settingsView(m) {
    var f = [['email', 'bi-envelope-fill', L('អ៊ីមែលទំនាក់ទំនង', 'Contact email')], ['phone', 'bi-telephone-fill', L('លេខទូរស័ព្ទ', 'Phone number')],
      ['facebook', 'bi-facebook', 'Facebook URL'], ['instagram', 'bi-instagram', 'Instagram URL'], ['youtube', 'bi-youtube', 'YouTube URL'], ['tiktok', 'bi-tiktok', 'TikTok URL'], ['telegram', 'bi-telegram', 'Telegram URL']];
    m.innerHTML = head('ការកំណត់', 'Settings', 'ព័ត៌មានទំនាក់ទំនង តំណបណ្ដាញសង្គម និងពាក្យសម្ងាត់ Admin។', 'Contact details, social links and the admin password.') +
      '<div class="row g-3"><div class="col-lg-7"><form class="adm-card adm-form row g-3" id="siteForm" novalidate>' +
      f.map(function (x) { return '<div class="col-md-6"><label class="form-label"><i class="bi ' + x[1] + ' me-1"></i>' + esc(x[2]) + '</label><input class="form-control" data-s="' + x[0] + '" value="' + esc(E.SITE[x[0]]) + '"><div class="invalid-feedback">' + esc(L('ទ្រង់ទ្រាយមិនត្រឹមត្រូវ', 'Invalid format')) + '</div></div>'; }).join('') +
      '<div class="col-12"><button class="btn btn-gold" type="submit"><i class="bi bi-check2-circle me-1"></i>' + esc(L('រក្សាទុក', 'Save')) + '</button></div></form>' +
      '<p class="small text-muted-ec mt-2">' + esc(L('អាសយដ្ឋាន និងម៉ោងធ្វើការ កែបានក្នុង «អត្ថបទគេហទំព័រ» (contact.addressV, contact.hoursV)។', 'Address and opening hours are edited under “Site texts” (contact.addressV, contact.hoursV).')) + '</p></div>' +
      '<div class="col-lg-5"><form class="adm-card adm-form" id="pwForm" novalidate><h2 class="h6 mb-3"><i class="bi bi-key-fill text-warning me-2"></i>' + esc(L('ប្តូរពាក្យសម្ងាត់', 'Change password')) + '</h2>' +
      '<div class="mb-2"><input class="form-control" type="password" id="pwOld" placeholder="' + esc(L('ពាក្យសម្ងាត់បច្ចុប្បន្ន', 'Current password')) + '" autocomplete="current-password"></div>' +
      '<div class="mb-2"><input class="form-control" type="password" id="pwNew" placeholder="' + esc(L('ពាក្យសម្ងាត់ថ្មី (≥ ៦)', 'New password (≥ 6)')) + '" autocomplete="new-password"></div>' +
      '<div class="mb-2"><input class="form-control" type="password" id="pwNew2" placeholder="' + esc(L('បញ្ជាក់ពាក្យសម្ងាត់ថ្មី', 'Confirm new password')) + '" autocomplete="new-password"></div>' +
      '<div class="text-danger small mb-2" id="pwErr"></div><button class="btn btn-green" type="submit">' + esc(L('ប្តូរ', 'Change')) + '</button></form></div></div>';
    $('#siteForm').addEventListener('submit', function (ev) {
      ev.preventDefault();
      var ok = true;
      $$('[data-s]', m).forEach(function (inp) {
        var k = inp.getAttribute('data-s'), v = inp.value.trim(), bad = S.V.site(k, v);
        inp.classList.toggle('is-invalid', !!bad); if (bad) ok = false; else E.SITE[k] = v;
      });
      if (ok) { touch(); toast(L('បានរក្សាទុក', 'Saved')); } else toast(L('សូមពិនិត្យព័ត៌មានក្នុងទម្រង់', 'Please check the form fields'), 'danger');
    });
    $('#pwForm').addEventListener('submit', function (ev) {
      ev.preventDefault();
      var err = $('#pwErr'), rec = stored(), nw = $('#pwNew').value;
      err.textContent = '';
      if (nw.length < 6) { err.textContent = L('ពាក្យសម្ងាត់ថ្មីត្រូវមានយ៉ាងតិច ៦ តួអក្សរ', 'New password needs at least 6 characters'); return; }
      if (nw !== $('#pwNew2').value) { err.textContent = L('ពាក្យសម្ងាត់មិនត្រូវគ្នា', 'Passwords do not match'); return; }
      hash($('#pwOld').value, rec.salt).then(function (h) {
        if (h !== rec.hash) { err.textContent = L('ពាក្យសម្ងាត់បច្ចុប្បន្នមិនត្រឹមត្រូវ', 'Current password is incorrect'); return; }
        var salt = randomSalt();
        hash(nw, salt).then(function (nh) { ls.set(PW, JSON.stringify({ salt: salt, hash: nh })); $('#pwForm').reset(); toast(L('បានប្តូរពាក្យសម្ងាត់', 'Password changed')); });
      });
    });
  }

  /* ── Start ───────────────────────────────────────────────────────────── */
  E.onLang(function () { if (isLogged()) panel(); else authView(); });
  window.addEventListener('pagehide', function () { S.flush(); });
  var h = (location.hash || '').slice(1);
  if (h && (h === 'dash' || h === 'images' || h === 'texts' || h === 'settings' || ENT[h])) ui.view = h;
  function init() { if (isLogged() && stored()) panel(); else authView(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { (window.EC_READY || Promise.resolve()).then(init, init); });
  else (window.EC_READY || Promise.resolve()).then(init, init);
})();
