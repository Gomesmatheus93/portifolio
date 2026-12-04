/* Animações extras: profundidade no topo, nome letra a letra, títulos "decodificando",
   cartões que inclinam, botões-ímã, luz do cursor, faixa e entrada dos elementos ao rolar.
   Nada disso roda se a pessoa pediu menos movimento no sistema. */
(function () {
  'use strict';

  var U = window.U;
  var reduz = U && U.reducedMotion && U.reducedMotion.matches;
  var mouseFino = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ---------- Faixa: duplica o conteúdo para o loop não ter emenda ---------- */
  var faixa = document.querySelector('[data-marquee]');
  if (faixa) Array.prototype.slice.call(faixa.childNodes).forEach(function (no) { faixa.appendChild(no.cloneNode(true)); });

  if (reduz) return;

  /* ---------- Listas aparecem item por item ao rolar ----------
     Cada filho de [data-stagger] vira um [data-reveal] com atraso crescente. */
  Array.prototype.forEach.call(document.querySelectorAll('[data-stagger]'), function (lista) {
    Array.prototype.forEach.call(lista.children, function (item, i) {
      item.setAttribute('data-reveal', lista.getAttribute('data-stagger') || 'up');
      item.style.setProperty('--reveal-delay', (i * 0.1).toFixed(2) + 's');
    });
  });
  if (window.revealObserve) window.revealObserve();


  /* ---------- Brilho na palavra PORTFÓLIO ---------- */
  var palavra = document.querySelector('.hero__word');
  if (palavra) palavra.setAttribute('data-text', palavra.textContent.trim());

  /* ---------- Nome letra por letra ---------- */
  var nome = document.querySelector('.hero__name');
  if (nome) {
    nome.setAttribute('aria-label', nome.textContent.replace(/\s+/g, ' ').replace(/\.\s*$/, '').trim());
    var n = 0;
    Array.prototype.slice.call(nome.childNodes).forEach(function (no) {
      if (no.nodeType !== 3 || !no.textContent.trim()) return;
      var frag = document.createDocumentFragment();
      no.textContent.trim().split('').forEach(function (c) {
        var s = document.createElement('span');
        s.className = 'ch';
        s.setAttribute('aria-hidden', 'true');
        s.style.setProperty('--i', n++);
        s.textContent = c;
        frag.appendChild(s);
      });
      nome.replaceChild(frag, no);
    });
  }

  /* ---------- Ferramentas: ordem de entrada de cada ícone ---------- */
  Array.prototype.forEach.call(document.querySelectorAll('.tools__list'), function (ul, col) {
    Array.prototype.forEach.call(ul.children, function (li, i) { li.style.setProperty('--i', i + col * 3); });
  });

  /* ---------- Etiquetas das seções "decodificam" ao aparecer ---------- */
  var SIMBOLOS = '01<>/{}#*+=_';
  function decodificar(el) {
    var original = Array.prototype.map.call(el.childNodes, function (no) { return no.cloneNode(true); });
    var texto = el.textContent;
    var quadros = 22, q = 0;
    el.style.minWidth = el.offsetWidth + 'px';
    (function passo() {
      var pronto = Math.floor((q / quadros) * texto.length);
      var s = '';
      for (var i = 0; i < texto.length; i++) {
        var c = texto[i];
        s += (i < pronto || c === ' ' || c === '/') ? c : SIMBOLOS[(Math.random() * SIMBOLOS.length) | 0];
      }
      el.textContent = s;
      if (++q <= quadros) requestAnimationFrame(passo);
      else { el.replaceChildren.apply(el, original); el.style.minWidth = ''; }
    })();
  }
  if ('IntersectionObserver' in window) {
    var ioEtiqueta = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        ioEtiqueta.unobserve(en.target);
        setTimeout(function () { decodificar(en.target); }, 150);
      });
    }, { threshold: 0.6 });
    Array.prototype.forEach.call(document.querySelectorAll('main .section .eyebrow, .destaques__status'), function (el) {
      el.setAttribute('aria-label', el.textContent.replace(/\s+/g, ' ').trim());
      ioEtiqueta.observe(el);
    });
  }

  if (!mouseFino) return;

  /* ---------- Topo: profundidade com o mouse ---------- */
  var hero = document.querySelector('.hero');
  var palco = document.querySelector('.hero__stage');
  var alvo = { x: 0, y: 0 }, atual = { x: 0, y: 0 }, rodando = false;
  function animarHero() {
    atual.x += (alvo.x - atual.x) * 0.08;
    atual.y += (alvo.y - atual.y) * 0.08;
    palco.style.setProperty('--mx', atual.x.toFixed(4));
    palco.style.setProperty('--my', atual.y.toFixed(4));
    if (Math.abs(alvo.x - atual.x) > 0.001 || Math.abs(alvo.y - atual.y) > 0.001) requestAnimationFrame(animarHero);
    else rodando = false;
  }
  if (hero && palco) {
    hero.addEventListener('pointermove', function (e) {
      var r = hero.getBoundingClientRect();
      alvo.x = ((e.clientX - r.left) / r.width - 0.5) * 2;
      alvo.y = ((e.clientY - r.top) / r.height - 0.5) * 2;
      if (!rodando) { rodando = true; requestAnimationFrame(animarHero); }
    });
    hero.addEventListener('pointerleave', function () {
      alvo.x = 0; alvo.y = 0;
      if (!rodando) { rodando = true; requestAnimationFrame(animarHero); }
    });
  }

  /* ---------- Luz que segue o cursor ---------- */
  var luz = document.createElement('div');
  luz.className = 'spot';
  luz.setAttribute('aria-hidden', 'true');
  document.body.appendChild(luz);
  var lx = 0, ly = 0, tx = 0, ty = 0, luzRodando = false;
  function moverLuz() {
    lx += (tx - lx) * 0.15;
    ly += (ty - ly) * 0.15;
    luz.style.transform = 'translate3d(' + lx + 'px,' + ly + 'px,0)';
    if (Math.abs(tx - lx) > 0.5 || Math.abs(ty - ly) > 0.5) requestAnimationFrame(moverLuz);
    else luzRodando = false;
  }
  window.addEventListener('pointermove', function (e) {
    tx = e.clientX; ty = e.clientY;
    luz.classList.add('is-on');
    if (!luzRodando) { luzRodando = true; requestAnimationFrame(moverLuz); }
  }, { passive: true });
  document.documentElement.addEventListener('pointerleave', function () { luz.classList.remove('is-on'); });

  /* ---------- Cartões de projeto inclinam e brilham ---------- */
  var grade = document.querySelector('[data-grid]');
  if (grade) {
    grade.addEventListener('pointermove', function (e) {
      var card = e.target.closest('.card');
      if (!card) return;
      var media = card.querySelector('.card__media');
      var r = media.getBoundingClientRect();
      var px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      card.classList.add('is-tilting');
      media.style.setProperty('--ry', ((px - 0.5) * 10).toFixed(2) + 'deg');
      media.style.setProperty('--rx', ((0.5 - py) * 8).toFixed(2) + 'deg');
      media.style.setProperty('--gx', (px * 100).toFixed(1) + '%');
      media.style.setProperty('--gy', (py * 100).toFixed(1) + '%');
    });
    grade.addEventListener('pointerout', function (e) {
      var card = e.target.closest('.card');
      if (!card || card.contains(e.relatedTarget)) return;
      card.classList.remove('is-tilting');
      var media = card.querySelector('.card__media');
      media.style.setProperty('--rx', '0deg');
      media.style.setProperty('--ry', '0deg');
    });
  }

  /* ---------- Botões-ímã ---------- */
  Array.prototype.forEach.call(document.querySelectorAll('.btn--primary, .nav__cta'), function (b) {
    b.addEventListener('pointermove', function (e) {
      var r = b.getBoundingClientRect();
      b.style.setProperty('--bx', ((e.clientX - r.left - r.width / 2) * 0.25).toFixed(1) + 'px');
      b.style.setProperty('--by', ((e.clientY - r.top - r.height / 2) * 0.35).toFixed(1) + 'px');
    });
    b.addEventListener('pointerleave', function () {
      b.style.setProperty('--bx', '0px');
      b.style.setProperty('--by', '0px');
    });
  });
})();
