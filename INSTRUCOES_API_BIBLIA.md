# Instruções para Integrar a API da Bíblia Ave Maria JSON

## 📖 Sobre o Card da Bíblia

O card da Bíblia foi criado com as cores da pousada (dourado/marrom) e está localizado logo abaixo da seção "Eventos da Canção Nova".

### Funcionalidades Implementadas:
✅ Seleção de livro da Bíblia (73 livros)
✅ Seleção de capítulo
✅ Botão "Ler Capítulo"
✅ Modal para exibir o texto
✅ Design responsivo
✅ Cores da logo da pousada

---

## 🔗 Como Integrar a API Real

### Opção 1: Usar a API do GitHub (bibliaAveMariaJSON)

1. **Clone ou baixe o repositório:**
   ```bash
   git clone https://github.com/fidalgobr/bibliaAveMariaJSON.git
   ```

2. **Hospede os arquivos JSON:**
   - Coloque os arquivos JSON em `d:\Pousada\assets\biblia\`
   - Ou use um CDN como jsDelivr:
   ```javascript
   const baseURL = 'https://cdn.jsdelivr.net/gh/fidalgobr/bibliaAveMariaJSON@main/';
   ```

3. **Atualize a função `carregarCapitulo` no `script.js`:**

```javascript
function carregarCapitulo(livro, capitulo) {
  bibliaModal.classList.add('active');
  bibliaModalTitulo.textContent = livro + ' - Capítulo ' + capitulo;
  bibliaModalTexto.innerHTML = '<p style="text-align: center; opacity: 0.7;">Carregando...</p>';
  
  // Converter nome do livro para o formato da API
  const livroSlug = livro.toLowerCase().replace(/ /g, '-');
  
  // Carregar do JSON local ou CDN
  fetch(`assets/biblia/${livroSlug}.json`)
    .then(response => response.json())
    .then(data => {
      const capituloDados = data.capitulos[capitulo - 1];
      let conteudoHTML = '';
      
      capituloDados.versiculos.forEach(function(versiculo) {
        conteudoHTML += '<div class="versiculo">';
        conteudoHTML += '<span class="versiculo-num">' + versiculo.numero + '</span>';
        conteudoHTML += '<span>' + versiculo.texto + '</span>';
        conteudoHTML += '</div>';
      });
      
      bibliaModalTexto.innerHTML = conteudoHTML;
    })
    .catch(error => {
      console.error('Erro ao carregar:', error);
      bibliaModalTexto.innerHTML = '<p style="text-align: center; color: #d32f2f;">Erro ao carregar o capítulo. Tente novamente.</p>';
    });
}
```

---

### Opção 2: Usar API Online Gratuita

Existem várias APIs de Bíblia gratuitas que você pode usar:

#### 1. **API da Bíblia (bible-api.com)**
```javascript
function carregarCapitulo(livro, capitulo) {
  bibliaModal.classList.add('active');
  bibliaModalTitulo.textContent = livro + ' - Capítulo ' + capitulo;
  bibliaModalTexto.innerHTML = '<p style="text-align: center; opacity: 0.7;">Carregando...</p>';
  
  const url = `https://www.abibliadigital.com.br/api/verses/acf/${livro}/${capitulo}`;
  
  fetch(url)
    .then(response => response.json())
    .then(data => {
      let conteudoHTML = '';
      
      data.verses.forEach(function(versiculo) {
        conteudoHTML += '<div class="versiculo">';
        conteudoHTML += '<span class="versiculo-num">' + versiculo.number + '</span>';
        conteudoHTML += '<span>' + versiculo.text + '</span>';
        conteudoHTML += '</div>';
      });
      
      bibliaModalTexto.innerHTML = conteudoHTML;
    })
    .catch(error => {
      console.error('Erro:', error);
      bibliaModalTexto.innerHTML = '<p style="text-align: center; color: #d32f2f;">Erro ao carregar. Tente novamente.</p>';
    });
}
```

#### 2. **API Bible (api.bible)**
- Requer registro gratuito em: https://scripture.api.bible/
- Obtenha uma chave API gratuita
- Suporta várias traduções incluindo português

---

## 📝 Mapeamento de Nomes dos Livros

Para converter os nomes em português para o formato da API:

```javascript
const livrosMap = {
  "Gênesis": "genesis",
  "Êxodo": "exodo",
  "Levítico": "levitico",
  "Números": "numeros",
  "Deuteronômio": "deuteronomio",
  "Josué": "josue",
  "Juízes": "juizes",
  "Rute": "rute",
  "1 Samuel": "1samuel",
  "2 Samuel": "2samuel",
  // ... adicione todos os livros
  "Apocalipse": "apocalipse"
};
```

---

## 🎨 Personalização do Card

### Alterar Cores:
No arquivo `style.css`, procure por `.biblia-card`:

```css
.biblia-card {
  background: linear-gradient(135deg, #B8956C 0%, #8B7355 100%);
  /* Altere para outras cores se desejar */
}
```

### Ajustar Tamanho:
```css
.biblia-card {
  max-width: 600px; /* Ajuste conforme necessário */
}
```

---

## 📂 Estrutura de Pastas Sugerida

```
d:\Pousada\
├── assets\
│   ├── biblia\           ← Crie esta pasta para os JSONs
│   │   ├── genesis.json
│   │   ├── exodo.json
│   │   └── ...
│   ├── photos\
│   └── logo.png
├── index.html
├── style.css
└── script.js
```

---

## 🔧 Testando a Integração

1. Abra o site: `d:\Pousada\index.html`
2. Role até a seção "BÍBLIA SAGRADA"
3. Selecione um livro no dropdown
4. Selecione um capítulo
5. Clique em "📖 Ler Capítulo"
6. O modal deve abrir com o texto

---

## ⚠️ Notas Importantes

- A versão atual usa **versículos de exemplo**
- Para textos reais, siga as instruções acima
- Certifique-se de respeitar os direitos autorais da tradução
- A Bíblia Ave Maria é de domínio público em algumas versões
- Verifique a licença antes de usar comercialmente

---

## 📚 Recursos Úteis

- **bibliaAveMariaJSON**: https://github.com/fidalgobr/bibliaAveMariaJSON
- **A Bíblia Digital**: https://www.abibliadigital.com.br/
- **API Bible**: https://scripture.api.bible/
- **Bíblia Online**: https://www.bibliaonline.com.br/

---

## 🆘 Suporte

Se precisar de ajuda para integrar a API real, me avise que posso ajustar o código conforme a estrutura de dados da API que você escolher usar!
