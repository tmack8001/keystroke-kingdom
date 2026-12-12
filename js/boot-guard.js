// Keystroke Kingdom — boot guard (classic script, NOT a module).
//
// Why this exists: the whole game is one ES-module graph rooted at js/main.js. If
// any file in that graph fails to load (a 404 on a static host, a parse error, a
// throw while a module evaluates), the browser runs NONE of it, and the title card
// from index.html sits there saying "PRESS SPACE OR ENTER" while every key does
// nothing. A child cannot tell a dead cabinet from a slow one. This guard turns that
// silent failure into a calm, readable message on the title screen (INV-312).
//
// It loads as a plain <script> right BEFORE the module script, so it runs even when
// the module graph cannot, and it needs nothing from the game.
//
// How it decides, without a timer (a slow connection must never look like a failure):
//   - the module <script> fires `error`  → its graph could not be fetched (a 404);
//   - the module <script> fires `load`   → the graph was fetched and evaluated; if an
//     uncaught error or an unhandled promise rejection was reported between this
//     guard starting and that `load` (a parse/link error or a throw during
//     evaluation), boot failed.
//   Nothing is shown while the graph is still loading; nothing is shown for errors
//   that happen later, in play (the listeners go away once boot has finished).
//
// Security (security.md rules 1-2, 5): the message is fixed literal text set via
// textContent; no innerHTML, no eval, no network.
(function bootGuard() {
  'use strict';

  var MAIN_SRC = /(^|\/)js\/main\.js(\?|#|$)/;
  var TITLE = 'THE ARCADE COULD NOT LOAD.';
  var BODY = 'SOMETHING WENT WRONG ON OUR SIDE, NOT YOURS.';
  var HINT = 'TRY RELOADING THE PAGE.';

  var settled = false;
  var errorDuringBoot = false;

  function isMainModule(el) {
    return !!el && el.tagName === 'SCRIPT' && el.type === 'module' && MAIN_SRC.test(el.getAttribute('src') || '');
  }

  function hide(id) {
    var el = document.getElementById(id);
    if (el) el.classList.add('hidden');
  }

  function line(className, text) {
    var div = document.createElement('div');
    div.className = className;
    div.textContent = text;
    return div;
  }

  function showFailure() {
    var box = document.getElementById('boot-failure');
    if (!box || box.childNodes.length) return; // missing markup, or already shown
    // The prompts promise keys that cannot work now; take them away.
    hide('insert-coin');
    hide('keyboard-notice');
    hide('reboot-hint');
    hide('settings-hint');
    var title = document.getElementById('title-screen');
    if (title) title.classList.remove('hidden');
    box.appendChild(line('keyboard-notice-title', TITLE));
    box.appendChild(line('keyboard-notice-body', BODY));
    box.appendChild(line('keyboard-notice-hint', HINT));
    box.classList.remove('hidden');
  }

  function finish(failed) {
    if (settled) return;
    settled = true;
    window.removeEventListener('error', onWindowError, true);
    window.removeEventListener('unhandledrejection', onRejection);
    document.removeEventListener('load', onElementLoad, true);
    if (failed) showFailure();
  }

  // Script errors (ErrorEvent) and the module <script> element's own load failure.
  // Element `error` events do not bubble, but they do pass window in the capture phase.
  function onWindowError(e) {
    if (settled) return;
    if (isMainModule(e.target)) { finish(true); return; }
    // A resource failing elsewhere (a favicon, an image) is not a boot failure;
    // only a reported script error is.
    if (typeof ErrorEvent !== 'undefined' && e instanceof ErrorEvent) errorDuringBoot = true;
  }

  function onRejection() {
    if (!settled) errorDuringBoot = true;
  }

  // `load` on an element never reaches window, so listen on document (capture).
  function onElementLoad(e) {
    if (isMainModule(e.target)) finish(errorDuringBoot);
  }

  window.addEventListener('error', onWindowError, true);
  window.addEventListener('unhandledrejection', onRejection);
  document.addEventListener('load', onElementLoad, true);
  // Fallback: by window `load` every module script has run or failed. If the element
  // events were somehow missed, act on what was seen; with nothing seen, stay quiet.
  window.addEventListener('load', function () { finish(errorDuringBoot); });
}());
