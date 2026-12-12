/* ============================================================
   langswitch.js — wires the script picker into a page
   Requires translit.js to be loaded first.

   A page opts in by:
     <script src="translit.js"></script>
     <script src="langswitch.js"></script>
   and then calling RS.mount({picker: '<css selector for the header>'}).

   Everything visible under <body> is transliterated, except elements
   carrying data-rs-skip.  Elements with data-rs-ui="key" take their text
   (or placeholder) from the UI table in translit.js instead.
   ============================================================ */
(function (global) {
  'use strict';
  var RS = global.RS;
  if (!RS) return;

  var original = new WeakMap();     // text node -> its text as authored

  /* Text inside these is a name, not verse: it gets looked up in the name
     table and title-cased, rather than spelled out letter by letter. */
  var TITLE_SEL = [
    '.cat-name', '.gname', '.group-title', '.sloka-link', '.cat-tag',
    '#resultList a', '#list a', '.subtab .lbl', '.subhead', '.dh-name', '.dh-tabs .lbl', '.dh-icons .lbl', '.coll-card', '.vhead', '.veda-head', '.chip',
    '.header h1', '.ttl', '.venue', '.deva', '.ta', '.count', '#empty'
    // .src and .num are citations, not names — left as plain transliteration
  ].join(',');

  function isTitleNode(node) {
    var el = node.parentElement;
    return !!(el && el.closest && el.closest(TITLE_SEL));
  }

  /* ---------- transliterate every text node under root ---------- */
  /* Deity sections on the home page that are not on screen are skipped here and
     converted when they are opened (home.html calls translitTree on the section). */
  function translitTree(root, lang) {
    if (!root) return;
    lang = lang || RS.getLang();
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        if (!n.nodeValue || !n.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        var p = n.parentNode;
        while (p && p !== root.parentNode) {
          if (p.nodeName === 'SCRIPT' || p.nodeName === 'STYLE' ||
              p.nodeName === 'OPTION' ||
              (p.nodeName === 'DETAILS' && p.classList.contains('category') && !p.classList.contains('current')) ||
              (p.hasAttribute && (p.hasAttribute('data-rs-skip') ||
                                  p.hasAttribute('data-rs-ui')))) {
            return NodeFilter.FILTER_REJECT;
          }
          p = p.parentNode;
        }
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var nodes = [], n;
    while ((n = walker.nextNode())) nodes.push(n);
    nodes.forEach(function (node) {
      if (!original.has(node)) original.set(node, node.nodeValue);
      var src = original.get(node);
      node.nodeValue = isTitleNode(node) ? RS.convertName(src, lang)
                                         : RS.convert(src, lang);
    });
  }

  /* ---------- fill in the app's own labels ---------- */
  function applyUI(root, lang) {
    (root || document).querySelectorAll('[data-rs-ui]').forEach(function (el) {
      var key = el.getAttribute('data-rs-ui');
      var val = (RS.UI[lang] || RS.UI.ta)[key];
      if (val === undefined) return;
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') el.placeholder = val;
      else if (el.hasAttribute('data-rs-ui-attr')) el.setAttribute(el.getAttribute('data-rs-ui-attr'), val);
      else el.textContent = val;
    });
  }

  /* ---------- search-box hints and tooltips written in Tamil ---------- */
  function applyAttrs(root, lang) {
    (root || document).querySelectorAll('input[placeholder]:not([data-rs-ui]), [aria-label]').forEach(function (el) {
      ['placeholder', 'aria-label'].forEach(function (attr) {
        if (!el.hasAttribute(attr)) return;
        if (attr === 'aria-label' && el.classList.contains('rs-lang')) return;
        var key = 'data-rs-orig-' + attr;
        if (!el.hasAttribute(key)) {
          if (!/[\u0B80-\u0BFF]/.test(el.getAttribute(attr))) return;   // only Tamil text
          el.setAttribute(key, el.getAttribute(attr));
        }
        el.setAttribute(attr, RS.convertName(el.getAttribute(key), lang));
      });
    });
  }

  /* ---------- the picker itself ---------- */
  var CSS = [
    '.rs-lang{',
    '  -webkit-appearance:none;appearance:none;',
    '  font-family:inherit;font-size:13px;font-weight:600;',
    '  color:#8B0000;background:#dbbf79;',
    '  border:1.5px solid rgba(0,0,0,0.18);border-radius:999px;',
    '  padding:6px 26px 6px 12px;cursor:pointer;line-height:1.2;',
    '  background-image:url("data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 12 8\'><path d=\'M1 1l5 5 5-5\' fill=\'none\' stroke=\'%238B0000\' stroke-width=\'2\'/></svg>");',
    '  background-repeat:no-repeat;background-position:right 9px center;background-size:10px;',
    '  flex:0 0 auto;max-width:42vw;',
    '}',
    '.rs-lang:focus{outline:2px solid #fffaf0;outline-offset:1px;}',
    /* dark reader pages (style.css body is black) */
    '#controls .rs-lang{background-color:#87CEEB;color:#0b2a3d;border-color:rgba(0,0,0,0.3);',
    '  height:var(--ctrl-btn-h);margin:4px;border-radius:4px;padding:0 24px 0 10px;',
    '  background-image:url("data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 12 8\'><path d=\'M1 1l5 5 5-5\' fill=\'none\' stroke=\'%230b2a3d\' stroke-width=\'2\'/></svg>");',
    '  background-position:right 7px center;}',
    /* keep the page steady: no sideways drift or edge bounce */
    'html{overscroll-behavior:none;}',
    'body{overflow-x:hidden;}',
    '.rs-note{',
    '  font-size:0.78em;line-height:1.5;padding:8px 12px;margin:0;',
    '  background:rgba(255,193,7,0.14);border-left:3px solid #c8952b;color:#7a5a1e;',
    '}',
    '.rs-note a{color:inherit;font-weight:700;}',
    '.content .rs-note{background:rgba(255,193,7,0.12);color:#e8c37a;border-left-color:#c8952b;',
    '  font-size:0.5em;line-height:1.6;margin:0 0 16px;border-radius:4px;padding:10px 12px;}',
    '.content .rs-note a{color:#ffd77a;}'
    /* Capitalisation is decided per name in translit.js, not with
       text-transform, so "Vedas — full collection" keeps its lower case. */
  ].join('\n');

  function injectCSS() {
    if (document.getElementById('rs-lang-css')) return;
    var st = document.createElement('style');
    st.id = 'rs-lang-css';
    st.textContent = CSS;
    (document.head || document.documentElement).appendChild(st);
  }

  function makePicker(onChange) {
    var sel = document.createElement('select');
    sel.className = 'rs-lang';
    sel.setAttribute('data-rs-skip', '');
    sel.setAttribute('aria-label', 'Script');
    /* Without this the browser saves the dropdown's value with the page and
       puts it back on Back / Forward -- over the script that is actually
       saved -- so the dropdown and the page disagree. */
    sel.setAttribute('autocomplete', 'off');
    RS.LANGS.forEach(function (l) {
      var o = document.createElement('option');
      o.value = l;
      o.textContent = RS.UI[l].name;
      if (l === RS.getLang()) o.selected = true;
      sel.appendChild(o);
    });
    sel.addEventListener('change', function () {
      RS.setLang(sel.value);
      if (onChange) onChange(sel.value);
      else apply(sel.value);
    });
    return sel;
  }

  /* ---------- apply everything ---------- */
  var applied = null;               // the script this page is currently showing
  var live = null;                  // the mounted picker + the page's own onChange
  var listening = false;

  function apply(lang, root) {
    lang = lang || RS.getLang();
    applied = lang;
    document.documentElement.setAttribute('data-rs-lang', lang);
    applyUI(root || document, lang);
    applyAttrs(root || document, lang);
    translitTree(root || document.body, lang);
  }

  /* ---------- keep the page in step with the saved script ----------
     The saved script is shared by every page, but a page only reads it when
     it loads.  Press Back after changing the script on a later page and the
     earlier page comes back as it was left: the browser either re-runs it and
     then restores the old dropdown value, or brings it back from memory with
     the old text and dropdown.  Either way, once the page is shown again the
     saved script wins: the dropdown is set to it and, if the text is in a
     different script, the page redraws itself the same way the picker would. */
  function sync() {
    if (!live) return;
    var lang = RS.getLang();
    if (live.sel && live.sel.value !== lang) live.sel.value = lang;
    if (applied !== lang) {
      if (live.onChange) live.onChange(lang); else apply(lang);
    }
  }

  /* opts: { picker: selector to append the <select> into,
             onChange: fn(lang) instead of the default re-apply } */
  function mount(opts) {
    opts = opts || {};
    injectCSS();
    var host = opts.picker ? document.querySelector(opts.picker) : null;
    var sel = null;
    if (host) { sel = makePicker(opts.onChange); host.appendChild(sel); }
    apply(RS.getLang());
    live = { sel: sel, onChange: opts.onChange };
    requestAnimationFrame(function () { document.documentElement.classList.remove('rs-hold'); });
    if (!listening) {
      listening = true;
      window.addEventListener('load', sync);       // after the browser's own form restore
      window.addEventListener('pageshow', sync);   // Back / Forward, incl. restore from memory
    }
  }

  /* Put a long list on screen without freezing the page: the first rows go in
     at once (translated), the rest follow in small batches between frames.
     Calling it again for the same list cancels any batches still waiting. */
  function fill(listEl, frag, first, step) {
    first = first || 40; step = step || 150;
    var tok = (listEl._fillTok = (listEl._fillTok || 0) + 1);
    function take(n) {
      var part = document.createDocumentFragment(), c = 0;
      while (frag.firstChild && c < n) { part.appendChild(frag.firstChild); c++; }
      translitTree(part);
      listEl.appendChild(part);
    }
    take(first);
    if (!frag.firstChild) return;
    (function next() {
      if (listEl._fillTok !== tok || !frag.firstChild) return;
      take(step);
      if (frag.firstChild) setTimeout(next, 16);
    })();
  }
  /* Filter chips on one scrolling line each: the first `split` chips on the first
     line, the rest on a second.  split <= 0 puts them all on a single line. */
  function groupChips(wrap, split) {
    var kids = Array.prototype.slice.call(wrap.children);
    wrap.innerHTML = '';
    var parts = (split > 0 && split < kids.length) ? [kids.slice(0, split), kids.slice(split)] : [kids];
    parts.forEach(function (ch) {
      var row = document.createElement('div');
      row.className = 'chiprow';
      ch.forEach(function (c) { row.appendChild(c); });
      wrap.appendChild(row);
    });
    Array.prototype.forEach.call(wrap.querySelectorAll('.chiprow'), function (row) {
      var on = row.querySelector('.chip.on');
      if (on) row.scrollLeft = Math.max(0, on.offsetLeft - (row.clientWidth - on.offsetWidth) / 2);
    });
  }
  RS.groupChips = groupChips;
  RS.fill = fill;
  RS.translitTree = translitTree;
  RS.applyUI = applyUI;
  RS.apply = apply;
  RS.mount = mount;
  RS.sync = sync;
  RS.makePicker = makePicker;
  RS.injectLangCSS = injectCSS;
})(typeof window !== 'undefined' ? window : globalThis);
