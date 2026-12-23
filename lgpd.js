// Privacidade (LGPD): aviso de cookies, preferências e mapa do Google só com permissão.
(function () {
  var CHAVE = 'sja-consentimento';
  var VERSAO = 1;

  function ler() {
    try { var c = JSON.parse(localStorage.getItem(CHAVE)); return c && c.v === VERSAO ? c : null; } catch (e) { return null; }
  }
  function gravar(externo) {
    var c = { v: VERSAO, externo: !!externo, data: new Date().toISOString() };
    try { localStorage.setItem(CHAVE, JSON.stringify(c)); } catch (e) {}
    aplicar(c);
    return c;
  }

  // Conteúdo externo (mapa do Google): só carrega com permissão
  function aplicar(c) {
    var liberado = c && c.externo;
    document.querySelectorAll('iframe[data-consent-src]').forEach(function (f) {
      var aviso = f.parentNode.querySelector('[data-mapa-aviso]');
      if (liberado) {
        if (!f.getAttribute('src')) f.setAttribute('src', f.dataset.consentSrc);
        f.hidden = false; if (aviso) aviso.hidden = true;
      } else {
        f.removeAttribute('src'); f.hidden = true; if (aviso) aviso.hidden = false;
      }
    });
  }

  var LINK = 'politica-de-privacidade.html';
  var banner = null, janela = null;

  function fecharBanner() { if (banner) { banner.classList.remove('visivel'); setTimeout(function () { if (banner) banner.hidden = true; }, 350); } }

  function mostrarBanner() {
    if (!banner) {
      banner = document.createElement('section');
      banner.className = 'lgpd-banner';
      banner.setAttribute('aria-label', 'Aviso de privacidade');
      banner.innerHTML =
        '<h2>Sua privacidade</h2>' +
        '<p>Guardamos no seu aparelho apenas o necessário para o site e o app funcionarem, como o ponto em que você parou na Bíblia. Com a sua permissão, também mostramos o mapa do Google, que usa cookies próprios. <a href="' + LINK + '">Política de privacidade</a></p>' +
        '<div class="lgpd-acoes">' +
        '<button type="button" class="lgpd-btn lgpd-btn--ouro" data-lgpd="todos">Aceitar todos</button>' +
        '<button type="button" class="lgpd-btn" data-lgpd="essenciais">Só os essenciais</button>' +
        '<button type="button" class="lgpd-link" data-lgpd="personalizar">Personalizar</button>' +
        '</div>';
      banner.addEventListener('click', function (e) {
        var b = e.target.closest('[data-lgpd]'); if (!b) return;
        if (b.dataset.lgpd === 'todos') { gravar(true); fecharBanner(); }
        else if (b.dataset.lgpd === 'essenciais') { gravar(false); fecharBanner(); }
        else abrirPreferencias();
      });
      document.body.appendChild(banner);
    }
    banner.hidden = false;
    requestAnimationFrame(function () { banner.classList.add('visivel'); });
  }

  function abrirPreferencias() {
    var c = ler();
    if (!janela) {
      janela = document.createElement('dialog');
      janela.className = 'lgpd-janela';
      janela.setAttribute('aria-labelledby', 'lgpdTitulo');
      janela.innerHTML =
        '<div class="lgpd-janela__topo"><h2 id="lgpdTitulo">Preferências de privacidade</h2>' +
        '<button type="button" class="lgpd-fechar" data-lgpd-fechar aria-label="Fechar">&times;</button></div>' +
        '<div class="lgpd-opcao"><div><strong>Essenciais</strong><p>Fazem o site e o app funcionarem: lembram esta escolha, onde você parou na Bíblia, a sua intenção no terço e guardam páginas para abrir sem internet. Ficam só no seu aparelho.</p></div>' +
        '<span class="lgpd-sempre">Sempre ativos</span></div>' +
        '<label class="lgpd-opcao"><div><strong>Mapa do Google</strong><p>Mostra a localização da pousada na seção Localização. O Google pode usar cookies e receber o seu endereço de internet.</p></div>' +
        '<span class="lgpd-chave"><input type="checkbox" data-lgpd-externo><span aria-hidden="true"></span></span></label>' +
        '<p class="lgpd-nota">Você pode mudar isso quando quiser em "Preferências de cookies", no fim da página. Saiba mais na <a href="' + LINK + '">Política de privacidade</a>.</p>' +
        '<div class="lgpd-acoes"><button type="button" class="lgpd-btn lgpd-btn--ouro" data-lgpd-salvar>Salvar escolhas</button>' +
        '<button type="button" class="lgpd-btn" data-lgpd-todos>Aceitar todos</button></div>';
      janela.addEventListener('click', function (e) {
        if (e.target === janela || e.target.closest('[data-lgpd-fechar]')) janela.close();
        else if (e.target.closest('[data-lgpd-salvar]')) { gravar(janela.querySelector('[data-lgpd-externo]').checked); fecharBanner(); janela.close(); }
        else if (e.target.closest('[data-lgpd-todos]')) { gravar(true); fecharBanner(); janela.close(); }
      });
      document.body.appendChild(janela);
    }
    janela.querySelector('[data-lgpd-externo]').checked = !!(c && c.externo);
    if (typeof janela.showModal === 'function') janela.showModal(); else janela.setAttribute('open', '');
  }

  function iniciar() {
    var c = ler();
    aplicar(c);
    if (!c) setTimeout(mostrarBanner, 900);
    document.addEventListener('click', function (e) {
      if (e.target.closest('[data-cookies-abrir]')) { e.preventDefault(); abrirPreferencias(); }
      if (e.target.closest('[data-mapa-liberar]')) { var atual = ler(); gravar(true); if (!atual) fecharBanner(); }
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();

  window.sjaPrivacidade = { abrir: abrirPreferencias, ler: ler };
})();
