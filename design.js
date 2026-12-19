// Design section lightbox
(() => {
  const lb = document.getElementById('lightbox');
  if (!lb) return;
  const img = lb.querySelector('.lb-img');
  const count = lb.querySelector('.lb-count');
  let items = [], i = 0, lastFocus = null;
  const show = () => { img.src = items[i].src; img.alt = items[i].alt; count.textContent = (i + 1) + ' / ' + items.length; };
  const open = (gallery, index) => {
    items = [...gallery.querySelectorAll('img')]; i = index; lastFocus = document.activeElement;
    show(); lb.hidden = false; document.body.style.overflow = 'hidden'; lb.querySelector('.lb-close').focus();
  };
  const close = () => { lb.hidden = true; document.body.style.overflow = ''; if (lastFocus) lastFocus.focus(); };
  const step = d => { i = (i + d + items.length) % items.length; show(); };
  document.querySelectorAll('[data-gallery]').forEach(g =>
    g.querySelectorAll('button[data-index]').forEach(b =>
      b.addEventListener('click', () => open(g, +b.dataset.index))));
  lb.querySelector('.lb-close').addEventListener('click', close);
  lb.querySelector('.lb-prev').addEventListener('click', () => step(-1));
  lb.querySelector('.lb-next').addEventListener('click', () => step(1));
  lb.addEventListener('click', e => { if (e.target === lb) close(); });
  document.addEventListener('keydown', e => {
    if (lb.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'ArrowRight') step(1);
  });
})();
