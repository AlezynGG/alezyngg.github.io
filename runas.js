/* Páginas de runas do alezyn.gg. Os números vêm de api.alezyn.com.br; nomes e imagens, do Data Dragon da Riot. */
'use strict';
{
  const API = 'https://api.alezyn.com.br/v1/conta/runas', DD = 'https://ddragon.leagueoflegends.com/cdn/';
  const en = document.documentElement.lang === 'en', lingua = en ? 'en_US' : 'pt_BR';
  const T = en ? {
    lanes: { '': 'All', TOP: 'Top', JUNGLE: 'Jungle', MIDDLE: 'Mid', BOTTOM: 'Bot', UTILITY: 'Support', ARAM: 'ARAM' },
    titulos: { 'Mais usada': 'Most used', 'Segunda mais usada': 'Second most used', 'Maior chance de vitória': 'Best win chance', 'Mais usada e maior chance de vitória': 'Most used and best win chance', 'Segunda opção': 'Second option', 'A mais usada desse campeão': 'Most used by this champion', 'De campeões parecidos nessa lane': 'From similar champions in this lane' },
    elo: 'From players ranked Emerald or higher on the Brazilian server.', eloa: 'ARAM matches on the Brazilian server.', num: { vence: 'Win rate', lugar: 'Place in role', escolha: 'Pick rate', ban: 'Ban rate', jogos: 'Games analyzed' }, de: ([a, b]) => '#' + a + ' of ' + b,
    vence: 'win rate', chance: 'win chance', jogos: ' games', jogo: ' game', escolha: ' pick rate', usada: 'Used in ', dos: ' of matches, ', part: ' matches on patch ', feitas: 'Updated ',
    nada: 'No champion matches this search.', entre: 'Log in to see the rune pages.', entrar: 'Log in', fechada: 'This page is not open yet.', inicio: 'Back to the home page',
    preparando: 'The numbers are being prepared. Trying again in a few seconds.', fora: 'The server did not answer. Try again in a moment.', denovo: 'Try again', sem_dados: 'I have no matches for this champion here yet.',
    feiticos: 'Summoner spells', usados: 'Used in ', hab: 'Skill order', itens: 'Items', comeco: 'Starting item', nucleo: 'First three, in order', bota: 'Boots', depois: n => n + 'th item', mais: 'Most built', venc: 'Win most', ordemn: 'Based on ',
    bons: 'Best matchups', ruins: 'Toughest matchups', poucos: 'Few matches: take it as a hint.', palpite: 'Few people play this champion here, so this is an estimate.', sug: { lanes: 'Suggestion: what this champion does in other lanes.', rift: 'Suggestion: what this champion does on the Rift.', geral: 'General suggestion: no games for this champion yet.' },
    rune: n => n + ' runes', contra: ' against ', favor: 'in your favor', difícil: 'tough matchup', igual: 'even matchup', entreeles: ' games between them', nenhumentre: 'No games between them yet', fragmentos: 'Shards', comecar: 'Start: ', aprimora: 'Level',
    frag: { 5001: 'Scaling health', 5005: 'Attack speed', 5007: 'Ability haste', 5008: 'Adaptive force', 5010: 'Move speed', 5011: 'Health', 5013: 'Tenacity' },
  } : {
    lanes: { '': 'Todas', TOP: 'Topo', JUNGLE: 'Selva', MIDDLE: 'Meio', BOTTOM: 'Atirador', UTILITY: 'Suporte', ARAM: 'ARAM' }, titulos: {},
    elo: 'De jogadores Esmeralda ou acima, no servidor brasileiro.', eloa: 'Partidas de ARAM no servidor brasileiro.', num: { vence: 'Vitória', lugar: 'Posição na rota', escolha: 'Escolha', ban: 'Banimento', jogos: 'Jogos analisados' }, de: ([a, b]) => a + 'º de ' + b,
    vence: 'de vitória', chance: 'chance de vitória', jogos: ' jogos', jogo: ' jogo', escolha: ' de escolha', usada: 'Usada em ', dos: ' das partidas, ', part: ' partidas no patch ', feitas: 'Atualizado em ',
    nada: 'Nenhum campeão com essa busca.', entre: 'Entre na sua conta para ver as páginas de runas.', entrar: 'Entrar', fechada: 'Esta página ainda não abriu.', inicio: 'Voltar ao início',
    preparando: 'Os números estão sendo preparados. Tento de novo em alguns segundos.', fora: 'O servidor não respondeu. Tente de novo daqui a pouco.', denovo: 'Tentar de novo', sem_dados: 'Ainda não tenho partidas desse campeão aqui.',
    feiticos: 'Feitiços', usados: 'Usados em ', hab: 'Ordem das habilidades', itens: 'Itens', comeco: 'Item inicial', nucleo: 'Os três primeiros, em ordem', bota: 'Bota', depois: n => n + 'º item', mais: 'Mais feitos', venc: 'Mais vencem', ordemn: 'Com base em ',
    bons: 'Vai bem contra', ruins: 'Sofre contra', poucos: 'Poucas partidas: use como pista.', palpite: 'Pouca gente joga esse campeão aqui, então isto é uma estimativa.', sug: { lanes: 'Sugestão: é o que ele faz nas outras rotas.', rift: 'Sugestão: é o que ele faz no Rift.', geral: 'Sugestão geral: ainda não tenho jogos dele.' },
    rune: n => 'Runas de ' + n, contra: ' contra ', favor: 'a seu favor', difícil: 'confronto difícil', igual: 'confronto equilibrado', entreeles: ' jogos entre eles', nenhumentre: 'Ainda sem jogos entre eles', fragmentos: 'Fragmentos', comecar: 'Começo: ', aprimora: 'Nível',
    frag: { 5001: 'Vida por nível', 5005: 'Velocidade de ataque', 5007: 'Aceleração', 5008: 'Força adaptativa', 5010: 'Velocidade de movimento', 5011: 'Vida', 5013: 'Tenacidade' },
  };
  const FRAG = [[5008, 5005, 5007], [5008, 5010, 5001], [5011, 5013, 5001]];
  const ICONE_FRAG = { 5001: 'HealthScaling', 5005: 'AttackSpeed', 5007: 'CDRScaling', 5008: 'AdaptiveForce', 5010: 'MovementSpeed', 5011: 'HealthPlus', 5013: 'Tenacity' };
  const $ = s => document.querySelector(s);
  const casa = en ? 'account.html' : 'conta.html', base = document.title;
  let nomes = null, modo = 'rift', lane = '', ordem = 'vence', busca = '', vez = 0, listas = {};

  // tudo que chega de fora entra como texto, nunca como codigo
  const num = n => n.toLocaleString(en ? 'en-US' : 'pt-BR');
  const pct = (x, casas = 1) => (x * 100).toLocaleString(en ? 'en-US' : 'pt-BR', { minimumFractionDigits: casas, maximumFractionDigits: casas }) + '%';
  function el(tag, classe, ...dentro) {
    const n = document.createElement(tag); if (classe) n.className = classe;
    n.append(...dentro.filter(x => x !== null && x !== undefined && x !== '')); return n;
  }
  function img(url, texto, classe, lado) {
    const i = el('img', classe); i.alt = texto; i.title = texto; i.width = i.height = lado; i.loading = 'lazy'; i.decoding = 'async'; i.src = url;
    i.onerror = () => { const s = el('span', (classe || '') + ' sem-imagem', texto.slice(0, 2)); s.title = texto; s.style.width = s.style.height = lado + 'px'; i.replaceWith(s); };
    return i;
  }
  const rosto = (id, lado) => img(DD + nomes.versao + '/img/champion/' + nomes.ids[id] + '.png', nomes.campeoes[id] || '', 'rosto', lado);
  const runa = (id, lado, classe) => { const r = nomes.runas[id]; return img(DD + 'img/' + (r ? r.icone : ''), r ? r.nome : '?', classe, lado); };
  const item = i => img(DD + nomes.versao + '/img/item/' + i + '.png', nomes.itens[i] || '?', 'item', 46);
  const cor = x => x >= .515 ? ' bom' : x < .485 ? ' ruim' : '';

  async function carregar() {
    const j = async u => { const r = await fetch(u); if (!r.ok) throw 'fora'; return r.json(); };
    const versao = (await j('https://ddragon.leagueoflegends.com/api/versions.json'))[0], d = DD + versao + '/data/' + lingua + '/';
    const [c, r, i, f] = await Promise.all(['champion', 'runesReforged', 'item', 'summoner'].map(x => j(d + x + '.json')));
    const n = { versao, ids: {}, campeoes: {}, chave: {}, runas: {}, arvores: {}, itens: {}, feiticos: {} };
    for (const x of Object.values(c.data)) { n.ids[x.key] = x.id; n.campeoes[x.key] = x.name; n.chave[x.id.toLowerCase()] = +x.key; }
    for (const a of r) {
      n.arvores[a.id] = a; n.runas[a.id] = { nome: a.name, icone: a.icon };
      for (const s of a.slots) for (const u of s.runes) n.runas[u.id] = { nome: u.name, icone: u.icon };
    }
    for (const k in i.data) n.itens[k] = i.data[k].name;
    for (const x of Object.values(f.data)) n.feiticos[x.key] = x;
    return n;
  }
  async function pedir(dados) {
    let r;
    try { r = await fetch(API, { method: 'POST', credentials: 'include', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(dados) }); } catch { throw 'fora'; }
    let d = {};
    try { d = await r.json(); } catch { throw 'fora'; }
    if (!r.ok) throw d.erro || 'fora';
    return d;
  }

  // ---- endereco: #Jhin/BOTTOM/Caitlyn ou #aram/Jhin
  const endereco = (m, c, l, v) => '#' + [m === 'aram' ? 'aram' : '', c && nomes.ids[c], m !== 'aram' && l, m !== 'aram' && v && nomes.ids[v]].filter(Boolean).join('/');
  function ler() {
    let p = decodeURIComponent(location.hash.slice(1)).split('/').filter(Boolean);
    const m = (p[0] || '').toLowerCase() === 'aram' ? 'aram' : 'rift'; if (m === 'aram') p = p.slice(1);
    const c = nomes.chave[(p[0] || '').toLowerCase()] || 0, l = T.lanes[p[1]] && p[1] !== 'ARAM' ? p[1] : '';
    return { modo: m, campeao: c, lane: l, rival: nomes.chave[(p[2] || '').toLowerCase()] || 0 };
  }

  const palco = $('#runas');
  function aviso(texto, acao, destino) {
    const c = el('section', 'ficha recado-runas', el('p', '', texto));
    if (acao) { const a = el('a', 'botao forte', acao); if (typeof destino === 'string') a.href = destino; else { a.href = location.hash || '#'; a.onclick = e => { e.preventDefault(); destino(); }; } c.append(a); }
    $('#modos').hidden = true; palco.replaceChildren(c);
  }
  function modos() {
    $('#modos').hidden = false;
    for (const a of document.querySelectorAll('#modos a')) a.toggleAttribute('aria-current', a.dataset.modo === modo);
  }
  const resumo = d => num(d.partidas || 0) + T.part + d.patch + '. ' + (modo === 'aram' ? T.eloa : T.elo) + ' ' + T.feitas + new Date(d.quando * 1000).toLocaleDateString(en ? 'en-US' : 'pt-BR') + '.';

  function lista(d) {
    document.title = base; modos();
    const campo = el('input', 'busca'); campo.type = 'search'; campo.value = busca; campo.placeholder = en ? 'Search champion' : 'Buscar campeão'; campo.setAttribute('aria-label', campo.placeholder);
    const filtros = el('div', 'filtros'), tabela = el('ul', 'campeoes'), nota = el('p', 'nota', resumo(d));
    const botoes = (nomesB, atual, muda) => { const g = el('div', 'grupo'); for (const [k, t] of nomesB) { const b = el('button', '', t); b.type = 'button'; b.setAttribute('aria-pressed', k === atual()); b.onclick = () => { muda(k); for (const o of g.children) o.setAttribute('aria-pressed', o === b); pinta(); }; g.append(b); } return g; };
    if (modo === 'rift') filtros.append(botoes(['', 'TOP', 'JUNGLE', 'MIDDLE', 'BOTTOM', 'UTILITY'].map(l => [l, T.lanes[l]]), () => lane, l => { lane = l; }));
    filtros.append(botoes(en ? [['vence', 'Win rate'], ['jogos', 'Most played'], ['nome', 'Name']] : [['vence', 'Mais vencem'], ['jogos', 'Mais jogados'], ['nome', 'Nome']], () => ordem, o => { ordem = o; }));
    const limpo = t => t.normalize('NFD').replace(/[^\p{L}\p{N}]/gu, '').toLowerCase();
    function pinta() {
      let l = d.lista.filter(x => nomes.ids[x[0]] && (modo === 'aram' || !lane || x[1] === lane) && (!busca || limpo(nomes.campeoes[x[0]]).includes(limpo(busca))));
      // sem rota escolhida, cada campeao aparece uma vez, na rota em que mais joga
      if (modo === 'rift' && !lane) { const m = new Map(); for (const x of l) if (!m.has(x[0]) || m.get(x[0])[2] < x[2]) m.set(x[0], x); l = [...m.values()]; }
      l.sort(ordem === 'nome' ? (a, b) => nomes.campeoes[a[0]].localeCompare(nomes.campeoes[b[0]]) : ordem === 'jogos' ? (a, b) => b[2] - a[2] : (a, b) => b[3] - a[3]);
      tabela.replaceChildren(...l.map(x => {
        const a = el('a', '', rosto(x[0], 52), el('span', 'quem', el('b', '', nomes.campeoes[x[0]]), el('small', '', (modo === 'aram' ? '' : T.lanes[x[1]] + ', ') + num(x[2]) + T.jogos)), el('span', 'quanto' + cor(x[3]), pct(x[3])));
        a.href = endereco(modo, x[0], x[1]); return el('li', '', a);
      }));
      if (!l.length) tabela.append(el('li', 'nada', T.nada));
    }
    campo.oninput = () => { busca = campo.value; pinta(); };
    pinta(); palco.replaceChildren(el('div', 'controles', campo, filtros), nota, tabela);
  }

  function arvore(id, escolhidas, principal) {
    const a = nomes.arvores[id], n = el('div', 'arvore');
    if (!a) return n;
    n.append(el('h4', '', runa(id, 24), a.name));
    a.slots.forEach((s, i) => {
      if (!principal && i === 0) return;
      n.append(el('div', 'linha' + (i === 0 ? ' essencial' : ''), ...s.runes.map(u => runa(u.id, i === 0 ? 46 : 36, escolhidas.includes(u.id) ? 'tem' : 'fora'))));
    });
    return n;
  }
  function fragmentos(tres) {
    const n = el('div', 'arvore frag', el('h4', '', T.fragmentos));
    FRAG.forEach((linha, i) => {
      const ids = linha.includes(tres[i]) ? linha : [tres[i], ...linha.slice(1)];
      n.append(el('div', 'linha', ...ids.map(f => img(DD + 'img/perk-images/StatMods/StatMods' + ICONE_FRAG[f] + 'Icon.png', T.frag[f] || '', f === tres[i] ? 'tem' : 'fora', 28))));
    });
    return n;
  }
  function pagina(o, n) {
    const lista1 = o.runas.slice(0, 4), lista2 = o.runas.slice(4, 6), usadas = [...lista1, ...lista2].map(r => (nomes.runas[r] || {}).nome).join(', ');
    const c = el('section', 'ficha opcao ' + (n ? 'dois2' : 'um'), el('header', '', runa(o.runas[0], 56), el('div', '', el('h3', '', T.titulos[o.titulo] || o.titulo), el('b', '', (nomes.runas[o.runas[0]] || {}).nome || ''), el('small', '', T.usada + pct(o.uso, 0) + T.dos + num(o.n) + (o.n === 1 ? T.jogo : T.jogos))), el('p', 'numero', el('b', '', pct(o.chance)), el('small', '', T.chance))));
    if (o.estimativa) c.append(el('p', 'palpite', T.palpite));
    else if (o.n < 30) c.append(el('p', 'palpite', T.poucos));
    c.append(el('div', 'paginas', arvore(o.e1, lista1, true), el('div', '', arvore(o.e2, lista2, false), fragmentos(o.runas.slice(6)))), el('p', 'so-leitor', usadas));
    return c;
  }
  function habilidades(h) {
    const L = { 1: 'Q', 2: 'W', 3: 'E', 4: 'R' }, c = el('section', 'ficha', el('h2', '', T.hab));
    if (h.sugestao) c.append(el('p', 'palpite', T.sug[h.sugestao]));
    const seta = el('p', 'seta'); h.ordem.forEach((x, i) => { if (i) seta.append(el('span', '', '›')); seta.append(el('b', 'h' + (i + 1), L[x])); });
    c.append(el('div', 'hab-topo', seta, el('p', '', T.comecar + h.inicio.map(x => L[x]).join(', '))));
    if (h.niveis) {
      const g = el('div', 'niveis'); g.setAttribute('role', 'img'); g.setAttribute('aria-label', h.niveis.map((x, i) => T.aprimora + ' ' + (i + 1) + ': ' + L[x]).join(', '));
      for (const k of '1234') { g.append(el('b', '', L[k])); for (let i = 0; i < 18; i++) g.append(el('i', h.niveis[i] === k ? (k === '4' ? 'r' : 'sim') : '', h.niveis[i] === k ? String(i + 1) : '')); }
      c.append(el('div', 'rola2', g));
    }
    return c;
  }
  function itens(d) {
    const c = el('section', 'ficha', el('h2', '', T.itens)), dl = el('dl', 'montagem');
    const por = (t, ids, ordem2) => { if (ids && ids.length) dl.append(el('div', '', el('dt', '', t), el('dd', ordem2 ? 'em-ordem' : '', ...ids.map(item)))); };
    por(T.comeco, d.comeco && [d.comeco]);
    if (d.ordem) { por(T.nucleo, d.ordem.nucleo, true); por(T.bota, d.botas.length ? d.botas : d.ordem.bota && [d.ordem.bota]); d.ordem.depois.forEach((x, i) => por(T.depois(i + 4), x)); }
    else if (d.botas.length) por(T.bota, d.botas);
    if (d.itens) { por(T.mais, d.itens.mais); por(T.venc, d.itens.vence); }
    if (!dl.children.length) return null;
    c.append(dl); return c;
  }
  function confrontos(titulo, l, d) {
    if (!l.length) return null;
    const u = el('ul', 'campeoes estreita', ...l.map(x => { const a = el('a', '', rosto(x.id, 44), el('span', 'quem', el('b', '', nomes.campeoes[x.id] || '?'), el('small', '', num(x.n) + T.jogos)), el('span', 'quanto' + cor(x.chance), pct(x.chance))); a.href = endereco('rift', d.campeao, d.lane, x.id); return el('li', '', a); }));
    return el('section', 'ficha', el('h2', '', titulo), u);
  }
  function campeao(d, rival) {
    const nome = nomes.campeoes[d.campeao], deles = rival ? nomes.campeoes[rival] : '';
    document.title = T.rune(nome) + (deles ? T.contra + deles : '') + ', ' + T.lanes[d.lane] + ' | alezyn.gg'; modos();
    const volta = el('a', 'volta', en ? 'All champions' : 'Todos os campeões'); volta.href = endereco(modo) || '#';
    const topo = el('section', 'heroi'); topo.style.backgroundImage = `linear-gradient(90deg,rgb(26 20 37/.95) 0,rgb(26 20 37/.72) 45%,rgb(26 20 37/.15)),url("${DD}img/champion/splash/${nomes.ids[d.campeao]}_0.jpg")`;
    topo.append(rosto(d.campeao, 96), el('div', '', el('h1', '', T.rune(nome)), el('p', '', (modo === 'aram' ? '' : T.lanes[d.lane] + '. ') + (modo === 'aram' ? T.eloa : T.elo))));
    // escolha e banimento so aparecem depois que o servidor contou partidas bastantes
    const faixa = el('dl', 'faixa', ...[['vence', pct(d.chance), cor(d.chance)], ['lugar', modo === 'rift' && d.posicao && T.de(d.posicao)], ['escolha', typeof d.escolha === 'number' && pct(d.escolha)],
      ['ban', typeof d.banimento === 'number' && pct(d.banimento)], ['jogos', num(d.n)]].filter(x => x[1]).map(([k, v, c]) => el('div', '', el('dt', '', T.num[k]), el('dd', (c || '').trim(), v))));
    const barra = el('div', 'controles');
    if (modo === 'rift') {
      const g = el('div', 'grupo'), rotas = d.lanes.map(x => x[0]); if (!rotas.includes(d.lane)) rotas.push(d.lane);
      for (const l of rotas) { const p = d.lanes.find(x => x[0] === l), a = el('a', '', T.lanes[l], p ? el('small', '', pct(p[1], 0)) : null); a.href = endereco('rift', d.campeao, l, rival); a.toggleAttribute('aria-current', l === d.lane); g.append(a); }
      const s = el('select'); s.setAttribute('aria-label', en ? 'Lane opponent' : 'Oponente da rota'); s.append(new Option(en ? 'Against anyone' : 'Contra qualquer um', ''));
      for (const [k, v] of Object.entries(nomes.campeoes).filter(([k]) => +k !== d.campeao).sort((a, b) => a[1].localeCompare(b[1]))) s.append(new Option((en ? 'Against ' : 'Contra ') + v, k, false, +k === rival));
      s.onchange = () => { location.hash = endereco('rift', d.campeao, d.lane, +s.value); };
      barra.append(g, s);
    }
    const tudo = [volta, topo, faixa, barra];
    if (rival && d.confronto) {
      const c = d.confronto, j = c.chance >= .535 ? [T.favor, ' bom'] : c.chance < .465 ? [T['difícil'], ' ruim'] : [T.igual, ''];
      tudo.push(el('section', 'ficha duelo2', rosto(d.campeao, 64), el('p', 'numero' + j[1], el('b', '', pct(c.chance, 0)), el('span', '', j[0]), el('small', '', c.n ? num(c.n) + T.entreeles : T.nenhumentre)), rosto(rival, 64)));
    }
    const f = d.feiticos && el('section', 'ficha', el('h2', '', T.feiticos), el('div', 'magias', ...d.feiticos.par.map(i => { const x = nomes.feiticos[i]; return el('span', '', img(DD + nomes.versao + '/img/spell/' + (x ? x.id : '') + '.png', x ? x.name : '?', 'item', 46), x ? x.name : '?'); })), el('p', 'nota', T.usados + pct(d.feiticos.uso, 0) + T.dos.replace(/, $/, '.')));
    tudo.push(el('div', 'opcoes2', ...d.runas.map(pagina)), el('div', 'colunas', el('div', '', f, d.habilidades && habilidades(d.habilidades), confrontos(T.bons, d.melhores, d)), el('div', '', itens(d), confrontos(T.ruins, d.piores, d))), el('p', 'nota', (en ? 'Patch ' : 'Patch ') + d.patch + '. ' + T.feitas + new Date(d.quando * 1000).toLocaleDateString(en ? 'en-US' : 'pt-BR') + '.'));
    palco.replaceChildren(...tudo.filter(Boolean));
  }

  async function mostrar() {
    const minha = ++vez;
    try {
      if (!nomes) nomes = await carregar();
      const q = ler(), de = modo + location.hash; modo = q.modo;
      palco.setAttribute('aria-busy', 'true');
      const d = q.campeao ? await pedir({ modo, campeao: q.campeao, lane: q.lane, rival: q.rival }) : listas[modo] || await pedir({ modo });
      if (minha !== vez) return;                   // ja clicou em outra coisa
      if (q.campeao) campeao(d, modo === 'aram' ? 0 : q.rival); else { listas[modo] = d; lista(d); }
      if (mostrar.antes !== undefined && mostrar.antes !== de) scrollTo(0, 0);
      mostrar.antes = de;
    } catch (e) {
      if (minha !== vez) return;
      if (e === 'entre') aviso(T.entre, T.entrar, casa);
      else if (e === 'nao_existe' || e === 'origem') aviso(T.fechada, T.inicio, 'index.html');
      else if (e === 'preparando') { aviso(T.preparando); setTimeout(() => { if (minha === vez) mostrar(); }, 6000); }
      else if (e === 'sem_dados') aviso(T.sem_dados, en ? 'All champions' : 'Todos os campeões', '#' + (modo === 'aram' ? 'aram' : ''));
      else aviso(T.fora, T.denovo, mostrar);
    } finally { if (minha === vez) palco.removeAttribute('aria-busy'); }
  }
  try { const l = localStorage.getItem('conta'); if (l) $('.entrar').textContent = l; } catch { /* sem armazenamento */ }
  addEventListener('hashchange', mostrar);
  mostrar();
}
