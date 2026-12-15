const barra = document.querySelector('.filtro');
if (barra) {
  barra.hidden = false;
  const botones = barra.querySelectorAll('button');
  botones.forEach(b => b.addEventListener('click', () => {
    botones.forEach(x => x.setAttribute('aria-pressed', x === b));
    document.querySelectorAll('[data-grupo]').forEach(g => {
      g.hidden = b.dataset.f !== 'todas' && g.dataset.grupo !== b.dataset.f;
    });
  }));
}
