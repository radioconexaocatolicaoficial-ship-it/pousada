/**
 * Pousada São José de Anchieta — Interatividade
 */

(function () {
  'use strict';

  const contatoForm = document.getElementById('contatoForm');
  const formFeedback = document.getElementById('formFeedback');
  const bottomNavItems = document.querySelectorAll('.bottom-nav__item[data-section]');
  const sections = document.querySelectorAll('section[id]');
  const menuToggle = document.getElementById('menuToggle');
  const headerNav = document.getElementById('headerNav');
  const header = document.querySelector('.header');

  /* ============================================================
     HEADER SCROLL - OCULTAR LOGO
     ============================================================ */
  let lastScroll = 0;
  
  window.addEventListener('scroll', function() {
    const currentScroll = window.pageYOffset;
    
    // Adiciona classe 'scrolled' quando rolar mais de 100px
    if (currentScroll > 100) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
  });

  /* ============================================================
     MENU MOBILE TOGGLE
     ============================================================ */
  if (menuToggle && headerNav) {
    menuToggle.addEventListener('click', function() {
      headerNav.classList.toggle('active');
      menuToggle.classList.toggle('active');
    });

    // Fechar menu ao clicar em um link
    const navLinks = headerNav.querySelectorAll('a');
    navLinks.forEach(function(link) {
      link.addEventListener('click', function() {
        headerNav.classList.remove('active');
        menuToggle.classList.remove('active');
      });
    });

    // Fechar menu ao clicar fora
    document.addEventListener('click', function(e) {
      if (!headerNav.contains(e.target) && !menuToggle.contains(e.target)) {
        headerNav.classList.remove('active');
        menuToggle.classList.remove('active');
      }
    });
  }

  /* ============================================================
     CARROSSEL DO BANNER
     ============================================================ */
  const heroSlides = document.querySelectorAll('.hero__slide');
  const heroDotsContainer = document.getElementById('heroDots');
  const heroPrev = document.getElementById('heroPrev');
  const heroNext = document.getElementById('heroNext');
  let heroIndex = 0;
  let heroTimer = null;

  function goToSlide(index) {
    if (!heroSlides.length) return;

    heroIndex = (index + heroSlides.length) % heroSlides.length;

    heroSlides.forEach(function (slide, i) {
      slide.classList.toggle('hero__slide--active', i === heroIndex);
    });

    if (heroDotsContainer) {
      heroDotsContainer.querySelectorAll('.hero__dot').forEach(function (dot, i) {
        dot.classList.toggle('hero__dot--active', i === heroIndex);
        dot.setAttribute('aria-selected', i === heroIndex ? 'true' : 'false');
      });
    }
  }

  function startHeroAutoplay() {
    stopHeroAutoplay();
    heroTimer = setInterval(function () {
      goToSlide(heroIndex + 1);
    }, 5000);
  }

  function stopHeroAutoplay() {
    if (heroTimer) {
      clearInterval(heroTimer);
      heroTimer = null;
    }
  }

  if (heroSlides.length && heroDotsContainer) {
    heroSlides.forEach(function (_, i) {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'hero__dot' + (i === 0 ? ' hero__dot--active' : '');
      dot.setAttribute('role', 'tab');
      dot.setAttribute('aria-label', 'Ir para imagem ' + (i + 1));
      dot.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
      dot.addEventListener('click', function () {
        goToSlide(i);
        startHeroAutoplay();
      });
      heroDotsContainer.appendChild(dot);
    });

    if (heroPrev) {
      heroPrev.addEventListener('click', function () {
        goToSlide(heroIndex - 1);
        startHeroAutoplay();
      });
    }

    if (heroNext) {
      heroNext.addEventListener('click', function () {
        goToSlide(heroIndex + 1);
        startHeroAutoplay();
      });
    }

    function preloadSlide(index) {
      const slide = heroSlides[(index + heroSlides.length) % heroSlides.length];
      if (!slide) return;
      const img = slide.querySelector('img');
      if (img && !img.complete) {
        const preload = new Image();
        if (img.srcset) preload.srcset = img.srcset;
        if (img.sizes) preload.sizes = img.sizes;
        preload.src = img.currentSrc || img.src;
      }
    }

    const originalGoToSlide = goToSlide;
    goToSlide = function (index) {
      originalGoToSlide(index);
      preloadSlide(heroIndex + 1);
      preloadSlide(heroIndex - 1);
    };
    preloadSlide(1);

    const carousel = document.getElementById('heroCarousel');
    if (carousel) {
      carousel.addEventListener('mouseenter', stopHeroAutoplay);
      carousel.addEventListener('mouseleave', startHeroAutoplay);
    }

    startHeroAutoplay();
  }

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

  if (bottomNavItems.length) {
    window.addEventListener('scroll', updateBottomNav, { passive: true });
    updateBottomNav();
  }

  /* ============================================================
     FORMULÁRIO DE CONTATO
     ============================================================ */
  if (contatoForm && formFeedback) {
    contatoForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const nome = document.getElementById('nome');
      const email = document.getElementById('email');
      const mensagem = document.getElementById('mensagem');

      formFeedback.className = 'form__feedback';
      formFeedback.textContent = '';

      if (!nome.value.trim() || !email.value.trim() || !mensagem.value.trim()) {
        formFeedback.textContent = 'Por favor, preencha todos os campos.';
        formFeedback.classList.add('form__feedback--error');
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
        formFeedback.textContent = 'Informe um e-mail válido.';
        formFeedback.classList.add('form__feedback--error');
        return;
      }

      formFeedback.textContent = 'Mensagem enviada com sucesso! Entraremos em contato em breve.';
      formFeedback.classList.add('form__feedback--success');
      contatoForm.reset();

      setTimeout(function () {
        formFeedback.textContent = '';
        formFeedback.className = 'form__feedback';
      }, 5000);
    });
  }

  /* ============================================================
     ANIMAÇÃO DE ENTRADA
     ============================================================ */
  const animatedElements = document.querySelectorAll(
    '.evento-card, .suite-card, .sobre__layout, .cafe__item, .galeria__item, .contato__layout'
  );

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );

    animatedElements.forEach(function (el, index) {
      el.style.opacity = '0';
      el.style.transform = 'translateY(20px)';
      el.style.transition = 'opacity 0.55s ease ' + (index % 4) * 0.08 + 's, transform 0.55s ease ' + (index % 4) * 0.08 + 's';
      observer.observe(el);
    });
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

})();

  /* ============================================================
     RÁDIO CONEXÃO CATÓLICA
     ============================================================ */
  const radioPlayBtn = document.getElementById('radioPlayBtn');
  const headerRadioBtn = document.getElementById('headerRadioBtn');
  const radioPlayer = document.getElementById('radioPlayer');
  let isPlaying = false;

  function updateRadioButtons(playing) {
    if (radioPlayBtn) {
      if (playing) {
        radioPlayBtn.classList.add('playing');
        radioPlayBtn.querySelector('.radio-banner__btn-text').textContent = 'Pausar Rádio';
      } else {
        radioPlayBtn.classList.remove('playing');
        radioPlayBtn.querySelector('.radio-banner__btn-text').textContent = 'Ouvir Conexão Católica';
      }
    }
    
    if (headerRadioBtn) {
      if (playing) {
        headerRadioBtn.classList.add('playing');
      } else {
        headerRadioBtn.classList.remove('playing');
      }
    }
  }

  function toggleRadio() {
    if (isPlaying) {
      radioPlayer.pause();
      isPlaying = false;
      updateRadioButtons(false);
    } else {
      radioPlayer.play().then(function() {
        isPlaying = true;
        updateRadioButtons(true);
      }).catch(function(error) {
        console.error('Erro ao reproduzir rádio:', error);
        alert('Não foi possível conectar à rádio. Tente novamente.');
      });
    }
  }

  if (radioPlayBtn && radioPlayer) {
    radioPlayBtn.addEventListener('click', toggleRadio);
  }

  if (headerRadioBtn && radioPlayer) {
    headerRadioBtn.addEventListener('click', toggleRadio);
  }

  if (radioPlayer) {
    // Atualizar botão se o áudio parar por outro motivo
    radioPlayer.addEventListener('pause', function() {
      if (isPlaying) {
        isPlaying = false;
        updateRadioButtons(false);
      }
    });

    radioPlayer.addEventListener('error', function() {
      isPlaying = false;
      updateRadioButtons(false);
      console.error('Erro no stream da rádio');
    });
  }
