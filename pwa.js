// App da pousada: instalação (Android, iPhone, iPad, Windows, Mac), atualização e aviso de conexão.
(function () {
  var doc = document.documentElement;
  var ua = navigator.userAgent;
  var ios = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  var android = /Android/i.test(ua);
  var mac = /Macintosh/.test(ua) && !ios;
  var safari = /Safari/.test(ua) && !/Chrome|CriOS|FxiOS|EdgiOS|Edg\//.test(ua);
  var edge = /Edg\//.test(ua);
  var firefox = /Firefox|FxiOS/.test(ua);
  var noApp = window.matchMedia('(display-mode: standalone)').matches || window.matchMedia('(display-mode: minimal-ui)').matches || navigator.standalone === true;
  if (noApp) doc.classList.add('modo-app');

  var pedido = null;
  var CHAVE = 'sja-app-dispensado';

  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  var ICONE = '<img src="assets/app/icon-192.png" alt="" width="48" height="48">';

  // Aviso rápido na parte de baixo
  var aviso = null, avisoTimer = null;
  function avisar(texto, botao, acao, fixo) {
    if (!aviso) { aviso = el('div', 'pwa-aviso'); aviso.setAttribute('role', 'status'); document.body.appendChild(aviso); }
    aviso.innerHTML = '<span></span>';
    aviso.firstChild.textContent = texto;
    if (botao) {
      var b = el('button', 'pwa-aviso__botao'); b.type = 'button'; b.textContent = botao;
      b.addEventListener('click', acao); aviso.appendChild(b);
    }
    aviso.classList.add('visivel');
    clearTimeout(avisoTimer);
    if (!fixo) avisoTimer = setTimeout(function () { aviso.classList.remove('visivel'); }, 5000);
  }

  // Janela com o passo a passo de cada aparelho
  function passos() {
    if (ios) {
      var outro = !safari;
      return {
        titulo: 'Instalar no ' + (/iPad/.test(ua) || navigator.maxTouchPoints > 1 && !/iPhone/.test(ua) ? 'iPad' : 'iPhone'),
        lista: [
          'Toque no botão <b>Compartilhar</b> <span class="pwa-ico" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 3v12M7 8l5-5 5 5M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/></svg></span> ' + (outro ? 'no canto de cima da tela.' : 'na barra do Safari.'),
          'Role a lista e toque em <b>Adicionar à Tela de Início</b>.',
          'Toque em <b>Adicionar</b>. O ícone da pousada aparece junto com os seus apps.'
        ]
      };
    }
    if (android) {
      return {
        titulo: 'Instalar no Android',
        lista: [
          'Toque no menu <b>⋮</b> no canto de cima do navegador.',
          'Escolha <b>Instalar app</b> ou <b>Adicionar à tela inicial</b>.',
          'Confirme. O ícone da pousada aparece junto com os seus apps.'
        ]
      };
    }
    if (mac && safari) {
      return {
        titulo: 'Instalar no Mac',
        lista: [
          'No menu do Safari, clique em <b>Arquivo</b>.',
          'Escolha <b>Adicionar ao Dock</b>.',
          'Clique em <b>Adicionar</b>. O app fica no Dock e no Launchpad.'
        ]
      };
    }
    if (firefox) {
      return {
        titulo: 'Instalar no computador',
        lista: [
          'O Firefox não instala apps de sites.',
          'Abra este endereço no <b>Google Chrome</b> ou no <b>Microsoft Edge</b>.',
          'Clique em <b>Baixar o app</b> de novo e confirme.'
        ]
      };
    }
    return {
      titulo: 'Instalar no computador',
      lista: edge ? [
        'Clique no menu <b>…</b> no canto de cima do Edge.',
        'Escolha <b>Aplicativos</b> e depois <b>Instalar este site como aplicativo</b>.',
        'Clique em <b>Instalar</b>. O app fica no menu Iniciar e na barra de tarefas.'
      ] : [
        'Clique no ícone de instalar <span class="pwa-ico" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M12 8v6M9 11l3 3 3-3M8 21h8"/></svg></span> no fim da barra de endereço, ou no menu <b>⋮</b>.',
        'Escolha <b>Instalar Pousada SJA</b>.',
        'Clique em <b>Instalar</b>. O app fica no menu Iniciar (Windows) ou no Launchpad (Mac).'
      ]
    };
  }

  var janela = null;
  function mostrarPassos() {
    var p = passos();
    if (!janela) {
      janela = el('dialog', 'pwa-janela');
      janela.setAttribute('aria-labelledby', 'pwaTitulo');
      document.body.appendChild(janela);
      janela.addEventListener('click', function (e) { if (e.target === janela || e.target.closest('[data-pwa-fechar]')) janela.close(); });
    }
    janela.innerHTML = '<div class="pwa-janela__topo">' + ICONE + '<div><h2 id="pwaTitulo">' + p.titulo + '</h2><p>Pousada São José de Anchieta</p></div>' +
      '<button type="button" class="pwa-fechar" data-pwa-fechar aria-label="Fechar">&times;</button></div>' +
      '<ol class="pwa-passos">' + p.lista.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ol>' +
      '<p class="pwa-janela__nota">Sem loja e sem ocupar espaço: o app abre em tela cheia, tem atalhos para reservar, Bíblia e terço, e funciona mesmo sem internet no que você já abriu.</p>' +
      '<button type="button" class="pwa-ok" data-pwa-fechar>Entendi</button>';
    if (typeof janela.showModal === 'function') janela.showModal(); else janela.setAttribute('open', '');
  }

  function instalar() {
    if (noApp) { avisar('Você já está usando o app da pousada.'); return; }
    if (pedido) {
      var p = pedido; pedido = null;
      p.prompt();
      p.userChoice.then(function (r) { if (r.outcome === 'accepted') esconderBanner(); });
      return;
    }
    mostrarPassos();
  }

  // Botões "Baixar o app" espalhados pelo site
  function prepararBotoes() {
    document.querySelectorAll('[data-instalar]').forEach(function (b) {
      b.hidden = noApp;
      if (!b.dataset.pronto) { b.dataset.pronto = '1'; b.addEventListener('click', instalar); }
    });
  }

  // Cartão convidando a instalar
  var banner = null;
  function dispensado() {
    try { var t = +localStorage.getItem(CHAVE); return t && Date.now() - t < 14 * 864e5; } catch (e) { return false; }
  }
  function esconderBanner(lembrar) {
    if (banner) banner.classList.remove('visivel');
    if (lembrar) try { localStorage.setItem(CHAVE, String(Date.now())); } catch (e) {}
  }
  function mostrarBanner() {
    if (noApp || dispensado() || banner && banner.classList.contains('visivel')) return;
    if (!pedido && !ios) return;
    if (!banner) {
      banner = el('aside', 'pwa-banner');
      banner.setAttribute('aria-label', 'Instalar o app da pousada');
      banner.innerHTML = ICONE + '<div class="pwa-banner__txt"><strong>Baixe o app da pousada</strong><span>Reserva rápida, Bíblia e terço até sem internet.</span></div>' +
        '<button type="button" class="pwa-banner__instalar">Instalar</button>' +
        '<button type="button" class="pwa-fechar" aria-label="Agora não">&times;</button>';
      banner.querySelector('.pwa-banner__instalar').addEventListener('click', instalar);
      banner.querySelector('.pwa-fechar').addEventListener('click', function () { esconderBanner(true); });
      document.body.appendChild(banner);
    }
    requestAnimationFrame(function () { banner.classList.add('visivel'); });
  }

  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    pedido = e;
    setTimeout(mostrarBanner, 6000);
  });
  window.addEventListener('appinstalled', function () {
    pedido = null; esconderBanner(true);
    avisar('App instalado! Procure o ícone da pousada no seu aparelho.');
  });

  // Conexão
  window.addEventListener('offline', function () { avisar('Você está sem internet. O que já foi aberto continua funcionando.', null, null, true); });
  window.addEventListener('online', function () { avisar('Conexão de volta.'); });

  // Service worker: guarda o site no aparelho e avisa quando há versão nova
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    var recarregando = false;
    navigator.serviceWorker.addEventListener('controllerchange', function () {
      if (recarregando) return; recarregando = true; location.reload();
    });
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').then(function (reg) {
        function oferecer(w) {
          if (!w || !navigator.serviceWorker.controller) return;
          avisar('Há uma versão nova do site.', 'Atualizar', function () { w.postMessage('atualizar'); }, true);
        }
        if (reg.waiting) oferecer(reg.waiting);
        reg.addEventListener('updatefound', function () {
          var w = reg.installing;
          if (w) w.addEventListener('statechange', function () { if (w.state === 'installed') oferecer(w); });
        });
        setInterval(function () { reg.update().catch(function () {}); }, 60 * 60 * 1000);
      }).catch(function () {});
    });
  }

  function iniciar() {
    prepararBotoes();
    if (ios && !noApp) setTimeout(mostrarBanner, 8000);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();

  window.sjaInstalar = instalar;
})();

// Faixa "Baixar o app" no topo, só para quem acessa pelo celular (iPhone ou Android)
(function () {
  var ua = navigator.userAgent;
  var ios = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  var android = /Android/i.test(ua);
  var noApp = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  var CHAVE = 'sja-faixa-app';
  if (!(ios || android) || noApp) return;
  try { var t = +localStorage.getItem(CHAVE); if (t && Date.now() - t < 7 * 864e5) return; } catch (e) {}
  function montar() {
    var f = document.createElement('div');
    f.className = 'pwa-faixa';
    f.innerHTML = '<button type="button" class="pwa-faixa__fechar" aria-label="Fechar">&times;</button>' +
      '<img src="assets/app/icon-192.png" alt="" width="40" height="40">' +
      '<span class="pwa-faixa__txt"><strong>App Pousada SJA</strong><span>Grátis para ' + (ios ? 'iPhone e iPad' : 'Android') + '</span></span>' +
      '<button type="button" class="pwa-faixa__baixar">Baixar</button>';
    f.querySelector('.pwa-faixa__baixar').addEventListener('click', function () { if (window.sjaInstalar) window.sjaInstalar(); });
    f.querySelector('.pwa-faixa__fechar').addEventListener('click', function () {
      f.remove();
      try { localStorage.setItem(CHAVE, String(Date.now())); } catch (e) {}
    });
    document.body.insertBefore(f, document.body.firstChild);
    window.addEventListener('appinstalled', function () { f.remove(); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', montar); else montar();
})();

// Navegação dentro da página sem # na URL: "Voltar ao topo" e atalhos para seções
document.addEventListener('click', function (e) {
  var b = e.target.closest('[data-topo], [data-ir]');
  if (!b) return;
  var suave = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (b.hasAttribute('data-topo')) { window.scrollTo({ top: 0, behavior: suave ? 'smooth' : 'auto' }); return; }
  var alvo = document.getElementById(b.dataset.ir);
  if (!alvo) return;
  alvo.scrollIntoView({ behavior: suave ? 'smooth' : 'auto', block: 'start' });
  if (!alvo.hasAttribute('tabindex')) alvo.setAttribute('tabindex', '-1');
  alvo.focus({ preventScroll: true });
});
