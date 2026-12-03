/* Menu, seção ativa, animações ao rolar e conteúdo de js/conteudo.js */
(function () {
  'use strict';

  var U = window.U;
  var h = U.h, txt = U.txt, icon = U.icon;
  var C = window.CONTEUDO || {};

  /* =================== Conteúdo =================== */

  // Ferramentas
  ['codigo', 'design'].forEach(function (grupo) {
    var ul = document.querySelector('[data-tools="' + grupo + '"]');
    var lista = (C.ferramentas && C.ferramentas[grupo]) || [];
    if (!ul) return;
    ul.replaceChildren.apply(ul, lista.map(function (f) {
      var pend = U.isPending(f.nome);
      var mono = f.icone
        ? h('img', { src: f.icone, alt: '', width: 22, height: 22 })
        : (pend ? '?' : f.nome.replace(/[^A-Za-zÀ-ú0-9]/g, '').slice(0, 2));
      return h('li', { class: 'tool' }, h('span', { class: 'tool__mono', 'aria-hidden': 'true' }, mono), txt(f.nome));
    }));
  });

  // Formação
  var formUl = document.querySelector('[data-formacao]');
  if (formUl) {
    formUl.replaceChildren.apply(formUl, (C.formacao || []).map(function (f) {
      return h('li', null,
        withClass(txt(f.periodo, 'p'), 'formacao__periodo'),
        withClass(txt(f.curso, 'p'), 'formacao__curso'),
        withClass(txt(f.instituicao, 'p'), 'formacao__inst')
      );
    }));
  }

  // Especialidades
  var espUl = document.querySelector('[data-especialidades]');
  if (espUl) {
    espUl.replaceChildren.apply(espUl, (C.especialidades || []).map(function (e) {
      return h('li', { class: 'chip' + (U.isPending(e) ? ' preencher' : '') }, e);
    }));
  }

  // Processo
  var procOl = document.querySelector('[data-processo]');
  if (procOl) {
    procOl.replaceChildren.apply(procOl, (C.processo || []).map(function (p, i) {
      return h('li', null,
        h('span', { class: 'processo__num', 'aria-hidden': 'true' }, U.pad(i + 1)),
        h('div', null, withClass(txt(p.titulo, 'p'), 'processo__t'), withClass(txt(p.texto, 'p'), 'processo__d'))
      );
    }));
  }

  // Frase
  var frase = document.querySelector('[data-frase]');
  if (frase) {
    frase.replaceChildren(txt(C.frase));
  }

  // Trajetória (acordeão com <details>: acessível por teclado nativamente)
  var traj = document.querySelector('[data-trajetoria]');
  if (traj) {
    traj.replaceChildren.apply(traj, (C.trajetoria || []).map(function (t, i) {
      return h('details', { class: 'acc', open: i === 0 },
        h('summary', null,
          withClass(txt(t.periodo), 'acc__periodo'),
          h('span', { class: 'acc__cargo' }, txt(t.cargo), withClass(txt(t.empresa), 'acc__empresa')),
          h('span', { class: 'acc__icon', 'aria-hidden': 'true' }, icon('i-plus'))
        ),
        h('div', { class: 'acc__body' }, txt(t.descricao, 'p'))
      );
    }));
  }

  // Contatos
  var ct = C.contato || {};
  var wa = ct.whatsapp ? 'https://wa.me/' + String(ct.whatsapp).replace(/\D/g, '') +
    (ct.whatsappTexto ? '?text=' + encodeURIComponent(ct.whatsappTexto) : '') : '';

  function formatarFone(n) {
    var d = String(n).replace(/\D/g, '');
    var m = d.match(/^55(\d{2})(\d{4,5})(\d{4})$/);
    return m ? '(' + m[1] + ') ' + m[2] + '-' + m[3] : '+' + d;
  }
  function semProtocolo(url) {
    return String(url).replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
  }

  var itensContato = [
    { rotulo: 'E-mail', icone: 'i-mail', href: ct.email ? 'mailto:' + ct.email : '', valor: ct.email },
    { rotulo: 'WhatsApp', icone: 'i-whatsapp', href: wa, valor: ct.whatsapp ? formatarFone(ct.whatsapp) : '' },
    { rotulo: 'GitHub', icone: 'i-github', href: ct.github, valor: ct.github ? semProtocolo(ct.github) : '' },
    { rotulo: 'LinkedIn', icone: 'i-linkedin', href: ct.linkedin, valor: ct.linkedin ? semProtocolo(ct.linkedin) : '' },
    { rotulo: 'Instagram', icone: 'i-instagram', href: ct.instagram, valor: ct.instagram ? semProtocolo(ct.instagram) : '' },
    { rotulo: 'Base', icone: 'i-pin', href: '', valor: ct.local, fixo: true }
  ];

  var ctUl = document.querySelector('[data-contatos]');
  if (ctUl) {
    ctUl.replaceChildren.apply(ctUl, itensContato.map(function (c) {
      var inner = [
        h('span', { class: 'contato-item__icon', 'aria-hidden': 'true' }, icon(c.icone)),
        h('span', null, h('span', { class: 'contato-item__label' }, c.rotulo), withClass(txt(c.valor), 'contato-item__value')),
        c.href ? icon('i-arrow-ur', 'contato-item__arrow') : h('span')
      ];
      if (c.href) {
        var externo = c.href.indexOf('http') === 0;
        return h('li', null, h('a', { class: 'contato-item', href: c.href, target: externo ? '_blank' : null, rel: externo ? 'noopener' : null }, inner));
      }
      return h('li', null, h('div', { class: 'contato-item' }, inner));
    }));
  }

  // Botão "Começar uma conversa": WhatsApp, senão e-mail
  var cta = document.querySelector('[data-cta-conversa]');
  if (cta) {
    if (wa) { cta.href = wa; cta.target = '_blank'; cta.rel = 'noopener'; }
    else if (ct.email) cta.href = 'mailto:' + ct.email;
    else cta.href = '#contato';
  }

  // Redes no rodapé
  var social = document.querySelector('[data-social]');
  if (social) {
    var redes = [['GitHub', 'i-github', ct.github], ['LinkedIn', 'i-linkedin', ct.linkedin], ['Instagram', 'i-instagram', ct.instagram]];
    social.replaceChildren.apply(social, redes.filter(function (r) { return r[2]; }).map(function (r) {
      return h('li', null, h('a', { class: 'icon-btn', href: r[2], target: '_blank', rel: 'noopener', 'aria-label': r[0] }, icon(r[1])));
    }));
  }

  var ano = document.querySelector('[data-ano]');
  if (ano) ano.textContent = new Date().getFullYear();

  function withClass(node, cls) { node.classList.add(cls); return node; }

  /* =================== Menu =================== */
  var nav = document.querySelector('[data-nav]');
  var toggle = nav.querySelector('.nav__toggle');
  var menu = nav.querySelector('.nav__menu');
  var mqMobile = window.matchMedia('(max-width: 899px)');

  function setMenu(aberto) {
    nav.classList.toggle('is-open', aberto);
    toggle.setAttribute('aria-expanded', String(aberto));
    toggle.querySelector('.sr-only').textContent = aberto ? 'Fechar menu' : 'Abrir menu';
    document.body.classList.toggle('is-locked', aberto);
    if (aberto) { var first = menu.querySelector('a'); if (first) first.focus(); }
  }
  toggle.addEventListener('click', function () { setMenu(!nav.classList.contains('is-open')); });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) { setMenu(false); toggle.focus(); }
  });
  // Mantém o Tab dentro do menu aberto no celular
  nav.addEventListener('keydown', function (e) {
    if (e.key !== 'Tab' || !nav.classList.contains('is-open')) return;
    var foc = [toggle].concat(Array.prototype.slice.call(menu.querySelectorAll('a')));
    var first = foc[0], last = foc[foc.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
  mqMobile.addEventListener('change', function (e) { if (!e.matches) setMenu(false); });

  /* =================== Seção atual no menu =================== */
  var secoes = Array.prototype.slice.call(document.querySelectorAll('[data-section]'));
  var links = Array.prototype.slice.call(document.querySelectorAll('[data-nav-link]'));
  var ticking = false;

  function atualizar() {
    ticking = false;
    nav.classList.toggle('is-scrolled', window.scrollY > 20);

    var linha = window.innerHeight * 0.35;
    var atual = '';
    secoes.forEach(function (s) {
      if (s.getBoundingClientRect().top <= linha) atual = s.getAttribute('data-section');
    });
    // no fim da página, o último item fica ativo
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) atual = 'contato';

    links.forEach(function (a) {
      if (a.getAttribute('data-nav-link') === atual) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(atualizar); }
  }, { passive: true });
  window.addEventListener('resize', atualizar);
  atualizar();

  /* =================== Animações ao rolar =================== */
  var io = null;
  if ('IntersectionObserver' in window && !U.reducedMotion.matches) {
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-visible'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  }

  window.revealObserve = function (scope) {
    var els = (scope || document).querySelectorAll('[data-reveal]:not(.is-visible)');
    Array.prototype.forEach.call(els, function (el, i) {
      if (!io) { el.classList.add('is-visible'); return; }
      if (scope && !el.style.getPropertyValue('--reveal-delay')) el.style.setProperty('--reveal-delay', Math.min(i, 5) * 0.07 + 's');
      io.observe(el);
    });
  };
  window.revealObserve();
})();
