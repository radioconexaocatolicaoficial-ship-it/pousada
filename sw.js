// App da Pousada São José de Anchieta: abre rápido e funciona sem internet.
// Ao mudar arquivos do site, troque a VERSAO para o app buscar a versão nova.
const VERSAO = 'sja-2026-12-23e';
const CACHE_BASE = VERSAO + '-base';
const CACHE_PAGINAS = 'sja-paginas';
const CACHE_ARQUIVOS = 'sja-arquivos';
const CACHE_FOTOS = 'sja-fotos';
const CACHE_BIBLIA = 'sja-biblia';
const CACHE_EXTERNO = 'sja-externo';
const LIMITE_FOTOS = 80;

const BASE = [
  './', 'index.html', 'quartos.html', 'eventos.html', 'a-pousada.html', 'localizacao.html', 'contato.html', 'loja.html', 'biblia.html', 'terco.html', 'offline.html',
  'style.css', 'script.js', 'apps.css', 'biblia.js', 'terco.js', 'pwa.js', 'pwa.css', 'lgpd.js', 'politica-de-privacidade.html',
  'manifest.webmanifest',
  'assets/logo-sja.png', 'assets/favicon-sja.png',
  'assets/app/icon-192.png', 'assets/app/icon-512.png', 'assets/app/apple-touch-icon.png',
  'assets/photos/banner/fachada-panorama.webp', 'assets/photos/banner/fachada-vertical.webp',
  'assets/biblia/indice.json'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_BASE)
      .then((c) => Promise.all(BASE.map((u) => c.add(new Request(u, { cache: 'reload' })).catch(() => null))))
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    const nomes = await caches.keys();
    await Promise.all(nomes.filter((n) => n.endsWith('-base') && n !== CACHE_BASE).map((n) => caches.delete(n)));
    if (self.registration.navigationPreload) await self.registration.navigationPreload.enable();
    await self.clients.claim();
  })());
});

self.addEventListener('message', (e) => {
  if (e.data === 'atualizar') self.skipWaiting();
});

async function limitar(nome, max) {
  const c = await caches.open(nome);
  const chaves = await c.keys();
  for (let i = 0; i < chaves.length - max; i++) await c.delete(chaves[i]);
}

async function daBase(req) {
  return caches.match(req, { ignoreSearch: true, cacheName: CACHE_BASE });
}

// Páginas: tenta a internet primeiro (sempre atualizado); sem conexão, usa a cópia salva.
async function pagina(e) {
  const req = e.request;
  try {
    const pre = await e.preloadResponse;
    const resp = pre || await fetch(req);
    if (resp.ok) {
      const c = await caches.open(CACHE_PAGINAS);
      c.put(new URL(req.url).pathname, resp.clone());
    }
    return resp;
  } catch (err) {
    const caminho = new URL(req.url).pathname;
    return (await caches.match(caminho, { cacheName: CACHE_PAGINAS }))
      || (await daBase(req))
      || (caminho.endsWith('/') && await daBase(new Request('index.html')))
      || (await daBase(new Request('offline.html')));
  }
}

// Arquivos: responde na hora com a cópia salva e atualiza em segundo plano.
async function rapidoEAtualiza(req, nome, max) {
  const c = await caches.open(nome);
  const salvo = await c.match(req);
  const rede = fetch(req).then((resp) => {
    if (resp.ok || resp.type === 'opaque') {
      c.put(req, resp.clone());
      if (max) limitar(nome, max);
    }
    return resp;
  }).catch(() => null);
  if (salvo) { rede.catch(() => null); return salvo; }
  const resp = await rede;
  return resp || (await daBase(req)) || Response.error();
}

// Bíblia: o texto não muda, então guarda para sempre depois da primeira leitura.
async function guardado(req, nome) {
  const c = await caches.open(nome);
  const salvo = await c.match(req, { ignoreSearch: true });
  if (salvo) return salvo;
  try {
    const resp = await fetch(req);
    if (resp.ok) c.put(req, resp.clone());
    return resp;
  } catch (err) { return Response.error(); }
}

// Dados ao vivo (previsão do tempo): internet primeiro, última cópia se estiver sem conexão.
async function internetPrimeiro(req, nome) {
  const c = await caches.open(nome);
  try {
    const resp = await fetch(req);
    if (resp.ok) c.put(req, resp.clone());
    return resp;
  } catch (err) {
    return (await c.match(req, { ignoreSearch: true })) || Response.error();
  }
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || req.headers.has('range')) return;
  const url = new URL(req.url);

  if (url.origin === self.location.origin) {
    if (req.mode === 'navigate') return e.respondWith(pagina(e));
    if (url.pathname.includes('/assets/biblia/')) return e.respondWith(guardado(req, CACHE_BIBLIA));
    if (/\.(png|jpe?g|webp|gif|svg)$/i.test(url.pathname)) return e.respondWith(rapidoEAtualiza(req, CACHE_FOTOS, LIMITE_FOTOS));
    if (/\.(css|js|json|webmanifest|woff2?)$/i.test(url.pathname)) return e.respondWith(rapidoEAtualiza(req, CACHE_ARQUIVOS, 60));
    return;
  }
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    return e.respondWith(rapidoEAtualiza(req, CACHE_EXTERNO, 30));
  }
  if (url.hostname === 'api.open-meteo.com') return e.respondWith(internetPrimeiro(req, CACHE_EXTERNO));
  // Rádio, mapa, vozes do terço e outros: direto pela internet.
});
