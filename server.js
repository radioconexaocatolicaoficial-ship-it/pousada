// Servidor do site na Hostinger (Node.js), sem dependências.
// Endereços limpos (/a-pousada), redirecionamento em um passo só, 404 de verdade e compressão.
const http = require('http');
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const pasta = fs.existsSync(path.join(__dirname, 'dist', 'index.html')) ? path.join(__dirname, 'dist') : __dirname;
const porta = process.env.PORT || 3000;
const DOMINIO = 'pousadasaojosedeanchieta.com.br';
const tipos = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json', '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.webp': 'image/webp', '.svg': 'image/svg+xml', '.ico': 'image/x-icon',
  '.gif': 'image/gif', '.woff2': 'font/woff2', '.pdf': 'application/pdf'
};
const comprimir = /\.(html|css|js|json|webmanifest|xml|txt|svg)$/;
const cabecalhosBase = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'X-Frame-Options': 'SAMEORIGIN'
};

function existe(arq) { try { return fs.statSync(arq).isFile(); } catch { return false; } }

function enviar(req, res, arquivo, status) {
  const ext = path.extname(arquivo).toLowerCase();
  const nome = path.basename(arquivo);
  let cache = 'public, max-age=2592000';
  if (ext === '.html' || ext === '.webmanifest' || ext === '.xml' || ext === '.txt' || nome === 'sw.js') cache = 'no-cache';
  else if (/\?v=/.test(req.url)) cache = 'public, max-age=31536000, immutable';
  const cab = Object.assign({ 'Content-Type': tipos[ext] || 'application/octet-stream', 'Cache-Control': cache, Vary: 'Accept-Encoding' }, cabecalhosBase);
  const aceita = req.headers['accept-encoding'] || '';
  if (comprimir.test(ext) && /\bbr\b/.test(aceita)) {
    cab['Content-Encoding'] = 'br'; res.writeHead(status, cab);
    return req.method === 'HEAD' ? res.end() : fs.createReadStream(arquivo).pipe(zlib.createBrotliCompress()).pipe(res);
  }
  if (comprimir.test(ext) && /\bgzip\b/.test(aceita)) {
    cab['Content-Encoding'] = 'gzip'; res.writeHead(status, cab);
    return req.method === 'HEAD' ? res.end() : fs.createReadStream(arquivo).pipe(zlib.createGzip()).pipe(res);
  }
  res.writeHead(status, cab);
  return req.method === 'HEAD' ? res.end() : fs.createReadStream(arquivo).pipe(res);
}

function redirecionar(res, destino) {
  res.writeHead(301, Object.assign({ Location: destino, 'Cache-Control': 'public, max-age=86400' }, cabecalhosBase));
  res.end();
}

http.createServer((req, res) => {
  let url;
  try { url = new URL(req.url, 'http://x'); } catch { res.writeHead(400); return res.end('Requisição inválida'); }
  let caminho;
  try { caminho = decodeURIComponent(url.pathname); } catch { res.writeHead(400); return res.end('Requisição inválida'); }
  const host = (req.headers.host || '').toLowerCase();

  // Endereço final de uma vez: sem www, sem .html, sem index e sem barra no fim
  let limpo = caminho.replace(/\/index(\.html)?$/, '/').replace(/\.html$/, '');
  if (limpo.length > 1 && limpo.endsWith('/')) limpo = limpo.replace(/\/+$/, '');
  if (host.startsWith('www.') || limpo !== caminho) {
    const base = host.startsWith('www.') ? 'https://' + DOMINIO : '';
    return redirecionar(res, base + (limpo || '/') + url.search);
  }

  let arquivo = path.join(pasta, path.normalize(caminho === '/' ? '/index.html' : caminho));
  // Bloqueia acesso fora da pasta e a arquivos ocultos (.git, .env...)
  if (!arquivo.startsWith(pasta + path.sep) || /[\\/]\./.test(path.relative(pasta, arquivo))) {
    res.writeHead(403); return res.end('Acesso negado');
  }
  if (!path.extname(arquivo) && existe(arquivo + '.html')) arquivo += '.html';
  if (existe(arquivo) && path.basename(arquivo) !== '404.html') return enviar(req, res, arquivo, 200);
  const p404 = path.join(pasta, '404.html');
  if (existe(p404)) return enviar(req, res, p404, 404);
  res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('Página não encontrada');
}).listen(porta, () => console.log('Site no ar na porta ' + porta));
