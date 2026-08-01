# 🏨 Pousada São José de Anchieta - Site Oficial

Site institucional da Pousada São José de Anchieta, localizada em Cachoeira Paulista, SP.

## 📋 Sobre o Projeto

Site desenvolvido para hospedar informações sobre a pousada, acomodações, eventos da Canção Nova e facilitar o contato e reservas através do WhatsApp.

### Funcionalidades Principais

- ✅ Carrossel de imagens responsivo
- ✅ Player de Rádio Conexão Católica integrado
- ✅ Pesquisa inteligente na Bíblia Sagrada (73 livros)
- ✅ Galeria de fotos das acomodações
- ✅ Mapa interativo do Google Maps
- ✅ Integração com WhatsApp para reservas
- ✅ Calendário de eventos da Canção Nova
- ✅ Design responsivo (Mobile, Tablet, Desktop)

## 🚀 Como Colocar no Ar

### Opção 1: Hospedagem Compartilhada (Recomendado para iniciantes)

**Provedores sugeridos:**
- Hostinger (a partir de R$ 6,99/mês)
- HostGator
- Locaweb

**Passos:**
1. Contrate um plano de hospedagem compartilhada
2. Acesse o painel de controle (cPanel)
3. Abra o gerenciador de arquivos
4. Faça upload de todos os arquivos para a pasta `public_html`
5. Aguarde a propagação do DNS (até 48h)
6. Acesse seu domínio e teste!

### Opção 2: Vercel (Gratuito e Rápido)

```bash
# 1. Instale o Vercel CLI
npm install -g vercel

# 2. Entre na pasta do projeto
cd d:\Pousada

# 3. Faça o deploy
vercel

# 4. Siga as instruções no terminal
```

### Opção 3: Netlify (Gratuito)

1. Acesse [netlify.com](https://netlify.com)
2. Faça login com GitHub/GitLab/Email
3. Clique em "Add new site" > "Deploy manually"
4. Arraste a pasta do projeto
5. Aguarde o deploy (1-2 minutos)
6. Site no ar!

### Opção 4: GitHub Pages (Gratuito)

```bash
# 1. Crie um repositório no GitHub
# 2. Suba os arquivos

git init
git add .
git commit -m "Site Pousada São José"
git remote add origin https://github.com/SEU-USUARIO/pousada-sao-jose.git
git push -u origin main

# 3. No GitHub, vá em Settings > Pages
# 4. Selecione a branch 'main' e pasta '/ (root)'
# 5. Clique em Save
# 6. Aguarde 5 minutos
```

## 📁 Estrutura de Arquivos

```
Pousada/
├── index.html              # Página principal
├── style.css               # Estilos do site
├── script.js               # Funcionalidades JavaScript
├── README.md               # Este arquivo
├── AUDITORIA-SITE.md       # Relatório de auditoria
├── assets/
│   ├── logo.png            # Logo principal
│   ├── logo-horizontal.png # Logo horizontal (rodapé)
│   ├── favicon.png         # Ícone do navegador
│   └── photos/
│       ├── banner/         # Imagens do carrossel (WebP + JPG)
│       ├── eventos/        # Eventos da Canção Nova
│       └── *.png           # Fotos das acomodações
└── .vscode/                # Configurações do editor (opcional)
```

## 🔧 Configurações Necessárias

### 1. Número de WhatsApp

Todos os links de WhatsApp apontam para:
```
(11) 99956-6716
```

Para alterar, busque e substitua no arquivo `index.html`:
```
5511999566716
```

### 2. Streaming da Rádio

A rádio está configurada para:
```
https://streaming.conexaocatolica.com.br:8010/stream
```

Se precisar alterar, edite no arquivo `index.html` (linha ~418):
```html
<audio id="radioPlayer" preload="none">
  <source src="SEU-LINK-AQUI" type="audio/mpeg">
</audio>
```

### 3. Google Maps

O mapa está configurado para:
```
Rua Alexandre Thomas da Silva, 155
Alto da Bela Vista, Cachoeira Paulista - SP
CEP: 12630-000
```

Link direto: https://maps.app.goo.gl/5Lfs9JUTYGSDY1UXA

## 🎨 Personalização

### Cores do Tema

As cores estão definidas no início do arquivo `style.css`:

```css
:root {
  --cor-fundo: #faf8f5;        /* Bege claro */
  --cor-cream: #f3efe8;        /* Creme */
  --cor-branco: #ffffff;       /* Branco */
  --cor-texto: #1c1917;        /* Preto suave */
  --cor-texto-suave: #78716c;  /* Cinza */
  --cor-ouro: #b8956c;         /* Dourado */
  --cor-ouro-escuro: #96784f;  /* Dourado escuro */
}
```

### Fontes

- **Títulos**: Playfair Display (serif elegante)
- **Corpo**: Inter (sans-serif moderna)
- **Bíblia**: Crimson Text (serif para leitura)

## 📱 Compatibilidade

### Navegadores Suportados
- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ✅ Opera 76+
- ✅ Samsung Internet 14+

### Dispositivos
- ✅ Desktop (1920px+)
- ✅ Laptop (1366px - 1919px)
- ✅ Tablet (768px - 1365px)
- ✅ Mobile (320px - 767px)

## 🔒 HTTPS / SSL

**IMPORTANTE:** Sempre use HTTPS em produção!

Provedores de SSL gratuito:
- Let's Encrypt (incluído na maioria das hospedagens)
- Cloudflare (gratuito + CDN)
- SSL.com (planos gratuitos)

## 📊 Analytics (Opcional)

### Google Analytics 4

Adicione antes do `</head>` no `index.html`:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

## 🐛 Troubleshooting

### Imagens não aparecem
- Verifique se a pasta `assets/` foi enviada corretamente
- Confirme que os caminhos das imagens estão corretos
- Verifique permissões de arquivo no servidor (644)

### Rádio não toca
- Verifique se a URL do streaming está correta
- Teste a URL diretamente no navegador
- Alguns navegadores bloqueiam autoplay de áudio

### Mapa não carrega
- Verifique a conexão com a internet
- Confirme que o iframe não está bloqueado por CSP
- Teste em navegador privado/anônimo

### Site lento
- Otimize as imagens (use TinyPNG.com)
- Ative compressão GZIP no servidor
- Use CDN (Cloudflare)

## 📞 Suporte

Para dúvidas ou problemas técnicos:

**Desenvolvedor:** Mktcenter Digital  
**Cliente:** Pousada São José de Anchieta  
**Telefone:** (11) 99956-6716

## 📄 Licença

© 2026 Pousada São José de Anchieta. Todos os direitos reservados.

---

**Última atualização:** 25 de Junho de 2026  
**Versão:** 1.0.0  
**Status:** ✅ Pronto para produção
