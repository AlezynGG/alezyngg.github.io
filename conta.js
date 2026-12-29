/* Contas do alezyn.gg. A senha vai direto para api.alezyn.com.br e nunca fica guardada no navegador. */
'use strict';
{
  const API = 'https://api.alezyn.com.br/v1/conta/';
  const en = document.documentElement.lang === 'en';
  const T = en ? {
    fora: 'The server did not answer. Try again in a moment.', muitas_tentativas: 'Too many attempts. Wait 15 minutes and try again.',
    em_uso: 'This login or email is already in use. Try another one.', nome: 'Enter your first name.', email: 'Check the email address.',
    login: 'The login needs 3 to 20 characters: letters without accents, numbers, dot, dash or underscore.',
    senha_curta: 'The password needs 8 to 100 characters.', senha_fraca: 'This password is too easy to guess. Choose another one.',
    senha_errada: 'Wrong password.', nao_confere: 'Login or password does not match.', aceite: 'Accept the terms and the privacy policy to continue.',
    cadastro_fechado: 'New accounts are closed right now.', convite: 'This link was already used or has expired. Ask for a new one.',
    chave_invalida: 'This is not a valid alezyn.gg key.', chave_em_uso: 'This key is already linked to another account.',
    ja_tem_chave: 'Your account already has a key.', entre: 'Your session ended. Log in again.', diferentes: 'The two passwords are different.',
    dados_invalidos: 'Something is too long or has invalid characters.', salvo: 'Saved.', trocada: 'Password changed. Other devices were logged out.',
    ligada: 'Key linked to your account.', copiada: 'Copied', copiar: 'Copy', ver: 'Show', esconder: 'Hide', ola: 'Hi, ', semfim: 'Does not expire.',
    vence: 'Valid until ', vencida: 'Expired on ', cancelada: 'This key was disabled.', uso: ' Last used in the app: ', nunca: ' Not used in the app yet.', apagada: 'Account deleted.', adm_senha: 'Enter your password again to manage keys.', data: 'Choose a date from today on.',
    para_quem: 'Write who the key is for.', sem_conta: 'There is no account with this login.', conta_tem_chave: 'This account already has a key. Use Generate again on it.', chave_antiga: 'This key was made on your PC. Cancel it and generate a new one here.',
    gerada: 'Key ready. Copy it and send it only to that person.', gerada_conta: 'Key ready. It is already on the profile of ', nova_adm: 'Your new ADM key is ready and is on your profile. The previous one stopped working.', parou: 'Key canceled.', voltou: 'Key enabled again.',
    regerar: 'Generate again', link: 'Copy download link', baixado: 'Downloaded ', vez: ' time', vezes: ' times', cancelar: 'Cancel', liberar: 'Enable again', certeza: 'Tap again to confirm', antiga: 'Older key', sem_dono: 'Not linked to an account', conta_de: 'Account: ', usada: 'Used on ', sem_uso: 'Never used', lugar: ' place in 24 h', lugares: ' places in 24 h', st_ok: 'Active', st_cancelada: 'Canceled', st_vencida: 'Expired', gerar_adm: 'Generate my ADM key', nenhuma: 'No keys yet.', saiu: 'You are logged out.',
  } : {
    fora: 'O servidor não respondeu. Tente de novo daqui a pouco.', muitas_tentativas: 'Tentativas demais. Espere 15 minutos e tente de novo.',
    em_uso: 'Esse login ou e-mail já está em uso. Tente outro.', nome: 'Escreva seu primeiro nome.', email: 'Confira o e-mail.',
    login: 'O login precisa de 3 a 20 caracteres: letras sem acento, números, ponto, traço ou sublinhado.',
    senha_curta: 'A senha precisa de 8 a 100 caracteres.', senha_fraca: 'Essa senha é fácil de adivinhar. Escolha outra.',
    senha_errada: 'Senha errada.', nao_confere: 'Login ou senha não confere.', aceite: 'Aceite os termos e a privacidade para continuar.',
    cadastro_fechado: 'O cadastro está fechado no momento.', convite: 'Este link já foi usado ou venceu. Peça um novo.',
    chave_invalida: 'Essa não é uma chave válida do alezyn.gg.', chave_em_uso: 'Essa chave já está ligada a outra conta.',
    ja_tem_chave: 'Sua conta já tem uma chave.', entre: 'Sua sessão terminou. Entre de novo.', diferentes: 'As duas senhas estão diferentes.',
    dados_invalidos: 'Algum campo está longo demais ou com caracteres inválidos.', salvo: 'Salvo.', trocada: 'Senha trocada. Os outros aparelhos saíram da conta.',
    ligada: 'Chave ligada à sua conta.', copiada: 'Copiada', copiar: 'Copiar', ver: 'Mostrar', esconder: 'Esconder', ola: 'Olá, ', semfim: 'Não vence.',
    vence: 'Vale até ', vencida: 'Venceu em ', cancelada: 'Esta chave foi desativada.', uso: ' Último uso no app: ', nunca: ' Ainda não foi usada no app.', apagada: 'Conta apagada.', adm_senha: 'Repita sua senha para cuidar das chaves.', data: 'Escolha uma data de hoje em diante.',
    para_quem: 'Escreva para quem é a chave.', sem_conta: 'Não existe conta com esse login.', conta_tem_chave: 'Essa conta já tem uma chave. Use Gerar de novo nela.', chave_antiga: 'Essa chave foi feita no seu PC. Cancele e gere uma nova aqui.',
    gerada: 'Chave pronta. Copie e mande só para essa pessoa.', gerada_conta: 'Chave pronta. Ela já está no perfil de ', nova_adm: 'Sua nova chave de ADM está pronta e já está no seu perfil. A anterior parou de valer.', parou: 'Chave cancelada.', voltou: 'Chave liberada de novo.',
    regerar: 'Gerar de novo', link: 'Copiar link para baixar', baixado: 'Baixado ', vez: ' vez', vezes: ' vezes', cancelar: 'Cancelar', liberar: 'Liberar de novo', certeza: 'Toque de novo para confirmar', antiga: 'Chave antiga', sem_dono: 'Sem conta ligada', conta_de: 'Conta: ', usada: 'Usada em ', sem_uso: 'Nunca usada', lugar: ' lugar em 24 h', lugares: ' lugares em 24 h', st_ok: 'Ativa', st_cancelada: 'Cancelada', st_vencida: 'Vencida', gerar_adm: 'Gerar minha chave de ADM', nenhuma: 'Nenhuma chave ainda.', saiu: 'Você saiu da conta.',
  };
  const $ = s => document.querySelector(s);
  let eu = null, convite = '';

  async function pedir(nome, dados) {
    let r;
    try {
      r = await fetch(API + nome, dados ? { method: 'POST', credentials: 'include', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(dados) } : { credentials: 'include' });
    } catch { throw 'fora'; }
    let d = {};
    try { d = await r.json(); } catch { throw 'fora'; }
    if (!r.ok) throw d.erro || 'fora';
    return d;
  }
  const botao = document.querySelector('.entrar'), convida = botao.textContent;
  function lembrar(login) { botao.textContent = login || convida; try { login ? localStorage.setItem('conta', login) : localStorage.removeItem('conta'); } catch { /* sem armazenamento */ } }
  function dizer(form, motivo, bom) {
    const p = form.querySelector('.recado');
    p.textContent = T[motivo] || motivo; p.className = 'recado ' + (bom ? 'bom' : 'ruim');
  }
  function mostrar(qual) {
    for (const s of document.querySelectorAll('[data-tela]')) s.hidden = s.dataset.tela !== qual;
    document.querySelector('.portas').hidden = !['entrar', 'criar'].includes(qual);
    for (const a of document.querySelectorAll('.portas a')) a.toggleAttribute('aria-current', a.hash === '#' + qual);
    for (const p of document.querySelectorAll('.recado')) p.textContent = '';
  }
  const dia = t => new Date(t).toLocaleDateString(en ? 'en-US' : 'pt-BR');

  function pintar(d) {
    eu = d; lembrar(d.login);
    $('#ola').textContent = T.ola + d.nome;
    $('#quem').textContent = d.login;
    const p = $('#f-perfil');
    p.nome.value = d.nome;
    for (const k of ['discord', 'riot', 'campeao', 'sobre', 'rota']) p.elements[k].value = d.perfil[k];
    $('#f-email').email.value = d.email;
    $('#adm').hidden = !d.admin;
    $('#com-chave').hidden = !d.chave; $('#f-chave').hidden = !!d.chave;
    $('#baixar').hidden = !(d.chave && d.chave.link && d.chave.situacao === 'ok');
    if (d.chave) {
      const c = d.chave;
      if (c.link) $('#baixar').href = pagina(c.link);
      esconder(true);
      const base = c.situacao === 'cancelada' ? T.cancelada : !c.vence ? T.semfim : (c.situacao === 'vencida' ? T.vencida : T.vence) + dia(c.vence + 'T12:00:00') + '.';
      $('#chave-info').textContent = base + (c.uso ? T.uso + dia(c.uso * 1000) + '.' : T.nunca);
      $('#chave-info').className = c.situacao === 'ok' ? '' : 'ruim';
    }
    mostrar('perfil');
  }
  const pagina = link => new URL(en ? 'download.html' : 'baixar.html', location.href).href + '#' + link;
  function esconder(sim) {
    $('#chave').textContent = sim ? 'ALEZYN-' + '•'.repeat(24) : eu.chave.chave;
    $('#ver-chave').textContent = sim ? T.ver : T.esconder;
    $('#ver-chave').setAttribute('aria-pressed', !sim);
  }

  function ligar(id, nome, montar, depois) {
    const f = $(id);
    f.addEventListener('submit', async ev => {
      ev.preventDefault();
      const b = f.querySelector('[type=submit]');
      if (b.disabled) return;
      const dados = montar(f);
      if (typeof dados === 'string') return dizer(f, dados);
      b.disabled = true;
      try { depois(await pedir(nome, dados), f); }
      catch (e) {
        if (e === 'entre') { lembrar(''); mostrar('entrar'); dizer($('#f-entrar'), 'entre'); }
        else dizer(f, typeof e === 'string' ? e : 'fora');
      }
      b.disabled = false;
    });
  }
  // ---- administracao das chaves: tudo que vem do servidor entra como texto, nunca como codigo
  function peca(tag, classe, texto) { const n = document.createElement(tag); if (classe) n.className = classe; if (texto) n.textContent = texto; return n; }
  function botao2(texto, acao, confirma) {
    const b = peca('button', 'botao', texto); b.type = 'button';
    b.onclick = async () => {
      if (confirma && !b.dataset.certeza) {
        b.dataset.certeza = '1'; b.textContent = T.certeza; b.classList.add('perigo');
        setTimeout(() => { delete b.dataset.certeza; b.textContent = texto; b.classList.remove('perigo'); }, 4000);
        return;
      }
      b.disabled = true; await acao(b); b.disabled = false;
    };
    return b;
  }
  async function copiar(b, chave, code) {
    try { await navigator.clipboard.writeText(chave); const t = b.textContent; b.textContent = T.copiada; setTimeout(() => { b.textContent = t; }, 1500); } catch { code.hidden = false; code.textContent = chave; }
  }
  async function agir(nome, dados, recado) {
    const r = $('#adm-recado');
    try { const d = await pedir(nome, dados); chaves(d); r.textContent = typeof recado === 'function' ? recado(d) : T[recado]; r.className = 'recado bom'; }
    catch (e) {
      if (e === 'entre') return saiu('entre');
      if (e === 'adm_senha') return trancar(true);
      r.textContent = T[e] || T.fora; r.className = 'recado ruim';
    }
  }
  function trancar(sim) { $('#f-adm').hidden = !sim; $('#adm-dentro').hidden = sim; if (sim) dizer($('#f-adm'), 'adm_senha'); }
  function chaves(d) {
    trancar(false); eu = d.conta;
    const lista = $('#lista-chaves'); lista.replaceChildren();
    $('#gerar-adm').hidden = d.chaves.some(k => k.adm);
    if (!d.chaves.length) lista.append(peca('p', '', T.nenhuma));
    for (const k of d.chaves) {
      const c = peca('article', 'uma-chave ' + k.situacao), topo = peca('div', 'nome-chave');
      topo.append(peca('h3', '', k.nome || T.antiga), peca('span', 'estado-chave', T['st_' + k.situacao]));
      const partes = [k.codigo, k.vence ? (k.situacao === 'vencida' ? T.vencida : T.vence) + dia(k.vence + 'T12:00:00') : k.chave ? T.semfim.replace('.', '') : ''];
      const uso = k.uso ? T.usada + new Date(k.uso * 1000).toLocaleString(en ? 'en-US' : 'pt-BR', { dateStyle: 'short', timeStyle: 'short' }) + (k.locais ? ', ' + k.locais + (k.locais === 1 ? T.lugar : T.lugares) : '') : T.sem_uso;
      const code = peca('code'); code.hidden = true;
      c.append(topo, peca('p', '', partes.filter(Boolean).join(', ')), peca('p', '', k.login ? T.conta_de + k.login : T.sem_dono), peca('p', k.locais > 2 ? 'ruim' : '', uso), k.baixou ? peca('p', '', T.baixado + k.baixou + (k.baixou === 1 ? T.vez : T.vezes)) : '', code);
      const lado = peca('div', 'lado');
      if (k.chave) {
        const v = botao2(T.ver, () => { code.hidden = !code.hidden; code.textContent = code.hidden ? '' : k.chave; v.textContent = code.hidden ? T.ver : T.esconder; });
        lado.append(v, botao2(T.copiar, b => copiar(b, k.chave, code)));
        if (k.situacao === 'ok') lado.append(botao2(T.link, b => copiar(b, pagina(k.link), code)));
        lado.append(botao2(T.regerar, () => agir('adm-regerar', { codigo: k.codigo }, d2 => k.adm ? T.nova_adm : k.login ? T.gerada_conta + k.login + '.' : T.gerada), k.situacao === 'ok'));
      }
      if (k.situacao === 'cancelada') lado.append(botao2(T.liberar, () => agir('adm-mudar', { codigo: k.codigo, parar: false }, 'voltou')));
      else lado.append(botao2(T.cancelar, () => agir('adm-mudar', { codigo: k.codigo, parar: true }, 'parou'), true));
      c.append(lado); lista.append(c);
      if (k.codigo === d.nova) c.classList.add('nova');
    }
    if (d.nova) lista.querySelector('.nova')?.scrollIntoView({ block: 'center' });
  }

  const limpar = f => { for (const i of f.querySelectorAll('input[name^=senha],input[name=nova],input[name=repete]')) i.value = ''; };
  const entrou = (d, f) => { limpar(f); history.replaceState(null, '', location.pathname); convite = ''; pintar(d); scrollTo(0, 0); };
  const saiu = m => { eu = null; lembrar(''); mostrar('entrar'); dizer($('#f-entrar'), m, true); };

  ligar('#f-entrar', 'entrar', f => ({ login: f.login.value, senha: f.senha.value }), entrou);
  ligar('#f-criar', 'cadastrar', f => f.senha.value !== f.repete.value ? 'diferentes' : !f.aceito.checked ? 'aceite' : { login: f.login.value, nome: f.nome.value, email: f.email.value, senha: f.senha.value, aceito: true }, entrou);
  ligar('#f-primeiro', 'primeiro-acesso', f => f.senha.value !== f.repete.value ? 'diferentes' : { convite, nome: f.nome.value, email: f.email.value, senha: f.senha.value }, entrou);
  ligar('#f-perfil', 'perfil', f => Object.fromEntries(['nome', 'discord', 'riot', 'campeao', 'sobre', 'rota'].map(k => [k, f.elements[k].value])), (d, f) => { pintar(d); dizer(f, 'salvo', true); });
  ligar('#f-chave', 'chave', f => ({ chave: f.chave.value }), d => { $('#f-chave').reset(); pintar(d); dizer($('#com-chave'), 'ligada', true); });
  ligar('#f-email', 'email', f => ({ email: f.email.value, senha: f.senha.value }), (d, f) => { limpar(f); pintar(d); dizer(f, 'salvo', true); });
  ligar('#f-senha', 'senha', f => f.nova.value !== f.repete.value ? 'diferentes' : { senha: f.senha.value, nova: f.nova.value }, (d, f) => { limpar(f); pintar(d); dizer(f, 'trocada', true); });
  ligar('#f-apagar', 'apagar', f => ({ senha: f.senha.value }), (d, f) => { limpar(f); saiu('apagada'); });
  ligar('#f-adm', 'adm-abrir', f => ({ senha: f.senha.value }), (d, f) => { limpar(f); chaves(d); });
  $('#f-gerar').vence.min = new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
  $('#f-gerar').sempre.onchange = e => { $('#f-gerar').vence.disabled = e.target.checked; };
  $('#f-gerar').addEventListener('submit', async ev => {
    ev.preventDefault();
    const f = ev.target, b = f.querySelector('[type=submit]');
    if (!f.sempre.checked && !f.vence.value) return dizer(f, 'data');
    const login = f.login.value.trim();
    b.disabled = true;
    try {
      chaves(await pedir('adm-gerar', { nome: f.nome.value, login, vence: f.sempre.checked ? '' : f.vence.value }));
      f.reset(); f.vence.disabled = false; f.querySelector('.recado').textContent = '';
      $('#adm-recado').textContent = login ? T.gerada_conta + login + '.' : T.gerada; $('#adm-recado').className = 'recado bom';
    } catch (e) { if (e === 'adm_senha') trancar(true); else if (e === 'entre') saiu('entre'); else dizer(f, e); }
    b.disabled = false;
  });
  $('#gerar-adm').onclick = () => agir('adm-minha', { vence: '' }, () => T.nova_adm.split('. ')[0] + '.');
  $('#atualizar').onclick = () => agir('adm-lista', { ver: true }, 'salvo').then(() => { if ($('#adm-recado').classList.contains('bom')) $('#adm-recado').textContent = ''; });
  $('#sair').onclick = async () => { try { await pedir('sair', { sair: true }); saiu('saiu'); } catch { dizer($('#f-perfil'), 'fora'); } };
  $('#ver-chave').onclick = () => esconder($('#ver-chave').getAttribute('aria-pressed') === 'true');
  $('#copiar').onclick = async () => {
    try { await navigator.clipboard.writeText(eu.chave.chave); $('#copiar').textContent = T.copiada; setTimeout(() => { $('#copiar').textContent = T.copiar; }, 1500); } catch { esconder(false); }
  };
  for (const b of document.querySelectorAll('.olho')) b.onclick = () => {
    const i = b.previousElementSibling, abre = i.type === 'password';
    i.type = abre ? 'text' : 'password'; b.textContent = abre ? T.esconder : T.ver;
  };

  async function rota() {
    const h = location.hash;
    if (h.startsWith('#acesso=')) {
      convite = h.slice(8);
      history.replaceState(null, '', location.pathname);        // o codigo nao fica no historico
      try {
        const d = await pedir('convite', { convite });
        mostrar('primeiro'); $('#novo-login').textContent = d.login; $('#f-primeiro').nome.value = d.nome; $('#f-primeiro').email.value = d.email;
      } catch (e) { mostrar('entrar'); dizer($('#f-entrar'), e); }
      return;
    }
    if (eu) return mostrar('perfil');
    mostrar(h === '#criar' ? 'criar' : 'entrar');
  }
  addEventListener('hashchange', rota);
  (async () => {
    let tem = '';
    try { tem = localStorage.getItem('conta'); } catch { /* sem armazenamento */ }
    if (tem && !location.hash.startsWith('#acesso=')) {
      try { return pintar(await pedir('eu')); } catch (e) { if (e === 'entre') lembrar(''); }
    }
    rota();
  })();
}
