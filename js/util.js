/* Utilitários compartilhados */
(function () {
  'use strict';

  var PENDENTE = '[PREENCHER]';

  /** Cria um elemento: h('p', { class: 'x' }, 'texto', filho) */
  function h(tag, attrs) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        var v = attrs[k];
        if (v === null || v === undefined || v === false) return;
        if (k === 'class') node.className = v;
        else node.setAttribute(k, v === true ? '' : v);
      });
    }
    for (var i = 2; i < arguments.length; i++) append(node, arguments[i]);
    return node;
  }

  function append(parent, child) {
    if (child === null || child === undefined || child === false) return;
    if (Array.isArray(child)) { child.forEach(function (c) { append(parent, c); }); return; }
    parent.appendChild(child instanceof Node ? child : document.createTextNode(String(child)));
  }

  function isPending(v) {
    return v === undefined || v === null || String(v).trim() === '' || String(v).indexOf(PENDENTE) !== -1;
  }

  /** Texto que ganha o destaque amarelo se ainda estiver pendente */
  function txt(v, tag) {
    var value = (v === undefined || v === null || String(v).trim() === '') ? PENDENTE : String(v);
    return h(tag || 'span', isPending(value) ? { class: 'preencher' } : null, value);
  }

  /** Ícone do sprite em index.html */
  function icon(id, cls) {
    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('aria-hidden', 'true');
    if (cls) svg.setAttribute('class', cls);
    var use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
    use.setAttribute('href', '#' + id);
    svg.appendChild(use);
    return svg;
  }

  /** Minúsculas e sem acento, para a busca */
  function normalize(s) {
    return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  }

  function pad(n) { return n < 10 ? '0' + n : String(n); }

  // Animações sempre ativas, mesmo com "menos movimento" ligado no sistema
  var reducedMotion = { matches: false };

  window.U = { h: h, txt: txt, icon: icon, isPending: isPending, normalize: normalize, pad: pad, reducedMotion: reducedMotion, PENDENTE: PENDENTE };
})();
