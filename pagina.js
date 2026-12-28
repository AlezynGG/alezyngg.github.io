/* Troca a arte do fundo conforme a rolagem. A posição da página decide tudo: parou de rolar, parou de mudar. */
{
  const camadas = [...document.querySelectorAll('.palco div[data-cena]')];
  const cenas = [...document.querySelectorAll('[data-fundo]')];
  const escuro = document.querySelector('.escuro');
  const cheios = [...document.querySelectorAll('.cobre')];
  const lim = v => Math.max(0, Math.min(1, v));
  let marcado = false;
  function pinta() {
    marcado = false;
    const h = innerHeight;
    cenas.forEach((c, i) => {
      if (!i) return;
      const o = lim((h * 0.85 - c.getBoundingClientRect().top) / (h * 0.55));
      if (o > 0 && !camadas[i].style.backgroundImage) camadas[i].style.backgroundImage = `url(${camadas[i].dataset.cena})`;
      camadas[i].style.opacity = o;
    });
    /* escurece um pouco quando uma tela do app ou um bloco de texto cobre o fundo */
    let m = 0;
    for (const e of cheios) {
      const r = e.getBoundingClientRect();
      m = Math.max(m, lim((Math.min(r.bottom, h) - Math.max(r.top, 0)) / (h * 0.7)));
    }
    escuro.style.opacity = m * 0.45;
  }
  const pede = () => { if (!marcado) { marcado = true; requestAnimationFrame(pinta); } };
  addEventListener('scroll', pede, { passive: true });
  addEventListener('resize', pede);
  addEventListener('load', () => camadas.forEach(c => { if (!c.style.backgroundImage) c.style.backgroundImage = `url(${c.dataset.cena})`; }));
  pinta();
}
