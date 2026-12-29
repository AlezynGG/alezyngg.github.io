/* Mostra a versao da vez e liga o botao. O codigo do link fica depois do #, e nao vai para quem hospeda o site. */
'use strict';
{
  const API = 'https://api.alezyn.com.br/v1/', en = document.documentElement.lang === 'en';
  const $ = s => document.querySelector(s), link = location.hash.slice(1);
  const T = en ? { link: 'This link is no longer valid. Ask whoever sent it for a new one.', muitas_tentativas: 'Too many attempts. Wait an hour and try again.', fora: 'The server did not answer. Try again in a moment.', v: 'Version ', pc: 'The app is for Windows. Open this link on your computer.' }
    : { link: 'Este link não vale mais. Peça um novo a quem enviou.', muitas_tentativas: 'Tentativas demais. Espere uma hora e tente de novo.', fora: 'O servidor não respondeu. Tente de novo daqui a pouco.', v: 'Versão ', pc: 'O app é para Windows. Abra este link no computador.' };
  const erro = m => { $('#pronto').hidden = true; $('#passos').hidden = true; $('#recado').textContent = T[m] || T.fora; $('#recado').className = 'recado ruim'; };
  for (const a of document.querySelectorAll('.idiomas a')) a.href += location.hash;   // trocar a lingua mantem o link
  (async () => {
    if (!/^[A-Za-z0-9_-]{43}$/.test(link)) return erro(T[link] ? link : 'link');
    try {
      const r = await fetch(API + 'link/' + link), d = await r.json();
      if (!r.ok) return erro(d.erro);
      $('#versao').textContent = T.v + d.versao + ', ' + Math.round(d.tamanho / 1048576) + ' MB';
      $('#baixar').href = API + 'baixar/' + link;
      $('#recado').textContent = /Android|iPhone|iPad|Mobile/.test(navigator.userAgent) ? T.pc : '';
      $('#recado').className = 'recado bom';
      $('#pronto').hidden = false; $('#passos').hidden = false;
    } catch { erro('fora'); }
  })();
  addEventListener('hashchange', () => location.reload());
}
