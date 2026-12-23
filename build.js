// Gera a pasta dist/ com os arquivos que vão para o ar (sem dependências).
const fs = require('fs');
const path = require('path');

const root = __dirname;
const out = path.join(root, 'dist');
const itens = ['index.html', 'quartos.html', 'eventos.html', 'a-pousada.html', 'localizacao.html', 'contato.html', 'loja.html', 'style.css', 'script.js', 'apps.css', 'biblia.html', 'biblia.js', 'terco.html', 'terco.js', 'pwa.js', 'pwa.css', 'sw.js', 'manifest.webmanifest', 'offline.html', 'lgpd.js', 'politica-de-privacidade.html', '404.html', 'sitemap.xml', 'robots.txt', 'favicon.ico', 'assets'];

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
for (const item of itens) {
  const origem = path.join(root, item);
  if (!fs.existsSync(origem)) throw new Error('Arquivo não encontrado: ' + item);
  fs.cpSync(origem, path.join(out, item), { recursive: true });
}
console.log('Build concluído: dist/ com ' + itens.join(', '));
