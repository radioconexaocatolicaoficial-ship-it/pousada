/* Caixa de reserva: abas e mensagem pronta para o WhatsApp */
(function () {
  'use strict';
  const tabs = Array.from(document.querySelectorAll('.booking__tab'));
  if (!tabs.length) return;
  const select = function (tab) {
    tabs.forEach(function (t) {
      const on = t === tab;
      t.setAttribute('aria-selected', on);
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
    });
  };
  tabs.forEach(function (tab, i) {
    tab.addEventListener('click', function () { select(tab); });
    tab.addEventListener('keydown', function (e) {
      const dir = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (!dir) return;
      const next = tabs[(i + dir + tabs.length) % tabs.length];
      select(next);
      next.focus();
    });
  });

  const br = function (value) {
    if (!value) return 'a combinar';
    const p = value.split('-');
    return p[2] + '/' + p[1] + '/' + p[0];
  };
  const today = new Date().toISOString().slice(0, 10);
  document.querySelectorAll('input[type="date"]').forEach(function (input) { input.min = today; });
  document.querySelectorAll('[data-booking]').forEach(function (form) {
    const entrada = form.elements.entrada;
    const saida = form.elements.saida;
    if (entrada && saida) entrada.addEventListener('change', function () { saida.min = entrada.value; });
  });

  document.querySelectorAll('[data-booking]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const f = form.elements;
      let text;
      if (form.dataset.booking === 'estadia') {
        text = 'Olá! Gostaria de consultar disponibilidade na Pousada São José de Anchieta.\n' +
          'Entrada: ' + br(f.entrada.value) + '\nSaída: ' + br(f.saida.value) + '\nHóspedes: ' + f.hospedes.value;
      } else if (form.dataset.booking === 'familia') {
        text = 'Olá! Gostaria de consultar hospedagem para a minha família na Pousada São José de Anchieta.\n' +
          'Entrada: ' + br(f.entrada.value) + '\nSaída: ' + br(f.saida.value) +
          '\nAdultos: ' + f.adultos.value + '\nCrianças: ' + f.criancas.value;
      } else {
        text = 'Olá! Gostaria de um orçamento para a minha caravana na Pousada São José de Anchieta.\n' +
          'Evento: ' + f.evento.value + '\nPessoas: ' + (f.pessoas.value || 'a definir') +
          (f.cidade.value ? '\nCidade de origem: ' + f.cidade.value : '');
      }
      window.open('https://wa.me/5511970972608?text=' + encodeURIComponent(text), '_blank', 'noopener');
    });
  });
})();

/* Quartos: foto grande com miniaturas */
(function () {
  'use strict';
  const viewer = document.querySelector('[data-viewer]');
  if (!viewer) return;
  const main = viewer.querySelector('[data-viewer-main]');
  const name = viewer.querySelector('[data-viewer-name]');
  const thumbs = Array.from(viewer.querySelectorAll('.viewer__thumb'));
  let current = 0;
  const show = function (i) {
    current = (i + thumbs.length) % thumbs.length;
    const t = thumbs[current];
    main.src = t.dataset.src;
    main.alt = t.dataset.alt;
    name.textContent = t.dataset.name;
    thumbs.forEach(function (b, j) { if (j === current) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
    t.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  };
  thumbs.forEach(function (t, i) { t.addEventListener('click', function () { show(i); }); });
  viewer.querySelectorAll('[data-viewer-step]').forEach(function (b) {
    b.addEventListener('click', function () { show(current + Number(b.dataset.viewerStep)); });
  });
})();

/**
 * Pousada São José de Anchieta: interatividade
 */

/* Cabeçalho: transparente sobre a foto, sólido ao rolar */
(function () {
  'use strict';
  const header = document.querySelector('.header');
  if (!header) return;
  const update = function () { header.classList.toggle('is-solid', window.scrollY > 40); };
  window.addEventListener('scroll', update, { passive: true });
  update();
})();

(function () {
  'use strict';

  const bottomNavItems = document.querySelectorAll('.bottom-nav__item[data-section]');
  const sections = Array.from(bottomNavItems, function (item) {
    return document.getElementById(item.dataset.section);
  }).filter(Boolean);

  /* ============================================================
     NAVEGAÇÃO INFERIOR — destaque da seção ativa
     ============================================================ */
  function updateBottomNav() {
    const scrollPos = window.scrollY + window.innerHeight * 0.4;

    let current = 'inicio';

    sections.forEach(function (section) {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        current = id;
      }
    });

    bottomNavItems.forEach(function (item) {
      const isActive = item.getAttribute('data-section') === current;
      item.classList.toggle('bottom-nav__item--active', isActive);
    });
  }

  var paginaAtual = document.body.dataset.pagina;
  if (bottomNavItems.length && (!paginaAtual || paginaAtual === 'inicio')) {
    window.addEventListener('scroll', updateBottomNav, { passive: true });
    updateBottomNav();
  }

  /* ============================================================
     BÍBLIA SAGRADA - API
     ============================================================ */
  
  // Dados da Bíblia (estrutura simplificada - pode ser expandida)
  const bibliaBrasileira = {
    "Gênesis": 50,
    "Êxodo": 40,
    "Levítico": 27,
    "Números": 36,
    "Deuteronômio": 34,
    "Josué": 24,
    "Juízes": 21,
    "Rute": 4,
    "1 Samuel": 31,
    "2 Samuel": 24,
    "1 Reis": 22,
    "2 Reis": 25,
    "1 Crônicas": 29,
    "2 Crônicas": 36,
    "Esdras": 10,
    "Neemias": 13,
    "Tobias": 14,
    "Judite": 16,
    "Ester": 10,
    "Jó": 42,
    "Salmos": 150,
    "Provérbios": 31,
    "Eclesiastes": 12,
    "Cântico dos Cânticos": 8,
    "Sabedoria": 19,
    "Eclesiástico": 51,
    "Isaías": 66,
    "Jeremias": 52,
    "Lamentações": 5,
    "Baruc": 6,
    "Ezequiel": 48,
    "Daniel": 14,
    "Oseias": 14,
    "Joel": 3,
    "Amós": 9,
    "Abdias": 1,
    "Jonas": 4,
    "Miqueias": 7,
    "Naum": 3,
    "Habacuc": 3,
    "Sofonias": 3,
    "Ageu": 2,
    "Zacarias": 14,
    "Malaquias": 4,
    "Mateus": 28,
    "Marcos": 16,
    "Lucas": 24,
    "João": 21,
    "Atos dos Apóstolos": 28,
    "Romanos": 16,
    "1 Coríntios": 16,
    "2 Coríntios": 13,
    "Gálatas": 6,
    "Efésios": 6,
    "Filipenses": 4,
    "Colossenses": 4,
    "1 Tessalonicenses": 5,
    "2 Tessalonicenses": 3,
    "1 Timóteo": 6,
    "2 Timóteo": 4,
    "Tito": 3,
    "Filemom": 1,
    "Hebreus": 13,
    "Tiago": 5,
    "1 Pedro": 5,
    "2 Pedro": 3,
    "1 João": 5,
    "2 João": 1,
    "3 João": 1,
    "Judas": 1,
    "Apocalipse": 22
  };

  const bibliaLivroSelect = document.getElementById('bibliaLivro');
  const bibliaCapituloSelect = document.getElementById('bibliaCapitulo');
  const bibliaLerBtn = document.getElementById('bibliaLerBtn');
  const bibliaModal = document.getElementById('bibliaModal');
  const bibliaModalClose = document.getElementById('bibliaModalClose');
  const bibliaModalTitulo = document.getElementById('bibliaModalTitulo');
  const bibliaModalTexto = document.getElementById('bibliaModalTexto');
  const bibliaPesquisa = document.getElementById('bibliaPesquisa');
  const bibliaSugestoes = document.getElementById('bibliaSugestoes');

  // Mapeamento de abreviações comuns
  const abreviacoes = {
    'gn': 'Gênesis', 'gen': 'Gênesis', 'genesis': 'Gênesis',
    'ex': 'Êxodo', 'exo': 'Êxodo', 'exodo': 'Êxodo',
    'lv': 'Levítico', 'lev': 'Levítico', 'levitico': 'Levítico',
    'nm': 'Números', 'num': 'Números', 'numeros': 'Números',
    'dt': 'Deuteronômio', 'deu': 'Deuteronômio', 'deuteronomio': 'Deuteronômio',
    'js': 'Josué', 'jos': 'Josué', 'josue': 'Josué',
    'jz': 'Juízes', 'jui': 'Juízes', 'juizes': 'Juízes',
    'rt': 'Rute', 'rute': 'Rute',
    '1sm': '1 Samuel', '1samuel': '1 Samuel', '1 sm': '1 Samuel',
    '2sm': '2 Samuel', '2samuel': '2 Samuel', '2 sm': '2 Samuel',
    'sl': 'Salmos', 'sal': 'Salmos', 'salmos': 'Salmos', 'salmo': 'Salmos',
    'pv': 'Provérbios', 'pro': 'Provérbios', 'proverbios': 'Provérbios',
    'is': 'Isaías', 'isa': 'Isaías', 'isaias': 'Isaías',
    'jr': 'Jeremias', 'jer': 'Jeremias', 'jeremias': 'Jeremias',
    'mt': 'Mateus', 'mat': 'Mateus', 'mateus': 'Mateus',
    'mc': 'Marcos', 'mar': 'Marcos', 'marcos': 'Marcos',
    'lc': 'Lucas', 'luc': 'Lucas', 'lucas': 'Lucas',
    'jo': 'João', 'joa': 'João', 'joao': 'João',
    'at': 'Atos dos Apóstolos', 'atos': 'Atos dos Apóstolos',
    'rm': 'Romanos', 'rom': 'Romanos', 'romanos': 'Romanos',
    '1co': '1 Coríntios', '1cor': '1 Coríntios', '1corintios': '1 Coríntios',
    '2co': '2 Coríntios', '2cor': '2 Coríntios', '2corintios': '2 Coríntios',
    'gl': 'Gálatas', 'gal': 'Gálatas', 'galatas': 'Gálatas',
    'ef': 'Efésios', 'efe': 'Efésios', 'efesios': 'Efésios',
    'fp': 'Filipenses', 'fil': 'Filipenses', 'filipenses': 'Filipenses',
    'ap': 'Apocalipse', 'apo': 'Apocalipse', 'apocalipse': 'Apocalipse'
  };

  // Temas e palavras-chave que direcionam para passagens específicas
  const temasBiblicos = {
    // Sentimentos e emoções
    'amor': { livro: '1 Coríntios', capitulo: '13', desc: 'O amor é paciente' },
    'fé': { livro: 'Hebreus', capitulo: '11', desc: 'A fé' },
    'fe': { livro: 'Hebreus', capitulo: '11', desc: 'A fé' },
    'esperança': { livro: 'Romanos', capitulo: '15', desc: 'Deus da esperança' },
    'esperanca': { livro: 'Romanos', capitulo: '15', desc: 'Deus da esperança' },
    'paz': { livro: 'Filipenses', capitulo: '4', desc: 'A paz de Deus' },
    'alegria': { livro: 'Filipenses', capitulo: '4', desc: 'Alegrai-vos sempre' },
    'tristeza': { livro: 'Salmos', capitulo: '34', desc: 'O Senhor está perto dos que têm o coração quebrantado' },
    'triste': { livro: 'Salmos', capitulo: '34', desc: 'Conforto na tristeza' },
    'angústia': { livro: 'Salmos', capitulo: '23', desc: 'O Senhor é meu pastor' },
    'angustia': { livro: 'Salmos', capitulo: '23', desc: 'O Senhor é meu pastor' },
    'medo': { livro: 'Salmos', capitulo: '23', desc: 'Ainda que eu ande pelo vale da sombra' },
    'ansiedade': { livro: 'Filipenses', capitulo: '4', desc: 'Não andeis ansiosos' },
    'preocupação': { livro: 'Mateus', capitulo: '6', desc: 'Não vos preocupeis' },
    'preocupacao': { livro: 'Mateus', capitulo: '6', desc: 'Não vos preocupeis' },
    'depressão': { livro: 'Salmos', capitulo: '42', desc: 'Por que estás abatida, minha alma?' },
    'depressao': { livro: 'Salmos', capitulo: '42', desc: 'Por que estás abatida, minha alma?' },
    'desânimo': { livro: 'Josué', capitulo: '1', desc: 'Sê forte e corajoso' },
    'desanimo': { livro: 'Josué', capitulo: '1', desc: 'Sê forte e corajoso' },
    'cansado': { livro: 'Mateus', capitulo: '11', desc: 'Vinde a mim, todos os que estais cansados' },
    'cansaço': { livro: 'Mateus', capitulo: '11', desc: 'Vinde a mim' },
    'cansaco': { livro: 'Mateus', capitulo: '11', desc: 'Vinde a mim' },
    'sofrimento': { livro: 'Romanos', capitulo: '8', desc: 'As aflições do tempo presente' },
    'dor': { livro: 'Salmos', capitulo: '34', desc: 'Perto está o Senhor dos que têm o coração quebrantado' },
    'solidão': { livro: 'Salmos', capitulo: '23', desc: 'O Senhor está comigo' },
    'solidao': { livro: 'Salmos', capitulo: '23', desc: 'O Senhor está comigo' },
    'sozinho': { livro: 'Hebreus', capitulo: '13', desc: 'Nunca te deixarei' },
    
    // Situações e necessidades
    'perdão': { livro: '1 João', capitulo: '1', desc: 'Se confessarmos os nossos pecados' },
    'perdao': { livro: '1 João', capitulo: '1', desc: 'Se confessarmos os nossos pecados' },
    'perdoar': { livro: 'Mateus', capitulo: '6', desc: 'Perdoai as ofensas' },
    'salvação': { livro: 'João', capitulo: '3', desc: 'Deus amou o mundo' },
    'salvacao': { livro: 'João', capitulo: '3', desc: 'Deus amou o mundo' },
    'oração': { livro: 'Mateus', capitulo: '6', desc: 'O Pai Nosso' },
    'oracao': { livro: 'Mateus', capitulo: '6', desc: 'O Pai Nosso' },
    'orar': { livro: 'Mateus', capitulo: '6', desc: 'Como orar' },
    'força': { livro: 'Filipenses', capitulo: '4', desc: 'Tudo posso naquele que me fortalece' },
    'forca': { livro: 'Filipenses', capitulo: '4', desc: 'Tudo posso naquele que me fortalece' },
    'coragem': { livro: 'Josué', capitulo: '1', desc: 'Sê forte e corajoso' },
    'sabedoria': { livro: 'Tiago', capitulo: '1', desc: 'Se algum de vós tem falta de sabedoria' },
    'sabio': { livro: 'Provérbios', capitulo: '3', desc: 'Confia no Senhor' },
    'confiança': { livro: 'Provérbios', capitulo: '3', desc: 'Confia no Senhor de todo o teu coração' },
    'confianca': { livro: 'Provérbios', capitulo: '3', desc: 'Confia no Senhor de todo o teu coração' },
    'confiar': { livro: 'Salmos', capitulo: '37', desc: 'Confia no Senhor e faze o bem' },
    'proteção': { livro: 'Salmos', capitulo: '91', desc: 'O que habita no esconderijo do Altíssimo' },
    'protecao': { livro: 'Salmos', capitulo: '91', desc: 'O que habita no esconderijo do Altíssimo' },
    'ajuda': { livro: 'Salmos', capitulo: '46', desc: 'Deus é o nosso refúgio e fortaleza' },
    'socorro': { livro: 'Salmos', capitulo: '121', desc: 'O meu socorro vem do Senhor' },
    'provisão': { livro: 'Filipenses', capitulo: '4', desc: 'O meu Deus suprirá todas as vossas necessidades' },
    'provisao': { livro: 'Filipenses', capitulo: '4', desc: 'O meu Deus suprirá' },
    'vitória': { livro: '1 Coríntios', capitulo: '15', desc: 'Graças a Deus que nos dá a vitória' },
    'vitoria': { livro: '1 Coríntios', capitulo: '15', desc: 'Graças a Deus que nos dá a vitória' },
    
    // Relacionamentos
    'família': { livro: 'Josué', capitulo: '24', desc: 'Eu e a minha casa serviremos ao Senhor' },
    'familia': { livro: 'Josué', capitulo: '24', desc: 'Eu e a minha casa serviremos ao Senhor' },
    'casamento': { livro: 'Efésios', capitulo: '5', desc: 'Maridos, amai vossas mulheres' },
    'filhos': { livro: 'Provérbios', capitulo: '22', desc: 'Ensina a criança no caminho' },
    'pais': { livro: 'Êxodo', capitulo: '20', desc: 'Honra teu pai e tua mãe' },
    'amizade': { livro: 'Provérbios', capitulo: '17', desc: 'O amigo ama em todo tempo' },
    'amigo': { livro: 'João', capitulo: '15', desc: 'Vós sois meus amigos' },
    'inimigos': { livro: 'Mateus', capitulo: '5', desc: 'Amai os vossos inimigos' },
    'perdoar inimigos': { livro: 'Lucas', capitulo: '23', desc: 'Pai, perdoa-lhes' },
    
    // Trabalho e propósito
    'trabalho': { livro: 'Colossenses', capitulo: '3', desc: 'Tudo o que fizerdes, fazei de coração' },
    'propósito': { livro: 'Jeremias', capitulo: '29', desc: 'Planos de paz e não de mal' },
    'proposito': { livro: 'Jeremias', capitulo: '29', desc: 'Planos de paz e não de mal' },
    'chamado': { livro: 'Romanos', capitulo: '8', desc: 'Chamados segundo o seu propósito' },
    'desemprego': { livro: 'Salmos', capitulo: '37', desc: 'O Senhor sustenta o justo' },
    'dinheiro': { livro: 'Mateus', capitulo: '6', desc: 'Não ajunteis tesouros na terra' },
    'riqueza': { livro: 'Provérbios', capitulo: '3', desc: 'Honra ao Senhor com teus bens' },
    
    // Eventos bíblicos importantes
    'criação': { livro: 'Gênesis', capitulo: '1', desc: 'No princípio criou Deus' },
    'criacao': { livro: 'Gênesis', capitulo: '1', desc: 'No princípio criou Deus' },
    'ressurreição': { livro: 'João', capitulo: '20', desc: 'A ressurreição de Cristo' },
    'ressurreicao': { livro: 'João', capitulo: '20', desc: 'A ressurreição de Cristo' },
    'natal': { livro: 'Lucas', capitulo: '2', desc: 'O nascimento de Jesus' },
    'nascimento': { livro: 'Lucas', capitulo: '2', desc: 'Nasceu o Salvador' },
    'páscoa': { livro: 'Mateus', capitulo: '28', desc: 'A ressurreição' },
    'pascoa': { livro: 'Mateus', capitulo: '28', desc: 'A ressurreição' },
    'cruz': { livro: 'Lucas', capitulo: '23', desc: 'A crucificação' },
    'crucificação': { livro: 'João', capitulo: '19', desc: 'Estava consumado' },
    'crucificacao': { livro: 'João', capitulo: '19', desc: 'Estava consumado' },
    
    // Ensinamentos
    'sermão da montanha': { livro: 'Mateus', capitulo: '5', desc: 'Bem-aventurados' },
    'sermão': { livro: 'Mateus', capitulo: '5', desc: 'Sermão da Montanha' },
    'sermao': { livro: 'Mateus', capitulo: '5', desc: 'Sermão da Montanha' },
    'bem-aventuranças': { livro: 'Mateus', capitulo: '5', desc: 'Bem-aventurados os pobres de espírito' },
    'mandamentos': { livro: 'Êxodo', capitulo: '20', desc: 'Os Dez Mandamentos' },
    'dez mandamentos': { livro: 'Êxodo', capitulo: '20', desc: 'Os Dez Mandamentos' },
    'grande comissão': { livro: 'Mateus', capitulo: '28', desc: 'Ide e fazei discípulos' },
    'comissao': { livro: 'Mateus', capitulo: '28', desc: 'Ide e fazei discípulos' },
    
    // Textos famosos
    'salmo 23': { livro: 'Salmos', capitulo: '23', desc: 'O Senhor é meu pastor' },
    'pastor': { livro: 'Salmos', capitulo: '23', desc: 'O Senhor é meu pastor' },
    'joão 3 16': { livro: 'João', capitulo: '3', desc: 'Porque Deus amou o mundo' },
    'joão 316': { livro: 'João', capitulo: '3', desc: 'Porque Deus amou o mundo' },
    'pai nosso': { livro: 'Mateus', capitulo: '6', desc: 'A oração do Senhor' },
    'ave maria': { livro: 'Lucas', capitulo: '1', desc: 'A saudação do anjo' },
    'magnificat': { livro: 'Lucas', capitulo: '1', desc: 'A minha alma engrandece ao Senhor' },
    
    // Situações difíceis
    'doença': { livro: 'Tiago', capitulo: '5', desc: 'A oração da fé salvará o enfermo' },
    'doenca': { livro: 'Tiago', capitulo: '5', desc: 'A oração da fé salvará o enfermo' },
    'enfermo': { livro: 'Salmos', capitulo: '41', desc: 'Bem-aventurado o que atende ao pobre' },
    'doente': { livro: 'Mateus', capitulo: '11', desc: 'Vinde a mim os que estais cansados' },
    'cura': { livro: 'Salmos', capitulo: '103', desc: 'Ele cura todas as tuas enfermidades' },
    'morte': { livro: 'João', capitulo: '11', desc: 'Eu sou a ressurreição e a vida' },
    'luto': { livro: 'Salmos', capitulo: '23', desc: 'Ainda que eu ande pelo vale' },
    'tentação': { livro: '1 Coríntios', capitulo: '10', desc: 'Fiel é Deus' },
    'tentacao': { livro: '1 Coríntios', capitulo: '10', desc: 'Fiel é Deus' },
    'pecado': { livro: 'Romanos', capitulo: '6', desc: 'O salário do pecado' },
    'arrependimento': { livro: 'Salmos', capitulo: '51', desc: 'Tem misericórdia de mim, ó Deus' },
    
    // Atributos de Deus
    'deus': { livro: 'João', capitulo: '3', desc: 'Deus amou o mundo' },
    'jesus': { livro: 'João', capitulo: '14', desc: 'Eu sou o caminho' },
    'espírito santo': { livro: 'João', capitulo: '14', desc: 'O Consolador' },
    'espirito santo': { livro: 'João', capitulo: '14', desc: 'O Consolador' },
    'graça': { livro: 'Efésios', capitulo: '2', desc: 'Pela graça sois salvos' },
    'graca': { livro: 'Efésios', capitulo: '2', desc: 'Pela graça sois salvos' },
    'misericórdia': { livro: 'Salmos', capitulo: '136', desc: 'A sua misericórdia dura para sempre' },
    'misericordia': { livro: 'Salmos', capitulo: '136', desc: 'A sua misericórdia dura para sempre' }
  };

  // Função para normalizar texto (remover acentos)
  function normalizar(texto) {
    return texto.toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .trim();
  }

  // Função para interpretar a pesquisa
  function interpretarPesquisa(texto) {
    const resultados = [];
    const textoNorm = normalizar(texto);
    
    // Verifica se é uma referência tipo "João 3:16" ou "João 3"
    const referenciaRegex = /^([a-z0-9\s]+)\s*(\d+)(?::(\d+))?$/i;
    const match = texto.match(referenciaRegex);
    
    if (match) {
      const livroTexto = normalizar(match[1]);
      const capitulo = match[2];
      const versiculo = match[3];
      
      // Procura o livro
      const livro = abreviacoes[livroTexto] || 
                    Object.keys(bibliaBrasileira).find(l => normalizar(l).includes(livroTexto));
      
      if (livro && bibliaBrasileira[livro]) {
        const cap = parseInt(capitulo);
        if (cap > 0 && cap <= bibliaBrasileira[livro]) {
          resultados.push({
            tipo: 'referencia',
            livro: livro,
            capitulo: cap,
            versiculo: versiculo,
            texto: versiculo ? `${livro} ${cap}:${versiculo}` : `${livro} ${cap}`
          });
        }
      }
    }
    
    // Verifica temas e palavras-chave
    Object.keys(temasBiblicos).forEach(function(tema) {
      if (textoNorm.includes(tema)) {
        const ref = temasBiblicos[tema];
        resultados.push({
          tipo: 'tema',
          livro: ref.livro,
          capitulo: parseInt(ref.capitulo),
          texto: ref.desc,
          tema: tema
        });
      }
    });
    
    // Busca por nome de livro
    Object.keys(bibliaBrasileira).forEach(function(livro) {
      if (normalizar(livro).includes(textoNorm) || textoNorm.includes(normalizar(livro))) {
        if (!resultados.find(r => r.livro === livro)) {
          resultados.push({
            tipo: 'livro',
            livro: livro,
            texto: livro
          });
        }
      }
    });
    
    // Busca por abreviação
    if (abreviacoes[textoNorm]) {
      const livro = abreviacoes[textoNorm];
      if (!resultados.find(r => r.livro === livro)) {
        resultados.push({
          tipo: 'livro',
          livro: livro,
          texto: livro
        });
      }
    }
    
    return resultados;
  }

  // Campo de pesquisa
  if (bibliaPesquisa && bibliaSugestoes) {
    bibliaPesquisa.addEventListener('input', function() {
      const texto = this.value.trim();
      
      if (texto.length < 2) {
        bibliaSugestoes.classList.remove('active');
        return;
      }
      
      const resultados = interpretarPesquisa(texto);
      
      if (resultados.length > 0) {
        let html = '';
        resultados.forEach(function(res) {
          if (res.tipo === 'referencia') {
            html += '<div class="biblia-sugestao-item" data-livro="' + res.livro + '" data-capitulo="' + res.capitulo + '">';
            html += '<strong>' + res.texto + '</strong>';
            html += '<small>Ir para este capítulo</small>';
            html += '</div>';
          } else if (res.tipo === 'tema') {
            html += '<div class="biblia-sugestao-item" data-livro="' + res.livro + '" data-capitulo="' + res.capitulo + '">';
            html += '<strong>' + res.texto + '</strong>';
            html += '<small>' + res.livro + ' ' + res.capitulo + '</small>';
            html += '</div>';
          } else if (res.tipo === 'livro') {
            html += '<div class="biblia-sugestao-item" data-livro="' + res.livro + '">';
            html += '<strong>' + res.texto + '</strong>';
            html += '<small>Selecionar livro</small>';
            html += '</div>';
          }
        });
        
        bibliaSugestoes.innerHTML = html;
        bibliaSugestoes.classList.add('active');
        
        // Adicionar eventos de clique nas sugestões
        bibliaSugestoes.querySelectorAll('.biblia-sugestao-item').forEach(function(item) {
          item.addEventListener('click', function() {
            const livro = this.getAttribute('data-livro');
            const capitulo = this.getAttribute('data-capitulo');
            
            bibliaLivroSelect.value = livro;
            bibliaLivroSelect.dispatchEvent(new Event('change'));
            
            if (capitulo) {
              setTimeout(function() {
                bibliaCapituloSelect.value = capitulo;
                bibliaCapituloSelect.dispatchEvent(new Event('change'));
              }, 100);
            }
            
            bibliaPesquisa.value = '';
            bibliaSugestoes.classList.remove('active');
          });
        });
      } else {
        bibliaSugestoes.innerHTML = '<div class="biblia-sugestao-item"><small style="opacity: 0.7;">Nenhum resultado encontrado</small></div>';
        bibliaSugestoes.classList.add('active');
      }
    });
    
    // Fechar sugestões ao clicar fora
    document.addEventListener('click', function(e) {
      if (!bibliaPesquisa.contains(e.target) && !bibliaSugestoes.contains(e.target)) {
        bibliaSugestoes.classList.remove('active');
      }
    });
  }

  // Preencher select de livros
  if (bibliaLivroSelect) {
    Object.keys(bibliaBrasileira).forEach(function(livro) {
      const option = document.createElement('option');
      option.value = livro;
      option.textContent = livro;
      bibliaLivroSelect.appendChild(option);
    });

    // Quando selecionar um livro
    bibliaLivroSelect.addEventListener('change', function() {
      const livroSelecionado = this.value;
      bibliaCapituloSelect.innerHTML = '<option value="">Capítulo</option>';
      
      if (livroSelecionado) {
        const numCapitulos = bibliaBrasileira[livroSelecionado];
        bibliaCapituloSelect.disabled = false;
        
        for (let i = 1; i <= numCapitulos; i++) {
          const option = document.createElement('option');
          option.value = i;
          option.textContent = 'Capítulo ' + i;
          bibliaCapituloSelect.appendChild(option);
        }
      } else {
        bibliaCapituloSelect.disabled = true;
        bibliaLerBtn.disabled = true;
      }
    });

    // Quando selecionar um capítulo
    bibliaCapituloSelect.addEventListener('change', function() {
      if (this.value) {
        bibliaLerBtn.disabled = false;
      } else {
        bibliaLerBtn.disabled = true;
      }
    });

    // Quando clicar no botão Ler
    bibliaLerBtn.addEventListener('click', function() {
      const livro = bibliaLivroSelect.value;
      const capitulo = bibliaCapituloSelect.value;
      
      if (livro && capitulo) {
        carregarCapitulo(livro, capitulo);
      }
    });

    // Fechar modal
    if (bibliaModalClose) {
      bibliaModalClose.addEventListener('click', function() {
        bibliaModal.classList.remove('active');
      });
    }

    // Fechar modal ao clicar fora
    if (bibliaModal) {
      bibliaModal.addEventListener('click', function(e) {
        if (e.target === bibliaModal) {
          bibliaModal.classList.remove('active');
        }
      });
    }
  }

  // Função para carregar capítulo
  function carregarCapitulo(livro, capitulo) {
    if (!bibliaModal || !bibliaModalTitulo || !bibliaModalTexto) return;
    
    // Abre o modal
    bibliaModal.classList.add('active');
    bibliaModalTitulo.textContent = livro + ' - Capítulo ' + capitulo;
    bibliaModalTexto.innerHTML = '<p style="text-align: center; opacity: 0.7;">Carregando...</p>';
    
    // Simulando carregamento de versículos (exemplo)
    setTimeout(function() {
      let conteudoHTML = '';
      
      // Exemplo de versículos (substitua pela API real)
      const versiculosExemplo = gerarVersiculosExemplo(livro, capitulo);
      
      versiculosExemplo.forEach(function(versiculo) {
        conteudoHTML += '<div class="versiculo">';
        conteudoHTML += '<span class="versiculo-num">' + versiculo.numero + '</span>';
        conteudoHTML += '<span>' + versiculo.texto + '</span>';
        conteudoHTML += '</div>';
      });
      
      bibliaModalTexto.innerHTML = conteudoHTML;
    }, 500);
  }

  // Função auxiliar para gerar versículos de exemplo
  function gerarVersiculosExemplo(livro, capitulo) {
    const versiculos = [];
    const numVersiculos = Math.floor(Math.random() * 20) + 10;
    
    for (let i = 1; i <= numVersiculos; i++) {
      versiculos.push({
        numero: i,
        texto: 'Este é um exemplo de versículo do livro ' + livro + ', capítulo ' + capitulo + '. Para usar os textos reais, conecte à API da Bíblia Ave Maria JSON do GitHub.'
      });
    }
    
    return versiculos;
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && bibliaModal) bibliaModal.classList.remove('active');
  });

})();

/* ============================================================
   RÁDIO CONEXÃO CATÓLICA
   Mesmo stream e mesma API usados pelo player de conexaocatolica.com
   ============================================================ */
(function () {
  'use strict';

  const STREAM = 'https://cast5.hoost.com.br:8195/stream';
  const NOW_PLAYING = 'https://cast5.hoost.com.br/api/nowplaying/ogvopund';
  const CONNECT_TIMEOUT = 20000;
  const LABELS = {
    idle: 'Ouvir ao vivo',
    loading: 'Conectando...',
    playing: 'Ao vivo agora',
    error: 'Falhou. Tentar de novo'
  };

  const toggles = document.querySelectorAll('[data-radio-toggle]');
  const statuses = document.querySelectorAll('[data-radio-status]');
  const song = document.querySelector('[data-radio-song]');
  const artist = document.querySelector('[data-radio-artist]');
  const volume = document.getElementById('radioVolume');
  const audio = new Audio();
  audio.preload = 'none';
  let state = 'idle';
  let connectTimer = null;

  function setState(next) {
    state = next;
    clearTimeout(connectTimer);
    if (next === 'loading') {
      connectTimer = setTimeout(function () { stop('error'); }, CONNECT_TIMEOUT);
    }
    const active = isActive();
    document.documentElement.dataset.radio = next;
    toggles.forEach(function (btn) {
      btn.setAttribute('aria-label', (active ? 'Parar' : 'Ouvir') + ' a Rádio Conexão Católica');
    });
    statuses.forEach(function (el) { el.textContent = LABELS[next]; });
  }

  function isActive() { return state === 'playing' || state === 'loading'; }

  function play() {
    setState('loading');
    // O parâmetro evita retomar áudio antigo do cache: é sempre o ao vivo.
    audio.src = STREAM + '?t=' + Date.now();
    audio.play().catch(function (err) {
      if (err.name !== 'AbortError') stop('error');
    });
    updateSong();
  }

  // Remover o src encerra o download do stream; só pausar continuaria gastando dados.
  function stop(next) {
    setState(next || 'idle');
    audio.pause();
    audio.removeAttribute('src');
    audio.load();
  }

  audio.addEventListener('playing', function () { setState('playing'); });
  audio.addEventListener('waiting', function () { if (isActive()) setState('loading'); });
  audio.addEventListener('pause', function () { if (state === 'playing') stop(); });
  audio.addEventListener('ended', function () { if (isActive()) stop('error'); });
  audio.addEventListener('error', function () { if (isActive()) stop('error'); });

  toggles.forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (isActive()) stop();
      else play();
    });
  });

  if (volume) {
    audio.volume = Number(volume.value);
    volume.addEventListener('input', function () { audio.volume = Number(volume.value); });
  }

  function updateSong() {
    fetch(NOW_PLAYING, { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : Promise.reject(r.status); })
      .then(function (data) {
        const s = (data.now_playing && data.now_playing.song) || {};
        // Vinhetas e hora certa não são músicas
        const isSong = s.title && !/^(vh[-_ ]|vinheta|hora certa)/i.test(s.title);
        const title = isSong ? s.title : 'Programação ao vivo';
        const by = (isSong && s.artist) || 'Conexão Católica';
        if (song) song.textContent = title;
        if (artist) artist.textContent = by;
        if ('mediaSession' in navigator) {
          navigator.mediaSession.metadata = new MediaMetadata({ title: title, artist: by, album: 'Rádio Conexão Católica' });
        }
      })
      .catch(function () { /* o nome da música é opcional; a rádio toca sem ele */ });
  }

  updateSong();
  setInterval(function () { if (state === 'playing') updateSong(); }, 20000);
})();

/* Agenda Canção Nova: filtro por mês e modal de reserva de quartos */
(function () {
  var sec = document.querySelector('.agenda');
  var modal = document.getElementById('reservaModal');
  if (!sec || !modal) return;
  var form = document.getElementById('reservaForm');
  var hoje = new Date().toISOString().slice(0, 10);
  var meses = Array.prototype.slice.call(sec.querySelectorAll('.agenda__month'));
  var itens = Array.prototype.slice.call(sec.querySelectorAll('.agenda__list li'));

  // Esconde eventos que já terminaram e meses sem eventos
  itens.forEach(function (li) { if (li.dataset.fim < hoje) li.remove(); });
  itens = itens.filter(function (li) { return li.isConnected; });
  meses.forEach(function (b) {
    if (!itens.some(function (li) { return li.dataset.mes === b.dataset.mes; })) b.remove();
  });
  meses = meses.filter(function (b) { return b.isConnected; });

  var lista = sec.querySelector('.agenda__list');
  var prev = sec.querySelector('.agenda__nav--prev');
  var next = sec.querySelector('.agenda__nav--next');
  function marcarMes(m) {
    meses.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.mes === m)); });
  }
  function irPara(li) {
    lista.scrollTo({ left: li.offsetLeft - lista.firstElementChild.offsetLeft, behavior: 'smooth' });
  }
  meses.forEach(function (b) {
    b.addEventListener('click', function () {
      var li = itens.filter(function (x) { return x.dataset.mes === b.dataset.mes; })[0];
      if (li) { marcarMes(b.dataset.mes); irPara(li); }
    });
  });
  function passo() { return itens[0] ? itens[0].getBoundingClientRect().width + parseFloat(getComputedStyle(lista).columnGap || 0) : 300; }
  prev.addEventListener('click', function () { lista.scrollBy({ left: -passo(), behavior: 'smooth' }); });
  next.addEventListener('click', function () { lista.scrollBy({ left: passo(), behavior: 'smooth' }); });
  var tique = null;
  function aoRolar() {
    var max = lista.scrollWidth - lista.clientWidth;
    prev.disabled = lista.scrollLeft <= 4;
    next.disabled = lista.scrollLeft >= max - 4;
    // Marca o mês do primeiro cartão visível
    var base = lista.getBoundingClientRect().left;
    var visivel = itens.filter(function (li) { return li.getBoundingClientRect().right > base + 20; })[0];
    if (visivel) marcarMes(visivel.dataset.mes);
  }
  lista.addEventListener('scroll', function () { cancelAnimationFrame(tique); tique = requestAnimationFrame(aoRolar); }, { passive: true });
  window.addEventListener('resize', aoRolar);
  aoRolar();

  var atual = null, ultimoFoco = null;
  function br(iso) { var p = iso.split('-'); return p[2] + '/' + p[1] + '/' + p[0]; }
  function noites() {
    var a = new Date(form.chegada.value), b = new Date(form.saida.value);
    var n = Math.round((b - a) / 86400000);
    return isNaN(n) ? 0 : n;
  }
  function quarto() { return form.querySelector('input[name="quarto"]:checked'); }
  function atualizar() {
    var n = noites(), q = quarto(), qtd = Math.max(1, parseInt(form.qtd.value, 10) || 1);
    var resumo = document.getElementById('rmodalResumo');
    var total = document.getElementById('rmodalTotal');
    resumo.textContent = n > 0
      ? qtd + (qtd > 1 ? ' quartos' : ' quarto') + ' · ' + n + (n > 1 ? ' diárias' : ' diária') + ' · ' + q.value
      : 'A saída precisa ser depois da chegada.';
    var preco = parseFloat(q.dataset.preco);
    total.textContent = n > 0 && preco
      ? 'Total estimado: ' + (preco * n * qtd).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
      : 'Valor sob consulta pelo WhatsApp';
    form.saida.setCustomValidity(n > 0 ? '' : 'A saída precisa ser depois da chegada.');
  }
  function abrir(btn) {
    atual = btn.dataset;
    ultimoFoco = btn;
    document.getElementById('rmodalTitulo').textContent = atual.evento;
    document.getElementById('rmodalDatas').textContent = atual.datas + ' · Canção Nova, Cachoeira Paulista';
    form.chegada.value = atual.inicio;
    // Sugere a saída no dia seguinte ao fim do evento quando ele dura um dia só
    var fim = atual.fim;
    if (fim === atual.inicio) { var d = new Date(fim + 'T12:00:00'); d.setDate(d.getDate() + 1); fim = d.toISOString().slice(0, 10); }
    form.saida.value = fim;
    atualizar();
    modal.hidden = false;
    document.documentElement.classList.add('rmodal-open');
    form.querySelector('input[name="quarto"]:checked').focus();
  }
  function fechar() {
    modal.hidden = true;
    document.documentElement.classList.remove('rmodal-open');
    if (ultimoFoco) ultimoFoco.focus();
  }
  sec.addEventListener('click', function (e) {
    var btn = e.target.closest('.agenda__item');
    if (btn) abrir(btn);
  });
  modal.addEventListener('click', function (e) {
    if (e.target === modal || e.target.closest('[data-rmodal-close]')) fechar();
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !modal.hidden) fechar(); });
  form.addEventListener('input', atualizar);
  form.addEventListener('change', atualizar);
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    atualizar();
    if (!form.reportValidity()) return;
    var q = quarto(), nome = form.nome.value.trim();
    var texto = 'Olá! Gostaria de reservar quartos para o evento ' + atual.evento + ' (' + atual.datas + ') na Pousada São José de Anchieta.\n' +
      'Quarto: ' + q.value + '\n' +
      'Quantidade de quartos: ' + form.qtd.value + '\n' +
      'Pessoas: ' + form.pessoas.value + '\n' +
      'Chegada: ' + br(form.chegada.value) + '\n' +
      'Saída: ' + br(form.saida.value) + ' (' + noites() + ' diárias)' +
      (nome ? '\nNome: ' + nome : '') +
      '\nPoderia me informar o valor e a disponibilidade?';
    window.open('https://wa.me/5511970972608?text=' + encodeURIComponent(texto), '_blank', 'noopener');
  });
})();

// Bíblia e terço: palavra do dia, mistérios do dia e rosário que acende por dezena
(function () {
  var agora = new Date();
  var versos = document.getElementById('versosDia');
  var vTexto = document.querySelector('[data-verso-texto]');
  var vLink = document.querySelector('[data-verso-link]');
  if (versos && vTexto && vLink) {
    try {
      var lista = JSON.parse(versos.textContent);
      var inicioAno = new Date(agora.getFullYear(), 0, 0);
      var v = lista[Math.floor((agora - inicioAno) / 864e5) % lista.length];
      if (v) { vTexto.textContent = v.t; vLink.textContent = v.r; vLink.href = 'biblia.html#' + v.h; }
    } catch (e) { /* mantém o versículo padrão já escrito na página */ }
  }

  var svg = document.querySelector('[data-rosario]');
  var alvo = document.querySelector('[data-misterios-hoje]');
  var listaEl = document.querySelector('[data-misterios-lista]');
  if (!svg || !alvo || !listaEl) return;
  var M = {
    gozosos: ['Mistérios Gozosos', ['A Anunciação do Anjo a Maria', 'A Visitação de Maria a Isabel', 'O Nascimento de Jesus em Belém', 'A Apresentação de Jesus no Templo', 'O Encontro de Jesus no Templo']],
    dolorosos: ['Mistérios Dolorosos', ['A Agonia de Jesus no Horto', 'A Flagelação de Jesus', 'A Coroação de espinhos', 'Jesus carrega a cruz', 'A Crucifixão e morte de Jesus']],
    gloriosos: ['Mistérios Gloriosos', ['A Ressurreição de Jesus', 'A Ascensão de Jesus ao Céu', 'A Vinda do Espírito Santo', 'A Assunção de Maria ao Céu', 'A Coroação de Maria']],
    luminosos: ['Mistérios Luminosos', ['O Batismo de Jesus no Jordão', 'As Bodas de Caná', 'O Anúncio do Reino de Deus', 'A Transfiguração de Jesus', 'A Instituição da Eucaristia']]
  };
  var dias = ['domingo', 'segunda-feira', 'terça-feira', 'quarta-feira', 'quinta-feira', 'sexta-feira', 'sábado'];
  var id = ['gloriosos', 'gozosos', 'dolorosos', 'gloriosos', 'luminosos', 'dolorosos', 'gozosos'][agora.getDay()];
  alvo.textContent = M[id][0];
  var diaEl = document.querySelector('[data-dia-semana]');
  if (diaEl) diaEl.textContent = dias[agora.getDay()];
  var link = document.querySelector('[data-terco-link]');
  if (link) link.href = 'terco.html?misterios=' + id;

  // Desenho do rosário: anel de 5 dezenas (10 contas pequenas + 1 grande) e pingente com a cruz
  var NS = 'http://www.w3.org/2000/svg';
  function no(tag, at) { var n = document.createElementNS(NS, tag); for (var k in at) n.setAttribute(k, at[k]); svg.appendChild(n); return n; }
  var cx = 110, cy = 100, r = 84, dezenas = [[], [], [], [], []];
  no('circle', { cx: cx, cy: cy, r: r, 'class': 'fio' });
  no('path', { d: 'M110 184 V268', 'class': 'fio' });
  var total = 55, inicio = Math.PI / 2;
  for (var i = 0; i < total; i++) {
    var a = inicio + (i + .5) * (2 * Math.PI / total);
    var grande = i % 11 === 10, d = Math.floor(i / 11);
    var c = no('circle', { cx: (cx + r * Math.cos(a)).toFixed(1), cy: (cy + r * Math.sin(a)).toFixed(1), r: grande ? 5.8 : 4.1, 'class': 'conta' + (grande ? ' conta--grande' : '') });
    if (!grande) dezenas[d].push(c);
  }
  no('circle', { cx: 110, cy: 186, r: 6.5, 'class': 'conta conta--grande' });
  [204, 216, 228].forEach(function (y) { no('circle', { cx: 110, cy: y, r: 4.1, 'class': 'conta' }); });
  no('circle', { cx: 110, cy: 244, r: 5.2, 'class': 'conta conta--grande' });
  no('path', { d: 'M107 254h6v12h10v6h-10v22h-6v-22h-10v-6h10z', 'class': 'cruz' });

  var botoes = [];
  function acender(n) {
    dezenas.forEach(function (contas, k) { contas.forEach(function (c) { c.classList.toggle('acesa', k === n); }); });
    botoes.forEach(function (b, k) { b.classList.toggle('ativo', k === n); });
  }
  listaEl.innerHTML = '';
  M[id][1].forEach(function (t, k) {
    var li = document.createElement('li'), b = document.createElement('button');
    b.type = 'button'; b.textContent = t;
    b.addEventListener('mouseenter', function () { acender(k); });
    b.addEventListener('focus', function () { acender(k); });
    b.addEventListener('click', function () { acender(k); });
    li.appendChild(b); listaEl.appendChild(li); botoes.push(b);
  });
  acender(0);
})();

// Fotos da pousada em tela cheia: setas, teclado e deslizar no celular
(function () {
  var lb = document.getElementById('lightbox');
  var todos = Array.prototype.slice.call(document.querySelectorAll('.gallery__abrir')), itens = todos;
  if (!lb || !todos.length || typeof lb.showModal !== 'function') return;
  var img = document.getElementById('lbImg'), cap = document.getElementById('lbCap'), conta = document.getElementById('lbConta');
  var atual = 0, origem = null;
  function mostrar(i) {
    atual = (i + itens.length) % itens.length;
    var f = itens[atual].querySelector('img');
    img.src = f.currentSrc || f.src; img.alt = f.alt;
    var fc = itens[atual].parentNode.querySelector('figcaption');
    cap.textContent = (fc.querySelector('strong') || fc).textContent;
    conta.textContent = (atual + 1) + ' de ' + itens.length;
    img.style.animation = 'none'; void img.offsetWidth; img.style.animation = '';
  }
  todos.forEach(function (b) {
    b.addEventListener('click', function () {
      var grupo = b.closest('[data-lb-grupo]') || b.closest('.gallery') || document;
      itens = Array.prototype.slice.call(grupo.querySelectorAll('.gallery__abrir'));
      origem = b; mostrar(itens.indexOf(b)); lb.showModal();
    });
  });
  lb.addEventListener('click', function (e) {
    var acao = e.target.closest('[data-lb]');
    if (acao) { var a = acao.dataset.lb; if (a === 'fechar') lb.close(); else mostrar(atual + (a === 'prox' ? 1 : -1)); return; }
    if (e.target === lb) lb.close();
  });
  lb.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') mostrar(atual + 1);
    if (e.key === 'ArrowLeft') mostrar(atual - 1);
  });
  lb.addEventListener('close', function () { if (origem) origem.focus(); });
  var x0 = null;
  lb.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', function (e) {
    if (x0 === null) return;
    var dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 50) mostrar(atual + (dx < 0 ? 1 : -1));
  });
})();

// Localização: janelas de detalhes, atendimento aberto agora e previsão do tempo
(function () {
  var botoes = document.querySelectorAll('[data-wm]');
  if (!botoes.length) return;
  var origem = null;
  botoes.forEach(function (b) {
    b.addEventListener('click', function () {
      var d = document.getElementById(b.dataset.wm);
      if (!d || typeof d.showModal !== 'function') return;
      origem = b; d.showModal();
      if (b.dataset.wm === 'wmTempo') carregarTempo();
    });
  });
  document.querySelectorAll('dialog.wm').forEach(function (d) {
    d.addEventListener('click', function (e) {
      if (e.target === d || e.target.closest('[data-wm-fechar]')) d.close();
    });
    d.addEventListener('close', function () { if (origem) origem.focus({ preventScroll: true }); });
  });

  // Horário de Brasília para saber se o atendimento está aberto (7h às 21h)
  function horaSP() {
    try {
      var p = new Intl.DateTimeFormat('pt-BR', { timeZone: 'America/Sao_Paulo', hour: 'numeric', minute: 'numeric', hour12: false }).formatToParts(new Date());
      var h = +p.find(function (x) { return x.type === 'hour'; }).value, m = +p.find(function (x) { return x.type === 'minute'; }).value;
      return h + m / 60;
    } catch (e) { var d = new Date(); return d.getHours() + d.getMinutes() / 60; }
  }
  function status() {
    var aberto = (function (h) { return h >= 7 && h < 21; })(horaSP());
    var chips = document.querySelectorAll('[data-aberto]'), ponto = document.querySelector('[data-aberto-ponto]'), texto = document.querySelector('[data-aberto-texto]');
    chips.forEach(function (chip) { chip.textContent = aberto ? 'Aberto agora' : 'Fechado agora'; chip.classList.toggle('aberto', aberto); chip.classList.toggle('fechado', !aberto); });
    if (ponto) { ponto.classList.toggle('aberto', aberto); ponto.classList.toggle('fechado', !aberto); }
    if (texto) texto.textContent = aberto ? 'Aberto agora, atendemos até as 21h' : 'Fechado agora, voltamos às 7h';
  }
  status(); setInterval(status, 60000);

  // Previsão do tempo (Open-Meteo, sem chave)
  var COD = {
    0: ['Céu limpo', '☀️'], 1: ['Poucas nuvens', '🌤️'], 2: ['Parcialmente nublado', '⛅'], 3: ['Nublado', '☁️'],
    45: ['Neblina', '🌫️'], 48: ['Neblina', '🌫️'], 51: ['Garoa fraca', '🌦️'], 53: ['Garoa', '🌦️'], 55: ['Garoa forte', '🌦️'],
    61: ['Chuva fraca', '🌧️'], 63: ['Chuva', '🌧️'], 65: ['Chuva forte', '🌧️'], 80: ['Pancadas de chuva', '🌦️'], 81: ['Pancadas de chuva', '🌧️'], 82: ['Temporal', '⛈️'],
    95: ['Trovoadas', '⛈️'], 96: ['Trovoadas com granizo', '⛈️'], 99: ['Trovoadas com granizo', '⛈️']
  };
  function cod(c) { return COD[c] || ['Tempo variável', '🌥️']; }
  var dados = null, pedido = null;
  function carregarTempo() {
    if (pedido) return pedido;
    var url = 'https://api.open-meteo.com/v1/forecast?latitude=-22.665&longitude=-45.009&current=temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=America%2FSao_Paulo&forecast_days=7';
    pedido = fetch(url).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).then(function (j) { dados = j; mostrarTempo(); })
      .catch(function () {
        pedido = null;
        var t = document.querySelector('[data-tempo-titulo]'); if (t) t.textContent = 'Não foi possível carregar a previsão agora. Tente de novo em instantes.';
        var d = document.querySelector('[data-tempo-desc]'); if (d) d.textContent = 'Cachoeira Paulista';
      });
    return pedido;
  }
  function mostrarTempo() {
    var c = dados.current, d = dados.daily, agora = cod(c.weather_code);
    var temp = Math.round(c.temperature_2m) + '°';
    var el = function (s) { return document.querySelector(s); };
    el('[data-tempo-agora]').textContent = temp;
    el('[data-tempo-desc]').textContent = agora[0] + ' agora';
    el('[data-tempo-grande]').textContent = temp;
    el('[data-tempo-titulo]').textContent = agora[1] + ' ' + agora[0];
    el('[data-tempo-extra]').textContent = 'Sensação de ' + Math.round(c.apparent_temperature) + '°, umidade de ' + c.relative_humidity_2m + '%, vento de ' + Math.round(c.wind_speed_10m) + ' km/h';
    var nomes = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
    el('[data-tempo-dias]').innerHTML = d.time.map(function (t, i) {
      var dt = new Date(t + 'T12:00:00'), k = cod(d.weather_code[i]);
      var nome = i === 0 ? 'Hoje' : i === 1 ? 'Amanhã' : nomes[dt.getDay()] + ' ' + dt.getDate();
      var chuva = d.precipitation_probability_max[i];
      return '<li><span class="dia">' + nome + '</span><span class="ico" role="img" aria-label="' + k[0] + '">' + k[1] + '</span><span class="chuva">' + k[0] + (chuva != null ? ', chuva ' + chuva + '%' : '') + '</span><span class="temps"><b>' + Math.round(d.temperature_2m_max[i]) + '°</b> / ' + Math.round(d.temperature_2m_min[i]) + '°</span></li>';
    }).join('');
  }
  // carrega a temperatura do cartão quando a seção aparece na tela
  var alvo = document.getElementById('localizacao');
  if (alvo && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { carregarTempo(); io.disconnect(); } }, { rootMargin: '300px' });
    io.observe(alvo);
  } else if (alvo) { carregarTempo(); }
})();

// Abas São Paulo / Rio de Janeiro nos horários de ônibus
(function () {
  var box = document.querySelector('[data-bus]');
  if (!box) return;
  var abas = Array.prototype.slice.call(box.querySelectorAll('[data-bus-aba]'));
  function escolher(id) {
    abas.forEach(function (a) { a.setAttribute('aria-selected', String(a.dataset.busAba === id)); a.tabIndex = a.dataset.busAba === id ? 0 : -1; });
    box.querySelectorAll('[data-bus-painel]').forEach(function (p) { p.hidden = p.dataset.busPainel !== id; });
  }
  abas.forEach(function (a, i) {
    a.addEventListener('click', function () { escolher(a.dataset.busAba); });
    a.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      var n = abas[(i + (e.key === 'ArrowRight' ? 1 : abas.length - 1)) % abas.length];
      n.focus(); escolher(n.dataset.busAba);
    });
  });
})();

// Fale conosco: assunto escolhido vai na mensagem do WhatsApp
(function () {
  var chips = document.querySelectorAll('[data-fale]');
  if (!chips.length) return;
  var links = document.querySelectorAll('[data-fale-link]');
  function escolher(c) {
    chips.forEach(function (x) { x.setAttribute('aria-checked', x === c ? 'true' : 'false'); x.tabIndex = x === c ? 0 : -1; });
    var url = 'https://wa.me/5511970972608?text=' + encodeURIComponent(c.dataset.fale);
    links.forEach(function (a) { a.href = url; });
  }
  chips.forEach(function (c, i) {
    c.addEventListener('click', function () { escolher(c); });
    c.addEventListener('keydown', function (e) {
      var d = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
      if (!d) return; e.preventDefault();
      var n = chips[(i + d + chips.length) % chips.length]; escolher(n); n.focus();
    });
  });
  escolher(chips[0]);
})();

// Rodapé: ano atual
document.querySelectorAll('[data-ano]').forEach(function (el) { el.textContent = new Date().getFullYear(); });

// Loja: filtro por categoria e setas
(function () {
  var lista = document.querySelector('[data-loja-lista]');
  if (!lista) return;
  var filtros = document.querySelectorAll('[data-loja-cat]');
  var setas = document.querySelectorAll('[data-loja-seta]');
  var anim = 0;
  function deslizar(alvo) {
    cancelAnimationFrame(anim);
    var ini = lista.scrollLeft, dist = alvo - ini, t0 = null, dur = matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : 420;
    lista.style.scrollSnapType = 'none'; lista.style.scrollBehavior = 'auto';
    function quadro(t) {
      if (t0 === null) t0 = t;
      var p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      lista.scrollLeft = ini + dist * e;
      if (p < 1) anim = requestAnimationFrame(quadro); else { lista.style.scrollSnapType = ''; lista.style.scrollBehavior = ''; atualizarSetas(); }
    }
    anim = requestAnimationFrame(quadro);
  }
  function atualizarSetas() {
    var max = lista.scrollWidth - lista.clientWidth - 2;
    setas.forEach(function (s) { s.disabled = s.dataset.lojaSeta === '-1' ? lista.scrollLeft <= 2 : lista.scrollLeft >= max; });
  }
  filtros.forEach(function (f) {
    f.addEventListener('click', function () {
      filtros.forEach(function (x) { x.setAttribute('aria-pressed', x === f ? 'true' : 'false'); });
      var cat = f.dataset.lojaCat;
      lista.querySelectorAll('.lcard').forEach(function (c) { c.hidden = cat !== 'Todos' && c.dataset.cat !== cat; });
      lista.scrollLeft = 0; atualizarSetas();
    });
  });
  setas.forEach(function (s) {
    s.addEventListener('click', function () {
      var dir = Number(s.dataset.lojaSeta), base = lista.getBoundingClientRect().left - lista.scrollLeft;
      var pos = [].filter.call(lista.querySelectorAll('.lcard'), function (c) { return !c.hidden; }).map(function (c) { return Math.round(c.getBoundingClientRect().left - base); });
      var alvo = dir > 0 ? pos.filter(function (p) { return p > lista.scrollLeft + 8; })[0] : pos.filter(function (p) { return p < lista.scrollLeft - 8; }).pop();
      if (alvo == null) alvo = dir > 0 ? lista.scrollWidth : 0;
      deslizar(Math.max(0, Math.min(alvo, lista.scrollWidth - lista.clientWidth)));
    });
  });
  lista.addEventListener('scroll', function () { window.requestAnimationFrame(atualizarSetas); }, { passive: true });
  window.addEventListener('resize', atualizarSetas);
  atualizarSetas();
})();

// Início: mostra só os 4 próximos eventos (esconde os que já passaram)
(function () {
  var lista = document.querySelector('[data-ini-eventos]');
  if (!lista) return;
  var hoje = new Date().toISOString().slice(0, 10), n = 0;
  [].slice.call(lista.children).forEach(function (li) {
    var mostrar = li.dataset.fim >= hoje && n < 4;
    if (mostrar) n++;
    if (!mostrar) li.remove();
  });
  if (!n) lista.closest('section').hidden = true;
})();


// Bíblia e terço em versão pequena (páginas internas)
(function () {
  var faixa = document.querySelector('.femini');
  if (!faixa) return;
  var agora = new Date();
  try {
    var lista = JSON.parse(document.getElementById('versosDia').textContent);
    var v = lista[Math.floor((agora - new Date(agora.getFullYear(), 0, 0)) / 864e5) % lista.length];
    if (v) {
      faixa.querySelector('[data-fe-verso]').textContent = v.t;
      faixa.querySelector('[data-fe-ref]').textContent = v.r;
      faixa.querySelector('[data-fe-verso-link]').href = 'biblia.html#' + v.h;
    }
  } catch (e) { /* mantém o texto padrão */ }
  var ids = ['gloriosos', 'gozosos', 'dolorosos', 'gloriosos', 'luminosos', 'dolorosos', 'gozosos'];
  var nomes = { gozosos: 'Mistérios Gozosos', dolorosos: 'Mistérios Dolorosos', gloriosos: 'Mistérios Gloriosos', luminosos: 'Mistérios Luminosos' };
  var id = ids[agora.getDay()];
  faixa.querySelector('[data-fe-misterio]').textContent = nomes[id];
  faixa.querySelector('[data-fe-terco]').href = 'terco.html?misterios=' + id;
})();

// Página Eventos: destaque do próximo evento, com contagem de dias
(function () {
  var box = document.querySelector('[data-evt-prox]');
  if (!box) return;
  var hoje = new Date(); hoje.setHours(0, 0, 0, 0);
  var iso = hoje.getFullYear() + '-' + String(hoje.getMonth() + 1).padStart(2, '0') + '-' + String(hoje.getDate()).padStart(2, '0');
  var btn = [].slice.call(document.querySelectorAll('.agenda__list .evcard__btn')).filter(function (b) { return b.dataset.fim >= iso; })[0];
  if (!btn) return;
  var d = btn.dataset, p = d.inicio.split('-');
  var inicio = new Date(+p[0], +p[1] - 1, +p[2]);
  var meses = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
  box.querySelector('[data-evt-dia]').textContent = p[2];
  box.querySelector('[data-evt-mes]').textContent = meses[inicio.getMonth()];
  box.querySelector('[data-evt-nome]').textContent = d.evento;
  box.querySelector('[data-evt-datas]').textContent = d.datas;
  var falta = Math.round((inicio - hoje) / 864e5);
  box.querySelector('[data-evt-falta]').textContent = falta > 1 ? 'Faltam ' + falta + ' dias' : falta === 1 ? 'Começa amanhã' : 'Acontecendo agora';
  box.querySelector('[data-evt-reservar]').addEventListener('click', function () { btn.click(); });
  box.hidden = false;
})();

// Localização: abas "Como você vem", próximos horários de hoje, copiar e compartilhar endereço
(function () {
  var abas = [].slice.call(document.querySelectorAll('[data-lrota-aba]'));
  if (abas.length) {
    var ativar = function (aba, foco) {
      abas.forEach(function (a) {
        var on = a === aba;
        a.setAttribute('aria-selected', on);
        a.tabIndex = on ? 0 : -1;
        document.querySelector('[data-lrota-painel="' + a.dataset.lrotaAba + '"]').hidden = !on;
      });
      if (foco) aba.focus();
    };
    abas.forEach(function (a, i) {
      a.addEventListener('click', function () { ativar(a); });
      a.addEventListener('keydown', function (e) {
        var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (d) { e.preventDefault(); ativar(abas[(i + d + abas.length) % abas.length], true); }
      });
    });
  }

  function marcarHorarios() {
    var agora = new Date(), min = agora.getHours() * 60 + agora.getMinutes();
    document.querySelectorAll('.lrota__quadro').forEach(function (q) {
      var prox = null;
      q.querySelectorAll('[data-h]').forEach(function (li) {
        var p = li.dataset.h.split(':'), m = +p[0] * 60 + +p[1];
        li.classList.toggle('passou', m < min);
        li.classList.remove('prox');
        if (m >= min && prox === null) { prox = { li: li, m: m }; }
      });
      var txt = q.querySelector('[data-prox-txt]');
      if (prox) {
        prox.li.classList.add('prox');
        var f = prox.m - min, h = Math.floor(f / 60), r = f % 60;
        txt.innerHTML = 'Próxima saída hoje: <strong>' + prox.li.dataset.h + '</strong> <span>(' + (f < 1 ? 'agora' : 'em ' + (h ? h + 'h' : '') + (r ? (h ? String(r).padStart(2, '0') : r + ' min') : '')) + ')</span>';
      } else {
        txt.innerHTML = 'Os ônibus de hoje já saíram. <strong>Amanhã: ' + q.querySelector('[data-h]').dataset.h + '</strong>';
      }
    });
  }
  if (document.querySelector('.lrota__quadro')) { marcarHorarios(); setInterval(marcarHorarios, 60000); }

  document.querySelectorAll('[data-copiar]').forEach(function (b) {
    b.addEventListener('click', function () {
      var t = b.dataset.copiar, rot = b.querySelector('[data-copiar-txt]');
      var ok = function () { if (rot) { rot.textContent = 'Endereço copiado!'; setTimeout(function () { rot.textContent = 'Copiar endereço'; }, 2200); } };
      if (navigator.clipboard) navigator.clipboard.writeText(t).then(ok, function () { window.prompt('Copie o endereço:', t); });
      else window.prompt('Copie o endereço:', t);
    });
  });
  document.querySelectorAll('[data-compartilhar]').forEach(function (b) {
    b.addEventListener('click', function () {
      var dados = { title: 'Pousada São José de Anchieta', text: 'Rua Alexandre Thomas da Silva, 155, Cachoeira Paulista, SP', url: location.origin + location.pathname };
      if (navigator.share) navigator.share(dados).catch(function () {});
      else window.open('https://wa.me/?text=' + encodeURIComponent(dados.title + ' – ' + dados.text + ' ' + dados.url), '_blank', 'noopener');
    });
  });
})();

// Página Loja: categorias e ideias de presente filtram os produtos
(function () {
  document.querySelectorAll('[data-loja-ir]').forEach(function (b) {
    b.addEventListener('click', function () {
      var f = document.querySelector('[data-loja-cat="' + b.dataset.lojaIr + '"]');
      var sec = document.getElementById('loja');
      if (f) f.click();
      if (sec) sec.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
    });
  });
})();

// Página Contato: montar a mensagem do WhatsApp com prévia ao vivo
(function () {
  var form = document.querySelector('[data-ctmsg]');
  if (!form) return;
  var previa = document.querySelector('[data-ctmsg-previa]'), erro = document.querySelector('[data-ctmsg-erro]');
  var hoje = new Date(); hoje.setMinutes(hoje.getMinutes() - hoje.getTimezoneOffset());
  form.chegada.min = form.saida.min = hoje.toISOString().slice(0, 10);
  function br(v) { if (!v) return ''; var p = v.split('-'); return p[2] + '/' + p[1] + '/' + p[0]; }
  function noites() {
    if (!form.chegada.value || !form.saida.value) return 0;
    return Math.round((new Date(form.saida.value) - new Date(form.chegada.value)) / 864e5);
  }
  function texto() {
    var f = form, n = noites(), tipo = (f.querySelector('[name="tipo"]:checked') || {}).value || '';
    var l = ['Olá! Gostaria de fazer uma reserva na Pousada São José de Anchieta.'];
    if (f.nome.value.trim()) l.push('Nome: ' + f.nome.value.trim());
    if (f.chegada.value) l.push('Chegada: ' + br(f.chegada.value));
    if (f.saida.value) l.push('Saída: ' + br(f.saida.value) + (n > 0 ? ' (' + n + (n === 1 ? ' diária' : ' diárias') + ')' : ''));
    l.push('Pessoas: ' + (f.pessoas.value || 1) + (tipo ? ' (' + tipo.toLowerCase() + ')' : ''));
    if (f.quarto.value && f.quarto.value !== 'Sem preferência') l.push('Quarto: ' + f.quarto.value);
    if (f.obs.value.trim()) l.push('Observação: ' + f.obs.value.trim());
    l.push('Poderia me informar valores e disponibilidade?');
    return l.join('\n');
  }
  function atualizar() {
    previa.textContent = texto();
    var n = noites(), msg = '';
    if (form.chegada.value && form.saida.value && n <= 0) msg = 'A data de saída precisa ser depois da chegada.';
    erro.textContent = msg; erro.hidden = !msg;
    if (form.chegada.value && (!form.saida.value || form.saida.value <= form.chegada.value)) {
      var d = new Date(form.chegada.value); d.setDate(d.getDate() + 1);
      form.saida.min = d.toISOString().slice(0, 10);
    }
  }
  form.addEventListener('input', atualizar);
  form.addEventListener('change', atualizar);
  form.addEventListener('submit', function (e) { e.preventDefault(); });
  var num = form.pessoas;
  document.querySelector('[data-ctmsg-menos]').addEventListener('click', function () { num.value = Math.max(1, (+num.value || 1) - 1); atualizar(); });
  document.querySelector('[data-ctmsg-mais]').addEventListener('click', function () { num.value = Math.min(200, (+num.value || 0) + 1); atualizar(); });
  document.querySelector('[data-ctmsg-enviar]').addEventListener('click', function () {
    if (!erro.hidden) { form.saida.focus(); return; }
    window.open('https://wa.me/5511970972608?text=' + encodeURIComponent(texto()), '_blank', 'noopener');
  });
  atualizar();
})();

// Página Contato: linha do horário de atendimento com a hora de agora
(function () {
  var marca = document.querySelector('[data-cthor-marca]');
  if (!marca) return;
  function mover() {
    var d = new Date(), h = d.getHours() + d.getMinutes() / 60;
    var p = Math.min(100, Math.max(0, (h - 6) / 16 * 100));
    marca.style.left = p + '%';
    marca.hidden = h < 6 || h > 22;
    document.querySelector('[data-cthor-hora]').textContent = 'Agora ' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
    var aberto = h >= 7 && h < 21, txt = document.querySelector('[data-cthor-agora]');
    var falta = aberto ? 21 - h : (h < 7 ? 7 - h : 31 - h);
    var hh = Math.floor(falta), mm = Math.round((falta - hh) * 60);
    if (mm === 60) { hh++; mm = 0; }
    var dur = (hh ? hh + 'h' : '') + (mm ? (hh ? String(mm).padStart(2, '0') : mm + ' min') : '');
    txt.textContent = aberto ? 'O atendimento fecha em ' + dur + '.' : 'O atendimento abre em ' + dur + '.';
  }
  mover(); setInterval(mover, 60000);
})();
