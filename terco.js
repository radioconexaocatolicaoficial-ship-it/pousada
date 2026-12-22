/* Terço digital — Pousada São José de Anchieta
   Orações, mistérios, voz guiada e músicas: portal Conexão Católica. */
(function () {
  'use strict';
  var DADOS = {"oracoes":{"sinal":{"id":"sinal","nome":"Sinal da Cruz","texto":"Pelo sinal da Santa Cruz, livrai-nos, Deus, nosso Senhor, dos nossos inimigos.\nEm nome do Pai, e do Filho e do Espírito Santo. Amém."},"paiNosso":{"id":"pai-nosso","nome":"Pai-Nosso","texto":"Pai nosso que estais nos céus, santificado seja o vosso nome; venha a nós o vosso reino; seja feita a vossa vontade, assim na terra como no céu.\nO pão nosso de cada dia nos dai hoje; perdoai-nos as nossas ofensas, assim como nós perdoamos a quem nos tem ofendido; e não nos deixeis cair em tentação, mas livrai-nos do mal. Amém."},"aveMaria":{"id":"ave-maria","nome":"Ave-Maria","texto":"Ave Maria, cheia de graça, o Senhor é convosco; bendita sois vós entre as mulheres, e bendito é o fruto do vosso ventre, Jesus.\nSanta Maria, Mãe de Deus, rogai por nós, pecadores, agora e na hora de nossa morte. Amém."},"gloria":{"id":"gloria","nome":"Glória","texto":"Glória ao Pai, ao Filho e ao Espírito Santo.\nComo era no princípio, agora e sempre. Amém."},"creio":{"id":"creio","nome":"Creio (Símbolo dos Apóstolos)","texto":"Creio em Deus Pai todo-poderoso, criador do céu e da terra; e em Jesus Cristo, seu único Filho, nosso Senhor, que foi concebido pelo poder do Espírito Santo; nasceu da Virgem Maria; padeceu sob Pôncio Pilatos, foi crucificado, morto e sepultado; desceu à mansão dos mortos; ressuscitou ao terceiro dia; subiu aos céus, está sentado à direita de Deus Pai todo-poderoso, donde há de vir a julgar os vivos e os mortos.\nCreio no Espírito Santo, na santa Igreja Católica, na comunhão dos santos, na remissão dos pecados, na ressurreição da carne, na vida eterna. Amém."},"fatima":{"id":"fatima","nome":"Ó meu Jesus","texto":"Ó meu Jesus, perdoai-nos, livrai-nos do fogo do inferno; levai as almas todas para o céu e socorrei principalmente as que mais precisarem."},"oferecimento":{"id":"oferecimento","nome":"Oferecimento do Terço","texto":"Divino Jesus, nós vos oferecemos este terço que vamos rezar, meditando nos mistérios da nossa redenção. Concedei-nos, por intercessão da Virgem Maria, Mãe de Deus e nossa Mãe, as virtudes que nos são necessárias para bem rezá-lo e a graça de ganharmos as indulgências desta santa devoção."},"agradecimento":{"id":"agradecimento","nome":"Agradecimento","texto":"Infinitas graças vos damos, soberana Rainha, pelos benefícios que todos os dias recebemos de vossas mãos liberais. Dignai-vos, agora e para sempre, tomar-nos debaixo do vosso poderoso amparo e, para mais vos obrigar, vos saudamos com uma Salve-Rainha."},"salveRainha":{"id":"salve-rainha","nome":"Salve-Rainha","texto":"Salve, Rainha, Mãe de misericórdia, vida, doçura e esperança nossa, salve! A vós bradamos, os degredados filhos de Eva. A vós suspiramos, gemendo e chorando neste vale de lágrimas. Eia, pois, advogada nossa, esses vossos olhos misericordiosos a nós volvei. E depois deste desterro, mostrai-nos Jesus, bendito fruto do vosso ventre. Ó clemente, ó piedosa, ó doce sempre Virgem Maria.\nV. Rogai por nós, santa Mãe de Deus.\nR. Para que sejamos dignos das promessas de Cristo. Amém."},"eternoPai":{"id":"eterno-pai","nome":"Eterno Pai","texto":"Eterno Pai, eu vos ofereço o Corpo e o Sangue, a Alma e a Divindade de vosso diletíssimo Filho, Nosso Senhor Jesus Cristo, em expiação dos nossos pecados e dos do mundo inteiro."},"dolorosaPaixao":{"id":"dolorosa-paixao","nome":"Pela sua dolorosa Paixão","texto":"Pela sua dolorosa Paixão, tende misericórdia de nós e do mundo inteiro."},"deusSanto":{"id":"deus-santo","nome":"Deus Santo","texto":"Deus Santo, Deus Forte, Deus Imortal, tende piedade de nós e do mundo inteiro."},"oSangue":{"id":"o-sangue","nome":"Ó Sangue e Água","texto":"Ó Sangue e Água que jorrastes do Coração de Jesus como fonte de misericórdia para nós, eu confio em vós!\nJesus, eu confio em vós!"}},"conjuntos":[{"id":"gozosos","nome":"Gozosos","dias":"segunda e sábado","diasDaSemana":[1,6],"misterios":[{"titulo":"A Anunciação do Anjo a Maria","ref":"Lc 1,26-38","meditacao":"Maria diz sim a Deus: “Faça-se em mim segundo a tua palavra”."},{"titulo":"A Visitação de Maria a Isabel","ref":"Lc 1,39-56","meditacao":"Maria leva Jesus à casa da prima e a serve com alegria."},{"titulo":"O Nascimento de Jesus em Belém","ref":"Lc 2,1-20","meditacao":"O Filho de Deus nasce pobre e é deitado numa manjedoura."},{"titulo":"A Apresentação de Jesus no Templo","ref":"Lc 2,22-38","meditacao":"Maria e José oferecem o Menino a Deus, como mandava a Lei."},{"titulo":"A Perda e o Encontro de Jesus no Templo","ref":"Lc 2,41-52","meditacao":"Jesus é encontrado entre os doutores, na casa do Pai."}]},{"id":"luminosos","nome":"Luminosos","dias":"quinta-feira","diasDaSemana":[4],"misterios":[{"titulo":"O Batismo de Jesus no Jordão","ref":"Mt 3,13-17","meditacao":"Do céu, o Pai proclama: “Este é o meu Filho amado”."},{"titulo":"Jesus se revela nas Bodas de Caná","ref":"Jo 2,1-12","meditacao":"Maria nos ensina: “Fazei tudo o que ele vos disser”."},{"titulo":"O Anúncio do Reino de Deus e o convite à conversão","ref":"Mc 1,14-15","meditacao":"“O Reino de Deus está próximo: convertei-vos e crede no Evangelho”."},{"titulo":"A Transfiguração de Jesus","ref":"Lc 9,28-36","meditacao":"No monte, a glória de Jesus brilha diante dos discípulos."},{"titulo":"A Instituição da Eucaristia","ref":"Mt 26,26-28","meditacao":"Jesus se dá a nós no pão e no vinho: “Isto é o meu corpo”."}]},{"id":"dolorosos","nome":"Dolorosos","dias":"terça e sexta","diasDaSemana":[2,5],"misterios":[{"titulo":"A Agonia de Jesus no Horto das Oliveiras","ref":"Lc 22,39-46","meditacao":"“Pai, não se faça a minha vontade, mas a tua”."},{"titulo":"A Flagelação de Jesus","ref":"Jo 19,1","meditacao":"Jesus é açoitado e suporta a dor por amor a nós."},{"titulo":"A Coroação de espinhos","ref":"Mt 27,27-31","meditacao":"Os soldados zombam de Jesus e o coroam de espinhos."},{"titulo":"Jesus carrega a cruz até o Calvário","ref":"Jo 19,17","meditacao":"Jesus leva a cruz e nos convida a segui-lo."},{"titulo":"A Crucifixão e morte de Jesus","ref":"Lc 23,33-46","meditacao":"“Pai, em tuas mãos entrego o meu espírito”."}]},{"id":"gloriosos","nome":"Gloriosos","dias":"quarta e domingo","diasDaSemana":[3,0],"misterios":[{"titulo":"A Ressurreição de Jesus","ref":"Mc 16,1-7","meditacao":"“Ele não está aqui: ressuscitou!”"},{"titulo":"A Ascensão de Jesus ao Céu","ref":"At 1,9-11","meditacao":"Jesus sobe ao Pai e promete voltar."},{"titulo":"A Vinda do Espírito Santo","ref":"At 2,1-4","meditacao":"O Espírito desce sobre Maria e os apóstolos reunidos."},{"titulo":"A Assunção de Maria ao Céu","ref":"Ap 12,1","meditacao":"Maria é levada ao céu em corpo e alma."},{"titulo":"A Coroação de Maria, Rainha do céu e da terra","ref":"Ap 12,1","meditacao":"Maria, nossa Mãe, reina com o seu Filho."}]}],"voz":{"oracoes":{"ave-maria":{"inteira":["/terco/voz/ave-maria-1.mp3","/terco/voz/ave-maria-2.mp3","/terco/voz/ave-maria-3.mp3","/terco/voz/ave-maria-4.mp3"],"puxa":["/terco/voz/ave-maria-1-puxa.mp3","/terco/voz/ave-maria-2-puxa.mp3","/terco/voz/ave-maria-3-puxa.mp3","/terco/voz/ave-maria-4-puxa.mp3"]},"pai-nosso":{"inteira":["/terco/voz/pai-nosso-1.mp3"],"puxa":["/terco/voz/pai-nosso-1-puxa.mp3"]},"sinal":{"inteira":["/terco/voz/sinal-1.mp3"]},"gloria":{"inteira":["/terco/voz/gloria-1.mp3"],"puxa":["/terco/voz/gloria-1-puxa.mp3"]},"creio":{"inteira":["/terco/voz/creio-1.mp3"]},"fatima":{"inteira":["/terco/voz/fatima-1.mp3"]},"oferecimento":{"inteira":["/terco/voz/oferecimento-1.mp3"]},"agradecimento":{"inteira":["/terco/voz/agradecimento-1.mp3"]},"salve-rainha":{"inteira":["/terco/voz/salve-rainha-1.mp3"]},"eterno-pai":{"inteira":["/terco/voz/eterno-pai-1.mp3"]},"dolorosa-paixao":{"inteira":["/terco/voz/dolorosa-paixao-1.mp3"],"puxa":["/terco/voz/dolorosa-paixao-1-puxa.mp3"]},"deus-santo":{"inteira":["/terco/voz/deus-santo-1.mp3"]},"o-sangue":{"inteira":["/terco/voz/o-sangue-1.mp3"]},"misterio-gozosos-1":{"inteira":["/terco/voz/misterio-gozosos-1.mp3"]},"misterio-gozosos-2":{"inteira":["/terco/voz/misterio-gozosos-2.mp3"]},"misterio-gozosos-3":{"inteira":["/terco/voz/misterio-gozosos-3.mp3"]},"misterio-gozosos-4":{"inteira":["/terco/voz/misterio-gozosos-4.mp3"]},"misterio-gozosos-5":{"inteira":["/terco/voz/misterio-gozosos-5.mp3"]},"misterio-luminosos-1":{"inteira":["/terco/voz/misterio-luminosos-1.mp3"]},"misterio-luminosos-2":{"inteira":["/terco/voz/misterio-luminosos-2.mp3"]},"misterio-luminosos-3":{"inteira":["/terco/voz/misterio-luminosos-3.mp3"]},"misterio-luminosos-4":{"inteira":["/terco/voz/misterio-luminosos-4.mp3"]},"misterio-luminosos-5":{"inteira":["/terco/voz/misterio-luminosos-5.mp3"]},"misterio-dolorosos-1":{"inteira":["/terco/voz/misterio-dolorosos-1.mp3"]},"misterio-dolorosos-2":{"inteira":["/terco/voz/misterio-dolorosos-2.mp3"]},"misterio-dolorosos-3":{"inteira":["/terco/voz/misterio-dolorosos-3.mp3"]},"misterio-dolorosos-4":{"inteira":["/terco/voz/misterio-dolorosos-4.mp3"]},"misterio-dolorosos-5":{"inteira":["/terco/voz/misterio-dolorosos-5.mp3"]},"misterio-gloriosos-1":{"inteira":["/terco/voz/misterio-gloriosos-1.mp3"]},"misterio-gloriosos-2":{"inteira":["/terco/voz/misterio-gloriosos-2.mp3"]},"misterio-gloriosos-3":{"inteira":["/terco/voz/misterio-gloriosos-3.mp3"]},"misterio-gloriosos-4":{"inteira":["/terco/voz/misterio-gloriosos-4.mp3"]},"misterio-gloriosos-5":{"inteira":["/terco/voz/misterio-gloriosos-5.mp3"]}}}};
  var ORIGEM = 'https://conexaocatolica.com';
  var O = DADOS.oracoes, CONJ = DADOS.conjuntos;
  var FRASES = {
    gozosos: 'Com Maria, contemplamos a alegria da Encarnação.',
    luminosos: 'Com Maria, contemplamos Jesus, luz do mundo.',
    dolorosos: 'Com Maria, ficamos aos pés da Cruz.',
    gloriosos: 'Com Maria, contemplamos a vitória da Ressurreição.',
    misericordia: 'Pela sua dolorosa Paixão, tende misericórdia de nós e do mundo inteiro.'
  };
  var MUSICAS = [
    { arquivo: '/terco/trilhas/ave-maria-gounod-violoncelo.mp3', titulo: 'Ave Maria', detalhe: 'Bach e Gounod · violoncelo' },
    { arquivo: '/terco/trilhas/ave-maria-bruckner-coral.mp3', titulo: 'Ave Maria', detalhe: 'Anton Bruckner · coral' },
    { arquivo: '/terco/trilhas/ave-maris-stella-orgao.mp3', titulo: 'Ave Maris Stella', detalhe: 'Jean-François Dandrieu · órgão' },
    { arquivo: '/terco/trilhas/ave-maria-parsons-coral.mp3', titulo: 'Ave Maria', detalhe: 'Robert Parsons · coral' },
    { arquivo: '/terco/trilhas/ave-maria-schubert.mp3', titulo: 'Ave Maria', detalhe: 'Franz Schubert' }
  ];
  var RESPONSORIAS = { 'ave-maria': 1, 'pai-nosso': 1, 'gloria': 1, 'dolorosa-paixao': 1 };
  var NUM = ['Primeiro', 'Segundo', 'Terceiro', 'Quarto', 'Quinto'];
  var LS = { stats: 'sja-terco-stats', intencao: 'sja-terco-intencao', ritmo: 'sja-terco-ritmo', dupla: 'sja-terco-dupla', vol: 'sja-terco-vol' };

  var $ = function (s) { return document.querySelector(s); };
  var $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  function ler(k, p) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? p : v; } catch (e) { return p; } }
  function gravar(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }

  /* ---------- Sequência das orações (igual ao app original) ---------- */
  function passo(o, conta, extra) { var p = { conta: conta, id: o.id, nome: o.nome, texto: o.texto }; for (var k in extra) p[k] = extra[k]; return p; }
  function contaGrande(i) { return i === 0 ? 'g2' : 'gl' + (i - 1); }
  function santoTerco(c) {
    var a = [passo(O.sinal, 'cruz', { nota: 'Início' }), passo(O.oferecimento, 'cruz', { nota: 'Início' }), passo(O.creio, 'cruz', { nota: 'Na cruz' }),
      passo(O.paiNosso, 'g1', { nota: 'Conta grande' })];
    ['pela fé', 'pela esperança', 'pela caridade'].forEach(function (t, i) { a.push(passo(O.aveMaria, 'p' + (i + 1), { nota: 'Ave-Maria ' + (i + 1) + ' de 3, ' + t })); });
    a.push(passo(O.gloria, 'g2', { nota: 'Antes do primeiro mistério' }));
    c.misterios.forEach(function (m, i) {
      a.push({ conta: contaGrande(i), id: 'misterio-' + c.id + '-' + (i + 1), nome: NUM[i] + ' mistério ' + c.nome.toLowerCase().replace(/s$/, '') + ': ' + m.titulo,
        texto: m.meditacao + '\n(' + m.ref + ')', nota: 'Mistérios ' + c.nome, misterio: i });
      a.push(passo(O.paiNosso, contaGrande(i), { nota: (i + 1) + 'º mistério', misterio: i }));
      for (var k = 0; k < 10; k++) a.push(passo(O.aveMaria, 'd' + i + '-' + k, { nota: (i + 1) + 'º mistério · Ave-Maria ' + (k + 1) + ' de 10', misterio: i }));
      a.push(passo(O.gloria, 'd' + i + '-9', { nota: (i + 1) + 'º mistério', misterio: i }));
      a.push(passo(O.fatima, 'd' + i + '-9', { nota: (i + 1) + 'º mistério', misterio: i }));
    });
    a.push(passo(O.agradecimento, 'medalha', { nota: 'Final' }), passo(O.salveRainha, 'medalha', { nota: 'Final' }), passo(O.sinal, 'cruz', { nota: 'Final' }));
    return a;
  }
  function misericordia() {
    var a = [passo(O.sinal, 'cruz', { nota: 'Início' }), passo(O.paiNosso, 'g1', { nota: 'Início' }), passo(O.aveMaria, 'p1', { nota: 'Início' }), passo(O.creio, 'p2', { nota: 'Início' })];
    for (var i = 0; i < 5; i++) {
      a.push(passo(O.eternoPai, contaGrande(i), { nota: (i + 1) + 'ª dezena · conta grande', misterio: i }));
      for (var k = 0; k < 10; k++) a.push(passo(O.dolorosaPaixao, 'd' + i + '-' + k, { nota: (i + 1) + 'ª dezena · ' + (k + 1) + ' de 10', misterio: i }));
    }
    [1, 2, 3].forEach(function (n) { a.push(passo(O.deusSanto, 'medalha', { nota: 'Final · ' + n + ' de 3' })); });
    a.push(passo(O.oSangue, 'medalha', { nota: 'Final' }), passo(O.sinal, 'cruz', { nota: 'Final' }));
    return a;
  }

  /* ---------- Estado ---------- */
  var hojeDia = new Date().getDay();
  var conjHoje = CONJ.find(function (c) { return c.diasDaSemana.indexOf(hojeDia) > -1; }) || CONJ[0];
  var st = { tipo: 'terco', conjunto: conjHoje.id, modo: 'guiado', i: 0, tocando: false, dupla: ler(LS.dupla, false), ritmo: ler(LS.ritmo, 1), concluido: false };
  var seq = [];
  (function () {
    var p = new URLSearchParams(location.search);
    if (p.get('tipo') === 'misericordia') st.tipo = 'misericordia';
    var c = p.get('misterios'); if (c && CONJ.some(function (x) { return x.id === c; })) st.conjunto = c;
  })();
  var voz = new Audio(); voz.preload = 'auto';
  var esperaTimer = null, aveVariante = 0;

  function conjunto() { return CONJ.find(function (c) { return c.id === st.conjunto; }); }
  function montarSequencia() { seq = st.tipo === 'misericordia' ? misericordia() : santoTerco(conjunto()); }

  /* ---------- Desenho do terço ---------- */
  var POS = {};
  function geometria() {
    var cx = 150, cy = 150, r = 122, ids = [];
    for (var i = 0; i < 5; i++) { for (var k = 0; k < 10; k++) ids.push('d' + i + '-' + k); if (i < 4) ids.push('gl' + i); }
    var total = ids.length + 1; // +1 para a medalha
    POS.medalha = { x: cx, y: cy + r, r: 9 };
    ids.forEach(function (id, n) {
      var ang = Math.PI / 2 + (n + 1) * (2 * Math.PI / total);
      POS[id] = { x: cx + r * Math.cos(ang), y: cy + r * Math.sin(ang), r: id.indexOf('gl') === 0 ? 8.5 : 6 };
    });
    var y0 = cy + r;
    POS.g2 = { x: cx, y: y0 + 30, r: 8.5 };
    POS.p3 = { x: cx, y: y0 + 54, r: 6 }; POS.p2 = { x: cx, y: y0 + 72, r: 6 }; POS.p1 = { x: cx, y: y0 + 90, r: 6 };
    POS.g1 = { x: cx, y: y0 + 114, r: 8.5 };
    POS.cruz = { x: cx, y: y0 + 160 };
  }
  function desenhar() {
    var ns = 'http://www.w3.org/2000/svg', g = $('#tgContas'), fio = $('#tgFio');
    fio.innerHTML = '';
    var c = document.createElementNS(ns, 'circle');
    c.setAttribute('cx', 150); c.setAttribute('cy', 150); c.setAttribute('r', 122);
    c.setAttribute('fill', 'none'); c.setAttribute('stroke', 'rgba(255,255,255,.25)'); c.setAttribute('stroke-width', '1.2');
    fio.appendChild(c);
    var l = document.createElementNS(ns, 'line');
    l.setAttribute('x1', 150); l.setAttribute('y1', 272); l.setAttribute('x2', 150); l.setAttribute('y2', POS.cruz.y - 20);
    l.setAttribute('stroke', 'rgba(255,255,255,.25)'); l.setAttribute('stroke-width', '1.2');
    fio.appendChild(l);
    g.innerHTML = '';
    Object.keys(POS).forEach(function (id) {
      var p = POS[id], n;
      if (id === 'cruz') {
        n = document.createElementNS(ns, 'g');
        n.setAttribute('class', 'conta-cruz');
        n.innerHTML = '<rect x="' + (p.x - 5) + '" y="' + (p.y - 22) + '" width="10" height="46" rx="2" fill="#c9a25c" stroke="#7a5a22"/><rect x="' + (p.x - 17) + '" y="' + (p.y - 10) + '" width="34" height="10" rx="2" fill="#c9a25c" stroke="#7a5a22"/>';
      } else {
        n = document.createElementNS(ns, 'circle');
        n.setAttribute('cx', p.x.toFixed(1)); n.setAttribute('cy', p.y.toFixed(1)); n.setAttribute('r', p.r);
        n.setAttribute('class', 'conta');
      }
      n.setAttribute('data-conta', id);
      n.style.cursor = 'pointer';
      n.addEventListener('click', function () { var idx = seq.findIndex(function (s) { return s.conta === id; }); if (idx > -1) irPara(idx, st.tocando); });
      g.appendChild(n);
    });
  }
  function pintar() {
    var feitas = {};
    for (var k = 0; k < st.i; k++) feitas[seq[k].conta] = true;
    var atual = seq[st.i] ? seq[st.i].conta : null;
    $$('#tgContas [data-conta]').forEach(function (n) {
      var id = n.getAttribute('data-conta');
      if (n.tagName === 'circle') n.setAttribute('class', 'conta' + (id === atual ? ' atual' : feitas[id] ? ' feita' : ''));
      else n.style.filter = id === atual ? 'drop-shadow(0 0 6px rgba(227,196,141,.95))' : '';
    });
  }

  /* ---------- Tela ---------- */
  function textoDupla(s) {
    var t = s.texto, corte;
    if (!st.dupla || !RESPONSORIAS[s.id]) return null;
    if (s.id === 'dolorosa-paixao') corte = t.indexOf(', ') + 2; else corte = t.indexOf('\n') + 1;
    if (corte < 2) return null;
    return [t.slice(0, corte).trim(), t.slice(corte).trim()];
  }
  function mostrar() {
    var s = seq[st.i], n = seq.length;
    $('#tgNota').textContent = s.nota;
    $('#tgPasso').textContent = (st.i + 1) + ' de ' + n;
    $('#tgNome').textContent = s.nome;
    var box = $('#tgTexto'), d = textoDupla(s);
    box.textContent = '';
    if (d) { box.appendChild(document.createTextNode(d[0])); var r = document.createElement('span'); r.className = 'resposta'; r.textContent = d[1]; box.appendChild(r); }
    else box.textContent = s.texto;
    var pct = Math.round((st.i + 1) / n * 100);
    $('#tgPct').textContent = pct + '%';
    $('#tgBarra').style.width = pct + '%';
    $('#tgAnterior').disabled = st.i === 0;
    $('#tgProxima').disabled = st.i >= n - 1 && st.concluido;
    $('#tgFim').hidden = !st.concluido;
    $$('#tgDezenas button').forEach(function (b, i) {
      var ult = -1; seq.forEach(function (x, j) { if (x.misterio === i) ult = j; });
      b.classList.toggle('atual', s.misterio === i);
      b.classList.toggle('feita', ult > -1 && ult < st.i);
    });
    botaoPrincipal();
    pintar();
  }
  function botaoPrincipal() {
    var b = $('#tgPrincipal');
    if (st.modo === 'manual') b.textContent = st.i >= seq.length - 1 ? 'Concluir o terço' : 'Próxima conta';
    else b.textContent = st.tocando ? 'Pausar' : (st.i > 0 ? 'Continuar guiado' : 'Rezar guiado');
  }
  function cabecalho() {
    var c = conjunto();
    $('#tTitulo').textContent = st.tipo === 'misericordia' ? 'Terço da Misericórdia' : 'Mistérios ' + c.nome;
    $('#tFrase').textContent = FRASES[st.tipo === 'misericordia' ? 'misericordia' : c.id];
    $('#tgConjuntos').hidden = st.tipo === 'misericordia';
    $$('#tgConjuntos button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.conj === st.conjunto)); });
    $$('.tg-tipo button').forEach(function (b) { b.setAttribute('aria-selected', String(b.dataset.tipo === st.tipo)); });
    var ol = $('#tgDezenas'); ol.innerHTML = '';
    for (var i = 0; i < 5; i++) {
      var li = document.createElement('li'), bt = document.createElement('button'), sp = document.createElement('span');
      bt.type = 'button'; sp.textContent = String(i + 1); bt.appendChild(sp);
      bt.appendChild(document.createTextNode(st.tipo === 'misericordia' ? (i + 1) + 'ª dezena' : c.misterios[i].titulo));
      (function (m) { bt.addEventListener('click', function () { var idx = seq.findIndex(function (x) { return x.misterio === m; }); irPara(idx, st.tocando); }); })(i);
      li.appendChild(bt); ol.appendChild(li);
    }
  }
  function montarConjuntos() {
    var box = $('#tgConjuntos');
    CONJ.forEach(function (c) {
      var b = document.createElement('button'), t = document.createElement('b'), s = document.createElement('small');
      b.type = 'button'; b.dataset.conj = c.id; t.textContent = c.nome; s.textContent = c.id === conjHoje.id ? 'hoje' : c.dias;
      b.appendChild(t); b.appendChild(s);
      b.addEventListener('click', function () { parar(); st.conjunto = c.id; st.tipo = 'terco'; reiniciar(); });
      box.appendChild(b);
    });
  }
  function reiniciar() { st.i = 0; st.concluido = false; montarSequencia(); cabecalho(); mostrar(); }

  /* ---------- Navegação ---------- */
  function irPara(i, continuarTocando) {
    clearTimeout(esperaTimer); voz.pause();
    st.i = Math.max(0, Math.min(seq.length - 1, i));
    st.concluido = false;
    mostrar();
    if (continuarTocando) falar();
  }
  function avancar() {
    if (st.i >= seq.length - 1) { concluir(); return; }
    st.i++; mostrar();
    if (st.tocando) falar();
  }
  function concluir() {
    parar();
    if (st.concluido) return;
    st.concluido = true;
    var s = ler(LS.stats, { total: 0, dias: [] }), hoje = new Date().toISOString().slice(0, 10);
    s.total++; if (s.dias.indexOf(hoje) < 0) s.dias.push(hoje); s.dias = s.dias.slice(-400);
    gravar(LS.stats, s); stats(); mostrar();
  }
  function stats() {
    var s = ler(LS.stats, { total: 0, dias: [] }), seguidos = 0, d = new Date();
    var set = {}; s.dias.forEach(function (x) { set[x] = 1; });
    while (set[d.toISOString().slice(0, 10)]) { seguidos++; d.setDate(d.getDate() - 1); }
    var p = $('#tgStats'); p.textContent = '';
    var b = document.createElement('b'); b.textContent = s.total; p.appendChild(b);
    p.appendChild(document.createTextNode(' ' + (s.total === 1 ? 'terço rezado' : 'terços rezados')));
    if (seguidos > 0) { p.appendChild(document.createTextNode(' · ')); var b2 = document.createElement('b'); b2.textContent = seguidos; p.appendChild(b2); p.appendChild(document.createTextNode(seguidos === 1 ? ' dia' : ' dias seguidos')); }
  }

  /* ---------- Voz guiada ---------- */
  var indice = null;
  function arquivoVoz(s, puxa) {
    if (!indice) return null;
    var o = indice.oracoes[s.id];
    if (!o) return null;
    var lista = puxa && o.puxa ? o.puxa : o.inteira;
    var arq = s.id === 'ave-maria' ? lista[(aveVariante++) % lista.length] : lista[0];
    return ORIGEM + arq;
  }
  function falar() {
    clearTimeout(esperaTimer);
    var s = seq[st.i], puxa = st.dupla && RESPONSORIAS[s.id];
    var src = arquivoVoz(s, puxa);
    abaixarMusica(true);
    if (!src) { esperaTimer = setTimeout(depoisDaVoz, Math.max(2500, s.texto.length * 55) / st.ritmo); return; }
    voz.src = src; voz.playbackRate = st.ritmo; voz.preservesPitch = true;
    voz.play().catch(function () { esperaTimer = setTimeout(depoisDaVoz, 3000); });
  }
  function depoisDaVoz() {
    if (!st.tocando) return;
    var s = seq[st.i];
    var pausa = 650 / st.ritmo;
    if (st.dupla && RESPONSORIAS[s.id]) pausa = Math.max(2600, (voz.duration || 3) * 1000 * 1.05) / st.ritmo; // tempo para você responder
    abaixarMusica(false);
    esperaTimer = setTimeout(function () { if (st.tocando) avancar(); }, pausa);
  }
  voz.addEventListener('ended', depoisDaVoz);
  function tocar() { st.tocando = true; if (st.concluido) reiniciar(); botaoPrincipal(); falar(); }
  function parar() { st.tocando = false; clearTimeout(esperaTimer); voz.pause(); abaixarMusica(false); botaoPrincipal(); }

  /* ---------- Música para meditar ---------- */
  var musica = new Audio(); musica.preload = 'none';
  var mus = { tipo: 'silencio', faixa: 0, tocando: false, vol: ler(LS.vol, 0.8), abaixada: false };
  var capela = null;
  function volumeAtual() { return mus.vol * (mus.abaixada && $('#tmAbaixar').checked ? 0.3 : 1); }
  function aplicarVolume() { musica.volume = volumeAtual(); if (capela) capela.volume(volumeAtual()); }
  function abaixarMusica(sim) { mus.abaixada = sim; aplicarVolume(); }
  function infoMusica() {
    var nome = $('#tmNome'), det = $('#tmDetalhe');
    $('#tmProx').hidden = mus.tipo !== 'marianas';
    if (mus.tipo === 'silencio') { nome.textContent = 'Em silêncio'; det.textContent = 'Escolha uma música para meditar'; }
    else if (mus.tipo === 'marianas') { var f = MUSICAS[mus.faixa]; nome.textContent = f.titulo; det.textContent = f.detalhe; }
    else { nome.textContent = 'Trilha da capela'; det.textContent = 'Acordes suaves, como numa capela em oração'; }
    var play = $('#tmPlay');
    play.innerHTML = mus.tocando ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg>' : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
    play.setAttribute('aria-label', mus.tocando ? 'Pausar música' : 'Tocar música');
  }
  function pararMusica() { musica.pause(); if (capela) capela.parar(); mus.tocando = false; infoMusica(); }
  function tocarMusica() {
    if (mus.tipo === 'silencio') { mus.tipo = 'marianas'; marcarMusica(); }
    if (mus.tipo === 'marianas') {
      if (capela) capela.parar();
      var url = ORIGEM + MUSICAS[mus.faixa].arquivo;
      if (musica.src !== url) musica.src = url;
      aplicarVolume();
      musica.play().catch(function () {});
    } else {
      musica.pause();
      if (!capela) capela = criarCapela();
      capela.tocar(); aplicarVolume();
    }
    mus.tocando = true; infoMusica();
  }
  function marcarMusica() { $$('.tm .seg button').forEach(function (b) { b.setAttribute('aria-selected', String(b.dataset.musica === mus.tipo)); }); }
  musica.addEventListener('ended', function () { mus.faixa = (mus.faixa + 1) % MUSICAS.length; if (mus.tocando) tocarMusica(); else infoMusica(); });

  /* Trilha da capela: acordes gerados no próprio navegador */
  function criarCapela() {
    var Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return { tocar: function () {}, parar: function () {}, volume: function () {} };
    var ctx = new Ctx(), saida = ctx.createGain(), timer = null, ligada = false, passoC = 0;
    saida.gain.value = 0; saida.connect(ctx.destination);
    var reverb = ctx.createConvolver(), len = ctx.sampleRate * 3, buf = ctx.createBuffer(2, len, ctx.sampleRate);
    for (var ch = 0; ch < 2; ch++) { var d = buf.getChannelData(ch); for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.5); }
    reverb.buffer = buf; var molhado = ctx.createGain(); molhado.gain.value = 0.55; reverb.connect(molhado).connect(saida);
    var seco = ctx.createGain(); seco.gain.value = 0.6; seco.connect(saida);
    var ACORDES = [[50, 57, 62, 66], [55, 59, 62, 67], [52, 59, 64, 67], [57, 61, 64, 69], [50, 57, 62, 69], [47, 54, 59, 62]];
    var hz = function (m) { return 440 * Math.pow(2, (m - 69) / 12); };
    var alvo = 0.8;
    function acorde() {
      if (!ligada) return;
      var t = ctx.currentTime, dur = 9, notas = ACORDES[passoC++ % ACORDES.length];
      notas.forEach(function (m, k) {
        [['sine', 0, 0.06], ['triangle', 4, 0.025]].forEach(function (o) {
          var osc = ctx.createOscillator(), g = ctx.createGain();
          osc.type = o[0]; osc.frequency.value = hz(m); osc.detune.value = o[1];
          g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(o[2], t + 2.8); g.gain.setValueAtTime(o[2], t + dur - 3); g.gain.linearRampToValueAtTime(0, t + dur + 1.5);
          osc.connect(g); g.connect(seco); g.connect(reverb); osc.start(t + k * 0.05); osc.stop(t + dur + 2);
        });
      });
      var harpa = ctx.createOscillator(), hg = ctx.createGain();
      harpa.type = 'sine'; harpa.frequency.value = hz(notas[(passoC) % notas.length] + 12);
      hg.gain.setValueAtTime(0, t + 1); hg.gain.linearRampToValueAtTime(0.08, t + 1.02); hg.gain.exponentialRampToValueAtTime(0.0001, t + 4.6);
      harpa.connect(hg); hg.connect(reverb); hg.connect(seco); harpa.start(t + 1); harpa.stop(t + 5);
      timer = setTimeout(acorde, (dur - 2) * 1000);
    }
    return {
      tocar: function () { if (ctx.state === 'suspended') ctx.resume(); if (ligada) return; ligada = true; var t = ctx.currentTime; saida.gain.cancelScheduledValues(t); saida.gain.setValueAtTime(saida.gain.value, t); saida.gain.linearRampToValueAtTime(alvo, t + 2); acorde(); },
      parar: function () { ligada = false; clearTimeout(timer); var t = ctx.currentTime; saida.gain.cancelScheduledValues(t); saida.gain.setValueAtTime(saida.gain.value, t); saida.gain.linearRampToValueAtTime(0, t + 1.5); },
      volume: function (v) { alvo = v; if (!ligada) return; var t = ctx.currentTime; saida.gain.cancelScheduledValues(t); saida.gain.setValueAtTime(saida.gain.value, t); saida.gain.linearRampToValueAtTime(v, t + 0.6); }
    };
  }

  /* ---------- Modo foco ---------- */
  function foco(ligar) {
    document.body.classList.toggle('foco', ligar);
    $('#tgFoco').setAttribute('aria-pressed', String(ligar));
    $('#tgFoco').textContent = ligar ? 'Sair do modo foco' : 'Modo foco (tela cheia)';
    try {
      if (ligar && document.documentElement.requestFullscreen && !document.fullscreenElement) document.documentElement.requestFullscreen().catch(function () {});
      if (!ligar && document.fullscreenElement) document.exitFullscreen().catch(function () {});
    } catch (e) {}
    if (ligar) { var sair = $('#tgFoco'); document.querySelector('.tg-lado').appendChild(sair); }
  }
  document.addEventListener('fullscreenchange', function () { if (!document.fullscreenElement && document.body.classList.contains('foco')) foco(false); });

  /* ---------- Ligações ---------- */
  function dupla() {
    var b = $('#tgDupla');
    b.setAttribute('aria-pressed', String(st.dupla));
    $('#tgDuplaTit').textContent = st.dupla ? 'Rezando em dupla' : 'Rezar em dupla';
    $('#tgDuplaTxt').textContent = st.dupla
      ? (st.tocando ? 'A voz puxa a 1ª parte e faz silêncio. Responda em voz alta a parte marcada “Sua vez”.' : 'Ligado. Agora aperte Rezar guiado: a voz puxa e você responde.')
      : 'Como na igreja: a voz puxa a 1ª parte da Ave-Maria, do Pai-Nosso e do Glória, e você responde a 2ª em voz alta.';
  }
  function iniciar() {
    geometria(); desenhar(); montarConjuntos(); montarSequencia(); cabecalho(); mostrar(); stats(); dupla(); infoMusica();
    $('#tgRitmo').value = st.ritmo;
    $('#tmVolume').value = mus.vol;
    $('#tgIntencao').value = ler(LS.intencao, '');

    $$('.tg-tipo button').forEach(function (b) { b.addEventListener('click', function () { parar(); st.tipo = b.dataset.tipo; reiniciar(); }); });
    $$('.tg-modos button').forEach(function (b) { b.addEventListener('click', function () {
      st.modo = b.dataset.modo; if (st.modo === 'manual') parar();
      $$('.tg-modos button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); botaoPrincipal();
    }); });
    $('#tgPrincipal').addEventListener('click', function () {
      if (st.modo === 'manual') { avancar(); return; }
      if (st.tocando) parar(); else tocar();
      dupla();
    });
    $('#tgAnterior').addEventListener('click', function () { irPara(st.i - 1, st.tocando); });
    $('#tgProxima').addEventListener('click', function () { if (st.i >= seq.length - 1) concluir(); else irPara(st.i + 1, st.tocando); });
    $('#tgDupla').addEventListener('click', function () { st.dupla = !st.dupla; gravar(LS.dupla, st.dupla); dupla(); mostrar(); });
    $('#tgRitmo').addEventListener('input', function () { st.ritmo = +this.value; voz.playbackRate = st.ritmo; gravar(LS.ritmo, st.ritmo); });
    $('#tgFoco').addEventListener('click', function () { foco(!document.body.classList.contains('foco')); });
    $('#tgIntencao').addEventListener('input', function () { gravar(LS.intencao, this.value); });

    $$('.tm .seg button').forEach(function (b) { b.addEventListener('click', function () {
      var era = mus.tocando; pararMusica(); mus.tipo = b.dataset.musica; marcarMusica();
      if (mus.tipo !== 'silencio' && era) tocarMusica(); else infoMusica();
    }); });
    $('#tmPlay').addEventListener('click', function () { if (mus.tocando) pararMusica(); else tocarMusica(); });
    $('#tmProx').addEventListener('click', function () { mus.faixa = (mus.faixa + 1) % MUSICAS.length; if (mus.tocando) tocarMusica(); else infoMusica(); });
    $('#tmVolume').addEventListener('input', function () { mus.vol = +this.value; gravar(LS.vol, mus.vol); aplicarVolume(); });
    $('#tmAbaixar').addEventListener('change', aplicarVolume);
    document.addEventListener('keydown', function (e) {
      if (/INPUT|TEXTAREA/.test(document.activeElement.tagName)) return;
      if (e.key === 'ArrowRight') $('#tgProxima').click();
      if (e.key === 'ArrowLeft') $('#tgAnterior').click();
    });

    indice = DADOS.voz;
  }
  iniciar();
})();
