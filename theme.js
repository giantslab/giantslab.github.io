(function () {
  var KEY = 'giants-theme';
  var mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  function saved() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function current() { return saved() || (mq && mq.matches ? 'dark' : 'light'); }
  function apply(t) { document.documentElement.setAttribute('data-theme', t); }
  apply(current());
  if (mq && mq.addEventListener) {
    mq.addEventListener('change', function () { if (!saved()) { apply(current()); label(); } });
  }
  var btn;
  function label() {
    if (!btn) return;
    var dark = document.documentElement.getAttribute('data-theme') === 'dark';
    btn.textContent = dark ? '\u2600' : '\u263E';
    btn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
    btn.title = btn.getAttribute('aria-label');
  }
  document.addEventListener('DOMContentLoaded', function () {
    var nav = document.querySelector('.site-nav');
    if (!nav) return;
    btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'theme-toggle';
    btn.addEventListener('click', function () {
      var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem(KEY, next); } catch (e) {}
      apply(next); label();
    });
    nav.appendChild(btn);
    label();
  });
})();
