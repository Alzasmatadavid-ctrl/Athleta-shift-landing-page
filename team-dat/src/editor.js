/* Editor de textos de la vista previa en claude.ai.
   Solo se incluye con `build.py --artifact`; la web publicada no lo lleva.
   Los cambios se guardan como datos (edits.json, clave data-e → texto) y se
   aplican antes de arrancar las animaciones. tools/aplicar_ediciones.py los
   pasa al código de la web. */
var TDE = (function () {
  'use strict';
  var d = document, root = d.documentElement;
  var KEEP = { EM: 'em', I: 'em', STRONG: 'strong', B: 'b', SMALL: 'small', BR: 'br' };
  var STASH = 'tde-pendiente';
  var els = {}, orig = {}, saved = {}, editing = false, busy = false;
  var bar, panel, toggle, msg, btnSave, btnDiscard, btnDone;
  var artP = (window.claude && typeof window.claude.use === 'function') ? window.claude.use('artifact') : Promise.resolve(null);

  /* ---------- Texto limpio: solo énfasis, negrita, small y saltos ---------- */
  function cleanInto(src, dst) {
    Array.prototype.forEach.call(src.childNodes, function (n) {
      if (n.nodeType === 3) { dst.appendChild(d.createTextNode(n.nodeValue)); return; }
      if (n.nodeType !== 1) return;
      var name = KEEP[n.tagName];
      if (name) {
        var e = d.createElement(name);
        dst.appendChild(e);
        if (name !== 'br') cleanInto(n, e);
      } else {
        cleanInto(n, dst);
      }
    });
  }
  function clean(html) {
    var tpl = d.createElement('template');
    tpl.innerHTML = String(html);
    var box = d.createElement('div');
    cleanInto(tpl.content, box);
    return box.innerHTML.replace(/(<br>\s*)+$/, '').replace(/\s+/g, ' ').trim();
  }
  function setHTML(el, html) {
    var tpl = d.createElement('template');
    tpl.innerHTML = clean(html);
    var frag = d.createDocumentFragment();
    cleanInto(tpl.content, frag);
    el.textContent = '';
    el.appendChild(frag);
    var h1 = el.closest('.hero-title');
    if (h1) h1.setAttribute('aria-label', h1.textContent.replace(/\s+/g, ' ').trim());
  }
  function value(el) { return clean(el.innerHTML); }
  function base(k) { return Object.prototype.hasOwnProperty.call(saved, k) ? saved[k] : orig[k]; }

  function index() {
    Array.prototype.forEach.call(d.querySelectorAll('[data-e]'), function (el) {
      var k = el.getAttribute('data-e');
      els[k] = el;
      orig[k] = value(el);
    });
  }
  function applyMap(map) {
    Object.keys(map).forEach(function (k) { if (els[k]) setHTML(els[k], map[k]); });
  }
  function sanitizeMap(raw) {
    var out = {};
    Object.keys(raw || {}).forEach(function (k) {
      if (/^e\d+$/.test(k) && typeof raw[k] === 'string' && els[k]) out[k] = clean(raw[k]);
    });
    return out;
  }

  /* ---------- Estado ---------- */
  function dirtyKeys() {
    return Object.keys(els).filter(function (k) { return els[k].classList.contains('tde-dirty'); });
  }
  function mark(el) {
    var k = el.getAttribute('data-e');
    el.classList.toggle('tde-dirty', value(el) !== base(k));
  }
  function say(text) { if (msg) msg.textContent = text; }
  function refreshUI() {
    var n = dirtyKeys().length;
    btnSave.disabled = busy || n === 0;
    btnDiscard.disabled = busy || n === 0;
    if (!busy) say(n === 0 ? 'Haz clic en un texto para cambiarlo. Ctrl+I lo destaca en azul.' : (n === 1 ? '1 cambio sin guardar' : n + ' cambios sin guardar'));
  }

  /* ---------- Modo edición ---------- */
  function enter() {
    editing = true;
    root.classList.add('tde-on');
    Object.keys(els).forEach(function (k) { els[k].setAttribute('contenteditable', 'true'); els[k].spellcheck = true; });
    if (window.gsap) d.querySelectorAll('[data-magnetic]').forEach(function (b) { window.gsap.set(b, { x: 0, y: 0 }); });
    toggle.hidden = true; panel.hidden = false;
    refreshUI();
  }
  function exit() {
    editing = false;
    root.classList.remove('tde-on');
    Object.keys(els).forEach(function (k) { els[k].removeAttribute('contenteditable'); });
    if (d.activeElement && d.activeElement.blur) d.activeElement.blur();
    toggle.hidden = false; panel.hidden = true;
  }
  function discard() {
    dirtyKeys().forEach(function (k) { setHTML(els[k], base(k)); els[k].classList.remove('tde-dirty'); });
    try { sessionStorage.removeItem(STASH); } catch (e) { /* sin almacenamiento */ }
    refreshUI();
  }
  function done() {
    if (dirtyKeys().length && !window.confirm('Tienes cambios sin guardar. ¿Salir y descartarlos?')) return;
    discard();
    exit();
  }

  function save() {
    var keys = dirtyKeys();
    if (!keys.length || busy) return;
    var next = {};
    Object.keys(saved).forEach(function (k) { next[k] = saved[k]; });
    keys.forEach(function (k) {
      var v = value(els[k]);
      if (v === orig[k]) delete next[k]; else next[k] = v;
    });
    var pending = {};
    keys.forEach(function (k) { pending[k] = value(els[k]); });
    try { sessionStorage.setItem(STASH, JSON.stringify(pending)); } catch (e) { /* sin almacenamiento */ }
    busy = true; refreshUI(); say('Guardando…');
    artP.then(function (art) {
      if (!art) throw { code: 'unavailable' };
      var payload = { v: 1, actualizado: new Date().toISOString(), cambios: Object.keys(next).length, edits: next };
      return art.publish({ 'edits.json': { content: JSON.stringify(payload, null, 1), contentType: 'application/json' } });
    }).then(function () {
      saved = next;
      keys.forEach(function (k) { els[k].classList.remove('tde-dirty'); });
      try { sessionStorage.removeItem(STASH); } catch (e) { /* sin almacenamiento */ }
      busy = false; refreshUI();
      say('Guardado. Cuando quieras, pídeme en el chat que lo pase a la web publicada.');
    }).catch(function (err) {
      busy = false; refreshUI();
      var code = err && err.code;
      if (code === 'conflict') say('Se ha guardado otra versión a la vez. La página se recarga y recupera tus cambios.');
      else if (code === 'unavailable') say('Para guardar, abre esta vista previa desde Claude.');
      else if (code === 'not_writer' || code === 'not_granted' || code === 'consent_required' || code === 'capability_disabled' || code === 'capability_removed' || code === 'not_declared') say('Esta vista no puede guardar cambios: ábrela con tu cuenta, desde el enlace de Claude.');
      else if (code === 'rate_limited') say('Has guardado muchas veces seguidas. Espera unos segundos y vuelve a guardar.');
      else say('No se ha podido guardar. Inténtalo de nuevo en un momento.');
    });
  }

  function restorePending() {
    var raw = null;
    try { raw = sessionStorage.getItem(STASH); } catch (e) { return; }
    if (!raw) return;
    var map;
    try { map = sanitizeMap(JSON.parse(raw)); } catch (e) { return; }
    var keys = Object.keys(map);
    if (!keys.length) return;
    enter();
    keys.forEach(function (k) { setHTML(els[k], map[k]); mark(els[k]); });
    refreshUI();
    say('He recuperado ' + keys.length + (keys.length === 1 ? ' cambio' : ' cambios') + ' sin guardar. Pulsa Guardar para no perderlos.');
  }

  /* ---------- Barra ---------- */
  var PENCIL = '<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M10.5 2.5l3 3L6 13H3v-3l7.5-7.5z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>';
  function ui() {
    bar = d.createElement('div');
    bar.className = 'tde-bar';
    bar.innerHTML =
      '<button class="tde-btn tde-toggle" type="button" aria-label="Editar textos">' + PENCIL + '<span>Editar textos</span></button>' +
      '<div class="tde-panel" role="toolbar" aria-label="Edición de textos" hidden>' +
      '<p class="tde-msg" aria-live="polite"></p>' +
      '<button class="tde-btn tde-save" type="button">Guardar</button>' +
      '<button class="tde-btn tde-ghost tde-discard" type="button">Descartar</button>' +
      '<button class="tde-btn tde-ghost tde-done" type="button">Terminar</button>' +
      '</div>';
    d.body.appendChild(bar);
    toggle = bar.querySelector('.tde-toggle');
    panel = bar.querySelector('.tde-panel');
    msg = bar.querySelector('.tde-msg');
    btnSave = bar.querySelector('.tde-save');
    btnDiscard = bar.querySelector('.tde-discard');
    btnDone = bar.querySelector('.tde-done');
    toggle.addEventListener('click', enter);
    btnSave.addEventListener('click', save);
    btnDiscard.addEventListener('click', discard);
    btnDone.addEventListener('click', done);

    d.addEventListener('input', function (e) {
      var el = e.target.closest && e.target.closest('[data-e]');
      if (editing && el) { mark(el); refreshUI(); }
    });
    d.addEventListener('keydown', function (e) {
      if (!editing) return;
      var el = e.target.closest && e.target.closest('[data-e]');
      if (!el) return;
      if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); el.blur(); }
      else if (e.key === 'Escape') { el.blur(); }
      else if (e.key === ' ' && el.closest('summary')) { e.stopPropagation(); }
    });
    d.addEventListener('keyup', function (e) {
      if (editing && e.key === ' ' && e.target.closest && e.target.closest('summary [data-e]')) { e.preventDefault(); e.stopPropagation(); }
    }, true);
    d.addEventListener('paste', function (e) {
      if (!editing || !(e.target.closest && e.target.closest('[data-e]'))) return;
      e.preventDefault();
      var text = (e.clipboardData || window.clipboardData).getData('text/plain').replace(/\s+/g, ' ');
      d.execCommand('insertText', false, text);
    });
    d.addEventListener('click', function (e) {
      if (!editing) return;
      if (e.target.closest && e.target.closest('.tde-bar')) return;
      if (e.target.closest('a[href], summary')) e.preventDefault();
    }, true);
    ['pointermove', 'pointerleave'].forEach(function (type) {
      d.addEventListener(type, function (e) {
        if (editing && e.target.closest && e.target.closest('[data-magnetic]')) e.stopPropagation();
      }, true);
    });
    window.addEventListener('beforeunload', function (e) {
      if (dirtyKeys().length) { e.preventDefault(); e.returnValue = ''; }
    });
  }

  /* ---------- Arranque: textos guardados primero, animaciones después ---------- */
  function boot() {
    index();
    var started = false;
    function start() {
      if (started) return;
      started = true;
      clearTimeout(timer);
      try { if (typeof window.__tdApp === 'function') window.__tdApp(); } catch (e) { console.error(e); }
      if (d.readyState === 'complete' && window.ScrollTrigger) setTimeout(function () { window.ScrollTrigger.refresh(); }, 60);
    }
    var timer = setTimeout(start, 1200);
    fetch('edits.json', { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .catch(function () { return null; })
      .then(function (data) {
        if (data && data.edits && typeof data.edits === 'object') {
          saved = sanitizeMap(data.edits);
          applyMap(saved);
        }
        start();
        ui();
        restorePending();
      });
  }

  return { boot: boot, clean: clean };
})();
