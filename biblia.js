/* Bíblia Sagrada — Pousada São José de Anchieta
   Dados e organização: portal Conexão Católica (Bíblia Ave-Maria). */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var LS = { ultimo: 'sja-biblia-ultimo', letra: 'sja-biblia-letra', planos: 'sja-biblia-planos' };
  var INTRO = {
    AT: '“O Novo Testamento está escondido no Antigo, e o Antigo se revela no Novo” (Santo Agostinho). A Bíblia católica tem os 7 livros deuterocanônicos: Tobias, Judite, Sabedoria, Eclesiástico, Baruc e os dois de Macabeus.',
    NT: 'Os 27 livros escritos pelos Apóstolos e seus discípulos, no primeiro século, sobre Jesus e a Igreja que Ele fundou.'
  };
  var dados, porSlug = {}, cache = {};
  var estado = { slug: 'genesis', cap: null, verso: null };
  var letras = [1, 1.15, 1.3, 0.9];

  function ler(chave, padrao) { try { var v = JSON.parse(localStorage.getItem(chave)); return v == null ? padrao : v; } catch (e) { return padrao; } }
  function gravar(chave, v) { try { localStorage.setItem(chave, JSON.stringify(v)); } catch (e) {} }
  function el(tag, attrs, filhos) {
    var n = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (k === 'text') n.textContent = attrs[k];
      else if (k === 'html') n.innerHTML = attrs[k];
      else if (k.indexOf('on') === 0) n.addEventListener(k.slice(2), attrs[k]);
      else n.setAttribute(k, attrs[k]);
    });
    (filhos || []).forEach(function (f) { if (f) n.appendChild(typeof f === 'string' ? document.createTextNode(f) : f); });
    return n;
  }
  function aviso(t) {
    var a = el('div', { class: 'aviso', role: 'status', text: t });
    document.body.appendChild(a);
    setTimeout(function () { a.remove(); }, 2200);
  }
  function norm(t) { return t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\s+/g, ' ').trim(); }

  /* ---------- Busca de passagem: "Jo 3,16", "Salmos 22", "romanos" ---------- */
  function buscar(q) {
    var m = norm(q).match(/^((?:[1-3i]{1,3}\s?)?[a-z\u00e0-\u00ff .]+?)\s*(\d+)?(?:\s*[,:.]\s*(\d+))?$/);
    if (!m) return [];
    var nome = m[1].replace(/\./g, '').trim(), cap = m[2] ? +m[2] : null, ver = m[3] ? +m[3] : null;
    var compacto = nome.replace(/\s/g, '');
    var cru = q.toLowerCase().replace(/[\d\s,:.]+$/, '').replace(/[\s.]/g, '');
    var romano = compacto.replace(/^1/, 'i').replace(/^2/, 'ii').replace(/^3/, 'iii');
    function nota(l) {
      var ab = norm(l.abrev).replace(/\s/g, ''), nm = norm(l.nome), sl = l.slug.replace(/-/g, ' ');
      var nmC = nm.replace(/\s/g, ''), slC = l.slug.replace(/-/g, '');
      if (ab === compacto) return l.abrev.toLowerCase().replace(/\s/g, '') === cru ? 6 : 5;
      if (nmC === romano || nmC === compacto || slC === romano || slC === compacto) return 4;
      if (nm.indexOf(nome) === 0 || sl.indexOf(nome) === 0 || nm.replace(/^sao /, '').indexOf(nome) === 0) return 3;
      if (nmC.indexOf(romano) === 0 || slC.indexOf(romano) === 0) return 2;
      return nm.indexOf(nome) > -1 ? 1 : 0;
    }
    return dados.livros.map(function (l) { return { l: l, n: nota(l) }; })
      .filter(function (x) { return x.n > 0; })
      .sort(function (a, b) { return b.n - a.n; }).slice(0, 6)
      .map(function (x) { var ok = cap && cap <= x.l.capitulos; return { livro: x.l, cap: ok ? cap : null, verso: ok ? ver : null }; });
  }
  function rotulo(r) { return r.livro.nome + (r.cap ? ' ' + r.cap + (r.verso ? ',' + r.verso : '') : ''); }

  function montarBusca() {
    var input = $('#baBusca'), lista = $('#baSugestoes');
    function mostrar() {
      var rs = input.value.trim() ? buscar(input.value) : [];
      lista.innerHTML = '';
      rs.forEach(function (r) {
        lista.appendChild(el('li', null, [el('button', { type: 'button', onclick: function () { lista.hidden = true; input.value = ''; abrir(r.livro.slug, r.cap, r.verso); } },
          [el('span', { text: rotulo(r) }), el('small', { text: (r.livro.testamento === 'AT' ? 'Antigo' : 'Novo') + ' Testamento' })])]));
      });
      lista.hidden = !rs.length;
    }
    input.addEventListener('input', mostrar);
    input.addEventListener('keydown', function (e) { if (e.key === 'Escape') lista.hidden = true; });
    document.addEventListener('click', function (e) { if (!e.target.closest('.ba-campo')) lista.hidden = true; });
    $('#baForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var r = buscar(input.value)[0];
      if (!r) { aviso('Não encontrei esse livro. Tente, por exemplo, “Jo 3,16”.'); return; }
      lista.hidden = true; input.value = '';
      abrir(r.livro.slug, r.cap, r.verso);
    });
  }

  /* ---------- Vistas: livros, história, planos ---------- */
  function botaoLivro(slug) {
    var l = porSlug[slug];
    return el('button', { type: 'button', class: 'ba-livro', onclick: function () { abrir(slug); } }, [el('small', { text: l.abrev }), el('span', { text: l.nome })]);
  }
  function montarLivros(test) {
    $('#baIntro').textContent = INTRO[test];
    var box = $('#baGrupos'); box.innerHTML = '';
    dados.grupos[test].forEach(function (g) {
      box.appendChild(el('section', { class: 'ba-grupo' }, [
        el('header', { class: 'ba-grupo-topo' }, [
          el('span', { class: 'ba-num', style: 'background:' + g.cor, text: String(g.slugs.length) }),
          el('div', null, [el('h2', { text: g.nome }), el('p', { text: g.resumo })])
        ]),
        el('div', { class: 'ba-livros' }, g.slugs.map(botaoLivro)),
        el('details', { class: 'ba-entenda' }, [
          el('summary', { text: 'Entenda estes livros' }),
          el('p', { text: g.explicacao }),
          el('p', { class: 'ba-chave' }, [el('b', { text: 'Na leitura da Igreja:' }), ' ' + g.chave])
        ])
      ]));
    });
    $$('.ba-testamentos button').forEach(function (b) { b.setAttribute('aria-checked', String(b.dataset.test === test)); });
  }
  function montarHistoria() {
    var ol = $('#baLinha');
    dados.historia.forEach(function (h) {
      ol.appendChild(el('li', null, [
        el('span', { class: 'ba-linha-ponto', 'aria-hidden': 'true' }),
        el('div', null, [el('small', { text: h.quando }), el('h3', { text: h.nome }), el('p', { text: h.texto }),
          el('div', { class: 'ba-chips' }, h.slugs.map(function (s) { return el('button', { type: 'button', text: porSlug[s].nome, onclick: function () { abrir(s); } }); }))])
      ]));
    });
  }
  function montarPlanos() {
    var feitos = ler(LS.planos, {}), box = $('#baPlanos'); box.innerHTML = '';
    dados.planos.forEach(function (p) {
      box.appendChild(el('section', { class: 'cartao ba-plano' }, [
        el('h3', { text: p.nome }), el('p', { text: p.texto }),
        el('ol', null, p.passos.map(function (passo, i) {
          var chave = p.id + ':' + i;
          return el('li', null, [el('button', { type: 'button', class: feitos[chave] ? 'feito' : '', onclick: function () {
            var f = ler(LS.planos, {}); f[chave] = true; gravar(LS.planos, f); montarPlanos(); abrir(passo[0], passo[1]);
          } }, [el('span', { class: 'ba-plano-dia', text: 'Dia ' + (i + 1) }), el('b', { text: porSlug[passo[0]].nome + ' ' + passo[1] })])]);
        }))
      ]));
    });
  }
  function trocarVista(v) {
    $$('.ba-seg button').forEach(function (b) { b.setAttribute('aria-selected', String(b.dataset.vista === v)); });
    $$('[data-painel]').forEach(function (p) { p.hidden = p.dataset.painel !== v; });
  }

  /* ---------- Leitor ---------- */
  var dlg, corpo;
  function carregar(slug) {
    if (!cache[slug]) cache[slug] = fetch('assets/biblia/' + slug + '.json').then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .catch(function (e) { delete cache[slug]; throw e; });
    return cache[slug];
  }
  function ordem(slug) { return dados.livros.findIndex(function (l) { return l.slug === slug; }); }
  function vizinho(delta) {
    var l = porSlug[estado.slug], c = estado.cap + delta, i = ordem(estado.slug);
    if (c >= 1 && c <= l.capitulos) return { slug: l.slug, cap: c };
    var outro = dados.livros[i + delta];
    if (!outro) return null;
    return { slug: outro.slug, cap: delta > 0 ? 1 : outro.capitulos };
  }
  function abrir(slug, cap, verso) {
    if (!porSlug[slug]) return;
    estado = { slug: slug, cap: cap || null, verso: verso || null };
    if (!dlg.open) { dlg.showModal(); document.body.style.overflow = 'hidden'; }
    $('#leitorLivro').textContent = porSlug[slug].nome + (cap ? ' ' + cap : '');
    if (cap) mostrarCapitulo(); else mostrarCapitulos();
  }
  function mostrarCapitulos() {
    var l = porSlug[estado.slug];
    $('#leitorNav').hidden = true;
    corpo.innerHTML = '';
    var sel = el('select', { 'aria-label': 'Outro livro', onchange: function () { abrir(this.value); } },
      dados.livros.map(function (b) { var o = el('option', { value: b.slug, text: b.nome }); if (b.slug === l.slug) o.selected = true; return o; }));
    corpo.appendChild(el('p', { class: 'sup', text: l.testamento === 'AT' ? 'Antigo Testamento' : 'Novo Testamento' }));
    corpo.appendChild(el('h2', { text: l.nome }));
    corpo.appendChild(el('p', { class: 'dica', text: l.capitulos + (l.capitulos > 1 ? ' capítulos' : ' capítulo') + '. Escolha por onde começar.' }));
    var ult = ler(LS.ultimo, null);
    corpo.appendChild(el('div', { class: 'caps' }, Array.from({ length: l.capitulos }, function (_, i) {
      return el('button', { type: 'button', text: String(i + 1), class: ult && ult.slug === l.slug && ult.cap === i + 1 ? 'atual' : '', onclick: function () { abrir(l.slug, i + 1); } });
    })));
    corpo.appendChild(el('label', { class: 'outro-livro' }, ['Outro livro', sel]));
    corpo.scrollTop = 0;
  }
  function mostrarCapitulo() {
    var l = porSlug[estado.slug], cap = estado.cap, alvo = estado.verso;
    $('#leitorNav').hidden = false;
    corpo.innerHTML = '<p class="dica">Carregando…</p>';
    carregar(l.slug).then(function (livro) {
      if (estado.slug !== l.slug || estado.cap !== cap) return;
      var versos = livro.capitulos[cap - 1] || [];
      corpo.innerHTML = '';
      corpo.appendChild(el('p', { class: 'sup', text: l.testamento === 'AT' ? 'Antigo Testamento' : 'Novo Testamento' }));
      corpo.appendChild(el('h2', { text: l.nome + ' ' + cap }));
      var texto = el('div', { class: 'texto' });
      versos.forEach(function (v) {
        texto.appendChild(el('p', { class: 'verso', id: 'v' + v[0], tabindex: '0', title: 'Toque para copiar', onclick: function () { copiar(v[1] + ' (' + l.abrev + ' ' + cap + ',' + v[0] + ')'); } }, [el('sup', { text: String(v[0]) }), v[1]]));
      });
      corpo.appendChild(texto);
      corpo.scrollTop = 0;
      if (alvo) {
        var p = $('#v' + alvo, corpo);
        if (p) { p.classList.add('marcado'); p.scrollIntoView({ block: 'center' }); setTimeout(function () { p.classList.remove('marcado'); }, 4000); }
      }
      gravar(LS.ultimo, { slug: l.slug, cap: cap });
      atualizarContinuar();
      var ant = vizinho(-1), prox = vizinho(1);
      $('#capAnterior').disabled = !ant;
      $('#capProximo').disabled = !prox;
      $('#capMeio').textContent = 'Capítulo ' + cap + ' de ' + l.capitulos;
      history.replaceState(null, '', location.pathname + '?ref=' + l.slug + '-' + cap + (alvo ? '-' + alvo : ''));
    }).catch(function () {
      corpo.innerHTML = '<p class="dica">Não foi possível abrir este capítulo. Verifique a internet e tente de novo.</p>';
    });
  }
  function copiar(t) {
    if (navigator.clipboard) navigator.clipboard.writeText(t).then(function () { aviso('Versículo copiado'); }, function () { aviso(t); });
    else aviso(t);
  }
  function fechar() { dlg.close(); }

  function atualizarContinuar() {
    var u = ler(LS.ultimo, null);
    if (u && porSlug[u.slug]) {
      $('#baContinuarTitulo').textContent = 'Continuar de onde parei';
      $('#baContinuarSub').textContent = porSlug[u.slug].nome + ', capítulo ' + u.cap;
    }
  }
  function aplicarLetra() { document.documentElement.style.setProperty('--letra', letras[ler(LS.letra, 0) % letras.length]); }

  function lerHash() {
    var h = decodeURIComponent(location.hash.slice(1));
    var q = new URLSearchParams(location.search).get('ref');
    var m = (q || h).match(/^([a-z0-9-]+?)-(\d+)(?:-(\d+))?$/);
    if (m && porSlug[m[1]]) return abrir(m[1], +m[2], m[3] ? +m[3] : null);
    if (q && porSlug[q]) return abrir(q);
    if (q) { var r = buscar(q)[0]; if (r) abrir(r.livro.slug, r.cap || 1, r.verso); return; }
    m = h.match(/^([a-z0-9-]+?)-(\d+)(?:-(\d+))?$/);
    if (m && porSlug[m[1]]) abrir(m[1], +m[2], m[3] ? +m[3] : null);
    else if (porSlug[h]) abrir(h);
  }

  function iniciar() {
    dlg = $('#leitor'); corpo = $('#leitorCorpo');
    dados.livros.forEach(function (l) { porSlug[l.slug] = l; });
    montarBusca(); montarLivros('AT'); montarHistoria(); montarPlanos(); atualizarContinuar(); aplicarLetra();
    $$('.ba-testamentos button').forEach(function (b) { b.addEventListener('click', function () { montarLivros(b.dataset.test); }); });
    $$('.ba-seg button').forEach(function (b) { b.addEventListener('click', function () { trocarVista(b.dataset.vista); }); });
    $('#baContinuar').addEventListener('click', function () { var u = ler(LS.ultimo, { slug: 'genesis', cap: 1 }); abrir(u.slug, u.cap); });
    $('#leitorFechar').addEventListener('click', fechar);
    $('#leitorTitulo').addEventListener('click', function () { abrir(estado.slug); });
    $('#leitorLetra').addEventListener('click', function () { gravar(LS.letra, (ler(LS.letra, 0) + 1) % letras.length); aplicarLetra(); });
    $('#leitorCopiar').addEventListener('click', function () {
      if (!estado.cap) return;
      carregar(estado.slug).then(function (livro) {
        var l = porSlug[estado.slug];
        copiar(l.nome + ' ' + estado.cap + '\n' + livro.capitulos[estado.cap - 1].map(function (v) { return v[0] + ' ' + v[1]; }).join('\n'));
      });
    });
    $('#capAnterior').addEventListener('click', function () { var v = vizinho(-1); if (v) abrir(v.slug, v.cap); });
    $('#capProximo').addEventListener('click', function () { var v = vizinho(1); if (v) abrir(v.slug, v.cap); });
    dlg.addEventListener('close', function () { document.body.style.overflow = ''; history.replaceState(null, '', location.pathname); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) fechar(); });
    document.addEventListener('keydown', function (e) {
      if (!dlg.open || !estado.cap || /INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)) return;
      if (e.key === 'ArrowRight') $('#capProximo').click();
      if (e.key === 'ArrowLeft') $('#capAnterior').click();
    });
    lerHash();
  }

  fetch('assets/biblia/indice.json').then(function (r) { return r.json(); }).then(function (d) { dados = d; iniciar(); })
    .catch(function () { $('#baGrupos').innerHTML = '<p>Não foi possível carregar a Bíblia. Atualize a página.</p>'; });
})();
