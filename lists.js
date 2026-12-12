/* My lists: the person's own headings (Morning, Evening ...) holding slokas they
   choose, in an order they set.  Stored like the favourites: localStorage, mirrored
   to the app's native store when present.
   list = { id, name, items: [ { h, t, n } ] } */
(function (global) {
  'use strict';
  var KEY = 'rsLists';
  var cache = null;

  function load() {
    if (cache) return cache;
    try {
      var raw = null;
      try { if (global.RSNative) raw = global.RSNative.get(KEY); } catch (e) {}
      if (!raw) raw = global.localStorage.getItem(KEY);
      var v = JSON.parse(raw || '[]');
      if (Array.isArray(v)) {
        v = v.filter(function (l) { return l && l.id && typeof l.name === 'string'; });
        v.forEach(function (l) { l.items = (Array.isArray(l.items) ? l.items : []).filter(function (i) { return i && i.h && i.t; }); });
        return (cache = v);
      }
    } catch (e) {}
    return (cache = []);
  }
  function save() {
    var json = JSON.stringify(cache || []);
    try { global.localStorage.setItem(KEY, json); } catch (e) {}
    try { if (global.RSNative) global.RSNative.set(KEY, json); } catch (e) {}
  }
  function byId(id) { return load().filter(function (l) { return l.id === id; })[0]; }
  function move(arr, i, d) {
    var j = i + d;
    if (j < 0 || j >= arr.length) return;
    var x = arr[i]; arr[i] = arr[j]; arr[j] = x;
  }
  function fileOf(h) { return String(h || '').split('#')[0].split('?')[0]; }

  var api = {
    list: load,
    create: function (name) { var l = { id: 'l' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), name: name, items: [] }; load().push(l); save(); return l; },
    rename: function (id, name) { var l = byId(id); if (l) { l.name = name; save(); } },
    remove: function (id) { cache = load().filter(function (l) { return l.id !== id; }); save(); },
    moveList: function (id, d) { var a = load(), i = a.indexOf(byId(id)); move(a, i, d); save(); },
    addItem: function (id, it) {
      var l = byId(id); if (!l) return;
      if (l.items.some(function (x) { return fileOf(x.h) === fileOf(it.h); })) return;
      l.items.push({ h: fileOf(it.h), t: it.t, n: it.n || '' }); save();
    },
    removeItem: function (id, i) { var l = byId(id); if (l) { l.items.splice(i, 1); save(); } },
    reorderLists: function (order) { var a = load(); cache = order.map(function (i) { return a[i]; }); save(); },
    reorder: function (id, order) { var l = byId(id); if (l) { l.items = order.map(function (i) { return l.items[i]; }); save(); } },
    moveItem: function (id, i, d) { var l = byId(id); if (l) { move(l.items, i, d); save(); } },
    has: function (id, h) { var l = byId(id); return !!l && l.items.some(function (x) { return x.h === fileOf(h); }); }
  };

  /* ---------------- page ---------------- */
  var pageEl = null, editMode = false, openMap = {};

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function btn(cls, label, aria, fn) {
    var b = el('button', cls, label);
    b.type = 'button';
    b.setAttribute('data-rs-skip', '');
    if (aria) b.setAttribute('aria-label', aria);
    b.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); fn(e); });
    return b;
  }
  function conv(t) { return RS.convertName(t, RS.getLang()); }

  // Drag handle at the end of a row: hold it and slide up or down. The other rows slide
  // out of the way, so the gap shows exactly where the row will land when you let go.
  function enableDrag(handle, row, container, selector, onDrop) {
    handle.style.touchAction = 'none';
    handle.addEventListener('pointerdown', function (e) {
      e.preventDefault(); e.stopPropagation();
      try { handle.setPointerCapture(e.pointerId); } catch (x) {}
      container.classList.add('is-dragging');            // (collapses whole lists while a list is dragged)
      var all = Array.prototype.filter.call(container.children, function (n) { return n.matches(selector); });
      var i = all.indexOf(row), sy = global.pageYOffset;
      var tops = all.map(function (n) { return n.getBoundingClientRect().top + sy; });
      var hs = all.map(function (n) { return n.getBoundingClientRect().height; });
      var gap = all.length > 1 ? Math.max(0, tops[1] - tops[0] - hs[0]) : 0;
      var startPage = e.clientY + sy, lastClientY = e.clientY, raf = 0, order = all.slice();
      row.classList.add('dragging');

      function layout() {
        var pageY = lastClientY + global.pageYOffset;
        var center = pageY - startPage + tops[i] + hs[i] / 2, t = 0;
        all.forEach(function (n, k) { if (k !== i && center > tops[k] + hs[k] / 2) t++; });
        order = all.filter(function (n) { return n !== row; });
        order.splice(t, 0, row);
        var y = tops[0];
        order.forEach(function (n) {
          var k = all.indexOf(n);
          if (n === row) n.style.transform = 'translateY(' + (pageY - startPage) + 'px)';
          else { n.classList.add('shifting'); n.style.transform = 'translateY(' + (y - tops[k]) + 'px)'; }
          y += hs[k] + gap;
        });
      }
      function tick() {
        var dy = lastClientY < 90 ? -12 : (lastClientY > global.innerHeight - 90 ? 12 : 0);
        if (dy) { global.scrollBy(0, dy); layout(); }
        raf = global.requestAnimationFrame(tick);
      }
      function move(ev) { lastClientY = ev.clientY; layout(); }
      function up() {
        global.cancelAnimationFrame(raf);
        handle.removeEventListener('pointermove', move);
        handle.removeEventListener('pointerup', up);
        handle.removeEventListener('pointercancel', up);
        all.forEach(function (n) { n.style.transform = ''; n.classList.remove('shifting', 'dragging'); });
        container.classList.remove('is-dragging');
        onDrop(order.map(function (n) { return +n.getAttribute('data-i'); }));
      }
      handle.addEventListener('pointermove', move);
      handle.addEventListener('pointerup', up);
      handle.addEventListener('pointercancel', up);
      raf = global.requestAnimationFrame(tick);
    });
  }
  function grab() {
    return btn('ib grab', '\u2261', RS.t('listUp') + ' / ' + RS.t('listDown'), function () {});
  }

  function render() {
    if (!pageEl) return;
    var lists = load();
    pageEl.innerHTML = '';
    pageEl.setAttribute('data-rs-skip', '');

    var tools = el('div', 'tools');
    tools.appendChild(btn('tbtn fill', '+ ' + RS.t('listNew'), '', function () { nameDialog('', function (n) { var l = api.create(n); openMap[l.id] = true; render(); }); }));
    if (lists.length) tools.appendChild(btn('tbtn', editMode ? RS.t('listDone') : RS.t('listEdit'), '', function () { editMode = !editMode; render(); }));
    pageEl.appendChild(tools);

    if (!lists.length) { pageEl.appendChild(el('div', 'none', RS.t('listEmpty'))); return; }

    lists.forEach(function (l, li) {
      var det = el('details', 'ml');
      det.setAttribute('data-i', li);
      if (openMap[l.id] !== false) det.open = true;
      det.addEventListener('toggle', function () { openMap[l.id] = det.open; });

      var sm = el('summary');
      sm.appendChild(el('span', 'gname', l.name));
      sm.appendChild(el('span', 'gcount', String(l.items.length)));
      if (editMode) {
        sm.appendChild(btn('ib', '✎', RS.t('listRename'), function () { nameDialog(l.name, function (n) { api.rename(l.id, n); render(); }); }));
        sm.appendChild(btn('ib del', '✕', RS.t('listDelete'), function () { confirmDialog(RS.t('listDeleteAsk') + '\n' + l.name, function () { api.remove(l.id); render(); }); }));
      } else {
        sm.appendChild(el('span', 'gchev', '▾'));
      }
      var gh = grab(); sm.appendChild(gh);
      enableDrag(gh, det, pageEl, 'details.ml', function (order) { api.reorderLists(order); render(); });
      det.appendChild(sm);

      var body = el('div', 'body');
      if (!l.items.length) body.appendChild(el('div', 'empty', RS.t('listNoItems')));
      else {
        var ul = el('ul', 'items');
        l.items.forEach(function (it, i) {
          var row = el('li');
          row.setAttribute('data-i', i);
          var a = el('a');
          a.href = it.h;
          if (it.n) a.appendChild(el('span', 'fnum', it.n));
          a.appendChild(el('span', 'fttl', conv(it.t)));
          row.appendChild(a);
          if (editMode) row.appendChild(btn('ib del', '\u2715', RS.t('listRemove'), function () { api.removeItem(l.id, i); render(); }));
          var ih = grab(); row.appendChild(ih);
          enableDrag(ih, row, ul, 'li', function (order) { api.reorder(l.id, order); render(); });
          ul.appendChild(row);
        });
        body.appendChild(ul);
      }
      if (editMode) body.appendChild(btn('tbtn addbtn', '+ ' + RS.t('listAdd'), '', function () { picker(l.id); }));
      det.appendChild(body);
      pageEl.appendChild(det);
    });
  }

  /* ---------------- dialogs (WebView has no usable prompt/confirm) ---------------- */
  function sheet(build) {
    injectCSS();
    var shade = el('div', 'rl-shade'), box = el('div', 'rl-sheet');
    shade.appendChild(box);
    function close() { if (shade.parentNode) shade.parentNode.removeChild(shade); }
    shade.addEventListener('click', function (e) { if (e.target === shade) close(); });
    build(box, close);
    document.body.appendChild(shade);
    return close;
  }

  function nameDialog(initial, done) {
    sheet(function (box, close) {
      box.appendChild(el('h2', '', RS.t('listsTitle')));
      var inp = el('input'); inp.type = 'text'; inp.value = initial; inp.maxLength = 60;
      inp.placeholder = RS.t('listNamePh');
      var err = el('div', 'rl-err');
      function ok() {
        var v = inp.value.replace(/\s+/g, ' ').trim();
        if (!v) { err.textContent = RS.t('listNameNeeded'); return; }
        close(); done(v);
      }
      inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') ok(); });
      var row = el('div', 'rl-row');
      row.appendChild(btn('rl-btn', RS.t('listCancel'), '', close));
      row.appendChild(btn('rl-btn fill', RS.t('listSave'), '', ok));
      box.appendChild(inp); box.appendChild(err); box.appendChild(row);
      setTimeout(function () { inp.focus(); }, 50);
    });
  }

  function confirmDialog(msg, yes) {
    sheet(function (box, close) {
      var p = el('div', '', msg); p.style.cssText = 'white-space:pre-line;font-size:16px;line-height:1.5;margin-bottom:4px;';
      box.appendChild(p);
      var row = el('div', 'rl-row');
      row.appendChild(btn('rl-btn', RS.t('listCancel'), '', close));
      row.appendChild(btn('rl-btn fill', RS.t('listDelete'), '', function () { close(); yes(); }));
      box.appendChild(row);
    });
  }


  /* shared look of the dialogs (used on every page that has the + button) */
  function injectCSS() {
    if (document.getElementById('rs-lists-css')) return;
    var st = document.createElement('style');
    st.id = 'rs-lists-css';
    st.textContent = [
      '.rl-shade{position:fixed;left:0;top:0;right:0;bottom:0;z-index:1000;background:rgba(0,0,0,.5);display:flex;align-items:flex-end;justify-content:center;}',
      '.rl-sheet{box-sizing:border-box;width:100%;max-width:560px;max-height:86vh;background:#fffaf0;color:#8B0000;border-radius:16px 16px 0 0;padding:14px 14px 16px;display:flex;flex-direction:column;box-shadow:0 -4px 16px rgba(0,0,0,.3);font-family:inherit;}',
      '.rl-sheet h2{margin:0 0 10px;font-size:16px;overflow-wrap:anywhere;}',
      '.rl-sheet input{box-sizing:border-box;width:100%;font:inherit;font-size:16px;padding:10px 12px;border:1.5px solid #8B0000;border-radius:10px;background:#fff;color:#333;}',
      '.rl-row{display:flex;gap:8px;margin-top:12px;}',
      '.rl-btn{flex:1;font:inherit;font-size:14.5px;font-weight:700;color:#8B0000;background:transparent;border:1.5px solid #8B0000;border-radius:10px;padding:9px 10px;cursor:pointer;}',
      '.rl-btn.fill{background:#8B0000;color:#fffaf0;}',
      '.rl-err{color:#b03030;font-size:13px;margin-top:6px;min-height:1em;}',
      '.rl-res{overflow-y:auto;margin-top:8px;flex:1;-webkit-overflow-scrolling:touch;}',
      '.rl-lab{font-size:12.5px;font-weight:700;color:#a06a2f;padding:6px 2px;}',
      '.rl-it{display:flex;align-items:center;gap:8px;padding:8px 2px;border-bottom:1px solid rgba(139,0,0,0.15);}',
      '.rl-t{flex:1;min-width:0;font-size:15px;line-height:1.3;overflow-wrap:anywhere;}',
      '.rl-c{display:block;font-size:11.5px;color:#a06a2f;}',
      '.rl-ib{flex:0 0 auto;width:34px;height:34px;border-radius:50%;border:1.5px solid #8B0000;background:#fffaf0;color:#8B0000;font:inherit;font-size:17px;line-height:1;display:flex;align-items:center;justify-content:center;padding:0;cursor:pointer;}',
      '.rl-it.in .rl-ib{background:#8B0000;color:#ffd24a;}'
    ].join('\n');
    document.head.appendChild(st);
  }

  /* ---------------- "+" next to a sloka: choose which of my lists it goes in ---------------- */
  function pick(item) {
    sheet(function (box, close) {
      box.appendChild(el('h2', '', RS.t('listAddTo') + ' \u2014 ' + conv(item.t)));
      var res = el('div', 'rl-res');
      var row = el('div', 'rl-row');
      row.appendChild(btn('rl-btn', RS.t('listClose'), '', close));
      row.appendChild(btn('rl-btn fill', '+ ' + RS.t('listNew'), '', function () {
        nameDialog('', function (n) { var l = api.create(n); api.addItem(l.id, item); close(); pick(item); });
      }));
      box.appendChild(res); box.appendChild(row);
      var lists = load();
      if (!lists.length) res.appendChild(el('div', 'rl-lab', RS.t('listEmpty')));
      lists.forEach(function (l) {
        var r = el('div', 'rl-it');
        r.setAttribute('data-rs-skip', '');
        var t = el('span', 'rl-t', l.name);
        r.appendChild(t);
        function mark() { var on = api.has(l.id, item.h); r.classList.toggle('in', on); b.textContent = on ? '\u2713' : '+'; }
        var b = btn('rl-ib', '+', '', function () {
          if (api.has(l.id, item.h)) {
            var k = -1; l.items.forEach(function (x, i) { if (x.h === String(item.h).split('#')[0]) k = i; });
            if (k > -1) api.removeItem(l.id, k);
          } else api.addItem(l.id, item);
          mark();
          setTimeout(close, 250);   // done: show the tick briefly, then close
        });
        r.appendChild(b); mark();
        r.addEventListener('click', function (e) { if (e.target !== b) b.click(); });
        res.appendChild(r);
      });
    });
  }

  /* ---------------- picker: favourites first, then search of every sloka ---------------- */
  var idx = { state: 'cold', pages: null };
  function loadIndex(cb) {
    if (idx.state === 'ready') return cb();
    if (idx.state === 'loading') { idx.wait.push(cb); return; }
    idx.state = 'loading'; idx.wait = [cb];
    var s = document.createElement('script');
    s.src = 'search-index.js';
    function fin(ok) {
      idx.pages = ok && typeof RS_INDEX !== 'undefined' ? RS_INDEX : [];
      idx.state = 'ready';
      idx.wait.forEach(function (f) { f(); });
    }
    s.onload = function () { fin(true); };
    s.onerror = function () { fin(false); };
    document.head.appendChild(s);
  }
  function fold(s) {
    return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
      .replace(/[^a-z0-9ऀ-෿]/g, '').replace(/(.)\1+/g, '$1');
  }

  // same filing the favourites use for Thevaram-style pages, whose title is the opening line
  function itemFrom(h, t, c, l0) {
    var n = '';
    var tm = /^(?:thevaram|thirumurai)_(\d)_(\d+)\.html$/.exec(h);
    if (tm && l0) { t = String(l0).split(' — ')[0].trim(); n = tm[1] + '.' + tm[2]; }
    return { h: h, t: t, n: n, c: c };
  }

  function picker(listId) {
    sheet(function (box, close) {
      box.appendChild(el('h2', '', RS.t('listAdd') + ' — ' + (byId(listId) || {}).name));
      var inp = el('input'); inp.type = 'search'; inp.placeholder = RS.t('listSearchPh');
      inp.setAttribute('data-rs-skip', '');
      var res = el('div', 'rl-res');
      var row = el('div', 'rl-row'); row.appendChild(btn('rl-btn', RS.t('listClose'), '', function () { close(); render(); }));
      box.appendChild(inp); box.appendChild(res); box.appendChild(row);

      function addRow(it, parent) {
        var r = el('div', 'rl-it');
        var t = el('span', 'rl-t', conv(it.t));
        if (it.c) t.appendChild(el('span', 'rl-c', conv(it.c)));
        var b = btn('rl-ib', api.has(listId, it.h) ? '✓' : '+', '', function () {
          if (api.has(listId, it.h)) return;
          api.addItem(listId, it); b.textContent = '✓'; r.classList.add('in');
        });
        if (api.has(listId, it.h)) r.classList.add('in');
        r.appendChild(t); r.appendChild(b); parent.appendChild(r);
      }

      function draw() {
        var q = inp.value.trim();
        res.innerHTML = '';
        if (!q) {
          var favs = (RS.fav && RS.fav.list()) || [];
          if (favs.length) {
            res.appendChild(el('div', 'rl-lab', RS.t('listFromFavs')));
            favs.forEach(function (f) { addRow({ h: f.h, t: f.t, n: f.n || '', c: f.s || f.d || '' }, res); });
          }
          return;
        }
        if (idx.state !== 'ready') { res.appendChild(el('div', 'rl-lab', RS.t('listLoading'))); loadIndex(draw); return; }
        var lang = RS.getLang(), ql = q.toLowerCase(), qf = fold(q), out = [];
        for (var i = 0; i < idx.pages.length && out.length < 60; i++) {
          var p = idx.pages[i], shown = conv(p[1]);
          if (p[1].toLowerCase().indexOf(ql) !== -1 || shown.toLowerCase().indexOf(ql) !== -1 ||
              (qf.length >= 2 && (fold(shown).indexOf(qf) !== -1 || fold(RS.convertName(p[1], 'en')).indexOf(qf) !== -1))) {
            out.push(itemFrom(p[0], p[1], p[2], p[3] && p[3][0]));
          }
        }
        if (!out.length) res.appendChild(el('div', 'rl-lab', RS.t('listNoMatch')));
        out.forEach(function (it) { addRow(it, res); });
      }
      var tmr = null;
      inp.addEventListener('input', function () { clearTimeout(tmr); tmr = setTimeout(draw, 180); });
      draw();
    });
  }

  api.pick = pick;
  api.mountPage = function (el0) { pageEl = el0; render(); };
  api.refresh = render;
  global.RS = global.RS || {};
  global.RS.lists = api;
})(window);
