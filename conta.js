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
    vence: 'Valid until ', vencida: 'Expired on ', cancelada: 'This key was disabled.', uso: ' Last used in the app: ', nunca: ' Not used in the app yet.', apagada: 'Account deleted.', saiu: 'You are logged out.',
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
    vence: 'Vale até ', vencida: 'Venceu em ', cancelada: 'Esta chave foi desativada.', uso: ' Último uso no app: ', nunca: ' Ainda não foi usada no app.', apagada: 'Conta apagada.', saiu: 'Você saiu da conta.',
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
    $('#com-chave').hidden = !d.chave; $('#f-chave').hidden = !!d.chave;
    if (d.chave) {
      const c = d.chave;
      esconder(true);
      const base = c.situacao === 'cancelada' ? T.cancelada : !c.vence ? T.semfim : (c.situacao === 'vencida' ? T.vencida : T.vence) + dia(c.vence + 'T12:00:00') + '.';
      $('#chave-info').textContent = base + (c.uso ? T.uso + dia(c.uso * 1000) + '.' : T.nunca);
      $('#chave-info').className = c.situacao === 'ok' ? '' : 'ruim';
    }
    mostrar('perfil');
  }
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
