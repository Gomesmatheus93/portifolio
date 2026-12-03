/* Comparador antes/depois: arrastar com mouse ou dedo, ou setas do teclado */
(function () {
  'use strict';

  var U = window.U;
  var dados = (window.CONTEUDO && window.CONTEUDO.comparador) || {};
  var root = document.querySelector('[data-compare-root]');
  if (!root) return;

  var frame = root.querySelector('.compare__frame');
  var before = root.querySelector('[data-before]');
  var after = root.querySelector('[data-after]');
  var range = root.querySelector('[data-range]');
  var meta = document.querySelector('[data-compare-meta]');
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[data-compare-tabs] [role="tab"]'));

  function setPos(v) {
    v = Math.max(0, Math.min(100, v));
    frame.style.setProperty('--pos', v + '%');
    range.value = Math.round(v);
    range.setAttribute('aria-valuetext', Math.round(v) + '% rascunho');
  }

  function carregar(chave) {
    var d = dados[chave];
    if (!d) return;
    before.src = d.antes;
    before.alt = d.altAntes || '';
    after.src = d.depois;
    after.alt = d.altDepois || '';
    frame.style.setProperty('--ratio', d.proporcao || 1.6);
    meta.replaceChildren(U.txt(d.legenda || ''));
    root.setAttribute('aria-labelledby', 'tab-' + chave);
    setPos(50);
  }

  /* Abas com setas (padrão ARIA tabs) */
  function selecionar(tab, foco) {
    tabs.forEach(function (t) {
      var ativo = t === tab;
      t.setAttribute('aria-selected', String(ativo));
      t.tabIndex = ativo ? 0 : -1;
    });
    if (foco) tab.focus();
    carregar(tab.getAttribute('data-compare'));
  }
  tabs.forEach(function (tab, i) {
    tab.addEventListener('click', function () { selecionar(tab); });
    tab.addEventListener('keydown', function (e) {
      var n = null;
      if (e.key === 'ArrowRight') n = tabs[(i + 1) % tabs.length];
      if (e.key === 'ArrowLeft') n = tabs[(i - 1 + tabs.length) % tabs.length];
      if (e.key === 'Home') n = tabs[0];
      if (e.key === 'End') n = tabs[tabs.length - 1];
      if (n) { e.preventDefault(); selecionar(n, true); }
    });
  });

  /* Arrastar */
  var arrastando = false;
  function posDoEvento(e) {
    var r = frame.getBoundingClientRect();
    return ((e.clientX - r.left) / r.width) * 100;
  }
  frame.addEventListener('pointerdown', function (e) {
    if (e.button !== undefined && e.button !== 0) return;
    arrastando = true;
    frame.setPointerCapture(e.pointerId);
    setPos(posDoEvento(e));
  });
  frame.addEventListener('pointermove', function (e) {
    if (arrastando) setPos(posDoEvento(e));
  });
  ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(function (ev) {
    frame.addEventListener(ev, function () { arrastando = false; });
  });

  /* Teclado (input range escondido, mas focável) */
  range.addEventListener('input', function () { setPos(Number(range.value)); });
  range.addEventListener('focus', function () {
    if (range.matches(':focus-visible')) frame.classList.add('has-focus');
  });
  range.addEventListener('blur', function () { frame.classList.remove('has-focus'); });

  /* Dica inicial: um leve vai e volta quando aparece na tela */
  if (!U.reducedMotion.matches && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      if (!entries[0].isIntersecting) return;
      io.disconnect();
      var t0 = performance.now();
      (function anima(t) {
        if (arrastando) return;
        var p = Math.min((t - t0) / 1400, 1);
        setPos(50 + Math.sin(p * Math.PI * 2) * 14 * (1 - p));
        if (p < 1) requestAnimationFrame(anima);
      })(t0);
    }, { threshold: 0.6 });
    io.observe(frame);
  }

  carregar('tela');
})();
