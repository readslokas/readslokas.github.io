/* Back / forward buttons at the left of the header on the ordinary pages
   (lists, favourites, my lists, contribute...). The reading pages and the
   home page do not get them. Back falls back to the home page when there is
   nowhere to go back to. */
(function () {
  function init() {
    var h = document.querySelector('.header');
    if (!h || h.querySelector('.rs-nav')) return;
    var css = document.createElement('style');
    css.textContent =
      '.rs-nav{flex:0 0 auto;display:flex;gap:6px;align-items:center}' +
      '.rs-nav button{width:30px;height:30px;border-radius:50%;border:0;padding:0;background:#dbbf79;color:#8B0000;' +
      'font:700 20px/1 sans-serif;display:flex;align-items:center;justify-content:center;cursor:pointer}' +
      '.rs-nav button:active{background:#f0d890}';
    document.head.appendChild(css);
    var box = document.createElement('div');
    box.className = 'rs-nav';
    box.setAttribute('data-rs-skip', '');
    function mk(label, text, fn) {
      var b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('aria-label', label);
      b.textContent = text;
      b.addEventListener('click', fn);
      box.appendChild(b);
    }
    mk('Back', '‹', function () {
      var up = document.body.getAttribute('data-up'); if (up) { location.href = up; return; }
      if (history.length > 1) history.back(); else location.href = 'home.html';
    });
    mk('Forward', '›', function () { history.forward(); });
    h.insertBefore(box, h.firstChild);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
