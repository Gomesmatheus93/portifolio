/* Grade de projetos: filtros, busca, modal com link próprio (#projeto/slug) */
(function () {
  'use strict';

  var U = window.U;
  var h = U.h, txt = U.txt, icon = U.icon;
  var projetos = Array.isArray(window.PROJETOS) ? window.PROJETOS : [];

  var CATEGORIAS = {
    desenvolvimento: { nome: 'Desenvolvimento', icone: 'i-code' },
    design: { nome: 'Design', icone: 'i-pen' },
    video: { nome: 'Vídeo', icone: 'i-film' }
  };
  var FORMATOS = { post: 'Post', story: 'Story 9:16', logo: 'Logo', banner: 'Banner', tela: 'Tela', livre: '' };

  var grid = document.querySelector('[data-grid]');
  var empty = document.querySelector('[data-empty]');
  var status = document.querySelector('[data-results-status]');
  var search = document.querySelector('[data-search]');
  var filterBtns = document.querySelectorAll('[data-filter]');
  var dialog = document.querySelector('[data-modal]');
  var dialogContent = document.querySelector('[data-modal-content]');

  var estado = { filtro: 'todos', busca: '' };
  var ultimoGatilho = null;

  /* ---------------- Grade ---------------- */
  function textoBusca(p) {
    return U.normalize([p.titulo, p.tipo, p.resumo, p.ano, (p.ferramentas || []).join(' '),
      CATEGORIAS[p.categoria] ? CATEGORIAS[p.categoria].nome : ''].join(' '));
  }

  function filtrar() {
    var termo = U.normalize(estado.busca.trim());
    return projetos.filter(function (p) {
      var okCat = estado.filtro === 'todos' || p.categoria === estado.filtro;
      var okBusca = !termo || textoBusca(p).indexOf(termo) !== -1;
      return okCat && okBusca;
    });
  }

  function cartao(p, i) {
    var cat = CATEGORIAS[p.categoria] || { nome: p.categoria, icone: 'i-arrow-ur' };
    var img = h('img', {
      src: p.capa, alt: p.capaAlt || '', loading: 'lazy', decoding: 'async',
      width: 800, height: 600,
      class: p.capaAjuste === 'contain' ? 'is-contain' : null
    });
    return h('li', { 'data-reveal': '' },
      h('a', { class: 'card', href: '#projeto/' + p.slug, 'aria-haspopup': 'dialog' },
        h('div', { class: 'card__media' },
          img,
          h('span', { class: 'card__badge' }, icon(cat.icone), cat.nome)
        ),
        h('div', { class: 'card__body' },
          h('span', { class: 'card__num', 'aria-hidden': 'true' }, U.pad(i + 1)),
          h('div', null,
            withClass(txt(p.titulo, 'h3'), 'card__title'),
            h('p', { class: 'card__meta' }, U.isPending(p.tipo) ? cat.nome : p.tipo, ' · ', txt(p.ano))
          ),
          icon('i-arrow-ur', 'card__arrow')
        )
      )
    );
  }

  function withClass(node, cls) {
    node.classList.add(cls);
    return node;
  }

  function render() {
    var lista = filtrar();
    grid.replaceChildren.apply(grid, lista.map(cartao));
    empty.hidden = lista.length > 0;
    status.textContent = lista.length === 1 ? '1 projeto encontrado' : lista.length + ' projetos encontrados';
    if (window.revealObserve) window.revealObserve(grid);
  }

  function contar() {
    document.querySelectorAll('[data-count]').forEach(function (el) {
      var c = el.getAttribute('data-count');
      var n = c === 'todos' ? projetos.length : projetos.filter(function (p) { return p.categoria === c; }).length;
      el.textContent = U.pad(n);
    });
  }

  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      estado.filtro = btn.getAttribute('data-filter');
      filterBtns.forEach(function (b) { b.setAttribute('aria-pressed', String(b === btn)); });
      render();
    });
  });

  var timer;
  search.addEventListener('input', function () {
    clearTimeout(timer);
    timer = setTimeout(function () { estado.busca = search.value; render(); }, 120);
  });

  /* ---------------- Modal ---------------- */
  function paragrafos(desc) {
    var lista = Array.isArray(desc) ? desc : [desc];
    return lista.map(function (t) { return txt(t, 'p'); });
  }

  function blocoVideo(p) {
    var v = p.video;
    var box = h('div', { class: 'video' + (v.vertical ? ' video--vertical' : '') });
    if (U.isPending(v.id)) {
      box.appendChild(h('div', { class: 'video__play' }, h('span', { class: 'preencher' }, U.PENDENTE + ' ID do vídeo em projetos.js')));
      return box;
    }
    var btn = h('button', { type: 'button', class: 'video__play' },
      p.capa ? h('img', { src: p.capa, alt: '' }) : null,
      h('span', null, icon('i-play'), 'Reproduzir vídeo')
    );
    btn.addEventListener('click', function () {
      var player;
      if (v.plataforma === 'arquivo') {
        player = h('video', { src: v.id, controls: true, autoplay: true, playsinline: true });
      } else {
        var src = v.plataforma === 'vimeo'
          ? 'https://player.vimeo.com/video/' + encodeURIComponent(v.id) + '?autoplay=1'
          : 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(v.id) + '?autoplay=1&rel=0';
        player = h('iframe', {
          src: src, title: 'Vídeo: ' + p.titulo, loading: 'lazy',
          allow: 'autoplay; fullscreen; picture-in-picture; encrypted-media', allowfullscreen: true
        });
      }
      box.replaceChildren(player);
      player.focus();
    });
    box.appendChild(btn);
    return box;
  }

  function galeria(itens) {
    return h('div', { class: 'gallery' }, itens.map(function (g) {
      var fmt = FORMATOS[g.formato] !== undefined ? g.formato : 'livre';
      return h('figure', { class: 'gallery__item gallery__item--' + fmt },
        h('img', { src: g.src, alt: g.alt || '', loading: 'lazy', decoding: 'async' }),
        (g.legenda || FORMATOS[fmt]) ? h('figcaption', null,
          g.legenda ? txt(g.legenda) : h('span'),
          FORMATOS[fmt] ? h('span', { class: 'gallery__fmt' }, FORMATOS[fmt]) : null
        ) : null
      );
    }));
  }

  function conteudoProjeto(p) {
    var cat = CATEGORIAS[p.categoria] || { nome: p.categoria };
    var links = [];
    if (p.link) links.push(h('a', { class: 'btn btn--primary', href: p.link, target: '_blank', rel: 'noopener' }, 'Ver projeto no ar', icon('i-arrow-ur')));
    if (p.repositorio) links.push(h('a', { class: 'btn btn--ghost', href: p.repositorio, target: '_blank', rel: 'noopener' }, 'Código no GitHub', icon('i-github')));

    var temGaleria = Array.isArray(p.galeria) && p.galeria.length > 0;

    return [
      h('p', { class: 'eyebrow pj__eyebrow' }, h('span', { class: 'eyebrow__num' }, cat.nome), ' / ', txt(p.ano)),
      withClass(txt(p.titulo, 'h2'), 'pj__title'),
      withClass(txt(p.tipo, 'p'), 'pj__tipo'),
      (!p.video && !temGaleria && p.capa) ? h('div', { class: 'pj__cover' }, h('img', { src: p.capa, alt: p.capaAlt || '' })) : null,
      h('div', { class: 'pj__layout' },
        h('div', { class: 'pj__desc' }, h('h3', { class: 'pj__h' }, 'Sobre o projeto'), paragrafos(p.descricao)),
        h('div', { class: 'pj__side' },
          h('div', null, h('h3', { class: 'pj__h' }, 'Minha função'), txt(p.funcao, 'p')),
          h('div', null, h('h3', { class: 'pj__h' }, 'Ferramentas'),
            h('ul', { class: 'pj__chips', role: 'list' }, (p.ferramentas && p.ferramentas.length ? p.ferramentas : [U.PENDENTE]).map(function (f) {
              return h('li', { class: 'chip' + (U.isPending(f) ? ' preencher' : '') }, f);
            }))
          ),
          links.length ? h('div', { class: 'pj__links' }, links) : null
        )
      ),
      p.video ? h('section', { class: 'pj__section', 'aria-label': 'Vídeo' }, h('h3', { class: 'pj__h' }, 'Vídeo'), blocoVideo(p)) : null,
      temGaleria ? h('section', { class: 'pj__section', 'aria-label': 'Imagens do projeto' }, h('h3', { class: 'pj__h' }, 'Imagens'), galeria(p.galeria)) : null
    ];
  }

  function abrir(slug) {
    var p = projetos.find(function (x) { return x.slug === slug; });
    if (!p) return;
    dialogContent.replaceChildren.apply(dialogContent, conteudoProjeto(p).filter(Boolean));
    document.title = p.titulo.replace(U.PENDENTE, '').trim() + ' · Matheus Gomes';
    if (!dialog.open) {
      if (!ultimoGatilho) ultimoGatilho = document.activeElement;
      dialog.showModal();
      document.body.classList.add('is-locked');
    }
    dialog.querySelector('.modal__inner').scrollTop = 0;
    dialog.querySelector('[data-modal-close]').focus();
  }

  var tituloOriginal = document.title;

  dialog.addEventListener('close', function () {
    document.body.classList.remove('is-locked');
    document.title = tituloOriginal;
    dialogContent.replaceChildren(); // para vídeos que estejam tocando
    if (location.hash.indexOf('#projeto/') === 0) {
      history.replaceState(null, '', location.pathname + location.search);
    }
    if (ultimoGatilho && document.contains(ultimoGatilho)) ultimoGatilho.focus();
    ultimoGatilho = null;
  });
  dialog.querySelector('[data-modal-close]').addEventListener('click', function () { dialog.close(); });
  dialog.addEventListener('click', function (e) { if (e.target === dialog) dialog.close(); });

  // guarda quem abriu o modal para devolver o foco ao fechar
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#projeto/"]');
    if (a) ultimoGatilho = a;
  });

  function rota() {
    var m = location.hash.match(/^#projeto\/(.+)$/);
    if (m) abrir(decodeURIComponent(m[1]));
    else if (dialog.open) dialog.close();
  }
  window.addEventListener('hashchange', rota);

  /* ---------------- Destaques (Trajetória) ---------------- */
  function destaques() {
    var ul = document.querySelector('[data-destaques]');
    if (!ul) return;
    var lista = projetos.filter(function (p) { return p.destaque; });
    if (!lista.length) { ul.closest('.destaques').hidden = true; return; }
    ul.replaceChildren.apply(ul, lista.map(function (p) {
      var cat = CATEGORIAS[p.categoria] || { nome: p.categoria };
      return h('li', null, h('a', { href: '#projeto/' + p.slug, 'aria-haspopup': 'dialog' },
        h('img', { src: p.capa, alt: '', loading: 'lazy', width: 52, height: 40 }),
        h('span', null, txt(p.titulo, 'strong'), h('small', null, cat.nome, ' · ', h('span', { class: 'destaques__live' }, 'No ar'))),
        icon('i-arrow-ur')
      ));
    }));
  }

  contar();
  render();
  destaques();
  rota();
})();
