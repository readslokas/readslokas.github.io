/* ============================================================
   favorites.js — a ☆ beside every sloka, and a "Favorites" row
   on the home page.
   Requires translit.js (RS) to be loaded first.

   Pages use it like this:
     RS.fav.decorate(li, href, title, num, meta)   put a star on a list row
     RS.fav.mountRow(el)                           the strip on the home page
     RS.fav.mountPage(el)                          the grouped list (favorites.html)
   meta = { d: deity heading, s: sub-heading } as the app shows them, so a
   favorite is filed under the same headings it is found under.
   Everything else (storing, keeping every star on the page in step,
   re-drawing the strip when the script is switched) happens here.

   Stored under localStorage 'rsFavs' as
     [{ h: 'file.html', t: 'title as authored', n: 'number or ""',
        d: 'deity heading', s: 'sub-heading' }, ...]
   newest first.  The title is kept as authored (Tamil / Devanagari /
   English) and shown through RS.convertName, so the strip follows the
   script picker like every other title in the app.
   ============================================================ */
(function (global) {
  'use strict';
  var RS = global.RS;
  if (!RS) return;

  var KEY = 'rsFavs';

  /* Pages that are lists of slokas, not slokas themselves. */
  var LIST_PAGES = {
    'home.html': 1, 'index.html': 1, 'favorites.html': 1, 'mylists.html': 1, 'support.html': 1, 'thiruppugazh.html': 1, 'thevaram.html': 1,
    'thiruvasagam.html': 1, 'vedas.html': 1, 'narayaneeyam.html': 1,
    'divyaprabandham.html': 1, 'thiruvisaippa.html': 1
  };

  /* ---------- storage ---------- */
  var mem = null;                       // fallback if localStorage is unavailable
  var cache = null;                     // parsed list, so thousands of rows don't each re-read storage
  function load() {
    if (cache) return cache;
    try {
      var raw = null;
      try { if (window.RSNative) raw = window.RSNative.get(KEY); } catch (e) {}
      if (!raw) raw = localStorage.getItem(KEY);
      var v = JSON.parse(raw || '[]');
      if (Array.isArray(v)) {
        return (cache = migrate(v.filter(function (x) { return x && x.h && x.t; })));
      }
    } catch (e) {}
    return (cache = mem || []);
  }
  function save(list) {
    mem = list;
    cache = list;
    var json = JSON.stringify(list);
    try { localStorage.setItem(KEY, json); } catch (e) {}
    try { if (window.RSNative) window.RSNative.set(KEY, json); } catch (e) {}   // survives WebView storage resets
  }

  function fileOf(href) {
    return String(href || '').split('#')[0].split('?')[0].split('/').pop();
  }
  function indexOf(list, h) {
    for (var i = 0; i < list.length; i++) if (list[i].h === h) return i;
    return -1;
  }
  function has(href) { return indexOf(load(), fileOf(href)) !== -1; }

  /* ---------- which headings a sloka lives under ---------- */
  // Deity headings in the order the home page lists them.
  // deities that now live inside another one on the home page (favourites saved earlier are moved too)
  var MOVED = { 'ஸ்ரீ வேங்கடேஶ்வரர்': 'மஹாவிஷ்ணு', 'ஸ்ரீ லக்ஷ்மி நரசிம்மர்': 'மஹாவிஷ்ணு',
                'ஸ்ரீ க்ருஷ்ணர்': 'மஹாவிஷ்ணு', 'ஸ்ரீ ராம்': 'மஹாவிஷ்ணு', 'ஸ்ரீ துர்கை': 'அம்பாள்' };
  function migrate(list) {
    list.forEach(function (x) {
      var to = MOVED[x.d];
      if (to) { x.s = x.d + (x.s ? ' \u203A ' + x.s : ''); x.d = to; }
    });
    return list;
  }

  var DEITY_ORDER = ['விநாயகர்', 'முருகன்', 'சிவபெருமான்', 'ஸ்ரீ காலபைரவர்', 'அம்பாள்',
    'மஹாவிஷ்ணு',
    'ஸ்ரீ தன்வந்தரி', 'மஹாலட்சுமி', 'ஸ்ரீ துளசி',
    'ஹனுமான்', 'சரஸ்வதி', 'ஸ்ரீ காயத்ரீ தேவி', 'ஐயப்பன்', 'ஸ்ரீ ஸூர்ய பகவான்',
    'நவக்ரஹங்கள்', 'குரு — தத்தாத்ரேயர்', 'ஸ்ரீ காஞ்சி மகா பெரியவா', 'ஷீரடி சாய்',
    'பொதுவான ஸ்லோகங்கள்', 'வேதம்'];

  // The big collections: deity, then the collection's own name.
  var SHIVA = 'சிவபெருமான்', VISHNU = 'மஹாவிஷ்ணு';
  var TP = { d: 'முருகன்', s: 'திருப்புகழ்' };
  var TV = { d: SHIVA, s: 'தேவாரம்' };
  var TS = { d: SHIVA, s: 'திருவாசகம்' };
  var TVI = { d: SHIVA, s: 'திருவிசைப்பா · திருப்பல்லாண்டு' };
  var DP = { d: VISHNU, s: 'நாலாயிர திவ்ய ப்ரபந்தம்' };
  var NR = { d: VISHNU, s: 'நாராயணீயம்' };
  var PAGE_COLL = {
    'thiruppugazh.html': TP, 'thevaram.html': TV, 'thiruvasagam.html': TS,
    'thiruvisaippa.html': TVI, 'divyaprabandham.html': DP, 'narayaneeyam.html': NR,
    'vedas.html': { d: 'வேதம்', s: '' }
  };
  // Sections as the search index names them.
  var SECTION_COLL = {
    'திருப்புகழ்': TP, 'தேவாரம்': TV, 'திருவாசகம்': TS, 'திருவிசைப்பா': TVI,
    'நாலாயிர திவ்ய ப்ரபந்தம்': DP
  };
  var FILE_META = {};                   // filled from the home page's own lists

  function metaFor(h, given) {
    if (given && given.d) return { d: given.d, s: given.s || '' };
    if (FILE_META[h]) return FILE_META[h];
    var page = PAGE_COLL[fileOf(global.location && global.location.pathname)];
    if (page) return page;
    if (/^thevaram_/.test(h)) return TV;
    if (/^dp_/.test(h)) return DP;
    if (/^rs_vishnu_narayaneeyam_/.test(h)) return NR;
    var sec = given && given.sec;
    if (sec) {
      if (SECTION_COLL[sec]) return SECTION_COLL[sec];
      if (DEITY_ORDER.indexOf(sec) !== -1) return { d: sec, s: '' };
    }
    return { d: '', s: '' };
  }

  function toggle(href, title, num, meta) {
    var h = fileOf(href), list = load(), i = indexOf(list, h);
    if (i !== -1) list.splice(i, 1);
    else {
      var m = metaFor(h, meta);
      list.unshift({ h: h, t: String(title || '').trim(), n: num ? String(num) : '',
                     d: m.d, s: m.s });
    }
    save(list);
    refresh();
    return i === -1;
  }

  /* ---------- look ---------- */
  var STAR = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
    '<path d="M12 2.6l2.9 6.1 6.7.8-4.9 4.6 1.3 6.6L12 17.4l-5.9 3.3 1.3-6.6L2.5 9.5l6.7-.8z"/></svg>';

  var CSS = [
    'li.has-fav{position:relative;}',
    'li.has-fav>a{padding-right:92px !important;box-sizing:border-box;}',
    '.fav-star{position:absolute;right:0;top:50%;transform:translateY(-50%);',
    '  width:44px;height:44px;padding:0;margin:0;border:0;background:transparent;',
    '  display:flex;align-items:center;justify-content:center;cursor:pointer;',
    '  -webkit-tap-highlight-color:transparent;}',
    'li.has-fav.hit>.fav-star{top:2px;transform:none;}',
    '.fav-star{background:url("data:image/svg+xml;utf8,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22%3E%3Cpath d=%22M12 2.6l2.9 6.1 6.7.8-4.9 4.6 1.3 6.6L12 17.4l-5.9 3.3 1.3-6.6L2.5 9.5l6.7-.8z%22 fill=%22none%22 stroke=%22%238B0000%22 stroke-width=%221.8%22 stroke-linejoin=%22round%22/%3E%3C/svg%3E") center/24px 24px no-repeat !important;}',
    '.fav-star.on{background-image:url("data:image/svg+xml;utf8,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22%3E%3Cpath d=%22M12 2.6l2.9 6.1 6.7.8-4.9 4.6 1.3 6.6L12 17.4l-5.9 3.3 1.3-6.6L2.5 9.5l6.7-.8z%22 fill=%22%238B0000%22 stroke=%22%238B0000%22 stroke-width=%221.8%22 stroke-linejoin=%22round%22/%3E%3C/svg%3E") !important;}',
    '.fav-star:active{background-size:30px 30px !important;}',
    '.fav-add{position:absolute;right:44px;top:50%;transform:translateY(-50%);width:44px;height:44px;padding:0;margin:0;border:0;cursor:pointer;-webkit-tap-highlight-color:transparent;background:url("data:image/svg+xml;utf8,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22%3E%3Ccircle cx=%2212%22 cy=%2212%22 r=%229%22 fill=%22none%22 stroke=%22%238B0000%22 stroke-width=%221.8%22/%3E%3Cpath d=%22M12 7.5v9M7.5 12h9%22 stroke=%22%238B0000%22 stroke-width=%221.8%22 stroke-linecap=%22round%22/%3E%3C/svg%3E") center/24px 24px no-repeat !important;}',
    'li.has-fav.hit>.fav-add{top:2px;transform:none;}',
    '.fav-add:active{background-size:30px 30px !important;}',

    /* the strip on the home page */
    '#favRow{display:flex;align-items:center;gap:8px;padding:8px 12px 0;min-height:40px;}',
    'body.view-cat #favRow{display:none;}',
    '#favRow .fav-label{flex:0 0 auto;display:flex;align-items:center;gap:4px;',
    '  font-size:14px;font-weight:700;color:#8B0000;text-decoration:none;}',
    '#favRow .fav-label svg{width:18px;height:18px;fill:#8B0000;stroke:#8B0000;stroke-width:1.5;stroke-linejoin:round;}',

    /* the grouped favorites page: deity > sub-heading > rows laid out like the list pages */
    '.fav-deity{padding:14px 4px 4px;font-size:17px;font-weight:700;color:#8B0000;',
    '  border-bottom:2px solid rgba(139,0,0,0.45);}',
    '.fav-sub{padding:9px 4px 2px 14px;font-size:14.5px;font-weight:700;color:#a06a2f;}',
    '.fav-items{list-style:none;margin:0;padding:0 0 4px 14px;}',
    '.fav-items li{border-bottom:1px solid rgba(139,0,0,0.15);}',
    '.fav-items a{display:flex;gap:9px;align-items:baseline;padding:10px 4px;',
    '  color:#8B0000;text-decoration:none;font-size:1.05em;}',
    '.fav-items a:active{background:rgba(139,0,0,0.06);}',
    '.fav-items .fnum{flex:0 0 auto;min-width:2.6em;font-size:0.8em;color:#a06a2f;}',
    '.fav-items .fttl{flex:1;min-width:0;line-height:1.35;}',
    '.fav-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px 14px;padding:16px 4px 8px;}',
    '.fav-tile{display:flex;flex-direction:column;align-items:center;gap:6px;text-decoration:none;color:#8B0000;text-align:center;min-width:0;}',
    '.fav-thumbwrap{position:relative;display:block;width:min(84px,100%);aspect-ratio:1/1;}',
    '.fav-thumbwrap .cat-thumb{width:100%;height:100%;border-width:2px;box-shadow:0 2px 6px rgba(0,0,0,0.25);display:block;}',
    '.fav-tile:active .cat-thumb{transform:scale(0.96);}',
    '.fav-badge{position:absolute;top:-5px;right:-5px;width:26px;height:26px;border-radius:50%;background:#8B0000;border:2px solid #dbbf79;display:flex;align-items:center;justify-content:center;box-shadow:0 1px 4px rgba(0,0,0,0.35);}',
    '.fav-badge svg{width:14px;height:14px;fill:#ffd24a;stroke:none;}',
    '.fav-generic{display:flex;width:100%;height:100%;align-items:center;justify-content:center;background:#fffaf0;}',
    '.fav-generic svg{width:44%;height:44%;fill:#dbbf79;stroke:#8B0000;stroke-width:1.5;}',
    '.fav-tname{font-size:12.5px;font-weight:700;line-height:1.25;overflow-wrap:anywhere;}',
    '.fav-bar{display:flex;align-items:center;gap:10px;padding:10px 0 2px;}',
    '.fav-back{flex:0 0 auto;width:34px;height:34px;border-radius:50%;border:1.5px solid #8B0000;display:flex;align-items:center;justify-content:center;}',
    '.fav-minithumb{width:38px;height:38px;border-radius:50%;overflow:hidden;border:1.5px solid #8B0000;flex:0 0 auto;display:block;}',
    '.fav-bar .fav-deity{padding:0;flex:1;}',
    '@media (min-width:560px){.fav-grid{grid-template-columns:repeat(auto-fill,minmax(120px,1fr));}}',
    '.fav-group{margin-top:6px;}',
    '.fav-gtitle{list-style:none;display:flex;align-items:center;gap:8px;cursor:pointer;user-select:none;font-size:16px;font-weight:700;color:#8B0000;border-bottom:1px solid rgba(139,0,0,0.2);padding:8px 0 4px;}',
    '.fav-gtitle::-webkit-details-marker{display:none;}',
    '.fav-gtitle .gname{flex:1;}',
    '.fav-gtitle .gcount{font-size:0.62em;font-weight:400;color:#a06a2f;}',
    '.fav-gtitle .gchev{font-size:12px;transition:transform 0.2s;}',
    '.fav-group[open] > .fav-gtitle .gchev{transform:rotate(180deg);}',
    '.fav-none{padding:24px 14px;color:#6b3a1a;font-size:.95em;}'
  ].join('\n');

  function injectCSS() {
    if (document.getElementById('rs-fav-css')) return;
    var st = document.createElement('style');
    st.id = 'rs-fav-css';
    st.textContent = CSS;
    (document.head || document.documentElement).appendChild(st);
  }

  /* ---------- stars on list rows ---------- */
  function paint(btn) {
    var h = btn.getAttribute('data-h'), on = indexOf(load(), h) !== -1;
    btn.classList.toggle('on', on);
    btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    btn.setAttribute('aria-label', RS.t(on ? 'favRemove' : 'favAdd'));
  }

  // one listener for every star on the page, instead of one per row
  document.addEventListener('click', function (e) {
    var ad = e.target.closest && e.target.closest('.fav-add');
    if (ad && ad._fav) {
      e.preventDefault();
      e.stopPropagation();
      if (global.RS && RS.lists && RS.lists.pick) RS.lists.pick({ h: ad._fav.h, t: ad._fav.t, n: ad._fav.n || '' });
      return;
    }
    var b = e.target.closest && e.target.closest('.fav-star');
    if (!b || !b._fav) return;
    e.preventDefault();
    e.stopPropagation();
    toggle(b._fav.h, b._fav.t, b._fav.n, b._fav.m);
  }, true);

  function decorate(li, href, title, num, meta) {
    var h = fileOf(href);
    if (!li || !h || LIST_PAGES[h] || li.querySelector('.fav-star')) return;
    // the home page's own lists are the reference for headings
    // Pages whose title is the opening line of the verse (Thevaram, Thiruvisaippa)
    // are filed by their temple and number instead, as the search index spells it.
    var tm = /^(?:thevaram|thirumurai)_(\d)_(\d+)\.html$/.exec(h);
    if (tm && meta && meta.l0) {
      title = String(meta.l0).split(' \u2014 ')[0].trim();
      num = tm[1] + '.' + tm[2];
    }
    if (meta && meta.d && !FILE_META[h] && meta.home) FILE_META[h] = { d: meta.d, s: meta.s || '' };
    injectCSS();
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'fav-star';
    btn.setAttribute('data-h', h);
    btn.setAttribute('data-rs-skip', '');
    btn._fav = { h: h, t: title, n: num, m: meta };   // read by the one shared click handler
    var add = document.createElement('button');
    add.type = 'button';
    add.className = 'fav-add';
    add.setAttribute('data-rs-skip', '');
    add.setAttribute('aria-label', RS.t('listAddTo'));
    add._fav = btn._fav;
    li.classList.add('has-fav');
    li.appendChild(add);
    li.appendChild(btn);
    paint(btn);
  }

  // remember where a home-page sloka is filed, without building its buttons yet
  function note(href, meta) {
    var h = fileOf(href);
    if (h && meta && meta.d && !FILE_META[h]) FILE_META[h] = { d: meta.d, s: meta.s || '' };
  }

  /* ---------- the strip ---------- */
  var rowEl = null;

  function shown(f, lang) {
    var t = RS.convertName(f.t, lang);
    return (f.n ? f.n + ' ' : '') + t;
  }

  function renderRow() {
    if (!rowEl) return;
    rowEl.innerHTML = '';

    var label = document.createElement('a');
    label.className = 'fav-label';
    label.href = 'favorites.html';
    label.innerHTML = STAR;
    var name = document.createElement('span');
    name.textContent = RS.t('favTitle') + ' \u203A';
    label.appendChild(name);
    rowEl.appendChild(label);

  }

  function mountRow(el) {
    injectCSS();
    rowEl = el;
    el.setAttribute('data-rs-skip', '');   // titles are converted here, not by translitTree
    renderRow();
  }

  /* ---------- the grouped list: deity > sub-heading > slokas ---------- */
  var pageEl = null;

  function renderPage() {
    if (!pageEl) return;
    var lang = RS.getLang(), list = load();
    pageEl.innerHTML = '';
    if (!list.length) {
      var none = document.createElement('div');
      none.className = 'fav-none';
      none.textContent = RS.t('favEmpty');
      pageEl.appendChild(none);
      return;
    }
    // deity -> sub-heading -> items, deities in the home page's order,
    // sub-headings and items in the order they were starred (newest first)
    var byDeity = {}, deities = [];
    list.forEach(function (f) {
      var m = (f.d !== undefined) ? { d: f.d, s: f.s || '' } : metaFor(f.h);
      var g = byDeity[m.d];
      if (!g) { g = byDeity[m.d] = { subs: {}, order: [] }; deities.push(m.d); }
      var sg = g.subs[m.s];
      if (!sg) { sg = g.subs[m.s] = []; g.order.push(m.s); }
      sg.push(f);
    });
    function rank(d) {
      var i = DEITY_ORDER.indexOf(d);
      return i === -1 ? 999 : i;
    }
    deities.sort(function (a, b) { return rank(a) - rank(b); });
    // the same conversion every title in the app goes through, Tamil included
    // (some names are authored in Devanagari or English)
    function conv(t) { return RS.convertName(t, lang); }

    var sel = selectedDeity();
    if (sel !== null && byDeity[sel]) { renderDeity(sel, byDeity[sel], conv); return; }

    // ---- overview: one icon per deity that has favourites, starred ----
    var grid = document.createElement('div');
    grid.className = 'fav-grid';
    deities.forEach(function (d) {
      var a = document.createElement('a');
      a.className = 'fav-tile';
      a.href = '#d=' + encodeURIComponent(d);
      var th = document.createElement('span');
      th.className = 'cat-thumb';
      var ic = (global.RS_DEITY_ICONS || {})[d];
      th.innerHTML = ic || '<span class="fav-generic">' + STAR + '</span>';
      var badge = document.createElement('span');
      badge.className = 'fav-badge';
      badge.innerHTML = STAR;
      var box = document.createElement('span');
      box.className = 'fav-thumbwrap';
      box.appendChild(th);
      box.appendChild(badge);
      var nm = document.createElement('span');
      nm.className = 'fav-tname';
      nm.textContent = d ? conv(d) : RS.t('favOther');
      a.appendChild(box);
      a.appendChild(nm);
      grid.appendChild(a);
    });
    pageEl.appendChild(grid);
  }

  var openSubs = {};   // which sub-headings are expanded (kept across re-renders)

  // the deity named in the address (#d=...), or null for the overview
  function selectedDeity() {
    var m = /^#d=(.*)$/.exec(global.location.hash || '');
    if (!m) return null;
    try { return decodeURIComponent(m[1]); } catch (e) { return null; }
  }

  // one deity: back arrow + name, then the sub-headings and starred slokas
  function renderDeity(d, g, conv) {
    var bar = document.createElement('div');
    bar.className = 'fav-bar';
    var back = document.createElement('a');
    back.className = 'fav-back';
    back.href = '#';
    back.setAttribute('aria-label', 'Back');
    back.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#8B0000" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>';
    back.addEventListener('click', function (e) {
      e.preventDefault();
      if (global.history.length > 1) global.history.back(); else global.location.hash = '';
    });
    var ic = (global.RS_DEITY_ICONS || {})[d];
    var th = document.createElement('span');
    th.className = 'cat-thumb fav-minithumb';
    th.innerHTML = ic || '';
    var h1 = document.createElement('div');
    h1.className = 'fav-deity';
    h1.textContent = d ? conv(d) : RS.t('favOther');
    bar.appendChild(back);
    if (ic) bar.appendChild(th);
    bar.appendChild(h1);
    pageEl.appendChild(bar);
    // like the home page: slokas with no sub-heading first, then collapsible sub-headings
    g.order.sort(function (a, b) { return (b === '') - (a === ''); });
    g.order.forEach(function (sub) {
      var ul = document.createElement('ul');
      ul.className = 'fav-items';
      g.subs[sub].forEach(function (f) {
        var li = document.createElement('li');
        var a = document.createElement('a');
        a.href = f.h;
        if (f.n) {
          var num = document.createElement('span');
          num.className = 'fnum';
          num.textContent = f.n;
          a.appendChild(num);
        }
        var ttl = document.createElement('span');
        ttl.className = 'fttl';
        ttl.textContent = conv(f.t);
        a.appendChild(ttl);
        li.appendChild(a);
        decorate(li, f.h, f.t, f.n, { d: f.d, s: f.s });
        ul.appendChild(li);
      });
      if (!sub) { pageEl.appendChild(ul); return; }
      var det = document.createElement('details');
      det.className = 'fav-group';
      if (openSubs[d + '\u0001' + sub]) det.open = true;
      det.addEventListener('toggle', function () { openSubs[d + '\u0001' + sub] = det.open; });
      var sm = document.createElement('summary');
      sm.className = 'fav-gtitle';
      var gn = document.createElement('span'); gn.className = 'gname'; gn.textContent = conv(sub);
      var gc = document.createElement('span'); gc.className = 'gcount'; gc.textContent = g.subs[sub].length;
      var gv = document.createElement('span'); gv.className = 'gchev'; gv.innerHTML = '&#9662;';
      sm.appendChild(gn); sm.appendChild(gc); sm.appendChild(gv);
      det.appendChild(sm);
      det.appendChild(ul);
      pageEl.appendChild(det);
    });
  }

  function mountPage(el) {
    injectCSS();
    pageEl = el;
    el.setAttribute('data-rs-skip', '');
    renderPage();
  }

  /* ---------- keep everything in step ---------- */
  function refresh() {
    Array.prototype.forEach.call(document.querySelectorAll('.fav-star'), paint);
    renderRow();
    renderPage();
  }
  // Back / Forward can bring a page back from memory with stale stars.
  global.addEventListener('pageshow', function () { cache = null; refresh(); });
  global.addEventListener('hashchange', function () { renderPage(); global.scrollTo(0, 0); });

  RS.fav = { list: load, has: has, toggle: toggle, decorate: decorate, note: note,
             mountRow: mountRow, mountPage: mountPage, refresh: refresh };
})(typeof window !== 'undefined' ? window : globalThis);
