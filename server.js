// Servidor estático simples para a Hostinger (Node.js), sem dependências.
const http = require('http');
const fs = require('fs');
const path = require('path');

const pasta = fs.existsSync(path.join(__dirname, 'dist', 'index.html'))
  ? path.join(__dirname, 'dist')
  : __dirname;
const porta = process.env.PORT || 3000;
const tipos = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8', '.json': 'application/json',
  '.webmanifest': 'application/manifest+json',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.webp': 'image/webp', '.svg': 'image/svg+xml', '.ico': 'image/x-icon',
  '.gif': 'image/gif', '.woff2': 'font/woff2', '.pdf': 'application/pdf',
};

http.createServer((req, res) => {
  let caminho;
  try { caminho = decodeURIComponent(new URL(req.url, 'http://x').pathname); }
  catch { res.writeHead(400); return res.end('Requisição inválida'); }
  if (caminho.endsWith('/')) caminho += 'index.html';
  const arquivo = path.join(pasta, path.normalize(caminho));
  // Bloqueia acesso fora da pasta e a arquivos ocultos (.git, .env...)
  if (!arquivo.startsWith(pasta + path.sep) || /[\\/]\./.test(path.relative(pasta, arquivo))) {
    res.writeHead(403); return res.end('Acesso negado');
  }
  fs.stat(arquivo, (err, st) => {
    if (err || !st.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      return res.end('Página não encontrada');
    }
    const ext = path.extname(arquivo).toLowerCase();
    res.writeHead(200, {
      'Content-Type': tipos[ext] || 'application/octet-stream',
      'Cache-Control': ext === '.html' || ext === '.webmanifest' || path.basename(arquivo) === 'sw.js' ? 'no-cache' : 'public, max-age=604800',
    });
    fs.createReadStream(arquivo).pipe(res);
  });
}).listen(porta, () => console.log('Site no ar na porta ' + porta));
