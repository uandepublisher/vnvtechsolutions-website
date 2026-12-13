// Light / dark mode for the site's pages.
// Without a saved choice, a page follows the device's setting (prefers-color-scheme).
// The round button at the top right switches between light and dark, and the
// choice is remembered on this device (localStorage).
// Pages load this in <head>, so the saved choice applies before anything is drawn.
(function () {
  var KEY = 'vnv-theme';
  var root = document.documentElement;
  var media = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

  function saved() {
    try { var t = localStorage.getItem(KEY); return t === 'light' || t === 'dark' ? t : null; } catch (e) { return null; }
  }
  function current() {
    return root.getAttribute('data-theme') || (media && media.matches ? 'dark' : 'light');
  }

  var initial = saved();
  if (initial) root.setAttribute('data-theme', initial);

  var SUN = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  var MOON = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>';

  function update(button) {
    var dark = current() === 'dark';
    // The icon shows the mode the button switches to.
    button.innerHTML = dark ? SUN : MOON;
    var label = dark ? 'Switch to light mode' : 'Switch to dark mode';
    button.setAttribute('aria-label', label);
    button.title = label;
  }

  function addButton() {
    var style = document.createElement('style');
    style.textContent =
      '.theme-toggle{position:fixed;top:12px;right:12px;z-index:10;width:40px;height:40px;padding:0;' +
      'display:flex;align-items:center;justify-content:center;border-radius:50%;cursor:pointer;' +
      'background:Canvas;color:CanvasText;border:1px solid rgba(128,128,128,.45);box-shadow:0 1px 4px rgba(0,0,0,.18)}' +
      '.theme-toggle:focus-visible{outline:3px solid rgba(128,128,128,.8);outline-offset:2px}' +
      '@media print{.theme-toggle{display:none}}';
    document.head.appendChild(style);

    var button = document.createElement('button');
    button.type = 'button';
    button.className = 'theme-toggle';
    update(button);
    button.addEventListener('click', function () {
      var next = current() === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem(KEY, next); } catch (e) {}
      update(button);
    });
    if (media) {
      var onChange = function () { update(button); };
      if (media.addEventListener) media.addEventListener('change', onChange);
      else if (media.addListener) media.addListener(onChange);
    }
    document.body.appendChild(button);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', addButton);
  else addButton();
})();
